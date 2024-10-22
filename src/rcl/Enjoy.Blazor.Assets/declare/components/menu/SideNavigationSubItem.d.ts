import { CSSResultGroup } from 'lit';
import SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
export default class SideNavigationSubItem extends SideNavigationSelectableItemBase {
    static styles: CSSResultGroup;
    _onkeydown: (e: KeyboardEvent) => void;
    _onkeyup: (e: KeyboardEvent) => void;
    _onfocusin: (e: FocusEvent) => void;
    _onclick: (e: PointerEvent) => void;
    block1(): import("lit-html").TemplateResult<1>;
    block2(): import("lit-html").TemplateResult<1>;
    block5(): import("lit-html").TemplateResult<1>;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-side-navigation-sub-item': SideNavigationSubItem;
    }
}
