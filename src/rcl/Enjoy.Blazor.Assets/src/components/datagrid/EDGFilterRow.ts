import { CSSResultGroup, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

@customElement('e-dgfilter-row')
export default class EDGFilterRow extends EElement {
    static styles: CSSResultGroup = [css`
    :host{display:flex;}
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }`]

    render() {
        return html`
            <div style="display: inline-flex;position:relative;">
                <slot></slot>
            </div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgfilter-row': EDGFilterRow
    }
}