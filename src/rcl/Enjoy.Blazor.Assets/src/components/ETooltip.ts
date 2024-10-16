import { animateTo, parseDuration, stopAnimations } from '../internal/animate.js'
import { classMap } from 'lit/directives/class-map.js';
import { getAnimation, setDefaultAnimation } from '../utilities/animation-registry.js';
import { html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import { watch } from '../internal/watch.js'
import EElement from '../internal/EElement.js'
import EPopup from './EPopup.js';
import type { CSSResultGroup } from 'lit';

@customElement('e-tooltip')
export default class ETooltip extends EElement {
    static styles: CSSResultGroup = [css`
    :host {
        box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
        box-sizing: inherit;
    }

    [hidden] {
        display: none !important;
    }
:host {
    --max-width: 20rem;
    --hide-delay: 0ms;
    --show-delay: 150ms;

    display: contents;
  }

  .tooltip {
    --arrow-size: var(--sl-tooltip-arrow-size);
    --arrow-color: var(--sl-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: var(--sl-z-index-tooltip);
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .tooltip__body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--sl-tooltip-border-radius);
    background-color: var(--sl-tooltip-background-color);
    font-family: var(--sl-tooltip-font-family);
    font-size: var(--sl-tooltip-font-size);
    font-weight: var(--sl-tooltip-font-weight);
    line-height: var(--sl-tooltip-line-height);
    text-align: start;
    white-space: normal;
    color: var(--sl-tooltip-color);
    padding: var(--sl-tooltip-padding);
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }`];
    static dependencies = { 'e-popup': EPopup };

    private hoverTimeout: number;
    private closeWatcher: CloseWatcher | null;

    @query('slot:not([name])') defaultSlot: HTMLSlotElement;
    @query('.tooltip__body') body: HTMLElement;
    @query('e-popup') popup: EPopup;

    /** The tooltip's content. If you need to display HTML, use the `content` slot instead. */
    @property() content = '';

    /**
     * The preferred placement of the tooltip. Note that the actual placement may vary as needed to keep the tooltip
     * inside of the viewport.
     */
    @property() placement:
        | 'top'
        | 'top-start'
        | 'top-end'
        | 'right'
        | 'right-start'
        | 'right-end'
        | 'bottom'
        | 'bottom-start'
        | 'bottom-end'
        | 'left'
        | 'left-start'
        | 'left-end' = 'top';

    /** Disables the tooltip so it won't show when triggered. */
    @property({ type: Boolean, reflect: true }) disabled = false;

    /** The distance in pixels from which to offset the tooltip away from its target. */
    @property({ type: Number }) distance = 8;

    /** Indicates whether or not the tooltip is open. You can use this in lieu of the show/hide methods. */
    @property({ type: Boolean, reflect: true }) open = false;

    /** The distance in pixels from which to offset the tooltip along its target. */
    @property({ type: Number }) skidding = 0;

    /**
     * Controls how the tooltip is activated. Possible options include `click`, `hover`, `focus`, and `manual`. Multiple
     * options can be passed by separating them with a space. When manual is used, the tooltip must be activated
     * programmatically.
     */
    @property() trigger = 'hover focus';

    /**
     * Enable this option to prevent the tooltip from being clipped when the component is placed inside a container with
     * `overflow: auto|hidden|scroll`. Hoisting uses a fixed positioning strategy that works in many, but not all,
     * scenarios.
     */
    @property({ type: Boolean }) hoist = false;

    constructor() {
        super();
        this.addEventListener('blur', this.handleBlur, true);
        this.addEventListener('focus', this.handleFocus, true);
        this.addEventListener('click', this.handleClick);
        this.addEventListener('mouseover', this.handleMouseOver);
        this.addEventListener('mouseout', this.handleMouseOut);
    }

    disconnectedCallback() {
        // Cleanup this event in case the tooltip is removed while open
        this.closeWatcher?.destroy();
        document.removeEventListener('keydown', this.handleDocumentKeyDown);
    }

    firstUpdated() {
        this.body.hidden = !this.open;

        // If the tooltip is visible on init, update its position
        if (this.open) {
            this.popup.active = true;
            this.popup.reposition();
        }
    }

    private handleBlur = () => {
        if (this.hasTrigger('focus')) {
            this.hide();
        }
    };

    private handleClick = () => {
        if (this.hasTrigger('click')) {
            if (this.open) {
                this.hide();
            } else {
                this.show();
            }
        }
    };

    private handleFocus = () => {
        if (this.hasTrigger('focus')) {
            this.show();
        }
    };

    private handleDocumentKeyDown = (event: KeyboardEvent) => {
        // Pressing escape when a tooltip is open should dismiss it
        if (event.key === 'Escape') {
            event.stopPropagation();
            this.hide();
        }
    };

    private handleMouseOver = () => {
        if (this.hasTrigger('hover')) {
            const delay = parseDuration(getComputedStyle(this).getPropertyValue('--show-delay'));
            clearTimeout(this.hoverTimeout);
            this.hoverTimeout = window.setTimeout(() => this.show(), delay);
        }
    };

    private handleMouseOut = () => {
        if (this.hasTrigger('hover')) {
            const delay = parseDuration(getComputedStyle(this).getPropertyValue('--hide-delay'));
            clearTimeout(this.hoverTimeout);
            this.hoverTimeout = window.setTimeout(() => this.hide(), delay);
        }
    };

    private hasTrigger(triggerType: string) {
        const triggers = this.trigger.split(' ');
        return triggers.includes(triggerType);
    }

    @watch('open', { waitUntilFirstUpdate: true })
    async handleOpenChange() {
        if (this.open) {
            if (this.disabled) {
                return;
            }

            // Show
            if ('CloseWatcher' in window) {
                this.closeWatcher?.destroy();
                this.closeWatcher = new CloseWatcher();
                this.closeWatcher.onclose = () => {
                    this.hide();
                };
            } else {
                document.addEventListener('keydown', this.handleDocumentKeyDown);
            }

            await stopAnimations(this.body);
            this.body.hidden = false;
            this.popup.active = true;
            const { keyframes, options } = getAnimation(this, 'tooltip.show', { dir: this.dir });
            await animateTo(this.popup.popup, keyframes, options);
            this.popup.reposition();

        } else {
            // Hide
            this.closeWatcher?.destroy();
            document.removeEventListener('keydown', this.handleDocumentKeyDown);

            await stopAnimations(this.body);
            const { keyframes, options } = getAnimation(this, 'tooltip.hide', { dir: this.dir });
            await animateTo(this.popup.popup, keyframes, options);
            this.popup.active = false;
            this.body.hidden = true;

        }
    }

    @watch(['content', 'distance', 'hoist', 'placement', 'skidding'])
    async handleOptionsChange() {
        if (this.hasUpdated) {
            await this.updateComplete;
            this.popup.reposition();
        }
    }

    @watch('disabled')
    handleDisabledChange() {
        if (this.disabled && this.open) {
            this.hide();
        }
    }

    /** Shows the tooltip. */
    async show() {
        if (this.open) {
            return undefined;
        }

        this.open = true;
    }

    /** Hides the tooltip */
    async hide() {
        if (!this.open) {
            return undefined;
        }

        this.open = false;
    }

    //
    // NOTE: Tooltip is a bit unique in that we're using aria-live instead of aria-labelledby to trick screen readers into
    // announcing the content. It works really well, but it violates an accessibility rule. We're also adding the
    // aria-describedby attribute to a slot, which is required by <sl-popup> to correctly locate the first assigned
    // element, otherwise positioning is incorrect.
    //
    render() {
        return html`
      <sl-popup
        part="base"
        exportparts="
          popup:base__popup,
          arrow:base__arrow
        "
        class=${classMap({
            tooltip: true,
            'tooltip--open': this.open
        })}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        strategy=${this.hoist ? 'fixed' : 'absolute'}
        flip
        shift
        arrow
        hover-bridge
      >
        ${'' /* eslint-disable-next-line lit-a11y/no-aria-slot */}
        <slot slot="anchor" aria-describedby="tooltip"></slot>

        ${'' /* eslint-disable-next-line lit-a11y/accessible-name */}
        <div part="body" id="tooltip" class="tooltip__body" role="tooltip" aria-live=${this.open ? 'polite' : 'off'}>
          <slot name="content">${this.content}</slot>
        </div>
      </sl-popup>
    `;
    }
}

setDefaultAnimation('tooltip.show', {
    keyframes: [
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1 }
    ],
    options: { duration: 150, easing: 'ease' }
});

setDefaultAnimation('tooltip.hide', {
    keyframes: [
        { opacity: 1, scale: 1 },
        { opacity: 0, scale: 0.8 }
    ],
    options: { duration: 150, easing: 'ease' }
});

declare global {
    interface HTMLElementTagNameMap {
        'e-tooltip': ETooltip
    }
}