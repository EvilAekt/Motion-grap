import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const BASE_URL = 'http://127.0.0.1:8099';
const OUT_DIR = resolve('public', 'magkom', 'screens');
mkdirSync(OUT_DIR, { recursive: true });

function findChrome() {
  const candidates = [
    resolve('node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe'),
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

async function navigate(cdp, url) {
  await cdp.send('Page.navigate', { url });
  await sleep(1600);
  for (let i = 0; i < 20; i++) {
    const res = await cdp.send('Runtime.evaluate', {
      expression: 'document.readyState',
      returnByValue: true,
    });
    if (res?.result?.value === 'complete') break;
    await sleep(250);
  }
  await sleep(900);
}

async function screenshot(cdp, filename) {
  const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' });
  const target = join(OUT_DIR, filename);
  writeFileSync(target, Buffer.from(data, 'base64'));
  const titleRes = await cdp.send('Runtime.evaluate', {
    expression: '({ title: document.title, url: location.pathname, h1: document.querySelector("h1,h2")?.innerText?.trim() || "" })',
    returnByValue: true,
  });
  console.log(`Captured ${filename}:`, JSON.stringify(titleRes?.result?.value));
}

async function loginAs(cdp, email, password = 'Password123!') {
  await cdp.send('Network.clearBrowserCookies');
  await navigate(cdp, `${BASE_URL}/login`);
  const script = `
    (() => {
      const emailInput = document.querySelector('input[type="email"], input[name="email"]');
      const passInput = document.querySelector('input[type="password"], input[name="password"]');
      const captchaInput = document.querySelector('input[name="captcha"]');
      if (!emailInput || !passInput) return 'NO_FORM';
      emailInput.value = ${JSON.stringify(email)};
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      passInput.value = ${JSON.stringify(password)};
      passInput.dispatchEvent(new Event('input', { bubbles: true }));
      if (captchaInput) {
        captchaInput.value = 'DEV1';
        captchaInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
      const btn = document.querySelector('button[type="submit"]');
      if (btn) { btn.click(); return 'CLICKED'; }
      const form = emailInput.closest('form');
      if (form) { form.submit(); return 'SUBMITTED'; }
      return 'NO_FORM_EL';
    })()
  `;
  await cdp.send('Runtime.evaluate', { expression: script, returnByValue: true });
  await sleep(2400);
}

const chromePath = findChrome();
const userDataDir = resolve('out', '.tmp-chrome-profile');
mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--remote-debugging-port=9229',
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,900',
    'about:blank',
  ],
  { stdio: 'ignore' }
);

try {
  const targets = await waitForPort('http://127.0.0.1:9229/json/list');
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

  // 1. Public Portal & Quota
  await navigate(cdp, `${BASE_URL}/`);
  await screenshot(cdp, '01-public-portal.png');

  await cdp.send('Runtime.evaluate', {
    expression: `
      (() => {
        const el = document.querySelector('#kuota, [id*="kuota"], .kuota-section');
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
        } else {
          document.documentElement.scrollTop = 640;
          document.body.scrollTop = 640;
          window.scrollTo(0, 640);
        }
      })()
    `,
  });
  await sleep(900);
  await screenshot(cdp, '02-public-kuota.png');

  // 2. Digital Registration
  await navigate(cdp, `${BASE_URL}/register`);
  await screenshot(cdp, '03-register.png');

  // 3. Admin Verifikator
  await loginAs(cdp, 'admin@magkom.go.id');
  await navigate(cdp, `${BASE_URL}/admin/dashboard`);
  await screenshot(cdp, '04-admin-dashboard.png');

  await navigate(cdp, `${BASE_URL}/admin/pendaftaran`);
  await screenshot(cdp, '05-admin-verifikasi.png');

  await navigate(cdp, `${BASE_URL}/admin/penempatan`);
  await screenshot(cdp, '06-admin-penempatan.png');

  // 4. Pembimbing Lapangan
  await loginAs(cdp, 'pembimbing@magkom.go.id');
  await navigate(cdp, `${BASE_URL}/pembimbing/dashboard`);
  await screenshot(cdp, '07-pembimbing-dashboard.png');

  await navigate(cdp, `${BASE_URL}/pembimbing/tugas`);
  await screenshot(cdp, '08-pembimbing-tugas.png');

  // 5. Peserta Aktif (Logbook) & Peserta Selesai
  await loginAs(cdp, 'pov.tim.aktif@gmail.com');
  await navigate(cdp, `${BASE_URL}/peserta/pendaftaran`);
  await screenshot(cdp, '11-peserta-pendaftaran.png');

  await navigate(cdp, `${BASE_URL}/peserta/logbook`);
  await screenshot(cdp, '09-peserta-logbook.png');

  await loginAs(cdp, 'pov.individu.selesai@gmail.com');
  await navigate(cdp, `${BASE_URL}/peserta/dashboard`);
  await screenshot(cdp, '10-peserta-selesai.png');

  await navigate(cdp, `${BASE_URL}/peserta/selesai-magang`);
  await screenshot(cdp, '12-peserta-selesai-magang.png');

  cdp.close();
} finally {
  chrome.kill('SIGKILL');
}
