class ImageSlot extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['shape', 'color', 'label', 'placeholder'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (this.shadowRoot && oldValue !== newValue) {
      this.render();
    }
  }

  render() {
    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = '';
    }
    const shape = this.getAttribute('shape') || 'rect';
    const color = this.getAttribute('color') || 'var(--accent, #8a5cc7)';
    const label = this.getAttribute('label') || this.getAttribute('placeholder') || '';

    // Create style element
    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }

      .placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: ${color};
        color: rgba(255, 255, 255, 0.8);
        font-size: 14px;
        font-family: 'Manrope', system-ui, -apple-system, sans-serif;
        text-align: center;
        padding: 16px;
        box-sizing: border-box;
        ${shape === 'circle' ? 'border-radius: 50%;' : ''}
        ${shape === 'square' ? 'aspect-ratio: 1;' : ''}
        ${shape === 'rect' ? 'aspect-ratio: 16 / 9; min-height: 120px;' : ''}
        box-shadow: 0 1px 2px rgba(42, 29, 63, 0.04), 0 8px 24px rgba(42, 29, 63, 0.06);
        cursor: pointer;
        transition: all 240ms ease;
      }

      .placeholder:hover {
        box-shadow: 0 1px 2px rgba(42, 29, 63, 0.06), 0 24px 48px -12px rgba(42, 29, 63, 0.18);
        transform: translateY(-2px);
      }

      .label {
        font-weight: 500;
        letter-spacing: 0.025em;
        text-transform: uppercase;
        font-size: 12px;
        opacity: 0.9;
      }
    `;

    // Create placeholder container
    const placeholder = document.createElement('div');
    placeholder.className = 'placeholder';

    // Add label if provided
    if (label) {
      const labelEl = document.createElement('div');
      labelEl.className = 'label';
      labelEl.textContent = label;
      placeholder.appendChild(labelEl);
    }

    // Append to shadow DOM
    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(placeholder);
  }
}

customElements.define('image-slot', ImageSlot);
