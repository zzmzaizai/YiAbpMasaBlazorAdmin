import { property } from 'lit/decorators.js'
import { isSpace, isEnter } from "../../utilities/keys.js";
import SideNavigationItemBase from "./SideNavigationItemBase.js";

class SideNavigationSelectableItemBase extends SideNavigationItemBase {
	@property()
	icon?: string;

	@property({ type: Boolean })
	selected = false;

	@property()
	href?: string;

	@property()
	target?: string;

	@property({ type: Boolean })
	isOverflow = false;

	get ariaRole() {
		if (this.sideNavCollapsed) {
			return this.isOverflow ? "menuitem" : "menuitemradio";
		}

		return "treeitem";
	}

	get _href() {
		return (!this.disabled && this.href) ? this.href : undefined;
	}

	get _target() {
		return (!this.disabled && this.target) ? this.target : undefined;
	}

	get isExternalLink() {
		return this.href && this.target === "_blank";
	}

	get _selected() {
		return this.selected;
	}

	get classesArray() {
		const classes = [];

		if (this.disabled) {
			classes.push("e-sn-item-disabled");
		}

		if (this._selected) {
			classes.push("e-sn-item-selected");
		}

		return classes;
	}

	get _classes() {
		return this.classesArray.join(" ");
	}

	get _ariaCurrent() {
		if (!this.selected) {
			return undefined;
		}

		return "page";
	}

	_onkeydown(e: KeyboardEvent) {
		if (isSpace(e)) {
			e.preventDefault();
		}

		if (isEnter(e)) {
			this._activate(e);
		}
	}

	_onkeyup(e: KeyboardEvent) {
		if (isSpace(e)) {
			this._activate(e);
		}
	}

	_onclick(e: PointerEvent) {
		this._activate(e);
	}

	_onfocusin(e: FocusEvent) {
		e.stopPropagation();

		this.sideNavigation?.focusItem(this);
	}

	_activate(e: KeyboardEvent | PointerEvent) {
		e.stopPropagation();

		if (this.isOverflow) {
			this.emit('click');
		} else {
			this.sideNavigation?._handleItemClick(e, this);
		}
	}

	get isSideNavigationSelectableItemBase() {
		return true;
	}
}

const isInstanceOfSideNavigationSelectableItemBase = (object: any): object is SideNavigationSelectableItemBase => {
	return "isSideNavigationSelectableItemBase" in object;
};

export default SideNavigationSelectableItemBase;
export { isInstanceOfSideNavigationSelectableItemBase };
