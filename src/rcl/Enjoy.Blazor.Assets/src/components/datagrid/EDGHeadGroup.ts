import { CSSResultGroup, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

@customElement('e-dgheader-group')
export default class EDGHeaderGroup extends EElement {
    static styles: CSSResultGroup = [css`
    :host{
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        background-color: var(--e-dg__header-background);
    }
    .group {
        text-align: center;
        height: var(--e-dg__cell-height);
        box-sizing: border-box!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color);
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color);
    }
    .content {
        display: flex;
        height: 100%;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        column-gap: 0.2rem;
        padding: 0.2rem;
    }
    ::slotted(.e-dg__groupcols){
        display: flex;
    }`]

    render() {
        return html`
            <div class="group">
                <div class="content">
                    <slot><slot>
                </div>
            </div>
            <slot name="group"><slot>`
    }

}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgheader-group': EDGHeaderGroup
    }
}