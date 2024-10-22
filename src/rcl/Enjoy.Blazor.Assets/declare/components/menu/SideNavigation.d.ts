import { CSSResultGroup } from 'lit';
import EElement from '../../internal/EElement.js';
import type SideNavigationItemBase from "./SideNavigationItemBase.js";
import type SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
import SideNavigationItem from "./SideNavigationItem.js";
import SideNavigationSubItem from "./SideNavigationSubItem.js";
import SideNavigationGroup from "./SideNavigationGroup.js";
import ItemNavigation from "../../internal/ItemNavigation.js";
import EPopup from "../EPopup.js";
import ENavigationMenu from "./ENavigationMenu.js";
type SideNavigationPopoverContents = {
    item: SideNavigationItem;
    subItems: Array<SideNavigationSubItem>;
};
type SideNavigationSelectionChangeEventDetail = {
    item: SideNavigationItemBase;
};
type NavigationMenuClickEventDetail = MenuItemClickEventDetail & {
    item: Pick<MenuItemClickEventDetail, "item"> & {
        associatedItem: SideNavigationSelectableItemBase;
    };
};
export default class SideNavigation extends EElement {
    static styles: CSSResultGroup;
    collapsed: boolean;
    items: Array<SideNavigationItemBase>;
    fixedItems: Array<SideNavigationItemBase>;
    header: Array<HTMLElement>;
    _popoverContents: SideNavigationPopoverContents;
    inPopover: boolean;
    _menuPopoverItems: Array<SideNavigationSelectableItemBase>;
    _isOverflow: boolean;
    _flexibleItemNavigation: ItemNavigation;
    _fixedItemNavigation: ItemNavigation;
    isTouchDevice: boolean;
    constructor();
    _handleResizeBound: () => void;
    update(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    _onAfterPopoverOpen(): void;
    _onBeforePopoverOpen(): void;
    _onBeforePopoverClose(): void;
    _onBeforeMenuOpen(): void;
    _onBeforeMenuClose(): void;
    get accSideNavigationPopoverHiddenText(): string;
    get ariaRoleDescNavigationList(): "Navigation List Menu Bar" | "Navigation List Tree";
    get overflowAccessibleName(): string;
    handlePopupItemClick(e: KeyboardEvent | PointerEvent): void;
    handleOverflowItemClick(e: CustomEvent<NavigationMenuClickEventDetail>): void;
    getOverflowPopover(): ENavigationMenu;
    getPicker(): EPopup;
    openPicker(opener: HTMLElement): void;
    openOverflowMenu(opener: HTMLElement): void;
    closePicker(): void;
    closeMenu(): void;
    getPickerTree(): SideNavigation;
    get hasHeader(): boolean;
    get showHeader(): boolean;
    get hasFixedItems(): boolean;
    get _rootRole(): "none" | undefined;
    get classes(): {
        root: {
            "e-sn-collapsed": boolean;
        };
    };
    getEnabledFixedItems(): Array<ITabbable>;
    getEnabledFlexibleItems(): Array<ITabbable>;
    getEnabledItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<ITabbable>;
    focusItem(item: SideNavigationItemBase): void;
    handleResize(): void;
    _updateOverflowItems(): null | undefined;
    _findFocusedItem(items: Array<SideNavigationItem | SideNavigationGroup>): SideNavigationItemBase | undefined;
    _getSelectableItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<SideNavigationSelectableItemBase>;
    _getFocusableItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<SideNavigationItemBase>;
    _getAllItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<SideNavigationItemBase>;
    _findSelectedItem(items: Array<SideNavigationItem | SideNavigationGroup>): SideNavigationSelectableItemBase | undefined;
    get overflowItems(): Array<HTMLElement>;
    _handleItemClick(e: KeyboardEvent | PointerEvent, item: SideNavigationSelectableItemBase): void;
    _handleOverflowClick(): void;
    _getOverflowItems(): Array<SideNavigationSelectableItemBase>;
    _selectItem(item: SideNavigationSelectableItemBase): void;
    get _overflowItem(): SideNavigationItem | null;
    get isOverflow(): boolean;
    _onkeydownOverflow(e: KeyboardEvent): void;
    _onkeyupOverflow(e: KeyboardEvent): void;
    render(): import("lit-html").TemplateResult<1>;
    block1(): import("lit-html").TemplateResult<1>;
    block2(): import("lit-html").TemplateResult<1>;
    block3(): import("lit-html").TemplateResult<1>;
    block4(): import("lit-html").TemplateResult<1>;
    block5(): import("lit-html").TemplateResult<1>;
    block6(): import("lit-html").TemplateResult<1>;
    block7(item: SideNavigationSelectableItemBase, index: number): import("lit-html").TemplateResult<1>;
    block8(item: SideNavigationSelectableItemBase, index: number): import("lit-html").TemplateResult<1>;
    block9(): import("lit-html").TemplateResult<1>;
    block10(item: SideNavigationSubItem, index: number): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-side-navigation': SideNavigation;
    }
}
export type { SideNavigationSelectionChangeEventDetail, };
