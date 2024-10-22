import EElement from '../../internal/EElement.js';
import { CSSResultGroup, PropertyValueMap } from 'lit';
export default class ENavigationMenuItem extends EElement {
    static styles: CSSResultGroup;
    static isTreeItem(node: Node): boolean;
    indeterminate: boolean;
    isLeaf: boolean;
    /** Expands the tree item. */
    expanded: boolean;
    /** Draws the tree item in a selected state. */
    selected: boolean;
    /** Disables the tree item. */
    disabled: boolean;
    defaultSlot: HTMLSlotElement;
    childrenSlot: HTMLSlotElement;
    itemElement: HTMLDivElement;
    childrenContainer: HTMLDivElement;
    expandButtonSlot: HTMLSlotElement;
    connectedCallback(): void;
    firstUpdated(): void;
    private animateCollapse;
    private isNestedItem;
    private handleChildrenSlotChange;
    protected willUpdate(changedProperties: PropertyValueMap<ENavigationMenuItem> | Map<PropertyKey, unknown>): void;
    private animateExpand;
    handleDisabledChange(): void;
    handleSelectedChange(): void;
    handleExpandedChange(): void;
    handleExpandAnimation(): void;
    /** Gets all the nested tree items in this node. */
    getChildrenItems({ includeDisabled }?: {
        includeDisabled?: boolean;
    }): ENavigationMenuItem[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-navigation-menu-item': ENavigationMenuItem;
    }
}
