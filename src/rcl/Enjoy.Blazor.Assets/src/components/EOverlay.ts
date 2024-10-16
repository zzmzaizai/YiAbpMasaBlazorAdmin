import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { styleMap } from 'lit/directives/style-map.js';
import EElement from '../internal/EElement.js'
import { watch } from '../internal/watch.js'

type Alignment = "flex-start" | "center" | "flex-end" | "stretch" | "baseline";
type Justification = "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly";

function hexToRgb(hex: string, opacity: number) {

    var h = hex.replace(/[^0-9A-Fa-f]/g, '')

    if (h.length === 3)
        h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]

    h = (h + "FFFFFF").substring(1, 7)

    const r = parseInt(hex.substring(1, 3), 16)
    const g = parseInt(hex.substring(3, 5), 16)
    const b = parseInt(hex.substring(5, 7), 16)
    const o = opacity < 0 || opacity > 1 ? 0 : opacity

    return `rgba(${r}, ${g}, ${b}, ${o})`
}

@customElement('e-overlay')
export default class EOverlay extends EElement {

    static styles: CSSResultGroup = [css`:host{display:contents}`]

    @property({ type: Boolean, reflect: true }) open = false

    @property({ type: Boolean, attribute: 'prevent-event' }) preventEvent: boolean

    @property({ type: Boolean, attribute: 'prevent-scroll' }) preventScroll: boolean

    @property({ type: Boolean, attribute: 'full-screen' }) fullScreen: boolean

    @property({ type: Number, attribute: 'z-index' }) zIndex: number = 9900

    @property({ type: Number }) opacity: number = 1

    @property({ type: Boolean }) transparent: boolean

    @property({ type: Boolean }) dismissable: boolean

    @property() alignment: Alignment = "center"

    @property() justification: Justification = "center"

    @property({ type: String, attribute: 'background-color' }) backgroundColor: string = "#FFFFFF"

    private handleTransitionend = (e: any) => {
        if (!this.open) {
            e.target.style.display = 'none'
        }
    }

    @watch('open', { waitUntilFirstUpdate: true })
    handleOpenChange() {
        const target = this.shadowRoot!.firstElementChild as HTMLElement
        if (this.open) {
            target.style.backgroundColor = hexToRgb(this.backgroundColor, this.opacity)
            target.style.display = 'flex'
        } else {
            target.style.backgroundColor = hexToRgb(this.backgroundColor, 0)
        }

        target.style.display = this.open ? 'flex' : 'none'
        this.emit('change', {
            detail: {
                open: this.open
            }
        })
    }

    render() {
        return html`
        <div style="${styleMap({
            inset: 0,
            pointerEvents: `${(this.preventEvent ? 'none' : 'auto')}`,
            width: '100%',
            height: '100%',
            zIndex: `${this.zIndex}`,
            display: `${(this.open ? 'flex' : 'none')}`,
            cursor: `${(this.transparent ? 'auto' : 'default')}`,
            position: `${(this.fullScreen ? 'fixed' : 'absolute')}`,
            overflow: `${(this.preventScroll ? 'hidden' : 'hidden auto')}`,
            backgroundColor: `${hexToRgb(this.backgroundColor, this.opacity)}`,
            transition: 'opacity 1s ease-in-out'
        })}"
            @transitionend=${this.handleTransitionend}>
            <div style="${styleMap({ display: 'flex', alignItems: this.alignment, justifyContent: this.justification, width: '100%', height: '100%' })}">
                <slot></slot>
            </div>
        </div>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-overlay': EOverlay
    }
}