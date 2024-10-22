import { CSSResultGroup } from 'lit';
import SideNavigationItemBase from "./SideNavigationItemBase.js";
import type SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
import type SideNavigationItem from "./SideNavigationItem.js";
export default class SideNavigationGroup extends SideNavigationItemBase {
    static styles: CSSResultGroup;
    expanded: boolean;
    items: Array<SideNavigationItem>;
    get overflowItems(): Array<HTMLElement>;
    get selectableItems(): Array<SideNavigationSelectableItemBase>;
    get focusableItems(): Array<SideNavigationItemBase>;
    get allItems(): Array<SideNavigationItemBase>;
    get _groupId(): string | undefined;
    get _expanded(): boolean | undefined;
    get _toggleIconName(): "navigation-down-arrow" | "navigation-right-arrow";
    get belowGroupClassName(): "" | "e-sn-item-group-below-group";
    get accDescription(): string;
    _onkeydown: (e: KeyboardEvent) => void;
    _onclick: () => void;
    _onfocusin: (e: FocusEvent) => void;
    _toggle(): void;
    get isSideNavigationGroup(): boolean;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-side-navigation-group': SideNavigationGroup;
    }
}
declare const isInstanceOfSideNavigationGroup: (object: any) => object is SideNavigationGroup;
export { isInstanceOfSideNavigationGroup };
