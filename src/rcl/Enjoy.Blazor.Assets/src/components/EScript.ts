import { LitElement } from 'lit'
import { customElement } from 'lit/decorators.js'
import { CSSResultGroup, html, css } from 'lit'

@customElement('e-script')
export default class EScript extends LitElement {
    static styles: CSSResultGroup = [css`:host {display: none;}`];

    firstUpdated() {
        if (this.textContent) {
            const script = document.createElement('script')
            script.type = 'text/javascript'
            script.textContent = this.textContent
            this.textContent = null
            this.appendChild(script)
        }
    }

    connectedCallback() {
        super.connectedCallback();
    }

    disconnectedCallback() {
        super.disconnectedCallback();
    }

    render() {
        return html`<!--internal script-->`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-script': EScript;
    }
}
