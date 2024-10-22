import { CSSResultGroup, html, css } from 'lit';
import { customElement, property, queryAssignedElements } from 'lit/decorators.js';
import { ifDefined } from "lit-html/directives/if-defined.js";
import { isLeft, isRight } from "../../utilities/keys.js";

//import "@e/webcomponents-icons/dist/navigation-right-arrow.js";
//import "@e/webcomponents-icons/dist/navigation-down-arrow.js";

import SideNavigationItemBase from "./SideNavigationItemBase.js";
import type SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
import type SideNavigationItem from "./SideNavigationItem.js";

@customElement("e-side-navigation-group")
export default class SideNavigationGroup extends SideNavigationItemBase {
	static styles: CSSResultGroup = [css`
    .e-sn-item-ul {
        margin: 0;
        padding: 0;
        list-style: none
    }

    .e-sn-item {
        display: flex;
        align-items: center;
        width: 100%;
        box-sizing: border-box;
        text-decoration: none;
        position: relative;
        height: var(--_e-v2-3-1-rc-0_side_navigation_item_height);
        min-height: var(--_e-v2-3-1-rc-0_side_navigation_item_height);
        cursor: pointer;
        color: inherit;
        background-color: var(--sapList_Background);
        border-radius: var(--_e-v2-3-1-rc-0_side_navigation_item_border_radius);
        transition: var(--_e-v2-3-1-rc-0_side_navigation_item_transition);
        margin-block-end: var(--_e-v2-3-1-rc-0_side_navigation_item_bottom_margin)
    }

    :host(.e-sn-item-hidden[side-nav-collapsed]),
    :host([side-nav-collapsed]) .e-sn-item-hidden {
        display: none
    }

    .e-sn-item:focus {
        outline: none
    }

    :host([desktop]) .e-sn-item:focus:after,
    .e-sn-item:focus-visible:after {
        border: var(--sapContent_FocusWidth) var(--sapContent_FocusStyle) var(--sapContent_FocusColor);
        position: absolute;
        content: "";
        inset: var(--_e-v2-3-1-rc-0_side_navigation_item_focus_border_offset);
        z-index: 2;
        pointer-events: none;
        border-radius: var(--_e-v2-3-1-rc-0_side_navigation_item_focus_border_radius)
    }

    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:focus:before {
        border: var(--_e-v2-3-1-rc-0_side_navigation_selected_and_focused_border_style_color)
    }

    .e-sn-item.e-sn-item-group:before,
    .e-sn-item.e-sn-item-level1:before {
        border: var(--_e-v2-3-1-rc-0_side_navigation_group_border_style_color);
        border-width: var(--_e-v2-3-1-rc-0_side_navigation_group_border_width)
    }

    .e-sn-item-group[aria-expanded=true]:before,
    .e-sn-item-level1[aria-expanded=true]:before {
        border-width: var(--_e-v2-3-1-rc-0_side_navigation_group_expanded_border_width)
    }

    .e-sn-item:before {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none
    }

    .e-sn-item.e-sn-item-disabled {
        opacity: var(--sapContent_DisabledOpacity);
        cursor: default
    }

    .e-sn-item:not(.e-sn-item-disabled):hover {
        background: var(--sapList_Hover_Background)
    }

    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected {
        background: var(--sapList_SelectionBackgroundColor)
    }

    .e-sn-item:not(.e-sn-item-disabled):active .e-sn-item-text,
    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-active .e-sn-item-text {
        color: var(--sapList_Active_TextColor)
    }

    .e-sn-item:not(.e-sn-item-disabled):active [e-icon],
    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-active [e-icon] {
        color: var(--sapList_Active_TextColor)
    }

    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:hover {
        background: var(--sapList_Hover_SelectionBackground)
    }

    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:active,
    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected.e-sn-item-active,
    .e-sn-item:not(.e-sn-item-disabled):active,
    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-active,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:active,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected.e-sn-item-active {
        background: var(--sapList_Active_Background)
    }

    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected {
        background: var(--_e-v2-3-1-rc-0_side_navigation_collapsed_selected_item_background)
    }

    .e-sn-item:before {
        border: var(--_e-v2-3-1-rc-0_side_navigation_item_border_style_color);
        border-width: var(--_e-v2-3-1-rc-0_side_navigation_item_border_width)
    }

    :host([side-nav-collapsed]) .e-sn-item:before {
        border-width: var(--_e-v2-3-1-rc-0_side_navigation_item_border_width)
    }

    .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:before {
        border: var(--_e-v2-3-1-rc-0_side_navigation_selected_border_style_color);
        border-width: var(--_e-v2-3-1-rc-0_side_navigation_selected_border_width)
    }

    .e-sn-item:not(.e-sn-item-disabled):not(.e-sn-item-selected):hover:before {
        border: var(--_e-v2-3-1-rc-0_side_navigation_hover_border_style_color);
        border-width: var(--_e-v2-3-1-rc-0_side_navigation_hover_border_width)
    }

    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:before {
        border-radius: var(--_e-v2-3-1-rc-0_side_navigation_item_border_radius)
    }

    :host([in-popover]:last-of-type) .e-sn-item:not(:hover):not(:active):before {
        border: var(--_e-v2-3-1-rc-0_side_navigation_last_item_border_style)
    }

    .e-sn-item-icon {
        color: var(--_e-v2-3-1-rc-0_side_navigation_icon_color);
        height: var(--_e-v2-3-1-rc-0_side_navigation_icon_font_size);
        min-width: var(--_e-v2-3-1-rc-0_side_navigation_group_icon_width)
    }

    .e-sn-item-toggle-icon,
    .e-sn-item-external-link-icon {
        color: var(--_e-v2-3-1-rc-0_side_navigation_expand_icon_color);
        min-width: 2rem;
        height: .875rem
    }

    .e-sn-item-external-link-icon {
        color: var(--_e-v2-3-1-rc-0_side_navigation_external_link_icon_color)
    }

    .e-sn-item-fixed .e-sn-item-toggle-icon,
    .e-sn-item-fixed .e-sn-item-external-link-icon {
        display: none
    }

    :host([side-nav-collapsed]) .e-sn-item {
        justify-content: center
    }

    :host([side-nav-collapsed]) .e-sn-item-icon {
        padding: var(--_e-v2-3-1-rc-0_side_navigation_item_collapsed_icon_padding)
    }

    :host([side-nav-collapsed]) .e-sn-item-text {
        display: none
    }

    :host([side-nav-collapsed]) .e-sn-item-toggle-icon,
    :host([side-nav-collapsed]) .e-sn-item-external-link-icon {
        display: none
    }

    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus {
        width: var(--_e-v2-3-1-rc-0_side_navigation_item_collapsed_hover_focus_width);
        box-shadow: var(--_e-v2-3-1-rc-0_side_navigation_box_shadow);
        z-index: 1
    }

    :host([side-nav-collapsed]) .e-sn-item.e-sn-item-selected:hover,
    :host([side-nav-collapsed]) .e-sn-item.e-sn-item-selected:focus {
        background: var(--sapList_SelectionBackgroundColor)
    }

    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover:not(.e-sn-item-with-expander),
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus:not(.e-sn-item-with-expander) {
        padding-inline-end: var(--_e-v2-3-1-rc-0_side_navigation_item_collapsed_hover_focus_padding_right)
    }

    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-text,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-text,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-toggle-icon,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-external-link-icon,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-toggle-icon,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-external-link-icon {
        display: var(--_e-v2-3-1-rc-0_side_navigation_item_collapsed_hover_focus_display)
    }

    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-toggle-icon,
    :host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-toggle-icon {
        display: var(--_e-v2-3-1-rc-0_side_navigation_item_collapsed_hover_focus_display)
    }

    .e-sn-item[aria-expanded=false]+.e-sn-item-ul {
        display: none
    }

    .e-sn-item-text {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap
    }

    .e-sn-item-with-expander .e-sn-item-icon:after {
        display: var(--_e-v2-3-1-rc-0_side_navigation_triangle_display);
        content: "";
        width: 0;
        height: 0;
        border-left: .375rem solid transparent;
        border-bottom: .375rem solid var(--_e-v2-3-1-rc-0_side_navigation_triangle_color);
        position: absolute;
        right: .1875rem;
        bottom: .125rem
    }

    .e-sn-item-selection-icon {
        display: none;
        height: .5rem;
        width: .5rem;
        margin-inline: .5rem;
        color: var(--sapList_SelectionBorderColor)
    }

    .e-sn-item[aria-expanded] .e-sn-item-selection-icon {
        margin-inline: .5rem 0
    }

    .e-sn-item-selected .e-sn-item-selection-icon {
        display: var(--_e-v2-3-1-rc-0_side_navigation_selection_indicator_display)
    }

    :host([in-popover]) .e-sn-item {
        padding: var(--_e-v2-3-1-rc-0_side_navigation_popup_item_padding);
        width: auto
    }

    .e-sn-item-separator {
        min-height: .75rem
    }

    :host {
        font-size: var(--sapFontSmallSize);
        font-family: var(--sapFontSemiboldFamily);
        color: var(--sapContent_LabelColor)
    }

    .e-sn-item.e-sn-item-group {
        height: 2rem;
        min-height: 2rem;
        padding-inline-start: .5rem;
        gap: .4375rem
    }

    .e-sn-item.e-sn-item-group .e-sn-item-toggle-icon {
        display: none
    }

    .e-sn-item.e-sn-item-group:hover .e-sn-item-toggle-icon,
    .e-sn-item.e-sn-item-group:focus .e-sn-item-toggle-icon {
        display: block
    }

    :host(:first-child) .e-sn-item-separator:first-child,
    :host(:last-child) .e-sn-item-separator:last-child,
    .e-sn-item-group-below-group.e-sn-item-separator,
    .e-sn-item-group-below-group .e-sn-item-separator:first-child {
        display: none
    }`]

