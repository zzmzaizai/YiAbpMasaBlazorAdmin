import { CSSResultGroup, html, css } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import EElement from '../../internal/EElement.js'
import { customElement, property, queryAssignedElements } from 'lit/decorators.js';
import { ifDefined } from "lit-html/directives/if-defined.js";
import { repeat } from "lit-html/directives/repeat.js"
import { isEnter,isSpace,isTabNext,isTabPrevious } from "../../utilities/keys.js";
import { isPhone, isTablet, isCombi, isDesktop } from "../../utilities/device.js";
import type { ClassMap } from "@ui5/webcomponents-base/dist/types.js";

import { getTabbableElements } from "@ui5/webcomponents-base/dist/util/TabbableElements.js";
import getActiveElement from "@ui5/webcomponents-base/dist/util/getActiveElement.js";
import { getEventMark } from "@ui5/webcomponents-base/dist/MarkedEvents.js";

// Styles
import styles from "./generated/themes/ListItemBase.css.js";
import draggableElementStyles from "./generated/themes/DraggableElement.css.js";

type ListItemBasePressEventDetail = {
	item: ListItemBase,
	selected: boolean,
	key: string,
}

declare global {
	interface GlobalEventHandlersEventMap {
		'_request-tabindex-change': FocusEvent,
		'_press': Event,
		'_focused': FocusEvent,
		'_forward-after': KeyboardEvent,
		'_forward-before': KeyboardEvent
	}
}

export default class ListItemBase extends EElement implements ITabbable {
	@property({ type: Boolean })
	selected = false;

	@property({ type: Boolean })
	movable = false;

	@property({ type: Boolean })
	hasBorder = false;

	@property()
	forcedTabIndex?: string;

	@property({ type: Boolean })
	disabled = false;

	@property({ type: Boolean })
	focused = false;

	@property({ type: Boolean })
	actionable = false;

	onEnterDOM() {
		if (isDesktop()) {
			this.setAttribute("desktop", "");
		}
	}

	onBeforeRendering(): void {
		this.actionable = true;
	}

	_onfocusin(e: FocusEvent) {
		this.emit("_request-tabindex-change", e);
		if (e.target !== this.getFocusDomRef()) {
			return;
		}

		this.emit("_focused", e);
	}

	_onkeydown(e: KeyboardEvent) {
		if (isTabNext(e)) {
			return this._handleTabNext(e);
		}

		if (isTabPrevious(e)) {
			return this._handleTabPrevious(e);
		}

		if (getEventMark(e) === "button") {
			return;
		}

		if (isSpace(e)) {
			e.preventDefault();
		}

		if (isEnter(e)) {
			this.fireItemPress(e);
		}
	}

	_onkeyup(e: KeyboardEvent) {
		if (getEventMark(e) === "button") {
			return;
		}
		if (isSpace(e)) {
			this.fireItemPress(e);
		}
	}

	_onclick(e: MouseEvent) {
		if (getEventMark(e) === "button") {
			return;
		}
		this.fireItemPress(e);
	}

	fireItemPress(e: Event) {
		if (this.disabled || !this._pressable) {
			return;
		}
		if (isEnter(e as KeyboardEvent)) {
			e.preventDefault();
		}
		this.emit<ListItemBasePressEventDetail>("_press", {
			item: this,
			selected: this.selected,
			key: (e as KeyboardEvent).key
		});
	}

	_handleTabNext(e: KeyboardEvent) {
		if (this.shouldForwardTabAfter()) {
			if (!this.emit("_forward-after", {}, true)) {
				e.preventDefault();
			}
		}
	}

	_handleTabPrevious(e: KeyboardEvent) {
		const target = e.target as HTMLElement;

		if (this.shouldForwardTabBefore(target)) {
			this.emit("_forward-before");
		}
	}

	/**
	 * Determines if th current list item either has no tabbable content or
	 * [Tab] is performed onto the last tabbale content item.
	 */
	shouldForwardTabAfter() {
		const aContent = getTabbableElements(this.getFocusDomRef()!);

		return aContent.length === 0 || (aContent[aContent.length - 1] === getActiveElement());
	}

	/**
	 * Determines if the current list item is target of [SHIFT+TAB].
	 */
	shouldForwardTabBefore(target: HTMLElement) {
		return this.getFocusDomRef() === target;
	}

	get classes(): ClassMap {
		return {
			main: {
				"ui5-li-root": true,
				"ui5-li--focusable": this._focusable,
			},
		};
	}

	get _ariaDisabled() {
		return this.disabled ? true : undefined;
	}

	get _focusable() {
		return !this.disabled;
	}

	get _pressable() {
		return true;
	}

	get hasConfigurableMode() {
		return false;
	}

	get _effectiveTabIndex() {
		if (!this._focusable) {
			return -1;
		}
		if (this.selected) {
			return 0;
		}
		return this.forcedTabIndex;
	}
}


export type {
	ListItemBasePressEventDetail,
};
