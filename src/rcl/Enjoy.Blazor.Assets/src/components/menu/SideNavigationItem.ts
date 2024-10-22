import { CSSResultGroup, html, css } from 'lit';
import { customElement, property, queryAssignedElements } from 'lit/decorators.js';
import { ifDefined } from "lit-html/directives/if-defined.js";
import { isLeft, isRight } from "../../utilities/keys.js";

//import "@e/webcomponents-icons/dist/navigation-right-arrow.js";
//import "@e/webcomponents-icons/dist/navigation-down-arrow.js";
//import "@e/webcomponents-icons/dist/circle-task-2.js";
//import "@e/webcomponents-icons/dist/arrow-right.js";

import type SideNavigationItemBase from "./SideNavigationItemBase.js";
import SideNavigationSelectableItemBase from "./SideNavigationSelectableItemBase.js";
import type SideNavigation from "./SideNavigation.js";
import type SideNavigationSubItem from "./SideNavigationSubItem.js";

@customElement("e-side-navigation-item")
export default class SideNavigationItem extends SideNavigationSelectableItemBase {
	static styles: CSSResultGroup = [css`
	.e-sn-item-ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.e-sn-item {
		display: flex;
		align-items: center;
		width: 100%;
		box-sizing: border-box;
		text-decoration: none;
		position: relative;

		height: var(--_e_side_navigation_item_height);
		min-height: var(--_e_side_navigation_item_height);
		cursor: pointer;
		color: inherit;
		background-color: var(--sapList_Background);
		border-radius: var(--_e_side_navigation_item_border_radius);
		transition: var(--_e_side_navigation_item_transition);

		margin-block-end: var(--_e_side_navigation_item_bottom_margin);
	}

	:host(.e-sn-item-hidden[side-nav-collapsed]),
	:host([side-nav-collapsed]) .e-sn-item-hidden {
		display: none;
	}

	.e-sn-item:focus {
		outline: none;
	}

	:host([desktop]) .e-sn-item:focus::after,
	.e-sn-item:focus-visible::after  {
		border: var(--sapContent_FocusWidth) var(--sapContent_FocusStyle) var(--sapContent_FocusColor);
		position: absolute;
		content: "";
		inset: var(--_e_side_navigation_item_focus_border_offset);
		z-index: 2;
		pointer-events: none;
		border-radius: var(--_e_side_navigation_item_focus_border_radius);
	}

	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:focus::before {
		border: var(--_e_side_navigation_selected_and_focused_border_style_color);
	}

	.e-sn-item.e-sn-item-group::before,
	.e-sn-item.e-sn-item-level1::before {
		border: var(--_e_side_navigation_group_border_style_color);
		border-width: var(--_e_side_navigation_group_border_width);
	}

	.e-sn-item-group[aria-expanded="true"]::before,
	.e-sn-item-level1[aria-expanded="true"]::before {
		border-width: var(--_e_side_navigation_group_expanded_border_width);
	}

	/* borders are drawn using a pseudo element.
	in some themes, the border is drawn only on the bottom.
	In high contrast themes, the border is present on all sides,
	and there is an additional border that appears on hover. */
	.e-sn-item::before {
		content: "";
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.e-sn-item.e-sn-item-disabled {
		opacity: var(--sapContent_DisabledOpacity);
		cursor: default;
	}

	.e-sn-item:not(.e-sn-item-disabled):hover {
		background: var(--sapList_Hover_Background);
	}

	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected {
		background: var(--sapList_SelectionBackgroundColor);
	}

	.e-sn-item:not(.e-sn-item-disabled):active .e-sn-item-text,
	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-active .e-sn-item-text {
		color: var(--sapList_Active_TextColor);
	}

	.e-sn-item:not(.e-sn-item-disabled):active [e-icon],
	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-active [e-icon] {
		color: var(--sapList_Active_TextColor);
	}

	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:hover {
		background: var(--sapList_Hover_SelectionBackground);
	}

	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:active,
	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected.e-sn-item-active,
	.e-sn-item:not(.e-sn-item-disabled):active,
	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-active,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected:active,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected.e-sn-item-active {
		background: var(--sapList_Active_Background);
	}

	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected {
		background: var(--_e_side_navigation_collapsed_selected_item_background);
	}

	.e-sn-item::before {
		border: var(--_e_side_navigation_item_border_style_color);
		border-width: var(--_e_side_navigation_item_border_width);
	}

	:host([side-nav-collapsed]) .e-sn-item::before {
		border-width: var(--_e_side_navigation_item_border_width);
	}

	.e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected::before {
		border: var(--_e_side_navigation_selected_border_style_color);
		border-width: var(--_e_side_navigation_selected_border_width);
	}

	.e-sn-item:not(.e-sn-item-disabled):not(.e-sn-item-selected):hover::before {
		border: var(--_e_side_navigation_hover_border_style_color);
		border-width: var(--_e_side_navigation_hover_border_width);
	}

	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-disabled).e-sn-item-selected::before {
		border-radius: var(--_e_side_navigation_item_border_radius);
	}

	:host([in-popover]:last-of-type) .e-sn-item:not(:hover):not(:active)::before {
		border: var(--_e_side_navigation_last_item_border_style);
	}

	.e-sn-item-icon {
		color: var(--_e_side_navigation_icon_color);
		height: var(--_e_side_navigation_icon_font_size);
		min-width: var(--_e_side_navigation_group_icon_width);
	}

	.e-sn-item-toggle-icon,
	.e-sn-item-external-link-icon {
		color: var(--_e_side_navigation_expand_icon_color);
		min-width: 2rem;
		height: 0.875rem;
	}

	.e-sn-item-external-link-icon {
		color: var(--_e_side_navigation_external_link_icon_color);
	}

	.e-sn-item-fixed .e-sn-item-toggle-icon,
	.e-sn-item-fixed .e-sn-item-external-link-icon {
		display: none;
	}

	:host([side-nav-collapsed]) .e-sn-item {
		justify-content: center;
	}

	:host([side-nav-collapsed]) .e-sn-item-icon {
		padding: var(--_e_side_navigation_item_collapsed_icon_padding);
	}

	:host([side-nav-collapsed]) .e-sn-item-text {
		display: none;
	}

	:host([side-nav-collapsed]) .e-sn-item-toggle-icon,
	:host([side-nav-collapsed]) .e-sn-item-external-link-icon {
		display: none;
	}

	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus {
		width: var(--_e_side_navigation_item_collapsed_hover_focus_width);
		box-shadow: var(--_e_side_navigation_box_shadow);
		z-index: 1;
	}

	:host([side-nav-collapsed]) .e-sn-item.e-sn-item-selected:hover,
	:host([side-nav-collapsed]) .e-sn-item.e-sn-item-selected:focus {
		background: var(--sapList_SelectionBackgroundColor);
	}

	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover:not(.e-sn-item-with-expander),
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus:not(.e-sn-item-with-expander) {
		padding-inline-end: var(--_e_side_navigation_item_collapsed_hover_focus_padding_right);
	}

	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-text,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-text,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-toggle-icon,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-external-link-icon,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-toggle-icon,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-external-link-icon {
		display: var(--_e_side_navigation_item_collapsed_hover_focus_display);
	}

	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):hover .e-sn-item-toggle-icon,
	:host([side-nav-collapsed]) .e-sn-item:not(.e-sn-item-active):not(.e-sn-item-no-hover-effect):focus .e-sn-item-toggle-icon {
		display: var(--_e_side_navigation_item_collapsed_hover_focus_display);
	}

	.e-sn-item[aria-expanded=false] + .e-sn-item-ul {
		display: none;
	}

	.e-sn-item-text {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.e-sn-item-with-expander .e-sn-item-icon::after {
		display: var(--_e_side_navigation_triangle_display);
		content: "";
		width: 0;
		height: 0;
		border-left: 0.375rem solid transparent;
		border-bottom: 0.375rem solid var(--_e_side_navigation_triangle_color);
		position: absolute;
		right: 0.1875rem;
		bottom: 0.125rem;
	}

	.e-sn-item-selection-icon {
		display: none;
		height: 0.5rem;
		width: 0.5rem;
		margin-inline: 0.5rem;
		color: var(--sapList_SelectionBorderColor);
	}

	.e-sn-item[aria-expanded] .e-sn-item-selection-icon {
		margin-inline: 0.5rem 0;
	}

	.e-sn-item-selected .e-sn-item-selection-icon {
		display: var(--_e_side_navigation_selection_indicator_display);
	}

	:host([in-popover]) .e-sn-item {
		padding: var(--_e_side_navigation_popup_item_padding);
		width: auto;
	}

	.e-sn-item-separator {
		min-height: 0.75rem;
	}

	:host {
		color: var(--sapList_TextColor);
		font-family: "72override", var(--sapFontFamily);
		font-size: var(--sapFontSize);
		font-weight: var(--_e_side_navigation_group_text_weight);
	}

	.e-sn-item-level1:not(:has(> .e-sn-item-icon)),
	.e-sn-item-level1.e-sn-item-selected:not(:has(> .e-sn-item-icon)) {
		padding-inline-start: var(--_e_side_navigation_item_padding_left);
	}

	:host([in-popover]) .e-sn-item-level1 {
		margin-bottom: var(--_e_side_navigation_group_bottom_margin_in_popup);
	}

	:host([in-popover]) .e-sn-item-level1 .e-sn-item-text {
		margin: 0 1rem 0 0;
		font-size: var(--_e_side_navigation_popup_title_text_size);
		line-height: var(--_e_side_navigation_popup_title_line_height);
	}

	.e-sn-item.e-sn-item-level1.e-sn-item-overflow {
		margin-top: auto;
	}
	`]
	/*static dependencies = { 'e-icon': EIcon };*/

