import EElement from '../../internal/EElement.js';
import { CSSResultGroup } from 'lit';
import ENavigationMenuItem from './ENavigationMenuItem.js';
export default class ENavigationMenu extends EElement {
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
    private getExpandButtonIcon;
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
    get selectedItems(): ENavigationMenuItem[];
    /** @internal Gets focusable tree items in the tree. */
    getFocusableItems(): ENavigationMenuItem[];
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-navigation-menu': ENavigationMenu;
    }
}
