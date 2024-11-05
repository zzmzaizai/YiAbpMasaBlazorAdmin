import { CSSResultGroup } from 'lit';
import EElement from '../internal/EElement.js';
export default class EResize extends EElement {
    static styles: CSSResultGroup;
    private _element;
    private _observer?;
    body: boolean;
    resizeThreshold: number;
    xsThreshold: number;
    smThreshold: number;
    mdThreshold: number;
    lgThreshold: number;
    scrollBarWidth: number;
    isTouchDevice: boolean;
    breakpoints?: string;
    constructor();
    connectedCallback(): void;
    disconnectedCallback(): void;
    private handleResize;
    private getBreakpoint;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-resize': EResize;
    }
}
