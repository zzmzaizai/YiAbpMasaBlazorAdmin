import EElement from '../../internal/EElement.js'
import { html, css } from 'lit';
import { customElement, query } from 'lit/decorators.js';
import { clamp } from '../../internal/math.js';
import baseStyles from '../../styles/base.js';
import ETreeMenuItem from './ETreeMenuItem.js';
import type { CSSResultGroup } from 'lit';

@customElement('e-tree-menu')
export default class ETreeMenu extends EElement {
    static styles: CSSResultGroup = [baseStyles, css`
    :host {
        --indent-guide-color: var(--e-color-neutral-400);
        --indent-guide-offset: 0;
        --indent-guide-style: solid;
        --indent-guide-width: 0;
        --indent-size: 1.25rem;
        display: block;
        font-size: 0;
    }`];

    @query('slot:not([name])') defaultSlot: HTMLSlotElement;
    @query('slot[name=expand-icon]') expandedIconSlot: HTMLSlotElement;
    @query('slot[name=collapse-icon]') collapsedIconSlot: HTMLSlotElement;

    //
    // A collection of all the items in the tree, in the order they appear. The collection is live, meaning it is
    // automatically updated when the underlying document is changed.
    //
    private lastFocusedItem: ETreeMenuItem | null;
    private mutationObserver: MutationObserver;
    private clickTarget: ETreeMenuItem | null = null;

    constructor() {
        super();
        this.addEventListener('focusin', this.handleFocusIn);
        this.addEventListener('focusout', this.handleFocusOut);
    }

    async connectedCallback() {
        super.connectedCallback();

        this.setAttribute('role', 'tree');
        this.setAttribute('tabindex', '0');

        await this.updateComplete;

        this.mutationObserver = new MutationObserver(this.handleTreeChanged);
        this.mutationObserver.observe(this, { childList: true, subtree: true });
    }

    disconnectedCallback() {
        super.disconnectedCallback();

        this.mutationObserver.disconnect();
    }

    // Initializes new items by setting the `selectable` property and the expanded/collapsed icons if any
    private initTreeItem = (item: ETreeMenuItem) => {
        item.selectable = false;
    };

    private handleTreeChanged = (mutations: MutationRecord[]) => {
        for (const mutation of mutations) {
            const addedNodes: ETreeMenuItem[] = [...mutation.addedNodes].filter(ETreeMenuItem.isTreeItem) as ETreeMenuItem[];
            const removedNodes = [...mutation.removedNodes].filter(ETreeMenuItem.isTreeItem) as ETreeMenuItem[];

            addedNodes.forEach(this.initTreeItem);

            if (this.lastFocusedItem && removedNodes.includes(this.lastFocusedItem)) {
                this.lastFocusedItem = null;
            }
        }
    };

    private selectItem(selectedItem: ETreeMenuItem) {
        //const previousSelection = [...this.selectedItems];

        if (selectedItem.isLeaf) {
            const items = this.getAllTreeItems();
            for (const item of items) {
                item.selected = item === selectedItem;
            }
        } else {
            selectedItem.expanded = !selectedItem.expanded;
        }

        //const nextSelection = this.selectedItems;

        //if (
        //    previousSelection.length !== nextSelection.length ||
        //    nextSelection.some(item => !previousSelection.includes(item))
        //) {
        //    // Wait for the tree items' DOM to update before emitting
        //    Promise.all(nextSelection.map(el => el.updateComplete)).then(() => {
        //        this.emit('sl-selection-change', { detail: { selection: nextSelection } });
        //    });
        //}
    }

    private getAllTreeItems() {
        return [...this.querySelectorAll<ETreeMenuItem>('e-tree-menu-item')];
    }

    private focusItem(item?: ETreeMenuItem | null) {
        item?.focus();
    }

    private handleKeyDown(event: KeyboardEvent) {
        // Ignore key presses we aren't interested in
        if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft', 'Home', 'End', 'Enter', ' '].includes(event.key)) {
            return;
        }

        // Ignore key presses when focus is inside a text field. This prevents the component from hijacking nested form
        // controls that exist inside tree items.
        if (event.composedPath().some((el: HTMLElement) => ['input', 'textarea'].includes(el?.tagName?.toLowerCase()))) {
            return;
        }

        const items = this.getFocusableItems();
        const isLtr = this.calcDir() === 'ltr';
        const isRtl = this.calcDir() === 'rtl';

