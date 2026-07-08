import { css } from 'lit';

export const buttonStyles = css`
  :host {
    display: inline-block;
    font-family: var(--simply-font-family);
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--simply-spacing-sm);
    border: 1px solid transparent;
    border-radius: var(--simply-radius-md);
    font-family: inherit;
    font-weight: var(--simply-font-weight-medium);
    line-height: var(--simply-line-height-tight);
    cursor: pointer;
    transition:
      background-color 0.15s ease,
      border-color 0.15s ease,
      color 0.15s ease,
      box-shadow 0.15s ease;
    white-space: nowrap;
    user-select: none;
  }

  .button:focus-visible {
    outline: 2px solid var(--simply-color-primary);
    outline-offset: 2px;
  }

  .button:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Sizes */
  .size-sm {
    padding: var(--simply-spacing-xs) var(--simply-spacing-sm);
    font-size: var(--simply-font-size-sm);
    min-height: 2rem;
  }

  .size-md {
    padding: var(--simply-spacing-sm) var(--simply-spacing-lg);
    font-size: var(--simply-font-size-md);
    min-height: 2.5rem;
  }

  .size-lg {
    padding: var(--simply-spacing-md) var(--simply-spacing-xl);
    font-size: var(--simply-font-size-lg);
    min-height: 3rem;
  }

  /* Variants */
  .variant-primary {
    background-color: var(--simply-color-primary);
    color: var(--simply-color-text-inverse);
    border-color: var(--simply-color-primary);
  }

  .variant-primary:hover:not(:disabled) {
    background-color: var(--simply-color-primary-hover);
    border-color: var(--simply-color-primary-hover);
  }

  .variant-primary:active:not(:disabled) {
    background-color: var(--simply-color-primary-active);
    border-color: var(--simply-color-primary-active);
  }

  .variant-secondary {
    background-color: var(--simply-color-secondary);
    color: var(--simply-color-text-inverse);
    border-color: var(--simply-color-secondary);
  }

  .variant-secondary:hover:not(:disabled) {
    background-color: var(--simply-color-secondary-hover);
    border-color: var(--simply-color-secondary-hover);
  }

  .variant-secondary:active:not(:disabled) {
    background-color: var(--simply-color-secondary-active);
    border-color: var(--simply-color-secondary-active);
  }

  .variant-outline {
    background-color: transparent;
    color: var(--simply-color-primary);
    border-color: var(--simply-color-primary);
  }

  .variant-outline:hover:not(:disabled) {
    background-color: var(--simply-color-surface-muted);
  }

  .variant-outline:active:not(:disabled) {
    background-color: var(--simply-color-border);
  }
`;
