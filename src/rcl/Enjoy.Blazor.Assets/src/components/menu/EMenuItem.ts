import EElement from '../../internal/EElement.js'
import { classMap } from 'lit/directives/class-map.js';
import { getTextContent, HasSlotController } from '../../internal/slot.js';
import { CSSResultGroup, html, css } from 'lit';
import { customElement,property, query } from 'lit/decorators.js';
import { watch } from '../../internal/watch.js';
import { chevron_left, chevron_right } from '../../internal/icon.js';
import { ESubMenuController } from './ESubMenuController.js';

import baseStyles from '../../styles/base.js';
import EPopup from '../EPopup.js';

@customElement('e-menu-item')
export default class EMenuItem extends EElement {
    static styles: CSSResultGroup = [baseStyles, css`
     :host {
        --submenu-offset: -2px;
        display: block;
      }

      :host([inert]) {
        display: none;
      }

      .menu-item {
        position: relative;
        display: flex;
        align-items: center;
        padding-inline: 1rem;
        font-family: var(--e-font);
        font-size: var(--e-font-size);
        font-weight: var(--e-font-weight);
        line-height: var(--e-line-height);
        color: var(--e-font-color);
        letter-spacing: normal;
        transition: 150ms fill;
        user-select: none;
        -webkit-user-select: none;
        white-space: nowrap;
        cursor: pointer;
        min-height: 3rem;
      }

      .menu-item.menu-item--disabled {
        outline: none;
        opacity: 0.5;
        cursor: not-allowed;
      }

      .menu-item .menu-item__label {
        flex: 1 1 auto;
        display: inline-block;
        text-overflow: ellipsis;
        overflow: hidden;
      }

      .menu-item .menu-item__prefix {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        margin-inline-end: 1rem;
        font-size: var(--e-icon-font-size);
      }

      .menu-item .menu-item__prefix::slotted(*) {
        margin-inline-end: 0.5rem;
      }

      .menu-item .menu-item__suffix {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
      }

      .menu-item .menu-item__suffix::slotted(*) {
        margin-inline-start: 0.5rem;
      }

      /* Safe triangle */
      .menu-item--submenu-expanded::after {
        content: '';
        position: fixed;
        z-index: calc(var(--e-z-index-dropdown) - 1);
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        clip-path: polygon(
          var(--safe-triangle-cursor-x, 0) var(--safe-triangle-cursor-y, 0),
          var(--safe-triangle-submenu-start-x, 0) var(--safe-triangle-submenu-start-y, 0),
          var(--safe-triangle-submenu-end-x, 0) var(--safe-triangle-submenu-end-y, 0)
        );
      }

      :host(:focus-visible) {
        outline: none;
      }

      :host(:hover:not([aria-disabled='true'], :focus-visible)) .menu-item,
      .menu-item--submenu-expanded {
        background-color: var(--e-color-neutral-100);
        color: var(--e-color-neutral-1000);
      }

      :host(:focus-visible) .menu-item {
        outline: none;
        background-color: var(--e-color-primary-600);
        opacity: 1;
      }

      .menu-item .menu-item__chevron {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 1.5em;
        visibility: hidden;
      }

      .menu-item--has-submenu .menu-item__chevron {
        visibility: visible;
      }

      /* Add elevation and z-index to submenus */
      e-popup::part(popup) {
        box-shadow: 0 2px 8px hsl(240 3.8% 46.1% / 12%);
        z-index: var(--e-z-index-dropdown);
        margin-left: var(--submenu-offset);
      }

      .menu-item--rtl e-popup::part(popup) {
        margin-left: calc(-1 * var(--submenu-offset));
      }

      .icon {
        display: inline-block;
        width: 1em;
        height: 1em;
        box-sizing: content-box !important;
      }

      @media (forced-colors: active) {
        :host(:hover:not([aria-disabled='true'])) .menu-item,
        :host(:focus-visible) .menu-item {
          outline: dashed 1px SelectedItem;
          outline-offset: -1px;
        }
      }`]

    static dependencies = {
        'e-popup': EPopup
    };

    private cachedTextLabel: string;

    @query('slot:not([name])') defaultSlot: HTMLSlotElement;
    @query('.menu-item') menuItem: HTMLElement;

    /** A unique value to store in the menu item. This can be used as a way to identify menu items when selected. */
    @property() value = '';

    /** Draws the menu item in a disabled state, preventing selection. */
    @property({ type: Boolean, reflect: true }) disabled = false;

    private readonly hasSlotController = new HasSlotController(this, 'submenu');
    private submenuController: ESubMenuController = new ESubMenuController(this, this.hasSlotController);

    connectedCallback() {
        super.connectedCallback();
        this.addEventListener('click', this.handleHostClick);
        this.addEventListener('mouseover', this.handleMouseOver);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.removeEventListener('click', this.handleHostClick);
        this.removeEventListener('mouseover', this.handleMouseOver);
    }

    private handleDefaultSlotChange() {
        const textLabel = this.getTextLabel();

        // Ignore the first time the label is set
        if (typeof this.cachedTextLabel === 'undefined') {
            this.cachedTextLabel = textLabel;
            return;
        }

        // When the label changes, emit a slotchange event so parent controls see it
        if (textLabel !== this.cachedTextLabel) {
            this.cachedTextLabel = textLabel;
            this.emit('slotchange', { bubbles: true, composed: false, cancelable: false });
        }
    }

    private handleHostClick = (event: MouseEvent) => {
        // Prevent the click event from being emitted when the button is disabled or loading
        if (this.disabled) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    };

    private handleMouseOver = (event: MouseEvent) => {
        this.focus();
        event.stopPropagation();
    };

    @watch('disabled')
    handleDisabledChange() {
        this.setAttribute('aria-disabled', this.disabled ? 'true' : 'false');
    }

    /** Returns a text label based on the contents of the menu item's default slot. */
    getTextLabel() {
        return getTextContent(this.defaultSlot);
    }

    isSubmenu() {
        return this.hasSlotController.test('submenu');
    }

    render() {
        const isRtl = this.calcDir() === 'rtl';
        const isSubmenuExpanded = this.submenuController.isExpanded();

        return html`
      <div
        id="anchor"
        part="base"
        class=${classMap({
            'menu-item': true,
            'menu-item--rtl': isRtl,
            'menu-item--disabled': this.disabled,
            'menu-item--has-submenu': this.isSubmenu(),
            'menu-item--submenu-expanded': isSubmenuExpanded
        })}
        ?aria-haspopup="${this.isSubmenu()}"
        ?aria-expanded="${isSubmenuExpanded ? true : false}"
      >
        <slot name="prefix" part="prefix" class="menu-item__prefix"></slot>
        <slot part="label" class="menu-item__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot name="suffix" part="suffix" class="menu-item__suffix"></slot>
        <span part="submenu-icon" class="menu-item__chevron">
          <div class="icon" aria-hidden="true">
            ${isRtl ? chevron_left: chevron_right }
          </div>
        </span>

        ${this.submenuController.renderSubmenu()}
      </div>
    `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-menu-item': EMenuItem;
    }
}