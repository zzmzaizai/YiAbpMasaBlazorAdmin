import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
export default class EDGRowDetail extends EElement {
    static styles: CSSResultGroup;
    bordered: boolean;
    colored: boolean;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow-detail': EDGRowDetail;
    }
}
