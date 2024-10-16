import { CSSResultGroup, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import MDGRowCollection from './EDGRowCollection'

@customElement('e-dgrow')
export default class EDGRow extends MDGRowCollection {
    static styles: CSSResultGroup = [css`
    :host{display:contents;}
    ::slotted(.e-dg__frozen) {
        position: sticky;
        background-color: var(--e-dg__header-background);
        box-shadow: -0.4px 0 var(--e-dg__border-color); 
    }
    `]

    getParent = (): MDGRowCollection | undefined => {
        const parent = this.parentElement as MDGRowCollection | null;
        return parent?.isRowCollection ? parent : undefined;
    }

    render() {
        return html`
            <div style="display:flex;">
                <div style="display: inline-flex;position:relative;">
                    <slot></slot>
                </div>
            </div>    
            <slot name="detail"></slot>
            <slot name="child"></slot>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow': EDGRow
    }
}