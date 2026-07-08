export const colors = {
  primary: 'var(--simply-color-primary)',
  primaryHover: 'var(--simply-color-primary-hover)',
  primaryActive: 'var(--simply-color-primary-active)',
  secondary: 'var(--simply-color-secondary)',
  secondaryHover: 'var(--simply-color-secondary-hover)',
  secondaryActive: 'var(--simply-color-secondary-active)',
  surface: 'var(--simply-color-surface)',
  surfaceMuted: 'var(--simply-color-surface-muted)',
  border: 'var(--simply-color-border)',
  text: 'var(--simply-color-text)',
  textMuted: 'var(--simply-color-text-muted)',
  textInverse: 'var(--simply-color-text-inverse)',
  disabled: 'var(--simply-color-disabled)',
  disabledBg: 'var(--simply-color-disabled-bg)',
} as const;

export const spacing = {
  xs: 'var(--simply-spacing-xs)',
  sm: 'var(--simply-spacing-sm)',
  md: 'var(--simply-spacing-md)',
  lg: 'var(--simply-spacing-lg)',
  xl: 'var(--simply-spacing-xl)',
  '2xl': 'var(--simply-spacing-2xl)',
} as const;

export const typography = {
  fontFamily: 'var(--simply-font-family)',
  fontSizeSm: 'var(--simply-font-size-sm)',
  fontSizeMd: 'var(--simply-font-size-md)',
  fontSizeLg: 'var(--simply-font-size-lg)',
  fontWeightNormal: 'var(--simply-font-weight-normal)',
  fontWeightMedium: 'var(--simply-font-weight-medium)',
  fontWeightSemibold: 'var(--simply-font-weight-semibold)',
  lineHeightTight: 'var(--simply-line-height-tight)',
  lineHeightNormal: 'var(--simply-line-height-normal)',
} as const;

export const radius = {
  sm: 'var(--simply-radius-sm)',
  md: 'var(--simply-radius-md)',
  lg: 'var(--simply-radius-lg)',
  full: 'var(--simply-radius-full)',
} as const;

import './index.css';
