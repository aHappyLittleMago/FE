import { fixture, expect, oneEvent } from '@open-wc/testing';
import './button.js';
import type { SimplyButton } from './button.js';

describe('simply-button', () => {
  it('renders default slot content', async () => {
    const el = await fixture<SimplyButton>(`<simply-button>Click me</simply-button>`);
    expect(el.textContent?.trim()).to.equal('Click me');
    expect(el.shadowRoot?.querySelector('slot')).to.exist;
  });

  it('reflects variant attribute', async () => {
    const el = await fixture<SimplyButton>(
      `<simply-button variant="secondary">Label</simply-button>`,
    );
    expect(el.getAttribute('variant')).to.equal('secondary');
    expect(el.shadowRoot?.querySelector('button')?.classList.contains('variant-secondary')).to.be
      .true;
  });

  it('reflects size attribute', async () => {
    const el = await fixture<SimplyButton>(`<simply-button size="lg">Label</simply-button>`);
    expect(el.getAttribute('size')).to.equal('lg');
    expect(el.shadowRoot?.querySelector('button')?.classList.contains('size-lg')).to.be.true;
  });

  it('disables the native button when disabled', async () => {
    const el = await fixture<SimplyButton>(`<simply-button disabled>Label</simply-button>`);
    const button = el.shadowRoot?.querySelector('button');
    expect(button?.disabled).to.be.true;
    expect(el.hasAttribute('disabled')).to.be.true;
  });

  it('dispatches simply-click event on click', async () => {
    const el = await fixture<SimplyButton>(`<simply-button>Click</simply-button>`);
    setTimeout(() => el.shadowRoot?.querySelector('button')?.click());
    const event = await oneEvent(el, 'simply-click');
    expect(event).to.exist;
  });

  it('does not dispatch simply-click when disabled', async () => {
    const el = await fixture<SimplyButton>(`<simply-button disabled>Click</simply-button>`);
    let fired = false;
    el.addEventListener('simply-click', () => {
      fired = true;
    });
    el.shadowRoot?.querySelector('button')?.click();
    expect(fired).to.be.false;
  });

  it('has button part for styling hooks', async () => {
    const el = await fixture<SimplyButton>(`<simply-button>Label</simply-button>`);
    expect(el.shadowRoot?.querySelector('[part="button"]')).to.exist;
  });
});
