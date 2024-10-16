import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
export default class EDGRowLoading extends EElement {
    static styles: CSSResultGroup;
    loading: boolean;
    private handleTransitionend;
    handleOpenChange(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgrow-loading': EDGRowLoading;
    }
}
