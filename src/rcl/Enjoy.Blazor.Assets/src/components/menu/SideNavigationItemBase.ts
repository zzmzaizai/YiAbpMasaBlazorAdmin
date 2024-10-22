import { property } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'
import { isDesktop } from "../../utilities/device.js";
import type SideNavigation from "./SideNavigation.js";

class SideNavigationItemBase extends EElement {
	@property()
	text?: string;

	@property({ type: Boolean })
	disabled = false;

	@property()
	tooltip?: string;

	@property({ attribute: false })
	forcedTabIndex?: string

	@property({ type: Boolean })
	sideNavCollapsed = false;

	@property({ type: Boolean })
	inPopover = false;

	_sideNavigation!: SideNavigation;

	async connectedCallback() {
		super.connectedCallback();

		if (isDesktop()) {
			this.setAttribute("desktop", "");
		}
	}

	get _tooltip() {
		return this.tooltip || undefined;
	}

	get classesArray() {
		const classes = [];

		if (this.disabled) {
			classes.push("e-sn-item-disabled");
		}

		return classes;
	}

	get _classes() {
		return this.classesArray.join(" ");
	}

	get effectiveTabIndex() {
		if (this.disabled) {
			return undefined;
		}

		return this.forcedTabIndex;
	}

	get sideNavigation() {
		return this._sideNavigation;
	}

	set sideNavigation(sideNavigation) {
		this._sideNavigation = sideNavigation;
	}

	get isFixedItem() {
		let element : HTMLElement = this; // eslint-disable-line
		let parentElement = element.parentElement;

		while (parentElement) {
			if (parentElement.hasAttribute("e-side-navigation")) {
				break;
			}

			element = parentElement;
			parentElement = element.parentElement;
		}

		return element?.slot === "fixedItems";
	}

	get isSideNavigationItemBase() {
		return true;
	}
}

const isInstanceOfSideNavigationItemBase = (object: any): object is SideNavigationItemBase => {
	return "isSideNavigationItemBase" in object;
};

export default SideNavigationItemBase;
export { isInstanceOfSideNavigationItemBase };
