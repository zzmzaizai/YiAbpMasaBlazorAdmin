import { CSSResultGroup, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

@customElement('e-dgheader-cell')
export default class EDGHeadCell extends EElement {
    static styles: CSSResultGroup = [css`
    :host{
        min-width: 36px;
        min-height:var(--e-dg__cell-height);
        box-sizing: border-box!important;
        border-right: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        border-bottom: var(--e-dg__border-width) solid var(--e-dg__border-color)!important;
        flex-shrink: 0;
        background: var(--e-dg__header-background);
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
    ::slotted(.e-dg__drag){
        color:var(--e-dg__active-color)!important;
        cursor: grabbing;
        position: absolute!important;
        top: 0;
        left: 0;
    }
    ::slotted(.e-dg__resize){ 
        color:var(--e-dg__active-color)!important;
        user-select: none;
        position: absolute!important;
        transform: rotate(-90deg);
        pointer-events: none;
        top: 0;
        right: 0;
    }
    ::slotted(.e-dg__resizer) {
        position: absolute!important;
        top: 0;
        right: 0;
        bottom: 0;
        width: 4px;
        cursor: col-resize;
        user-select: none;
    }
    ::slotted(.e-dg__resizer:hover) {
        border-right: 1px solid var(--e-dg__active-color)!important;
        opacity: 0.7;
    }
    ::slotted(.e-dg__colsort) {
        opacity: 0.2;
        transition: .3s cubic-bezier(.25,.8,.5,1);
        line-height: .9;
    }
    ::slotted(.e-dg__colsort:hover),
    ::slotted(.e-dg__colsort.asc), 
    ::slotted(.e-dg__colsort.desc) {
        opacity: 1;
    }
    ::slotted(.e-dg__colsort.desc) {
        transform: rotate(-180deg);
    }
    ::slotted(.e-dg__colsortno) {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        border: 0;
        border-radius: 50%;
        min-width: 18px;
        min-height: 18px;
        height: 18px;
        width: 18px;
        background-color: var(--e-dg__border-color);
    }`]

    render() {
        return html`<div class="content"><slot></slot></div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgheader-cell': EDGHeadCell
    }
}