	@property({ type: Boolean })
	expanded = false;

	@queryAssignedElements()
	items!: Array<SideNavigationItem>;
	get overflowItems() : Array<HTMLElement> {
		const separator1 = this.shadowRoot!.querySelector(".e-sn-item-separator:first-child") as HTMLElement;
		const separator2 = this.shadowRoot!.querySelector(".e-sn-item-separator:last-child") as HTMLElement;

		const overflowItems = this.items.reduce((result, item) => {
			return result.concat(item.overflowItems);
		}, new Array<HTMLElement>());

		return [separator1, ...overflowItems, separator2];
	}

	get selectableItems() : Array<SideNavigationSelectableItemBase> {
		return this.items.reduce((result, item) => {
			return result.concat(item.selectableItems);
		}, new Array<SideNavigationSelectableItemBase>());
	}

	get focusableItems() : Array<SideNavigationItemBase> {
		if (this.sideNavCollapsed) {
			return this.items;
		}

		if (this.expanded) {
			return this.items.reduce((result, item) => {
				return result.concat(item.focusableItems);
			}, new Array<SideNavigationItemBase>(this));
		}

		return [this];
	}

	get allItems() : Array<SideNavigationItemBase> {
		return this.items.reduce((result, item) => {
			return result.concat(item.allItems);
		}, new Array<SideNavigationItemBase>(this));
	}

