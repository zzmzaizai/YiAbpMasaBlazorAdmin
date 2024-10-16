import { animations } from '../internal/animations.js'
import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { watch } from '../internal/watch.js'
import EElement from '../internal/EElement.js'

@customElement('e-display')
export default class EDisplay extends EElement {
    static styles: CSSResultGroup = [css`:host{display:none}`]

    private _trigger?: Element | null
    private _animation?: Animation
    private _showKeyframes: Keyframe[]
    private _hideKeyframes: Keyframe[]
    private _easing: string

    @property({ type: String }) show: string = 'slideInDown'

    @property({ type: String }) hide: string = 'slideOutUp'

    @property({ type: String }) display: string = 'block'

    @property({ type: Number }) delay = 0

    @property() direction: PlaybackDirection = 'normal'

    @property({ type: Number }) duration = 500

    @property() easing = 'linear'

    @property({ attribute: 'end-delay', type: Number }) endDelay = 0

    @property() fill: FillMode = 'auto'

    @property({ attribute: 'iteration-start', type: Number }) iterationStart = 0

    @property({ attribute: 'playback-rate', type: Number }) playbackRate = 1

    @property({ type: Boolean, reflect: true }) open = false

    @property({ attribute: 'trigger-id', type: String }) triggerId: string

    @watch('open', { waitUntilFirstUpdate: true })
    handleVisibleChange() {
        this.createAnimation()
    }

    private handleAnimationTrigger = () => {
        console.info('handleAnimationTrigger');
        this.open = !this.open
        this.emit('change', {
            detail: {
                open: this.open
            }
        })
    }

    private handleAnimationFinish = (e: any) => {
        console.info('handleAnimationFinish');
        if (!this.open) {
            e.target.effect.target.style.display = 'none'
        }
    }

    private destroyAnimation() {
        if (this._animation) {
            this._animation.cancel()
            this._animation.removeEventListener('finish', this.handleAnimationFinish)
        }
    }

    private async createAnimation() {
        const keyframes = this.open ? this._showKeyframes : this._hideKeyframes
        this.style.display = this.display 
        this.destroyAnimation()
        this._animation = this.animate(keyframes, {
            delay: this.delay,
            direction: this.direction,
            duration: this.duration,
            easing: this._easing,
            endDelay: this.endDelay,
            fill: this.fill,
            iterationStart: this.iterationStart,
            iterations: 1,
            playbackRate: this.playbackRate
        })
        this._animation.addEventListener('finish', this.handleAnimationFinish)
        console.info(this._showKeyframes);
        console.info(this._hideKeyframes);
    }

    connectedCallback() {
        super.connectedCallback()

        const keyframes = animations as unknown as Partial<Record<string, Keyframe[]>>
        this._showKeyframes = keyframes[this.show] ?? keyframes['fadeIn']!
        this._hideKeyframes = keyframes[this.hide] ?? keyframes['fadeOut']!
        this._easing = animations.easings[this.easing] ?? this.easing

        this.style.display = this.open ? this.display : 'none'


    }

    disconnectedCallback() {
        super.disconnectedCallback()
        this.destroyAnimation()

        this._trigger?.removeEventListener("click", this.handleAnimationTrigger)
    }

    firstUpdated() {
        if (this.triggerId) {
            this._trigger = document.getElementById(this.triggerId)
        }
        else {
            const triggerSlot = this.renderRoot!.lastElementChild as HTMLSlotElement
            const elements = triggerSlot.assignedElements();
            if (elements?.length > 0)
                this._trigger = elements[0];
        }

        this._trigger?.addEventListener("click", this.handleAnimationTrigger)
        console.info(this._trigger);
    }

    render() {
        return html`<slot></slot><slot name="trigger"></slot>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-display': EDisplay
    }
}