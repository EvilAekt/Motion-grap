import React from 'react';
import type { ProductTheme } from '../../config/product-theme';

export interface BrowserFrameProps {
  readonly theme: ProductTheme;
  readonly url?: string;
  readonly variant?: 'light' | 'dark';
  readonly width?: number | string;
  readonly height?: number | string;
  readonly headerBadge?: React.ReactNode;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
}

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  theme,
  url = 'app.velopay.io',
  variant = 'light',
  width = 1280,
  height = 'auto',
  headerBadge,
  children,
  style,
}) => {
  const isLight = variant === 'light';
  const bg = isLight ? theme.colors.surfaceLight : theme.colors.surface;
  const barBg = isLight ? theme.colors.surfaceLightMuted : theme.colors.bgAlt;
  const border = isLight ? theme.colors.borderLight : theme.colors.border;
  const urlColor = isLight ? theme.colors.textMutedDark : theme.colors.textMuted;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: bg,
        borderRadius: theme.spacing.windowRadius,
        border: `1px solid ${border}`,
        boxShadow: isLight ? theme.shadows.cardLight : theme.shadows.window,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          height: 52,
          backgroundColor: barBg,
          borderBottom: `1px solid ${border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 22px',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
        </div>

        <div
          style={{
            padding: '6px 24px',
            borderRadius: 999,
            backgroundColor: isLight ? '#FFFFFF' : 'rgba(255,255,255,0.06)',
            border: `1px solid ${border}`,
            fontFamily: theme.typography.mono,
            fontSize: 15,
            color: urlColor,
          }}
        >
          {url}
        </div>

        <div style={{ minWidth: 72, display: 'flex', justifyContent: 'flex-end' }}>
          {headerBadge}
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative' }}>{children}</div>
    </div>
  );
};
