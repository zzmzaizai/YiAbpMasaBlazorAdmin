import { CSSResultGroup } from 'lit';
import EElement from '../internal/EElement.js';
export default class EDisplay extends EElement {
    static styles: CSSResultGroup;
    private _trigger?;
    private _animation?;
    private _showKeyframes;
    private _hideKeyframes;
    private _easing;
    show: string;
    hide: string;
    display: string;
    delay: number;
    direction: PlaybackDirection;
    duration: number;
    easing: string;
    endDelay: number;
    fill: FillMode;
    iterationStart: number;
    playbackRate: number;
    open: boolean;
    triggerId: string;
    handleVisibleChange(): void;
    private handleAnimationTrigger;
    private handleAnimationFinish;
    private destroyAnimation;
    private createAnimation;
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-display': EDisplay;
    }
}
