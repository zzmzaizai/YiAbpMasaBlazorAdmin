import SideNavigationItemBase from "./SideNavigationItemBase.js";
declare class SideNavigationSelectableItemBase extends SideNavigationItemBase {
    icon?: string;
    selected: boolean;
    href?: string;
    target?: string;
    isOverflow: boolean;
    get ariaRole(): "treeitem" | "menuitem" | "menuitemradio";
    get _href(): string | undefined;
    get _target(): string | undefined;
    get isExternalLink(): boolean | "" | undefined;
    get _selected(): boolean;
    get classesArray(): string[];
    get _classes(): string;
    get _ariaCurrent(): "page" | undefined;
    _onkeydown(e: KeyboardEvent): void;
    _onkeyup(e: KeyboardEvent): void;
    _onclick(e: PointerEvent): void;
    _onfocusin(e: FocusEvent): void;
    _activate(e: KeyboardEvent | PointerEvent): void;
    get isSideNavigationSelectableItemBase(): boolean;
}
declare const isInstanceOfSideNavigationSelectableItemBase: (object: any) => object is SideNavigationSelectableItemBase;
export default SideNavigationSelectableItemBase;
export { isInstanceOfSideNavigationSelectableItemBase };