        if (items.length > 0) {
            event.preventDefault();
            const activeItemIndex = items.findIndex(item => item.matches(':focus'));
            const activeItem: ETreeMenuItem | undefined = items[activeItemIndex];

            const focusItemAt = (index: number) => {
                const item = items[clamp(index, 0, items.length - 1)];
                this.focusItem(item);
            };
            const toggleExpand = (expanded: boolean) => {
                activeItem.expanded = expanded;
            };

            if (event.key === 'ArrowDown') {
                // Moves focus to the next node that is focusable without opening or closing a node.
                focusItemAt(activeItemIndex + 1);
            } else if (event.key === 'ArrowUp') {
                // Moves focus to the next node that is focusable without opening or closing a node.
                focusItemAt(activeItemIndex - 1);
            } else if ((isLtr && event.key === 'ArrowRight') || (isRtl && event.key === 'ArrowLeft')) {
                //
                // When focus is on a closed node, opens the node; focus does not move.
                // When focus is on a open node, moves focus to the first child node.
                // When focus is on an end node (a tree item with no children), does nothing.
                //
                if (!activeItem || activeItem.disabled || activeItem.expanded) {
                    focusItemAt(activeItemIndex + 1);
                } else {
                    toggleExpand(true);
                }
            } else if ((isLtr && event.key === 'ArrowLeft') || (isRtl && event.key === 'ArrowRight')) {
                //
                // When focus is on an open node, closes the node.
                // When focus is on a child node that is also either an end node or a closed node, moves focus to its parent node.
                // When focus is on a closed `tree`, does nothing.
                //
                if (!activeItem || activeItem.disabled || activeItem.isLeaf || !activeItem.expanded) {
                    focusItemAt(activeItemIndex - 1);
                } else {
                    toggleExpand(false);
                }
            } else if (event.key === 'Home') {
                // Moves focus to the first node in the tree without opening or closing a node.
                focusItemAt(0);
            } else if (event.key === 'End') {
                // Moves focus to the last node in the tree that is focusable without opening the node.
                focusItemAt(items.length - 1);
            } else if (event.key === 'Enter' || event.key === ' ') {
                // Selects the focused node.
                if (!activeItem.disabled) {
                    this.selectItem(activeItem);
                }
            }
        }
    }

    private handleClick(event: Event) {
        const target = event.target as ETreeMenuItem;
        const treeItem = target.closest('e-tree-menu-item')! as ETreeMenuItem;
        const isExpandButton = event
            .composedPath()
            .some((el: HTMLElement) => el?.classList?.contains('tree-item__expand-button'));

        //
        // Don't Do anything if there's no tree item, if it's disabled, or if the click doesn't match the initial target
        // from mousedown. The latter case prevents the user from starting a click on one item and ending it on another,
        // causing the parent node to collapse.
        //
        // See https://github.com/shoelace-style/shoelace/issues/1082
        //
        if (!treeItem || treeItem.disabled || target !== this.clickTarget) {
            return;
        }
        console.info(target.tagName + ' handleClick ' + isExpandButton);
        if (isExpandButton) {
            treeItem.expanded = !treeItem.expanded;
        } else {
            this.selectItem(treeItem);
        }
    }

    handleMouseDown(event: MouseEvent) {
        // Record the click target so we know which item the click initially targeted
        this.clickTarget = event.target as ETreeMenuItem;
    }

    private handleFocusOut = (event: FocusEvent) => {
        const relatedTarget = event.relatedTarget as HTMLElement;

        // If the element that got the focus is not in the tree
        if (!relatedTarget || !this.contains(relatedTarget)) {
            this.tabIndex = 0;
        }
    };

    private handleFocusIn = (event: FocusEvent) => {
        const target = event.target as ETreeMenuItem;

        // If the tree has been focused, move the focus to the last focused item
        if (event.target === this) {
            this.focusItem(this.lastFocusedItem || this.getAllTreeItems()[0]);
        }

        // If the target is a tree item, update the tabindex
        if (ETreeMenuItem.isTreeItem(target) && !target.disabled) {
            if (this.lastFocusedItem) {
                this.lastFocusedItem.tabIndex = -1;
            }
            this.lastFocusedItem = target;
            this.tabIndex = -1;

            target.tabIndex = 0;
        }
    };

    private handleSlotChange() {
        const items = this.getAllTreeItems();
        items.forEach(this.initTreeItem);
    }

    /** @internal Returns the list of tree items that are selected in the tree. */
    get selectedItems(): ETreeMenuItem[] {
        const items = this.getAllTreeItems();
        const isSelected = (item: ETreeMenuItem) => item.selected;

        return items.filter(isSelected);
    }

    /** @internal Gets focusable tree items in the tree. */
    getFocusableItems() {
        const items = this.getAllTreeItems();
        const collapsedItems = new Set();

        return items.filter(item => {
            // Exclude disabled elements
            if (item.disabled) return false;

            // Exclude those whose parent is collapsed or loading
            const parent: ETreeMenuItem | null | undefined = item.parentElement?.closest('[role=treeitem]');
            if (parent && (!parent.expanded || collapsedItems.has(parent))) {
                collapsedItems.add(item);
            }

            return !collapsedItems.has(item);
        });
    }

    render() {
        return html`
          <div
            part="base"
            style="margin-block: 0.5rem;"
            @click=${this.handleClick}
            @keydown=${this.handleKeyDown}
            @mousedown=${this.handleMouseDown}
          >
            <slot @slotchange=${this.handleSlotChange}></slot>
          </div>
        `;
    }
}
