import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'
import { watch } from '../../internal/watch.js'

@customElement('e-dgrow-loading')
export default class EDGRowLoading extends EElement {
    static styles: CSSResultGroup = [css`
    :host{
        position: absolute;
        z-index: 4;
        width: 100%;
        height: 100%;
        opacity: 1;
        transition: opacity 1s ease-in-out;
    }

    .content{
        left: 0;
        width: var(--e-dg__client-width);
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        position: sticky;
        background-color: var(--e-dg__background);
        box-sizing: border-box!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
    }

    .loading {
      width: 40px;
      height: 12px;
      display: inline-block;
      position: relative;
      border-radius: 4px;
      color: var(--e-dg__border-color);
      background: currentColor;
      animation: loading-animation 0.6s 0.3s ease infinite alternate;
    }

    .loading::after,
    .loading::before {
      content: "";
      width: 40px;
      height: 12px;
      background: currentColor;
      position: absolute;
      border-radius: 4px;
      top: 0;
      right: 110%;
      animation: loading-animation 0.6s ease infinite alternate;
    }

    .loading::after {
      left: 110%;
      right: auto;
      animation-delay: 0.6s;
    }

    @keyframes loading-animation {
      0% {
        width: 40px;
      }

      100% {
        width: 96px;
      }
    }
    `]


    @property({ type: Boolean, reflect: true }) loading = false

    private handleTransitionend = () => {
        if (!this.loading) {
            this.style.display = 'none'
        }
    }

    @watch('loading', { waitUntilFirstUpdate: true })
    handleOpenChange() {
        if (this.loading) {
            this.style.opacity = '1';
            this.style.display = 'flex'
        } else {
            this.style.opacity = '0';
        }
    }

    connectedCallback() {
        super.connectedCallback()
        this.addEventListener("transitionend", this.handleTransitionend)
        if (this.loading) {
            this.style.opacity = '1';
            this.style.display = 'flex'
        } else {
            this.style.opacity = '0';
            this.style.display = 'none'
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback()
        this.removeEventListener("transitionend", this.handleTransitionend)
    }

    render() {
        return html`
        <div class="content">
            <div class="loading"></div>
        </div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow-loading': EDGRowLoading
    }
}