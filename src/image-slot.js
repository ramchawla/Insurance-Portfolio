class ImageSlot extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const shape = this.getAttribute('shape') || 'rect';
    const placeholder = this.getAttribute('placeholder') || 'Image placeholder';
    const id = this.getAttribute('id') || '';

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
        background-color: currentColor;
        color: inherit;
        font-size: 14px;
        text-align: center;
        padding: 16px;
        border-radius: inherit;
        box-sizing: border-box;
      }
    `;

    const placeholder_el = document.createElement('div');
    placeholder_el.className = 'placeholder';
    placeholder_el.textContent = placeholder;

    this.shadowRoot.appendChild(style);
    this.shadowRoot.appendChild(placeholder_el);
  }
}

customElements.define('image-slot', ImageSlot);
