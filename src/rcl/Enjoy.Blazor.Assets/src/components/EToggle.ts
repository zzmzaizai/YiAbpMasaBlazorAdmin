import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import EElement from '../internal/EElement.js'
import { animations } from '../internal/animations.js'

@customElement('e-toggle')
export default class EToggle extends EElement {
    static styles: CSSResultGroup = [css`:host{display:contents}`]

    private _target?: any
    private _trigger?: HTMLElement | null
    private _animation?: Animation

    @property({ type: String }) event: string = 'click'

    @property({ type: String, attribute: 'target-id' }) targetId: string

    @property({ type: String, attribute: 'effect-prop' }) effectProp: string

    @property({ type: String, attribute: 'anchor-prop' }) anchorProp: string

    @property({ type: Boolean }) effect = false

    @property({ type: Object }) effected: object

    @property({ type: Object }) restored: object

    @property({ type: String }) animation: string

    @property({ type: Boolean, attribute: 'stop-propagation' }) stopPropagation = false

    private get stateProp() {
        return this.effectProp ?? 'blazortoggled'
    }

    private mergeProps = (target: any, merge: any) => {
        if (!merge) return
        for (let key in merge) {
            if (key == this.stateProp)
                continue
            let k = key.toLowerCase()
            if (k != 'id' && k != 'name') {
                target[key] = merge[key]
            }
        }
    }

    private updateState = () => {
        if (this._target) {
            let prop = this.stateProp
            if (this._target[prop] == true) {
                this._target[prop] = false
                this.mergeProps(this._target, this.restored)
            }
            else {
                this._target[prop] = true
                this.mergeProps(this._target, this.effected)
            }
        }
    }

    private handleToggle = (e: any) => {
        if (this.stopPropagation)
            e.stopPropagation()

        if (this._animation)
            this._animation.play()

        this.updateState()
    }

    private handleMouseleave = (e: any) => {
        let prop = this.stateProp
        if (e.target[prop] == true) {
            e.target[prop] = false
            this.mergeProps(e.target, this.restored)
        }
    }

    connectedCallback() {
        super.connectedCallback()
        this._target = null
        this._trigger = null
    }

    disconnectedCallback() {
        super.disconnectedCallback()
        this._trigger?.removeEventListener(this.event, this.handleToggle)
        this._animation?.cancel();
        if (this._target && this._target.hasAttribute('leave-restore')) {
            this._target.removeEventListener('mouseleave', this.handleMouseleave)
        }
    }

    firstUpdated() {
        if (!this.renderRoot || this.renderRoot.childElementCount == 0)
            return

        const slot = this.renderRoot.firstElementChild as HTMLSlotElement
        this._trigger = slot.assignedElements()[0] as HTMLElement

        if (this.targetId) {
            const element = document.getElementById(this.targetId)
            if (element)
                this._target = element
            else
                return
        }
        else {
            const targetSlot = this.renderRoot.lastElementChild as HTMLSlotElement
            const elements = targetSlot.assignedElements();
            this._target = elements?.length > 0 ? elements[0] : this._trigger;
        }

        if (this.anchorProp && this._target && this._target != this._trigger) {
            this._target[this.anchorProp] = this._trigger

            if (this._target.hasAttribute('leave-restore')) {
                this._target.addEventListener('mouseleave', this.handleMouseleave)
            }
        }

        this._trigger.addEventListener(this.event, this.handleToggle)

        if (this.animation) {
            const keyframes = (animations as unknown as Partial<Record<string, Keyframe[]>>)[this.animation]
            if (keyframes) {
                this._animation = this._trigger.animate(keyframes, {
                    delay: 0,
                    direction: 'normal',
                    duration: 500,
                    easing: 'linear',
                    endDelay: 0,
                    fill: 'auto',
                    iterationStart: 0,
                    iterations: 1,
                    playbackRate: 1
                });
                this._animation.pause()
            }
        }

        if (this.effect) {
            this._target[this.stateProp] = true
            this.mergeProps(this._target, this.effected)
        }
    }

    render() {
        return html`<slot></slot><slot name="target"></slot>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-toggle': EToggle
    }
}