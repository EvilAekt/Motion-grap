import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const TARGET_URL = 'http://127.0.0.1:8099/';
const OUT_DIR = resolve('public', 'magkom', 'screens');
const OUT_FILE = join(OUT_DIR, '01-public-portal-full.png');
mkdirSync(OUT_DIR, { recursive: true });

function findChrome() {
  const candidates = [
    resolve(
      'node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe'
    ),
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  throw new Error('No Chromium/Chrome executable found.');
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: r, reject: j } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) j(new Error(msg.error.message));
        else r(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { resolve: res, reject: rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    this.ws.close();
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForPort(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return await r.json();
    } catch {
      // retry
    }
    await sleep(300);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

// Check if server is reachable before launching browser
try {
  const probe = await fetch(TARGET_URL);
  console.log(`Server ${TARGET_URL} responded with HTTP ${probe.status}`);
} catch (err) {
  console.error(`CONNECTION_ERROR: Could not reach ${TARGET_URL} (${err.message})`);
  process.exit(2);
}

const chromePath = findChrome();
const userDataDir = resolve('out', '.tmp-chrome-landing');
mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=9231',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

try {
  const targets = await waitForPort('http://127.0.0.1:9231/json/list');
  const pageTarget = targets.find((t) => t.type === 'page') ?? targets[0];
  const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);

  await cdp.send('Page.enable');
  await cdp.send('Network.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 2,
    mobile: false,
  });

  await cdp.send('Network.clearBrowserCookies');
  await cdp.send('Page.navigate', { url: TARGET_URL });

  for (let i = 0; i < 30; i++) {
    const res = await cdp.send('Runtime.evaluate', {
      expression: 'document.readyState',
      returnByValue: true,
    });
    if (res?.result?.value === 'complete') break;
    await sleep(250);
  }
  await cdp.send('Runtime.evaluate', {
    expression: 'document.fonts ? document.fonts.ready.then(() => true) : true',
    awaitPromise: true,
    returnByValue: true,
  });
  await sleep(1200);

  const metricsRes = await cdp.send('Runtime.evaluate', {
    expression: `({
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
      title: document.title
    })`,
    returnByValue: true,
  });
  const metrics = metricsRes?.result?.value ?? { scrollWidth: 1440, scrollHeight: 2400 };
  console.log('Measured document:', JSON.stringify(metrics));

  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: metrics.scrollHeight,
    deviceScaleFactor: 2,
    mobile: false,
  });
  await sleep(400);

  const { data } = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    fromSurface: true,
  });
  writeFileSync(OUT_FILE, Buffer.from(data, 'base64'));
  console.log(`Saved full-page landing screenshot to ${OUT_FILE}`);

  cdp.close();
} finally {
  chrome.kill('SIGKILL');
}
