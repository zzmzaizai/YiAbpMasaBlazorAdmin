import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
type Justify = "start" | "center" | "end";
export default class EDGRowCell extends EElement {
    static styles: CSSResultGroup;
    justify: Justify;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow-cell': EDGRowCell;
    }
}
export {};