	get _groupId() {
		if (!this.items.length) {
			return undefined;
		}

		return `${this._id}-group`;
	}

	get _expanded() {
		if (!this.items.length) {
			return undefined;
		}

		return this.expanded;
	}

	get _toggleIconName() {
		return this.expanded ? "navigation-down-arrow" : "navigation-right-arrow";
	}

	get belowGroupClassName() {
		if (isInstanceOfSideNavigationGroup(this.previousElementSibling)) {
			return "e-sn-item-group-below-group";
		}

		return "";
	}

	get accDescription() {
		return "Group Header";
	}

	_onkeydown = (e: KeyboardEvent) => {
		if (isLeft(e)) {
			this.expanded = false;
			return;
		}

		if (isRight(e)) {
			this.expanded = true;
		}
	}

	_onclick = () => {
		this._toggle();
	}

	_onfocusin = (e: FocusEvent) => {
		e.stopPropagation();

		this.sideNavigation?.focusItem(this);
	}

	_toggle() {
		this.expanded = !this.expanded;
	}

	get isSideNavigationGroup() {
		return true;
    }

    render() {
        return this.sideNavCollapsed
            ? html`<div class="e-sn-item-separator ${ifDefined(this.belowGroupClassName)}"></div>
                   <slot></slot>
                   <div class="e-sn-item-separator"></div>`
            : html`<li id="${ifDefined(this._id)}" 
                        class="e-sn-list-li
                        ${ifDefined(this.belowGroupClassName)}" 
                        role="none">
                        <div class="e-sn-item-separator"></div>
                        <div class="e-sn-item
                             e-sn-item-group
                             ${ifDefined(this._classes)}" 
                             role="treeitem"
                             data-sap-focus-ref
                             @keydown="${this._onkeydown}" 
                             @click="${this._onclick}" 
                             @focusin="${this._onfocusin}" 
                             tabindex="${ifDefined(this.effectiveTabIndex)}" 
                             aria-expanded="${ifDefined(this._expanded)}" 
                             aria-description="${ifDefined(this.accDescription)}" 
                             title="${ifDefined(this._tooltip)}" 
                             aria-owns="${ifDefined(this._groupId)}">
                             <div class="e-sn-item-text">${ifDefined(this.text)}</div>
                             ${this.items.length ? html`<e-icon class="e-sn-item-toggle-icon" name="${ifDefined(this._toggleIconName)}"></e-icon>` : undefined}</div>
                             ${this.items.length ? html`<ul id="${ifDefined(this._groupId)}" class="e-sn-item-ul" role="group"><slot></slot></ul>` : undefined}
                             <div class="e-sn-item-separator"></div>
                    </li>`;
    }
}

declare global {
	interface HTMLElementTagNameMap {
		'e-side-navigation-group': SideNavigationGroup
	}
}

const isInstanceOfSideNavigationGroup = (object: any): object is SideNavigationGroup => {
	return "isSideNavigationGroup" in object;
};

export { isInstanceOfSideNavigationGroup };
