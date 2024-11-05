import { CSSResultGroup,html, css } from 'lit';
import { customElement, query } from 'lit/decorators.js';
import EElement from '../../internal/EElement.js'
import baseStyles from '../../styles/base.js';
import type EMenuItem from './EMenuItem.js';

export interface MenuSelectEventDetail {
  item: EMenuItem;
}

declare global {
    interface GlobalEventHandlersEventMap {
        'e-select': MenuSelectEventDetail
    }
}

@customElement('e-menu')
export default class EMenu extends EElement {
    static styles: CSSResultGroup = [baseStyles, css`
    :host {
        display: block;
        position: relative;
        overflow: auto;
        overscroll-behavior: none;
        box-shadow: var(--_e_side_bar_popup_box_shadow);
        background: var(--_e_Group_ContentBackground);
        border-radius: var(--_e_popup_border_radius);
        padding-block: 0.5rem!important;
    }`];

    @query('slot') defaultSlot: HTMLSlotElement;

    connectedCallback() {
        super.connectedCallback();
        this.setAttribute('role', 'menu');
    }

    disconnectedCallback() {
        super.disconnectedCallback();
    }

    private handleClick(event: MouseEvent) {
        const target = event.composedPath().find((el: Element) => el?.getAttribute?.('role') === 'menuitem');

        if (!target) return;

        // This isn't true. But we use it for TypeScript checks below.
        const item = target as EMenuItem;

        this.emit('e-select', { detail: { item } });
    }

    private handleKeyDown(event: KeyboardEvent) {
        // Make a selection when pressing enter or space
        if (event.key === 'Enter' || event.key === ' ') {
            const item = this.getCurrentItem();
            event.preventDefault();
            event.stopPropagation();

            // Simulate a click to support @click handlers on menu items that also work with the keyboard
            item?.click();
        }

        // Move the selection when pressing down or up
        else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
            const items = this.getAllItems();
            const activeItem = this.getCurrentItem();
            let index = activeItem ? items.indexOf(activeItem) : 0;

            if (items.length > 0) {
                event.preventDefault();
                event.stopPropagation();

                if (event.key === 'ArrowDown') {
                    index++;
                } else if (event.key === 'ArrowUp') {
                    index--;
                } else if (event.key === 'Home') {
                    index = 0;
                } else if (event.key === 'End') {
                    index = items.length - 1;
                }

                if (index < 0) {
                    index = items.length - 1;
                }
                if (index > items.length - 1) {
                    index = 0;
                }

                this.setCurrentItem(items[index]);
                items[index].focus();
            }
        }
    }

    private handleMouseDown(event: MouseEvent) {
        const target = event.target as HTMLElement;

        if (this.isMenuItem(target)) {
            this.setCurrentItem(target as EMenuItem);
        }
    }

    private handleSlotChange() {
        const items = this.getAllItems();

        // Reset the roving tab index when the slotted items change
        if (items.length > 0) {
            this.setCurrentItem(items[0]);
        }
    }

    private isMenuItem(item: HTMLElement) {
        return (
            item.tagName.toLowerCase() === 'e-menu-item' || item.getAttribute('role') === 'menuitem'
        );
    }

    /** @internal Gets all slotted menu items, ignoring dividers, headers, and other elements. */
    getAllItems() {
        return [...this.defaultSlot.assignedElements({ flatten: true })].filter((el: HTMLElement) => {
            if (el.inert || !this.isMenuItem(el)) {
                return false;
            }
            return true;
        }) as EMenuItem[];
    }

    /**
     * @internal Gets the current menu item, which is the menu item that has `tabindex="0"` within the roving tab index.
     * The menu item may or may not have focus, but for keyboard interaction purposes it's considered the "active" item.
     */
    getCurrentItem() {
        return this.getAllItems().find(i => i.getAttribute('tabindex') === '0');
    }

    /**
     * @internal Sets the current menu item to the specified element. This sets `tabindex="0"` on the target element and
     * `tabindex="-1"` to all other items. This method must be called prior to setting focus on a menu item.
     */
    setCurrentItem(item: EMenuItem) {
        const items = this.getAllItems();

        // Update tab indexes
        items.forEach(i => {
            i.setAttribute('tabindex', i === item ? '0' : '-1');
        });
    }

    render() {
        return html`
          <slot
            @slotchange=${this.handleSlotChange}
            @click=${this.handleClick}
            @keydown=${this.handleKeyDown}
            @mousedown=${this.handleMouseDown}
          ></slot>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-menu': EMenu;
    }
}