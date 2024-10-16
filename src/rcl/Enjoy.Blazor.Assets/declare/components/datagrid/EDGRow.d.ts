import { CSSResultGroup } from 'lit';
import MDGRowCollection from './EDGRowCollection';
export default class EDGRow extends MDGRowCollection {
    static styles: CSSResultGroup;
    getParent: () => MDGRowCollection | undefined;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow': EDGRow;
    }
}
