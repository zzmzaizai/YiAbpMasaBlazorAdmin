import { CSSResultGroup } from 'lit';
import EElement from '../internal/EElement.js';
export default class EOutside extends EElement {
    static styles: CSSResultGroup;
    private blurTimer?;
    private handleOnTargetFocus;
    private handleOnTargetBlur;
    private handleOnWindowBlur;
    private handleOnWindowFocus;
    connectedCallback(): void;
    disconnectedCallback(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-outside': EOutside;
    }
}
