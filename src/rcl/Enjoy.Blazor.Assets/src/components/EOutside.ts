import { CSSResultGroup, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import EElement from '../internal/EElement.js';

@customElement('e-outside')
export default class EOutside extends EElement {
    static styles: CSSResultGroup = [css`:host { display: block; }`];

    private blurTimer?: number;

    private handleOnTargetFocus = () => clearTimeout(this.blurTimer);

    private handleOnTargetBlur = () => this.blurTimer = setTimeout(() => this.emit('e-notify'));

    private handleOnWindowBlur = () => {
        if (this.contains(document.activeElement)) 
            this.handleOnTargetFocus();
    }

    private handleOnWindowFocus = () => {
        if (!this.contains(document.activeElement)) 
            this.handleOnTargetBlur();   
    }

    connectedCallback() {
        super.connectedCallback();
        this.setAttribute('tabIndex', '-1');

        this.addEventListener('focus', this.handleOnTargetFocus, true);
        this.addEventListener('blur', this.handleOnTargetBlur, true);

        window.addEventListener('blur', this.handleOnWindowBlur);
        window.addEventListener('focus', this.handleOnWindowFocus);

        setTimeout(() => this.focus());
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.removeAttribute('tabIndex');

        this.removeEventListener('focus', this.handleOnTargetFocus,true);
        this.removeEventListener('blur', this.handleOnTargetBlur, true);

        window.removeEventListener('blur', this.handleOnWindowBlur);
        window.removeEventListener('focus', this.handleOnWindowFocus);
    }

    render() {
        return html`<slot></slot>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-outside': EOutside;
    }
}