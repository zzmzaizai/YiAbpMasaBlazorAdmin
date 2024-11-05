import { CSSResultGroup, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { isPhone, isTablet, isCombi } from '../utilities/device.js';
import EElement from '../internal/EElement.js';

@customElement('e-resize')
export default class EResize extends EElement {
    static styles: CSSResultGroup = [css`:host { display: block; }`];

    private readonly _element: Element;
    private _observer?: ResizeObserver;

    @property({ type: Boolean }) body: boolean = false;
    @property({ type: Number }) resizeThreshold: number = 0.01;
    @property({ type: Number }) xsThreshold: number = 600;
    @property({ type: Number }) smThreshold: number = 960;
    @property({ type: Number }) mdThreshold: number = 1280;
    @property({ type: Number }) lgThreshold: number = 1920;
    @property({ type: Number }) scrollBarWidth: number = 16;
    @property({ type: Boolean, reflect: true }) isTouchDevice: boolean = false;
    @property({ type: String, reflect: true }) breakpoints?: string;

    constructor() {
        super();
        this._element = this.body ? document.body : this;
    }

    connectedCallback() {
        super.connectedCallback();

        this.isTouchDevice = isPhone() || (isTablet() && !isCombi());
        this._observer = new ResizeObserver(this.handleResize.bind(this));
        this._observer.observe(this._element, { threshold: [this.resizeThreshold] } as any);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        if (this._observer) {
            this._observer.unobserve(this._element);
            this._observer.disconnect();
            this._observer = undefined;
        }
    }

    private handleResize(entries: ResizeObserverEntry[]) {
        const width = entries[0].contentBoxSize[0].inlineSize;
        const newBreakpoint = this.getBreakpoint(width);

        if (newBreakpoint !== this.breakpoints) {
            this.breakpoints = newBreakpoint;
            requestAnimationFrame(() => this.breakpoints = newBreakpoint);
        }
    }

    private getBreakpoint(width: number): string {
        if (width >= this.lgThreshold - this.scrollBarWidth) return 'xl';
        if (width >= this.mdThreshold - this.scrollBarWidth) return 'lg';
        if (width >= this.smThreshold) return 'md';
        if (width >= this.xsThreshold) return 'sm';
        return 'xs';
    }

    render() {
        return html`<slot></slot>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-resize': EResize;
    }
}