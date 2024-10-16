import { CSSResultGroup } from 'lit';
import MElement from '../internal/EElement.js';
type BusySize = "S" | "M" | "L";
type BusyTextPlacement = "Bottom" | "Top";
export default class EBusy extends MElement {
    static styles: CSSResultGroup;
    _busyTimeoutId?: number;
    focusForward?: boolean;
    text?: string;
    size: BusySize;
    active: boolean;
    delay: number;
    textPlacement: BusyTextPlacement;
    _isBusy: boolean;
    private handleKeydown;
    private handleKeyuo;
    /**
     * Moves the focus to busy area when coming with SHIFT + TAB
     */
    _redirectFocus(e: FocusEvent): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    handleActiveChange(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-busy': EBusy;
    }
}
export {};
