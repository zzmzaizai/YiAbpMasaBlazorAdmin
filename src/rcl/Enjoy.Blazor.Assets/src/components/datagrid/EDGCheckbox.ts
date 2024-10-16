import { CSSResultGroup, css } from 'lit'
import { customElement } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

@customElement('e-dgcheckbox')
export default class EDGCheckbox extends EElement {
    static styles: CSSResultGroup = [css`
    :host{
        width:24px;
        cursor: pointer;
        align-items: center;
        display: inline-flex;
        font-feature-settings: "liga";
        font-size: 24px;
        justify-content: center;
        letter-spacing: normal;
        line-height: 1;
        position: relative;
        text-indent: 0;
        transition: .3s cubic-bezier(.25,.8,.5,1),visibility 0s;
        color: var(--e-dg__color);
        vertical-align: middle;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }
    :host::before {
        display: inline-block;
        font: normal normal normal 24px / 1 "checkbox";
        font-size: inherit;
        text-rendering: auto;
        line-height: inherit;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        content: '\\e901';
    }

    :host::after {
        background-color: currentColor;
        border-radius: 50%;
        content: "";
        display: inline-block;
        height: 100%;
        left: 0;
        opacity: 0;
        pointer-events: none;
        position: absolute;
        top: 0;
        transform: scale(1.3);
        width: 100%;
        transition: opacity .2s cubic-bezier(.4,0,.6,1);
        pointer-events: none;
    }`]
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dgcheckbox': EDGCheckbox
    }
}