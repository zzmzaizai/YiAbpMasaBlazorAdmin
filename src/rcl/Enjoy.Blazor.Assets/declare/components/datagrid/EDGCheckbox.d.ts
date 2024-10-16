import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
export default class EDGCheckbox extends EElement {
    static styles: CSSResultGroup;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgcheckbox': EDGCheckbox;
    }
}
