import { CSSResultGroup, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import MDGRowCollection from './EDGRowCollection'

@customElement('e-dgbody')
export default class EDGBody extends MDGRowCollection {
    static styles: CSSResultGroup = [css`
    :host{                      
        flex: 1;
        overflow: auto;
        position: relative;
        box-sizing: border-box!important;
        border-top: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
    }
    .head {
        display: flex;
        flex-direction: column;
        position: sticky;
        top: 0;
        z-index: 5;
    }
    .body{
        display: flex;
        flex-direction: column;
    }`]

    private _body?: any;
    private _container?: any;

    updateWidth = (clientWidth: number, scrollWidth: number) => {
        if (this._body) {
            this._body.style.setProperty('--e-dg__scroll-width', scrollWidth + 'px')
            this._body.style.setProperty('--e-dg__client-width', clientWidth + 'px')
            console.info('EDGBody: updateCssVariable, scrollWidth: ' + scrollWidth + ', clientWidth: ' + clientWidth);
        }
    }

    connectedCallback() {
        super.connectedCallback()
        const parent = this.parentElement;
        if (parent?.tagName === "E-DG") {
            this._container = parent;
            this._container.dgBody = this;
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback()
        if (this._container) {
            this._container.dgBody = undefined;
            this._container = undefined;
        }
    }

    firstUpdated() {
        this._body = this.renderRoot.lastElementChild;
    }

    render() {
        return html`
            <div class="head">
                <slot name="head"></slot>
            </div>
            <div class="body">
                <slot></slot>
            </div>
            `
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgbody': EDGBody
    }
}