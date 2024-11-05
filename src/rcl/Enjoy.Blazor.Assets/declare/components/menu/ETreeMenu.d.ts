import EElement from '../../internal/EElement.js';
import ETreeMenuItem from './ETreeMenuItem.js';
import type { CSSResultGroup } from 'lit';
export default class ETreeMenu extends EElement {
    static styles: CSSResultGroup;
    defaultSlot: HTMLSlotElement;
    expandedIconSlot: HTMLSlotElement;
    collapsedIconSlot: HTMLSlotElement;
    private lastFocusedItem;
    private mutationObserver;
    private clickTarget;
    constructor();
    connectedCallback(): Promise<void>;
    disconnectedCallback(): void;
    private initTreeItem;
    private handleTreeChanged;
    private selectItem;
    private getAllTreeItems;
    private focusItem;
    private handleKeyDown;
    private handleClick;
    handleMouseDown(event: MouseEvent): void;
    private handleFocusOut;
    private handleFocusIn;
    private handleSlotChange;
    /** @internal Returns the list of tree items that are selected in the tree. */
    get selectedItems(): ETreeMenuItem[];
    /** @internal Gets focusable tree items in the tree. */
    getFocusableItems(): ETreeMenuItem[];
    render(): import("lit-html").TemplateResult<1>;
}
