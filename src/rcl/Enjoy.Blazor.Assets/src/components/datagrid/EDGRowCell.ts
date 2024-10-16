import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

type Justify = "start" | "center" | "end"
@customElement('e-dgrow-cell')
export default class EDGRowCell extends EElement {
    static styles: CSSResultGroup = [css`
    :host{
        display:block;
        overflow: hidden;
        box-sizing: border-box!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        background-color: var(--e-dg__header-background);
        flex-shrink: 0;  
        min-height:var(--e-dg__cell-height);
        transition: height .2s cubic-bezier(.4,0,.6,1);
    }
    :host(.active){
        background-color: var(--e-dg__active-color);
    }
    `]

    @property() justify: Justify = "center"

    render() {
        return html`
            <div style="display: flex;height: 100%;align-items: center;justify-content:${this.justify};padding:0 0.25rem;overflow:hidden;">
                <slot></slot>
            </div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow-cell': EDGRowCell
    }
}