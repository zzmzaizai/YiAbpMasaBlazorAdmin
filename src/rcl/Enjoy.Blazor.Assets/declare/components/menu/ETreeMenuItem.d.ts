import EElement from '../../internal/EElement.js';
import type { CSSResultGroup } from 'lit';
export default class ETreeMenuItem extends EElement {
    static styles: CSSResultGroup;
    static isTreeItem(node: Node): boolean;
    isLeaf: boolean;
    selectable: boolean;
    expanded: boolean;
    selected: boolean;
    disabled: boolean;
    childrenSlot: HTMLSlotElement;
    childrenContainer: HTMLDivElement;
    private itemRef;
    connectedCallback(): void;
    firstUpdated(): void;
    private animateCollapse;
    private isNestedItem;
    private handleChildrenSlotChange;
    private animateExpand;
    handleDisabledChange(): void;
    handleSelectedChange(): void;
    handleExpandedChange(): void;
    handleExpandAnimation(): void;
    /** Gets all the nested tree items in this node. */
    getChildrenItems({ includeDisabled }?: {
        includeDisabled?: boolean;
    }): ETreeMenuItem[];
    render(): import("lit-html").TemplateResult<1>;
}
