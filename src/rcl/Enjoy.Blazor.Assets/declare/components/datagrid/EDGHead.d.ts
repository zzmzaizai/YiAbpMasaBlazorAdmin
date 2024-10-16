import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
export default class EDGHead extends EElement {
    static styles: CSSResultGroup;
    private _body?;
    private _container?;
    updateWidth: () => number;
    connectedCallback(): void;
    disconnectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dghead': EDGHead;
    }
}
