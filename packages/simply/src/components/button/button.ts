import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { buttonStyles } from './button.styles.js';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Simply Button — a themed, accessible button component.
 *
 * @slot - Button label content
 * @fires simply-click - Fired when the button is clicked (not when disabled)
 */
@customElement('simply-button')
export class SimplyButton extends LitElement {
  static styles = buttonStyles;

  @property({ type: String, reflect: true })
  variant: ButtonVariant = 'primary';

  @property({ type: String, reflect: true })
  size: ButtonSize = 'md';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

  private _handleClick(event: MouseEvent) {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent('simply-click', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: event },
      }),
    );
  }

  render() {
    return html`
      <button
        part="button"
        class="button variant-${this.variant} size-${this.size}"
        type=${this.type}
        ?disabled=${this.disabled}
        @click=${this._handleClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'simply-button': SimplyButton;
  }
}
