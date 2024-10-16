import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
export default class EDGHeaderGroup extends EElement {
    static styles: CSSResultGroup;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgheader-group': EDGHeaderGroup;
    }
}