	@property({ type: Boolean })
	expanded = false;

	@property({ type: Boolean })
	_fixed = false;

	@queryAssignedElements()
	items!: Array<SideNavigationSubItem>;

	get overflowItems() : Array<HTMLElement> {
		return [this];
	}

	get selectableItems() : Array<SideNavigationSelectableItemBase> {
		return [this, ...this.items];
	}

	get focusableItems() : Array<SideNavigationItemBase> {
		if (this.sideNavCollapsed) {
			return [this];
		}

		if (this.expanded) {
			return [this, ...this.items];
		}

		return [this];
	}

	get allItems() : Array<SideNavigationItemBase> {
		return [this, ...this.items];
	}

	get _ariaHasPopup() {
		if (!this.disabled && this.sideNavCollapsed && this.items.length) {
			return "tree";
		}

		return undefined;
	}

	get _ariaChecked() {
		if (this.isOverflow) {
			return undefined;
		}

		return this.selected;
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

	get classesArray() {
		const classes = super.classesArray;

		if (!this.disabled && (this.parentNode as SideNavigation).collapsed && this.items.length) {
			classes.push("e-sn-item-with-expander");
		}

		if (this._fixed) {
			classes.push("e-sn-item-fixed");
		}

		return classes;
	}

	get _selected() {
		if (this.sideNavCollapsed) {
			return this.selected || this.items.some(item => item.selected);
		}

		return this.selected;
	}

	_onToggleClick = (e: PointerEvent) => {
		e.stopPropagation();

		this.expanded = !this.expanded;
	}

	_onkeydown = (e: KeyboardEvent) => {
		if (isLeft(e)) {
			this.expanded = false;
			return;
		}

		if (isRight(e)) {
			this.expanded = true;
			return;
		}

		super._onkeydown(e);
	}

	_onkeyup = (e: KeyboardEvent) => {
		super._onkeyup(e);
	}

	_onfocusin = (e: FocusEvent) => {
		super._onfocusin(e);
	}

	_onclick = (e: PointerEvent) => {
		super._onclick(e);
	}

	_onfocusout = () => {
		if (!this.sideNavCollapsed) {
			return;
		}

		this.getDomRef()!.classList.remove("e-sn-item-no-hover-effect");
	}

	_onmouseenter = () => {
		if (!this.sideNavCollapsed) {
			return;
		}

		this.getDomRef()!.classList.remove("e-sn-item-no-hover-effect");
	}

	_onmouseleave = () => {
		if (!this.sideNavCollapsed || !this._selected) {
			return;
		}

		this.getDomRef()!.classList.add("e-sn-item-no-hover-effect");
	}

	get isSideNavigationItem() {
		return true;
	}

	block1() {
		return html`${this._href ? this.block2() : this.block5()}`;
	}

	block2() {
		return html`<a id="${ifDefined(this._id)}" 
					   class="e-sn-item
					   e-sn-item-level1
					   ${ifDefined(this._classes)}" 
					   role="${ifDefined(this.ariaRole)}" 
					   data-sap-focus-ref
					   @keydown="${this._onkeydown}" 
					   @keyup="${this._onkeyup}" 
					   @click="${this._onclick}" 
					   @focusin="${this._onfocusin}" 
					   @focusout="${this._onfocusout}" 
					   @mouseenter="${this._onmouseenter}" 
					   @mouseleave="${this._onmouseleave}" 
					   tabindex="${ifDefined(this.effectiveTabIndex)}" 
					   aria-haspopup="${ifDefined(this._ariaHasPopup)}" 
					   aria-checked="${ifDefined(this._ariaChecked)}" 
					   title="${ifDefined(this._tooltip)}" 
					   href="${ifDefined(this._href)}" 
					   target="${ifDefined(this._target)}">
					   <e-icon class="e-sn-item-icon" name="${ifDefined(this.icon)}"></e-icon>
					   <div class="e-sn-item-text">${ifDefined(this.text)}</div>
					   ${this.items.length ? html`<e-icon class="e-sn-item-toggle-icon" name="navigation-right-arrow"></e-icon>` : undefined}
					   ${this.isExternalLink ? html`<e-icon class="e-sn-item-external-link-icon" name="arrow-right"></e-icon>` : undefined}
					 </a>`;
	}

	block5() {
		return html`<div id="${ifDefined(this._id)}" 
						 class="e-sn-item
						 e-sn-item-level1
						 ${ifDefined(this._classes)}" 
						 role="${ifDefined(this.ariaRole)}" 
						 data-sap-focus-ref
						 @keydown="${this._onkeydown}" 
						 @keyup="${this._onkeyup}" 
						 @click="${this._onclick}" 
						 @focusin="${this._onfocusin}" 
						 @focusout="${this._onfocusout}" 
						 @mouseenter="${this._onmouseenter}" 
						 @mouseleave="${this._onmouseleave}" 
						 tabindex="${ifDefined(this.effectiveTabIndex)}" 
						 aria-haspopup="${ifDefined(this._ariaHasPopup)}" 
						 aria-checked="${ifDefined(this._ariaChecked)}" 
						 title="${ifDefined(this._tooltip)}">
						 <e-icon class="e-sn-item-icon" name="${ifDefined(this.icon)}"></e-icon>
						 <div class="e-sn-item-text">${ifDefined(this.text)}</div>
						 ${this.items.length ? html`<e-icon class="e-sn-item-toggle-icon" name="navigation-right-arrow"></e-icon>` : undefined}
						 ${this.isExternalLink ? html`<e-icon class="e-sn-item-external-link-icon" name="arrow-right"></e-icon>` : undefined}
					</div>`;
	}

	block8() {
		return html`<li id="${ifDefined(this._id)}" class="e-sn-list-li" role="none">
						${this._href ? this.block9() : this.block13()}
						${this.items.length ? html`<ul id="${ifDefined(this._groupId)}" class="e-sn-item-ul"role="group"><slot></slot></ul>` : undefined}
					</li>`;
	}

	block9() {
		return html`<a class="e-sn-item 
					   e-sn-item-level1 ${ifDefined(this._classes)}" 
					   role="${ifDefined(this.ariaRole)}" 
					   data-sap-focus-ref
					   @keydown="${this._onkeydown}" 
					   @keyup="${this._onkeyup}" 
					   @click="${this._onclick}" 
					   @focusin="${this._onfocusin}" 
					   tabindex="${ifDefined(this.effectiveTabIndex)}" 
					   aria-expanded="${ifDefined(this._expanded)}" 
					   aria-current="${ifDefined(this._ariaCurrent)}" 
					   aria-selected="${ifDefined(this.selected)}" 
					   title="${ifDefined(this._tooltip)}" 
					   aria-owns="${ifDefined(this._groupId)}" 
					   href="${ifDefined(this._href)}" 
					   target="${ifDefined(this._target)}">
					   ${this.icon ? html`<e-icon class="e-sn-item-icon" name="${ifDefined(this.icon)}"></e-icon>` : undefined}
					   <div class="e-sn-item-text">${ifDefined(this.text)}</div>
					   <e-icon class="e-sn-item-selection-icon" name="circle-task-2"></e-icon>
					   ${this.isExternalLink ? html`<e-icon class="e-sn-item-external-link-icon" name="arrow-right"></e-icon>` : undefined}
					   ${this.items.length ? html`<e-icon class="e-sn-item-toggle-icon" name="${ifDefined(this._toggleIconName)}" @click="${this._onToggleClick}"></e-icon>` : undefined}
					 </a>`;
	}

	block13() {
		return html`<div class="e-sn-item e-sn-item-level1 ${ifDefined(this._classes)}" 
						 role="${ifDefined(this.ariaRole)}" 
						 data-sap-focus-ref
						 @keydown="${this._onkeydown}" 
						 @keyup="${this._onkeyup}" 
						 @click="${this._onclick}" 
						 @focusin="${this._onfocusin}" 
						 tabindex="${ifDefined(this.effectiveTabIndex)}" 
						 aria-expanded="${ifDefined(this._expanded)}" 
						 aria-current="${ifDefined(this._ariaCurrent)}" 
						 aria-selected="${ifDefined(this.selected)}" 
						 title="${ifDefined(this._tooltip)}" 
						 aria-owns="${ifDefined(this._groupId)}">${this.icon ? html`<e-icon class="e-sn-item-icon" name="${ifDefined(this.icon)}"></e-icon>` : undefined}
						 <div class="e-sn-item-text">${ifDefined(this.text)}</div>
						 <e-icon class="e-sn-item-selection-icon" name="circle-task-2"></e-icon>
						 ${this.isExternalLink ? html`<e-icon class="e-sn-item-external-link-icon" name="arrow-right"></e-icon>` : undefined}
						 ${this.items.length ? html`<e-icon class="e-sn-item-toggle-icon" name="${ifDefined(this._toggleIconName)}" @click="${this._onToggleClick}"></e-icon>` : undefined}
					</div>`;
	}

	render() {
		return this.sideNavCollapsed ? this.block1() : this.block8();
	}
}

declare global {
	interface HTMLElementTagNameMap {
		'e-side-navigation-item': SideNavigationItem
	}
}

const isInstanceOfSideNavigationItem = (object: any): object is SideNavigationItem => {
	return "isSideNavigationItem" in object;
};

export { isInstanceOfSideNavigationItem };
