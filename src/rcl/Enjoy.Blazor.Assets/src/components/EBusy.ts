import { CSSResultGroup, html, css } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import MElement from '../internal/EElement.js'
import { watch } from '../internal/watch.js'
import { isDesktop } from "../utilities/device.js";
import { isTabNext } from "../utilities/keys.js";

type BusySize = "S" | "M" | "L";
type BusyTextPlacement = "Bottom" | "Top";

@customElement('e-busy')
export default class EBusy extends MElement {

    static styles: CSSResultGroup = [css`
    :host{
	    --m-busy_color:#0064d9;
        --m-busy_focus_outline:0.125rem solid #0032a5;
        --m-busy_block_layer:color-mix(in oklch, transparent, #000 20%);
    }
    .theme--dark :host,:host .theme--dark {
	    --m-busy_color:#4db1ff;
        --m-busy_focus_outline:0.125rem solid #9ad3ff;
    }
    :host(:not([hidden])) {
	    display: inline-block;
    }

    :host([active]) {
	    color: var(--m-busy_color);
    }

    :host([size="S"]) .e-busy-root {
	    min-width: 2rem; /*width of the dots plus the gap between them*/
	    min-height: .5rem;
    }

    :host([size="S"][text]:not([text=""])) .e-busy-root {
	    min-height: 1.75rem;
    }

    :host([size="S"]) .e-busy-circle {
	    width: .5rem;
	    height: .5rem;
    }

    :host([size="S"]) .e-busy-circle:first-child,
    :host([size="S"]) .e-busy-circle:nth-child(2) {
	    margin-inline-end: 0.0625rem;
    }

    :host(:not([size])) .e-busy-root,
    :host([size="M"]) .e-busy-root {
	    min-width: 4rem; /*width of the dots plus the gap between them*/
	    min-height: 1rem;
    }

    :host([size="M"]) .e-busy-circle:first-child,
    :host([size="M"]) .e-busy-circle:nth-child(2) {
	    margin-inline-end: 0.1875rem;
    }

    :host(:not([size])[text]:not([text=""])) .e-busy-root,
    :host([size="M"][text]:not([text=""])) .e-busy-root {
	    min-height: 2.25rem;
    }

    :host(:not([size])) .e-busy-circle,
    :host([size="M"])  .e-busy-circle {
	    width: 1rem;
	    height: 1rem;
    }

    :host([size="L"]) .e-busy-root {
	    min-width: 7rem; /*width of the dots plus the gap between them*/
	    min-height: 2rem;
    }

    :host([size="L"]) .e-busy-circle:first-child,
    :host([size="L"]) .e-busy-circle:nth-child(2) {
	    margin-inline-end: 0.25rem;
    }

    :host([size="L"][text]:not([text=""])) .e-busy-root {
	    min-height: 3.25rem;
    }

    :host([size="L"]) .e-busy-circle {
	    width: 2rem;
	    height: 2rem;
    }

    .e-busy-root {
	    display: flex;
	    justify-content: center;
	    align-items: center;
	    position: relative;
	    background-color: inherit;
	    height: inherit;
	    border-radius: inherit;
    }

    .e-busy-area {
	    position: absolute;
	    z-index: 99;
	    left: 0;
	    right: 0;
	    top: 0;
	    bottom: 0;
	    display: flex;
	    justify-content: center;
	    align-items: center;
	    background-color: inherit;
	    flex-direction: column;
	    border-radius: inherit;
    }

    :host(:not(:empty)) .e-busy-area {
	    background-color: var(--m-busy_block_layer);
    }

    :host([desktop]) .e-busy-area:focus,
    .e-busy-area:focus-visible {
	    outline: var(--m-busy_focus_outline);
	    outline-offset: -2px;
    }

    .e-busy-circles-wrapper {
	    line-height: 0;
    }

    .e-busy-circle {
	    display: inline-block;
	    background-color: currentColor;
	    border-radius: 50%;
    }

    .e-busy-circle::before {
	    content: "";
	    width: 100%;
	    height: 100%;
	    border-radius: 100%;
    }

    .circle-animation-0 {
	    animation: grow 1.6s infinite cubic-bezier(0.32, 0.06, 0.85, 1.11);
    }

    .circle-animation-1 {
	    animation: grow 1.6s infinite cubic-bezier(0.32, 0.06, 0.85, 1.11);
	    animation-delay: 200ms;
    }

    .circle-animation-2 {
	    animation: grow 1.6s infinite cubic-bezier(0.32, 0.06, 0.85, 1.11);
	    animation-delay: 400ms;
    }

    .e-busy-text {
	    width: 100%;
	    text-align: center;
    }

    :host([text-placement="Top"]) .e-busy-text {
	    margin-bottom: 0.5rem
     }
 
     :host(:not([text-placement])) .e-busy-text,
     :host([text-placement="Bottom"]) .e-busy-text {
	      margin-top: 0.5rem;
     }

    @keyframes grow {
	    0%, 50%, 100% {
		    -webkit-transform: scale(0.5);
		    -moz-transform: scale(0.5);
		    transform: scale(0.5);
	    }
	    25% {
		    -webkit-transform: scale(1);
		    -moz-transform: scale(1);   
		    transform: scale(1);
	    }
    }`]

