import EElement from '../../internal/EElement.js'
import { CSSResultGroup, html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { customElement, property, queryAssignedElements } from 'lit/decorators.js';
import { ifDefined } from "lit-html/directives/if-defined.js";
import { repeat } from "lit-html/directives/repeat.js"
import { isLeft, isRight, isEnter, } from "../../utilities/keys.js";
import { isPhone, isDesktop } from "../../utilities/device.js";
import type { Timeout } from "@ui5/webcomponents-base/dist/types.js";
import DOMReferenceConverter from "@ui5/webcomponents-base/dist/converters/DOMReference.js";
import ResponsivePopover from "./ResponsivePopover.js";
import Button from "./Button.js";
import List from "./List.js";
import BusyIndicator from "./BusyIndicator.js";
import MenuItem from "./MenuItem.js";
import MenuSeparator from "./MenuSeparator.js";


import menuTemplate from "./generated/templates/MenuTemplate.lit.js";
// Styles
import menuCss from "./generated/themes/Menu.css.js";

const MENU_BACK_BUTTON_ARIA_LABEL = "Back" ;
const MENU_CLOSE_BUTTON_ARIA_LABEL = "Decline" ;
const MENU_POPOVER_ACCESSIBLE_NAME = "Select an option from the menu" ;
const MENU_OPEN_DELAY = 300;

interface IMenuItem extends EElement {
	isSeparator: boolean;
}

@customElement("ui5-menu")
export default class Menu extends EElement {

	@property()
	headerText?: string;

	@property({ type: Boolean })
	open = false;

	@property({ type: Boolean })
	loading = false;

	@property({ type: Number })
	loadingDelay = 1000;

	@property({ converter: DOMReferenceConverter })
	opener?: HTMLElement | string;

	@queryAssignedElements()
	items!: Array<IMenuItem>;

	_timeout?: Timeout;

	get isRtl() {
		return this.dir === "rtl";
	}

	get labelClose() {
		return MENU_CLOSE_BUTTON_ARIA_LABEL;
	}

	get isPhone() {
		return isPhone();
	}

	get _popover() {
		return this.shadowRoot!.querySelector<ResponsivePopover>("[ui5-responsive-popover]")!;
	}

	get _menuItems() {
		return this.items.filter((item): item is MenuItem => !item.isSeparator);
	}

	get acessibleNameText() {
		return MENU_POPOVER_ACCESSIBLE_NAME;
	}

	onBeforeRendering() {
		const siblingsWithIcon = this._menuItems.some(menuItem => !!menuItem.icon);

		this._menuItems.forEach(item => {
			item._siblingsWithIcon = siblingsWithIcon;
		});
	}

	_close() {
		this.open = false;
	}

	_openItemSubMenu(item: MenuItem) {
		clearTimeout(this._timeout);

		if (!item._popover || item._popover.open) {
			return;
		}

		item._popover.opener = item;
		item._popover.open = true;
		item.selected = true;
	}

	_closeItemSubMenu(item: MenuItem) {
		if (item && item._popover) {
			const openedSibling = item._menuItems.find(menuItem => menuItem._popover && menuItem._popover.open);
			if (openedSibling) {
				this._closeItemSubMenu(openedSibling);
			}

			item._popover.open = false;
			item.selected = false;
		}
	}

	_itemMouseOver(e: MouseEvent) {
		if (isDesktop()) {
			// respect mouseover only on desktop
			const item = e.target as MenuItem;

			if (item.hasAttribute("ui5-menu-item")) {
				item.focus();

				// Opens submenu with 300ms delay
				this._startOpenTimeout(item);
			}
		}
	}

	_startOpenTimeout(item: MenuItem) {
		clearTimeout(this._timeout);

		this._timeout = setTimeout(() => {
			const opener = item.parentElement as MenuItem | Menu;
			const openedSibling = opener && opener._menuItems.find(menuItem => menuItem._popover && menuItem._popover.open);
			if (openedSibling) {
				this._closeItemSubMenu(openedSibling);
			}

			this._openItemSubMenu(item);
		}, MENU_OPEN_DELAY);
	}

	_itemClick(e: CustomEvent<ListItemClickEventDetail>) {
		const item = e.detail.item as MenuItem;

		if (item._popover) {
			this._openItemSubMenu(item);
		}
	}

	_itemKeyDown(e: KeyboardEvent) {
		if (!isLeft(e) && !isRight(e)) {
			return;
		}

		const shouldCloseMenu = this.isRtl ? isRight(e) : isLeft(e);
		const shouldOpenMenu = this.isRtl ? isLeft(e) : isRight(e);
		const item = e.target as MenuItem;
		const parentElement = item.parentElement as MenuItem;

		if (isEnter(e)) {
			e.preventDefault();
		}
		if (shouldOpenMenu) {
			this._openItemSubMenu(item);
		} else if (shouldCloseMenu && parentElement.hasAttribute("ui5-menu-item") && parentElement._popover) {
			parentElement._popover.open = false;
			parentElement.selected = false;
			(parentElement._popover.opener as HTMLElement)?.focus();
		}
	}

	_beforePopoverOpen(e: CustomEvent) {
		this.open = false;
		e.preventDefault();
	}

	_afterPopoverOpen() {
		this._menuItems[0]?.focus();
	}

	_beforePopoverClose(e: CustomEvent<ResponsivePopoverBeforeCloseEventDetail>) {
		this.open = true;
		e.preventDefault();
	}

	_afterPopoverClose() {
		this.open = false;
	}
}

export type {
	IMenuItem,
};
