import { animations } from '../internal/animations.js'
import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import { watch } from '../internal/watch.js'
import EElement from '../internal/EElement.js'

export type AnimationFinishEvent = CustomEvent<Record<PropertyKey, never>>

declare global {
    interface GlobalEventHandlersEventMap {
        'animationfinish': AnimationFinishEvent
    }
}

@customElement('e-animation')
export default class EAnimation extends EElement {
    static styles: CSSResultGroup = [css`:host{display: inline-block}`]

    private _events: string[] = []
    private _keyframes: Partial<Record<string, Keyframe[]>>
    private _animation?: Animation
    private _hasStarted = false

    /** The name of the built-in animation to use. For custom animations, use the `keyframes` prop. */
    @property() name = 'rubberBand'

    /** The keyframes to use for the animation. If this is set, `name` will be ignored. */
    @property({ attribute: false }) keyframes?: Keyframe[]

    /**
     * Plays the animation. When omitted, the animation will be paused. This attribute will be automatically removed when
     * the animation finishes or gets canceled.
     */
    @property({ type: Boolean, reflect: true }) play = false

    /** The number of milliseconds to delay the start of the animation. */
    @property({ type: Number }) delay = 0

    /**
     * Determines the direction of playback as well as the behavior when reaching the end of an iteration.
     * [Learn more](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-direction)
     */
    @property() direction: PlaybackDirection = 'normal'

    /** The number of milliseconds each iteration of the animation takes to complete. */
    @property({ type: Number }) duration = 1000

    /**
     * The easing function to use for the animation. This can be a Shoelace easing function or a custom easing function
     * such as `cubic-bezier(0, 1, .76, 1.14)`.
     */
    @property() easing = 'linear'

    /** The number of milliseconds to delay after the active period of an animation sequence. */
    @property({ attribute: 'end-delay', type: Number }) endDelay = 0

    /** Sets how the animation applies styles to its target before and after its execution. */
    @property() fill: FillMode = 'auto'

    /** The number of iterations to run before the animation completes. Defaults to `Infinity`, which loops. */
    @property({ type: Number }) iterations = 1

    /** The offset at which to start the animation, usually between 0 (start) and 1 (end). */
    @property({ attribute: 'iteration-start', type: Number }) iterationStart = 0

    /**
     * Sets the animation's playback rate. The default is `1`, which plays the animation at a normal speed. Setting this
     * to `2`, for example, will double the animation's speed. A negative value can be used to reverse the animation. This
     * value can be changed without causing the animation to restart.
     */
    @property({ attribute: 'playback-rate', type: Number }) playbackRate = 1


    @property({ attribute: 'trigger-events', type: String }) triggerEvents = 'click'

    private handleTriggerEvent = () => {
        console.info('handleTriggerEvent')
        if (!this.play) {
            this.play = true
        }
    }

    private handleAnimationFinish = () => {
        console.info('handleAnimationFinish')
        this.play = false
        this._hasStarted = false
        this.emit('animationfinish')
    }

    private handleAnimationCancel = () => {
        console.info('handleAnimationCancel')
        this.play = false
        this._hasStarted = false
    }

    private async createAnimation() {
        const easing = animations.easings[this.easing] ?? this.easing
        const keyframes = this.keyframes ?? this._keyframes[this.name]
        if (!keyframes) {
            return false
        }

        this.destroyAnimation()
        this._animation = this.animate(keyframes, {
            easing,
            delay: this.delay,
            direction: this.direction,
            duration: this.duration,
            endDelay: this.endDelay,
            fill: this.fill,
            iterationStart: this.iterationStart,
            iterations: this.iterations < 1 ? Infinity : this.iterations
        })
        this._animation.updatePlaybackRate(this.playbackRate)
        this._animation.addEventListener('cancel', this.handleAnimationCancel)
        this._animation.addEventListener('finish', this.handleAnimationFinish)

        if (this.play) {
            this._hasStarted = true
        } else {
            this._animation.pause()
        }

        return true
    }

    private destroyAnimation() {
        if (this._animation) {
            this._animation.cancel()
            this._animation.removeEventListener('cancel', this.handleAnimationCancel)
            this._animation.removeEventListener('finish', this.handleAnimationFinish)
            this._hasStarted = false
        }
    }

    @watch([
        'name',
        'delay',
        'direction',
        'duration',
        'easing',
        'endDelay',
        'fill',
        'iterations',
        'iterationsStart',
        'keyframes'
    ])
    handleAnimationChange() {
        if (!this.hasUpdated) {
            return
        }

        this.createAnimation()
    }

    @watch('play')
    handlePlayChange() {
        if (this._animation) {
            if (this.play && !this._hasStarted) {
                this._hasStarted = true
            }

            if (this.play) {
                this._animation.play()
            } else {
                this._animation.pause()
            }

            return true
        }
        return false
    }

    @watch('playbackRate')
    handlePlaybackRateChange() {
        this._animation?.updatePlaybackRate(this.playbackRate)
    }

    connectedCallback() {
        super.connectedCallback()

        const events = ['mouseenter', 'mouseleave', 'click', 'dblclick']
        this._keyframes = animations as unknown as Partial<Record<string, Keyframe[]>>
        this._events = this.triggerEvents?.split(',').filter(event => events.includes(event))

        this.createAnimation()
        this._events.forEach(event => this.addEventListener(event, this.handleTriggerEvent))
    }

    disconnectedCallback() {
        super.disconnectedCallback()
        this.destroyAnimation()
        this._events.forEach(event => this.removeEventListener(event, this.handleTriggerEvent))
    }

    render() {
        return html`<slot></slot>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-animation': EAnimation
    }
}