import { CSSResultGroup, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

@customElement('e-dghead')
export default class EDGHead extends EElement {
    static styles: CSSResultGroup = [css`
    :host{display:flex;}
    .content{
        display: inline-flex;
        position:relative;
        box-sizing: border-box;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__header-border-color);
    }
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }`]

    private _body?: any;
    private _container?: any;

    updateWidth = () => requestAnimationFrame(() => {
        if (this._body) {
            const scrollWidth = this.scrollWidth > this.clientWidth ? this.scrollWidth - this.clientWidth : 0;
            this._body.updateWidth(this.clientWidth, scrollWidth);
        }
    })
    

    connectedCallback() {
        console.info('MDGHead connectedCallback.')
        super.connectedCallback()
        const body = this.parentElement;
        const ancestry = this.parentElement?.parentElement;
        if (body?.tagName === "E-DGBODY") {
            this._body = body;
        }
        if (ancestry?.tagName === "E-DG") {
            this._container = ancestry;
            this._container.dgHead = this;
        }
    }

    disconnectedCallback() {
        console.info('MDGHead disconnectedCallback.')
        super.disconnectedCallback()
        if (this._body) {
            this._body = undefined;
        }

        if (this._container) {
            this._container.dgHead = undefined;
            this._container = undefined;
        }
    }

    render() {
        return html`
            <div class="content">
                <slot @slotchange=${this.updateWidth}></slot>
            </div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dghead': EDGHead
    }
}