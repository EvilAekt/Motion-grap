export interface KpiMetric {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly decimals?: number;
  readonly deltaLabel: string;
}

export interface QuarterlyBarPoint {
  readonly label: string;
  readonly value: number;
  readonly highlight?: boolean;
}

export interface ProgressGaugeItem {
  readonly id: string;
  readonly label: string;
  readonly percentage: number;
  readonly caption: string;
}

export const DEMO_KPI_METRICS: readonly KpiMetric[] = [
  {
    id: 'render-speed',
    label: 'Render Throughput',
    value: 4.8,
    suffix: 'x',
    decimals: 1,
    deltaLabel: '+38% vs Q3 baseline',
  },
  {
    id: 'active-campaigns',
    label: 'Automated Scenes',
    value: 1420,
    prefix: '',
    suffix: '+',
    decimals: 0,
    deltaLabel: '99.4% QA pass rate',
  },
  {
    id: 'retention-lift',
    label: 'Viewer Retention',
    value: 74.6,
    suffix: '%',
    decimals: 1,
    deltaLabel: '+19.2 pts YoY',
  },
];

export const DEMO_QUARTERLY_GROWTH: readonly QuarterlyBarPoint[] = [
  { label: 'Q1', value: 42 },
  { label: 'Q2', value: 58 },
  { label: 'Q3', value: 76 },
  { label: 'Q4', value: 94, highlight: true },
];

export const DEMO_PROGRESS_GAUGES: readonly ProgressGaugeItem[] = [
  {
    id: 'pipeline-automation',
    label: 'Pipeline Automation',
    percentage: 92,
    caption: 'Render + FFprobe QA',
  },
  {
    id: 'design-consistency',
    label: 'Brand Consistency',
    percentage: 98,
    caption: 'Tokenized Systems',
  },
  {
    id: 'delivery-sla',
    label: 'On-Time Delivery',
    percentage: 87,
    caption: 'Multi-Format Master',
  },
];
