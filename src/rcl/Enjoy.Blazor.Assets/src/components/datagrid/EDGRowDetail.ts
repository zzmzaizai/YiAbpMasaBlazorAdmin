import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { classMap } from 'lit/directives/class-map.js';
import EElement from '../../internal/EElement.js'

@customElement('e-dgrow-detail')
export default class EDGRowDetail extends EElement {
    static styles: CSSResultGroup = [css`
    :host{display:flex;}
    .frozen {
        position: sticky;
        left: 0;
        width: var(--e-dg__client-width);
    }
    .colored {
        background-color: var(--e-dg__hover-background);
    }
    .bordered {
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color);
    }
    ::slotted(.e-dg__message){
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: inherit;
        flex-basis: content;
    }`]

    @property({ type: Boolean, reflect: true }) bordered = false;

    @property({ type: Boolean, reflect: true }) colored = false;

    render() {
        return html`
            <div style="display: inline-flex;position:relative;">
                <div class="${classMap({ frozen: true, colored: this.colored, bordered: this.bordered })}">
                    <div style="padding: 0.5rem;">
                        <slot></slot>
                    </div>
                </div>
                <div style="width: var(--e-dg__scroll-width);">&nbsp;</div>
            </div>
            `
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow-detail': EDGRowDetail
    }
}