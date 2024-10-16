import { CSSResultGroup } from 'lit';
import EElement from '../internal/EElement.js';
type Alignment = "flex-start" | "center" | "flex-end" | "stretch" | "baseline";
type Justification = "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly";
export default class EOverlay extends EElement {
    static styles: CSSResultGroup;
    open: boolean;
    preventEvent: boolean;
    preventScroll: boolean;
    fullScreen: boolean;
    zIndex: number;
    opacity: number;
    transparent: boolean;
    dismissable: boolean;
    alignment: Alignment;
    justification: Justification;
    backgroundColor: string;
    private handleTransitionend;
    handleOpenChange(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-overlay': EOverlay;
    }
}
export {};
