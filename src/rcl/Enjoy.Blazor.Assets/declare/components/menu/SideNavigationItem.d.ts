import { CSSResultGroup } from 'lit';
import type SideNavigationItemBase from "./SideNavigationItemBase.js";
import SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
import type SideNavigationSubItem from "./SideNavigationSubItem.js";
export default class SideNavigationItem extends SideNavigationSelectableItemBase {
    static styles: CSSResultGroup;
    expanded: boolean;
    _fixed: boolean;
    items: Array<SideNavigationSubItem>;
    get overflowItems(): Array<HTMLElement>;
    get selectableItems(): Array<SideNavigationSelectableItemBase>;
    get focusableItems(): Array<SideNavigationItemBase>;
    get allItems(): Array<SideNavigationItemBase>;
    get _ariaHasPopup(): "tree" | undefined;
    get _ariaChecked(): boolean | undefined;
    get _groupId(): string | undefined;
    get _expanded(): boolean | undefined;
    get _toggleIconName(): "navigation-down-arrow" | "navigation-right-arrow";
    get classesArray(): string[];
    get _selected(): boolean;
    _onToggleClick: (e: PointerEvent) => void;
    _onkeydown: (e: KeyboardEvent) => void;
    _onkeyup: (e: KeyboardEvent) => void;
    _onfocusin: (e: FocusEvent) => void;
    _onclick: (e: PointerEvent) => void;
    _onfocusout: () => void;
    _onmouseenter: () => void;
    _onmouseleave: () => void;
    get isSideNavigationItem(): boolean;
    block1(): import("lit-html").TemplateResult<1>;
    block2(): import("lit-html").TemplateResult<1>;
    block5(): import("lit-html").TemplateResult<1>;
    block8(): import("lit-html").TemplateResult<1>;
    block9(): import("lit-html").TemplateResult<1>;
    block13(): import("lit-html").TemplateResult<1>;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-side-navigation-item': SideNavigationItem;
    }
}
declare const isInstanceOfSideNavigationItem: (object: any) => object is SideNavigationItem;
export { isInstanceOfSideNavigationItem };
