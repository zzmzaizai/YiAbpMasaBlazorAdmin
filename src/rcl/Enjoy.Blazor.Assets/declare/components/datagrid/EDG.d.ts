import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
export default class EDG extends EElement {
    static styles: CSSResultGroup;
    private _isBreaked;
    private _resizeObserver?;
    private _clickTimer;
    private _clickTimeStamp;
    private _dotNetInternop?;
    private _elementSetting?;
    private _dragingData?;
    _dgDrag?: any;
    dgHead?: any;
    dgBody?: any;
    breakWidth: number;
    bindDotNetWithElement: (dotNetObjectReference: any, setting?: object) => void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dg': EDG;
    }
}
