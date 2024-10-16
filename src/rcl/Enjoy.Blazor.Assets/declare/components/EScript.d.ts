import { LitElement } from 'lit';
import { CSSResultGroup } from 'lit';
export default class EScript extends LitElement {
    static styles: CSSResultGroup;
    firstUpdated(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-script': EScript;
    }
}
