import EElement from '../../internal/EElement.js'
import { CSSResultGroup, html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { customElement, property, queryAssignedElements } from 'lit/decorators.js';
import { ifDefined } from "lit-html/directives/if-defined.js";
import { repeat } from "lit-html/directives/repeat.js"
import { isSpace, isEnter } from "../../utilities/keys.js";
import { isPhone,isTablet,isCombi } from "../../utilities/device.js";
import type SideNavigationItemBase from "./SideNavigationItemBase.js";
import { isInstanceOfSideNavigationItemBase } from "./SideNavigationItemBase.js";
import type SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
import { isInstanceOfSideNavigationSelectableItemBase } from "./SideNavigationSelectableItemBase.js";
import SideNavigationItem, { isInstanceOfSideNavigationItem } from "./SideNavigationItem.js";
import SideNavigationSubItem from "./SideNavigationSubItem.js";
import SideNavigationGroup from "./SideNavigationGroup.js";
import ItemNavigation from "../../internal/ItemNavigation.js";

import EPopup from "../EPopup.js";
import ENavigationMenu from "./ENavigationMenu.js";
//import type { MenuItemClickEventDetail } from "@e/webcomponents/dist/Menu.js";
//import ResizeHandler from "@e/webcomponents-base/dist/delegate/ResizeHandler.js";


/*import "@e/webcomponents-icons/dist/overflow.js";*/

const SIDE_NAVIGATION_POPOVER_HIDDEN_TEXT = "Navigation" ;
const SIDE_NAVIGATION_COLLAPSED_LIST_ARIA_ROLE_DESC =  "Navigation List Menu Bar" ;
//const SIDE_NAVIGATION_COLLAPSED_LIST_ITEMS_ARIA_ROLE_DESC =  "Navigation List Menu Item" ;
const SIDE_NAVIGATION_LIST_ARIA_ROLE_DESC =  "Navigation List Tree" ;
//const SIDE_NAVIGATION_LIST_ITEMS_ARIA_ROLE_DESC =  "Navigation List Tree Item" ;
const SIDE_NAVIGATION_OVERFLOW_ACCESSIBLE_NAME =  "More Items" ;
//const SIDE_NAVIGATION_GROUP_HEADER_DESC =  "Group Header" ;
const PAGE_UP_DOWN_SIZE = 10;

type SideNavigationPopoverContents = {
	item: SideNavigationItem,
	subItems: Array<SideNavigationSubItem>,
};

type SideNavigationSelectionChangeEventDetail = {
	item: SideNavigationItemBase,
};

type PopupSideNavigationItem = SideNavigationItem & { associatedItem: SideNavigationSelectableItemBase };

// used for the inner side navigation used in the SideNavigationPopoverTemplate
type NavigationMenuClickEventDetail = MenuItemClickEventDetail & {
	item: Pick<MenuItemClickEventDetail, "item"> & {
		associatedItem: SideNavigationSelectableItemBase,
	}
};


@customElement("e-side-navigation")
export default class SideNavigation extends EElement {
	static styles: CSSResultGroup = [css`
	:host(:not([hidden])) {
		display: inline-block;
		height: 100%;
		min-width: var(--_e-v2-3-1-rc-0_side_navigation_width);
		width: var(--_e-v2-3-1-rc-0_side_navigation_width);
		max-width: 100%;
		transition: width .3s, min-width .3s;
		border-radius: var(--_e-v2-3-1-rc-0_side_navigation_border_radius);
		box-shadow: var(--_e-v2-3-1-rc-0_side_navigation_box_shadow);
		font-family: "72override", var(--sapFontFamily);
		font-size: var(--sapFontSize);
		background: var(--sapList_Background)
	}

	:host([collapsed]) {
		min-width: var(--_e-v2-3-1-rc-0_side_navigation_collapsed_width);
		width: var(--_e-v2-3-1-rc-0_side_navigation_collapsed_width)
	}

	:host([is-touch-device]) {
		border-radius: var(--_e-v2-3-1-rc-0_side_navigation_phone_border_radius)
	}

	.e-sn-root {
		height: 100%;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		border-radius: inherit;
		border-inline-end: var(--_e-v2-3-1-rc-0_side_navigation_border_right)
	}

	.e-sn-spacer {
		margin: var(--_e-v2-3-1-rc-0_side_navigation_navigation_separator_margin);
		height: var(--_e-v2-3-1-rc-0_side_navigation_navigation_separator_height);
		min-height: var(--_e-v2-3-1-rc-0_side_navigation_navigation_separator_height);
		background-color: var(--_e-v2-3-1-rc-0_side_navigation_navigation_separator_background_color);
		border-radius: var(--_e-v2-3-1-rc-0_side_navigation_navigation_separator_radius)
	}

	.e-sn-collapsed .e-sn-spacer {
		margin: var(--_e-v2-3-1-rc-0_side_navigation_navigation_separator_margin_collapsed)
	}

	.e-sn-flexible {
		display: flex;
		flex-direction: column;
		flex: 1;
		min-height: 0;
		position: relative;
		box-sizing: border-box
	}

	.e-sn-fixed {
		position: relative
	}

	.e-sn-list {
		margin: 0;
		padding: var(--_e-v2-3-1-rc-0_side_navigation_padding);
		list-style: none;
		box-sizing: border-box;
		overflow: hidden auto
	}

	.e-sn-collapsed .e-sn-list {
		overflow: visible;
		display: flex;
		flex-direction: column
	}

	:host([in-popover]) .e-sn-list {
		padding: var(--_e-v2-3-1-rc-0_side_navigation_parent_popup_padding)
	}

	.e-sn-item-overflow {
		margin-top: auto
	}
	.e-side-navigation-popover {
		--_e-v2-3-1-rc-0_popover_box_shadow: var(--_e-v2-3-1-rc-0_side_navigation_popup_box_shadow)
	}

	.e-side-navigation-popover::part(content) {
		padding: 0
	}

	.e-hidden-text {
		position: absolute;
		clip: rect(1px, 1px, 1px, 1px);
		user-select: none;
		left: -1000px;
		top: -1000px;
		pointer-events: none;
		font-size: 0
	}`]

	@property({ type: Boolean })
	collapsed = false;

	@queryAssignedElements({ slot: "items" })
	items!: Array<SideNavigationItemBase>;

	@queryAssignedElements({ slot: "fixedItems" })
	fixedItems!: Array<SideNavigationItemBase>;

	@queryAssignedElements({ slot: "header" })
	header!: Array<HTMLElement>;

	@property({ type: Object })
	_popoverContents!: SideNavigationPopoverContents;

	@property({ type: Boolean })
	inPopover = false;

	@property({ type: Array })
	_menuPopoverItems: Array<SideNavigationSelectableItemBase> = [];

	_isOverflow = false;
	_flexibleItemNavigation: ItemNavigation;
	_fixedItemNavigation: ItemNavigation;

	@property({ type: Boolean })
	isTouchDevice = false;

	constructor() {
		super();

		this._flexibleItemNavigation = new ItemNavigation(this, {
			skipItemsSize: PAGE_UP_DOWN_SIZE, // PAGE_UP and PAGE_DOWN will skip trough 10 items
			navigationMode: "Vertical",
			getItemsCallback: () => this.getEnabledFlexibleItems(),
		});

		this._fixedItemNavigation = new ItemNavigation(this, {
			skipItemsSize: PAGE_UP_DOWN_SIZE, // PAGE_UP and PAGE_DOWN will skip trough 10 items
			navigationMode: "Vertical",
			getItemsCallback: () => this.getEnabledFixedItems(),
		});

		this._handleResizeBound = this.handleResize.bind(this);
		this._isOverflow = false;
	}

	_handleResizeBound: () => void;

	update() {
		if (!this.getDomRef()?.matches(":focus-within")) {
			let selectedItem = this._findSelectedItem(this.items as Array<SideNavigationItem | SideNavigationGroup>);
			if (selectedItem) {
				this._flexibleItemNavigation.setCurrentItem(selectedItem);
			}

			selectedItem = this._findSelectedItem(this.fixedItems as Array<SideNavigationItem | SideNavigationGroup>);
			if (selectedItem) {
				this._fixedItemNavigation.setCurrentItem(selectedItem);
			}
		}

		if (this.collapsed) {
			this.handleResize();
		}
	}

	connectedCallback() {
		super.disconnectedCallback()
		//ResizeHandler.register(this, this._handleResizeBound);

		this.isTouchDevice = isPhone() || (isTablet() && !isCombi());
		this._getAllItems(this.items as Array<SideNavigationItem | SideNavigationGroup>).concat(this._getAllItems(this.fixedItems as Array<SideNavigationItem | SideNavigationGroup>)).forEach(item => {
			item.sideNavCollapsed = this.collapsed;
			item.inPopover = this.inPopover;
			item.sideNavigation = this;
		});
	}

	disconnectedCallback() {
		super.disconnectedCallback()
		//ResizeHandler.deregister(this, this._handleResizeBound);
	}

	_onAfterPopoverOpen() {
		// as the tree/list inside the popover is never destroyed,
		// item navigation index should be managed, because items are
		// dynamically recreated and tabIndexes are not updated
		const tree = this.getPickerTree();
		const selectedItem = tree._findSelectedItem(tree.items as Array<SideNavigationItem | SideNavigationGroup>);
		if (selectedItem) {
			selectedItem.focus();
		} else {
			tree.items[0]?.focus();
		}
	}

	_onBeforePopoverOpen() {
		const popover = this.getPicker();
		(popover?.anchor as HTMLElement)?.classList.add("e-sn-item-active");
	}

	_onBeforePopoverClose() {
		const popover = this.getPicker();
		(popover?.anchor as HTMLElement)?.classList.remove("e-sn-item-active");
	}

	_onBeforeMenuOpen() {
		const popover = this.getOverflowPopover();
		(popover?.anchor as HTMLElement)?.classList.add("e-sn-item-active");
	}

	_onBeforeMenuClose() {
		const popover = this.getOverflowPopover();
		(popover?.anchor as HTMLElement)?.classList.remove("e-sn-item-active");
	}

	get accSideNavigationPopoverHiddenText() {
		return SIDE_NAVIGATION_POPOVER_HIDDEN_TEXT;
	}

	get ariaRoleDescNavigationList() {
		if (this.collapsed) {
			return SIDE_NAVIGATION_COLLAPSED_LIST_ARIA_ROLE_DESC;
		}

		return SIDE_NAVIGATION_LIST_ARIA_ROLE_DESC;
	}

	get overflowAccessibleName() {
		return SIDE_NAVIGATION_OVERFLOW_ACCESSIBLE_NAME;
	}

	handlePopupItemClick(e: KeyboardEvent | PointerEvent) {
		const associatedItem = (e.target as PopupSideNavigationItem).associatedItem;

		associatedItem.emit("click");
		if (associatedItem.selected) {
			this.closePicker();
			return;
		}

		this._selectItem(associatedItem);
		this.closePicker();

		this._popoverContents.item?.getDomRef()!.classList.add("e-sn-item-no-hover-effect");
	}

	handleOverflowItemClick(e: CustomEvent<NavigationMenuClickEventDetail>) {
		const associatedItem = e.detail?.item.associatedItem;

		associatedItem.emit("click");
		if (associatedItem.selected) {
			this.closeMenu();
			return;
		}

		this._selectItem(associatedItem);

		this.closeMenu();

		// When subitem is selected in collapsed mode parent element should be focused
		if (associatedItem.nodeName.toLowerCase() === "e-side-navigation-sub-item") {
			const parent = associatedItem.parentElement as SideNavigationItem;
			this.focusItem(parent);
			parent?.focus();
		} else {
			this.focusItem(associatedItem);
			associatedItem?.focus();
		}
	}

	getOverflowPopover() {
		return this.shadowRoot!.querySelector<ENavigationMenu>(".e-side-navigation-overflow-menu")!;
	}

	getPicker() {
		return this.shadowRoot!.querySelector<EPopup>("[e-responsive-popover]")!;
	}

	openPicker(opener: HTMLElement) {
		opener.classList.add("e-sn-item-active");

		const responsivePopover = this.getPicker();
		responsivePopover.anchor = opener;
		responsivePopover.active = true;
	}

	openOverflowMenu(opener: HTMLElement) {
		opener.classList.add("e-sn-item-active");

		const menu = this.getOverflowPopover();
		menu.anchor = opener;
		menu.active = true;
	}

	closePicker() {
		const responsivePopover = this.getPicker();
		responsivePopover.active = false;
	}

	closeMenu() {
		const menu = this.getOverflowPopover();
		menu.open = false;
	}

	getPickerTree() {
		const picker = this.getPicker();
		return picker.querySelector<SideNavigation>("[e-side-navigation]")!;
	}

	get hasHeader() {
		return !!this.header.length;
	}

	get showHeader() {
		return this.hasHeader && !this.collapsed;
	}

	get hasFixedItems() {
		return !!this.fixedItems.length;
	}

	get _rootRole() {
		return this.inPopover ? "none" : undefined;
	}

	get classes() {
		return {
			root: {
				"e-sn-collapsed": this.collapsed,
			},
		};
	}

	getEnabledFixedItems(): Array<ITabbable> {
		return this.getEnabledItems(this.fixedItems as Array<SideNavigationItem | SideNavigationGroup>);
	}

	getEnabledFlexibleItems(): Array<ITabbable> {
		const items = this.getEnabledItems(this.items as Array<SideNavigationItem | SideNavigationGroup>);

		if (this._overflowItem) {
			items.push(this._overflowItem);
		}

		return items;
	}

	getEnabledItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<ITabbable> {
		const result = new Array<ITabbable>();

		this._getFocusableItems(items).forEach(item => {
			if (item.classList.contains("e-sn-item-hidden")) {
				return;
			}

			if (!item.disabled) {
				result.push(item);
			}
		});

		return result;
	}

	focusItem(item: SideNavigationItemBase) {
		if (item.isFixedItem) {
			this._fixedItemNavigation.setCurrentItem(item);
		} else {
			this._flexibleItemNavigation.setCurrentItem(item);
		}
	}

	handleResize() {
		this._updateOverflowItems();
	}

	_updateOverflowItems() {
		const domRef = this.getDomRef();
		if (!this.collapsed || !domRef) {
			return null;
		}

		const overflowItem = this._overflowItem!;
		const flexibleContentDomRef: HTMLElement = domRef.querySelector(".e-sn-flexible")!;
		if (!overflowItem) {
			return null;
		}

		overflowItem.classList.add("e-sn-item-hidden");

		const overflowItems = this.overflowItems;

		let itemsHeight = overflowItems.reduce<number>((sum, itemRef) => {
			itemRef.classList.remove("e-sn-item-hidden");
			return sum + itemRef.offsetHeight;
		}, 0);

		const { paddingTop, paddingBottom } = window.getComputedStyle(flexibleContentDomRef);
		const listHeight = flexibleContentDomRef?.offsetHeight - parseInt(paddingTop) - parseInt(paddingBottom);

		if (itemsHeight <= listHeight) {
			return;
		}

		overflowItem.classList.remove("e-sn-item-hidden");

		itemsHeight = overflowItem.offsetHeight;

		const selectedItem = overflowItems.find(item => {
			return isInstanceOfSideNavigationSelectableItemBase(item) && item._selected;
		});

		if (selectedItem && isInstanceOfSideNavigationItemBase(selectedItem)) {
			const selectedItemDomRef = selectedItem.getDomRef();
			const { marginTop, marginBottom } = window.getComputedStyle(selectedItemDomRef!);

			itemsHeight += selectedItemDomRef!.offsetHeight + parseFloat(marginTop) + parseFloat(marginBottom);
		}

		overflowItems.forEach(item => {
			if (item === selectedItem) {
				return;
			}

			let itemDomRef;

			if (isInstanceOfSideNavigationItemBase(item)) {
				itemDomRef = item.getDomRef()!;
			} else {
				itemDomRef = item;
			}

			const { marginTop, marginBottom } = window.getComputedStyle(itemDomRef);
			itemsHeight += itemDomRef.offsetHeight + parseFloat(marginTop) + parseFloat(marginBottom);

			if (itemsHeight > listHeight) {
				item.classList.add("e-sn-item-hidden");
			}
		});

		this._flexibleItemNavigation._init();
	}

	_findFocusedItem(items: Array<SideNavigationItem | SideNavigationGroup>): SideNavigationItemBase | undefined {
		return this._getFocusableItems(items).find(item => item.forcedTabIndex === "0");
	}

	_getSelectableItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<SideNavigationSelectableItemBase> {
		return items.reduce((result, item) => {
			return result.concat(item.selectableItems);
		}, new Array<SideNavigationSelectableItemBase>());
	}

	_getFocusableItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<SideNavigationItemBase> {
		return items.reduce((result, item) => {
			return result.concat(item.focusableItems);
		}, new Array<SideNavigationItemBase>());
	}

	_getAllItems(items: Array<SideNavigationItem | SideNavigationGroup>): Array<SideNavigationItemBase> {
		return items.reduce((result, item) => {
			return result.concat(item.allItems);
		}, new Array<SideNavigationItemBase>());
	}

	_findSelectedItem(items: Array<SideNavigationItem | SideNavigationGroup>): SideNavigationSelectableItemBase | undefined {
		return this._getSelectableItems(items).find(item => item._selected);
	}

	get overflowItems(): Array<HTMLElement> {
		return (this.items as Array<SideNavigationItem | SideNavigationGroup>).reduce((result, item) => {
			return result.concat(item.overflowItems);
		}, new Array<HTMLElement>());
	}

	_handleItemClick(e: KeyboardEvent | PointerEvent, item: SideNavigationSelectableItemBase) {
		if (item.selected && !this.collapsed) {
			item.emit("click");
			return;
		}

		if (this.collapsed && isInstanceOfSideNavigationItem(item) && item.items.length) {
			e.preventDefault();
			this._isOverflow = false;

			this._popoverContents = {
				item,
				subItems: item.items,
			};

			this.openPicker(item.getFocusDomRef() as HTMLElement);
		} else {
			item.emit("click");

			if (!item.selected) {
				this._selectItem(item);
			}
		}
	}

	_handleOverflowClick() {
		this._isOverflow = true;
		this._menuPopoverItems = this._getOverflowItems();

		this.openOverflowMenu(this._overflowItem!.getFocusDomRef() as HTMLElement);
	}

	_getOverflowItems(): Array<SideNavigationSelectableItemBase> {
		const overflowClass = "e-sn-item-hidden";
		const result: Array<SideNavigationSelectableItemBase> = [];

		this.overflowItems.forEach(item => {
			if (isInstanceOfSideNavigationSelectableItemBase(item)
				&& item.classList.contains(overflowClass)) {
				result.push(item);
			}
		});

		return result;
	}

	_selectItem(item: SideNavigationSelectableItemBase) {
		if (item.disabled) {
			return;
		}

		//if (!this.fireEvent<SideNavigationSelectionChangeEventDetail>("selection-change", { item }, true)) {
		//	return;
		//}

		let items = this._getSelectableItems(this.items as Array<SideNavigationItem | SideNavigationGroup>);
		items = items.concat(this._getSelectableItems(this.fixedItems as Array<SideNavigationItem | SideNavigationGroup>));

		items.forEach(current => {
			current.selected = false;
		});

		item.selected = true;
	}

	get _overflowItem() {
		const overflowItem = this.shadowRoot!.querySelector<SideNavigationItem>(".e-sn-item-overflow");
		if (overflowItem) {
			overflowItem.sideNavigation = this;
		}

		return overflowItem;
	}

	get isOverflow() {
		return this._isOverflow;
	}

	_onkeydownOverflow(e: KeyboardEvent) {
		if (isSpace(e)) {
			e.preventDefault();
		}

		if (isEnter(e)) {
			this._handleOverflowClick();
		}
	}

	_onkeyupOverflow(e: KeyboardEvent) {
		if (isSpace(e)) {
			this._handleOverflowClick();
		}
	}

	render() {
		return html`
			<nav class="e-sn-root ${classMap(this.classes.root)}" 
				 role="${ifDefined(this._rootRole)}">
				 ${this.showHeader ? this.block1() : undefined}
				 ${this.collapsed ? this.block2() : this.block3()}
				 ${this.hasFixedItems ? this.block4() : undefined}
			</nav>
			<e-navigation-menu id="${ifDefined(this._id)}-side-navigation-overflow-menu" 
							   @e-before-open="${ifDefined(this._onBeforeMenuOpen)}" 
							   @e-before-close="${ifDefined(this._onBeforeMenuClose)}" 
							   @e-item-click="${ifDefined(this.handleOverflowItemClick)}" 
							   class="e-side-navigation-popover e-side-navigation-overflow-menu">
				${repeat(this._menuPopoverItems, (item, index) => item._id || index, (item, index) => this.block7(item, index))}
			</e-navigation-menu>
			<e-responsive-popover vertical-align="Top"
								  class="e-side-navigation-popover"
								  accessible-name-ref="${ifDefined(this._id)}-sideNavigationPopoverText" 
								  @e-open="${ifDefined(this._onAfterPopoverOpen)}" 
								  @e-before-open="${ifDefined(this._onBeforePopoverOpen)}" 
								  @e-before-close="${ifDefined(this._onBeforePopoverClose)}">
				${this._popoverContents ? this.block9() : undefined}
			</e-responsive-popover>`;
	}

	block1() {
		return html`<slot name="header"></slot>`;
	}

	block2() {
		return html`
			<div role="menubar" 
		         class="e-sn-list e-sn-flexible" 
			     aria-orientation="vertical"
				 aria-roledescription="${ifDefined(this.ariaRoleDescNavigationList)}">
				<slot></slot>
				<e-side-navigation-item is-overflow
										  id="${ifDefined(this._id)}-sn-overflow-item" 
										  text="${ifDefined(this.overflowAccessibleName)}" 
										  @click="${this._handleOverflowClick}" 
										  class="e-sn-item-overflow"
										  side-nav-collapsed 
										  icon="overflow">
				</e-side-navigation-item>
			</div>`;
	}

	block3() {
		return html`
			<ul role="tree" 
				class="e-sn-list e-sn-flexible"
				aria-roledescription="${ifDefined(this.ariaRoleDescNavigationList)}">
				<slot></slot>
			</ul>`;
	}

	block4() {
		return html`
			<div role="separator" class="e-sn-spacer"></div>
			${this.collapsed ? this.block5() : this.block6()}`;
	}

	block5() {
		return html`
			<div role="menubar" 
				 class="e-sn-list e-sn-fixed"
				 aria-orientation="vertical"
				 aria-roledescription="${ifDefined(this.ariaRoleDescNavigationList)}">
				<slot name="fixedItems"></slot>
			</div>`;
	}

	block6() {
		return html`
			<ul role="tree" 
				class="e-sn-list e-sn-fixed" 
				aria-roledescription="${ifDefined(this.ariaRoleDescNavigationList)}">
				<slot name="fixedItems"></slot>
			</ul>`;
	}

	block7(item: SideNavigationSelectableItemBase, index: number) {
		const items = (item as SideNavigationItem).items;
		return html`
			<e-navigation-menu-item text="${ifDefined(item.text)}" 
									  icon="${ifDefined(item.icon)}" 
									  ?disabled="${item.disabled}" 
									  expanded="true"
									  href="${ifDefined(item.href)}" 
									  target="${ifDefined(item.target)}" 
									  title="${ifDefined(item.title)}" 
									  .associatedItem="${ifDefined(item)}">
				${repeat(items, (item, index) => item._id || index, (item, index) => this.block8(item, index))}
			</e-navigation-menu-item>`;
	}

	block8(item: SideNavigationSelectableItemBase, index: number) {
		return html`
			<e-navigation-menu-item text="${ifDefined(item.text)}" 
									  icon="${ifDefined(item.icon)}" 
									  ?disabled="${item.disabled}" 
									  .associatedItem="${ifDefined(item)}" 
									  expanded="true" href="${ifDefined(item.href)}" 
									  target="${ifDefined(item.target)}" 
									  title="${ifDefined(item.title)}">
			</e-navigation-menu-item>`;
	}

	block9() {
		return html`
			<span id="${ifDefined(this._id)}-sideNavigationPopoverText" class="e-hidden-text">
				${ifDefined(this.accSideNavigationPopoverHiddenText)}
			</span>
			<e-side-navigation in-popover class="e-side-navigation-in-popover">
				<e-side-navigation-item text="${ifDefined(this._popoverContents.item.text)}" 
										  tooltip="${ifDefined(this._popoverContents.item._tooltip)}" 
										  href="${ifDefined(this._popoverContents.item._href)}" 
										  target="${ifDefined(this._popoverContents.item._target)}" 
										  ?disabled="${this._popoverContents.item.disabled}" 
										  expanded="true" 
										  _fixed="true"
										  ?selected="${this._popoverContents.item.selected}" 
										  @e-click="${ifDefined(this.handlePopupItemClick)}" 
										  .associatedItem="${ifDefined(this._popoverContents.item)}">
					${repeat(this._popoverContents.subItems, (item, index) => item._id || index, (item, index) => this.block10(item, index))}
				</e-side-navigation-item>
			</e-side-navigation>`;
	}

	block10(item: SideNavigationSubItem, index: number) {
		return html`
			<e-side-navigation-sub-item text="${ifDefined(item.text)}" 
										  tooltip="${ifDefined(item._tooltip)}" 
										  href="${ifDefined(item._href)}" 
										  target="${ifDefined(item._target)}" 
										  ?disabled="${item.disabled}" 
										  ?selected="${item.selected}" 
										  @e-click="${ifDefined(this.handlePopupItemClick)}" 
										  .associatedItem="${ifDefined(item)}">
			</e-side-navigation-sub-item>`;
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'e-side-navigation': SideNavigation
	}
}

export type {
	SideNavigationSelectionChangeEventDetail,
};