    _busyTimeoutId?: number;
    focusForward?: boolean;

    @property() text?: string;
    @property() size: BusySize = "M";
    @property({ type: Boolean }) active = false;
    @property({ type: Number }) delay = 1000;
    @property() textPlacement: BusyTextPlacement = "Bottom";
    @state() _isBusy = false;


    private handleKeydown = (e: KeyboardEvent) => {
        if (!this._isBusy) {
            return;
        }

        e.stopImmediatePropagation();

        // move the focus to the last element in this DOM and let TAB continue to the next focusable element
        if (isTabNext(e)) {
            this.focusForward = true;
            this.shadowRoot!.querySelector<HTMLElement>("[data-focus-redirect]")!.focus();
            this.focusForward = false;
        }
    }

    private handleKeyuo = (e: KeyboardEvent) => {
        if (this._isBusy) {
            e.stopImmediatePropagation();
        }
    }

    /**
     * Moves the focus to busy area when coming with SHIFT + TAB
     */
    _redirectFocus(e: FocusEvent) {
        if (this.focusForward) {
            return;
        }

        e.preventDefault();
        this.shadowRoot!.querySelector<HTMLElement>(".e-busy-area")!.focus();
    }

    connectedCallback() {
        super.connectedCallback()

        this.addEventListener("keydown", this.handleKeydown, { capture: true });
        this.addEventListener("keyup", this.handleKeyuo, { capture: true });
        if (isDesktop()) {
            this.setAttribute("desktop", "");
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback()

        if (this._busyTimeoutId) {
            clearTimeout(this._busyTimeoutId);
            delete this._busyTimeoutId;
        }

        this.removeEventListener("keydown", this.handleKeydown, true);
        this.removeEventListener("keyup", this.handleKeyuo, true);
    }

    @watch('active')
    handleActiveChange() {
        if (!this.active) {
            if (!this._isBusy && !this._busyTimeoutId) {
                this._busyTimeoutId = setTimeout(() => {
                    delete this._busyTimeoutId;
                    this._isBusy = true;
                }, Math.max(0, this.delay));
            }
        } else {
            if (this._busyTimeoutId) {
                clearTimeout(this._busyTimeoutId);
                delete this._busyTimeoutId;
            }
            this._isBusy = false;
        }
    }

    render() {
        return html`
        <div class="e-busy-root">
         ${!this._isBusy ? html` <div class="e-busy-area" tabindex="0" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuetext="Busy">
                ${this.textPlacement === "Top" ? html`<span class="e-busy-text">${this.text}</span>` : ''}
                <div class="e-busy-circles-wrapper">
                    <div class="e-busy-circle circle-animation-0"></div>
                    <div class="e-busy-circle circle-animation-1"></div>
                    <div class="e-busy-circle circle-animation-2"></div>
                </div>
                ${this.textPlacement === "Bottom" ? html`<span class="e-busy-text">${this.text}</span>` : ''}
            </div>`: ''}
            <slot></slot>
            <span data-focus-redirect tabindex="0" @focusin="${this._redirectFocus}"></span>
        </div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-busy': EBusy
    }
}