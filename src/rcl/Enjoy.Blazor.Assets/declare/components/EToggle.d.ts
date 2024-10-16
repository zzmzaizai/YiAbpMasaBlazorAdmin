import { CSSResultGroup } from 'lit';
import EElement from '../internal/EElement.js';
export default class EToggle extends EElement {
    static styles: CSSResultGroup;
    private _target?;
    private _trigger?;
    private _animation?;
    event: string;
    targetId: string;
    effectProp: string;
    anchorProp: string;
    effect: boolean;
    effected: object;
    restored: object;
    animation: string;
    stopPropagation: boolean;
    private get stateProp();
    private mergeProps;
    private updateState;
    private handleToggle;
    private handleMouseleave;
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-toggle': EToggle;
    }
}
