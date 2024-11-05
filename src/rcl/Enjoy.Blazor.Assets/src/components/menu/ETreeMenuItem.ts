import EElement from '../../internal/EElement.js'
import { html, css } from 'lit';
import { animateTo, shimKeyframesHeightAuto, stopAnimations } from '../../internal/animate.js';
import { getAnimation, setDefaultAnimation } from '../../utilities/animation-registry.js';
import { customElement, property, query, state } from 'lit/decorators.js';
import { createRef,ref } from 'lit/directives/ref.js';
import { classMap } from 'lit/directives/class-map.js';
import { watch } from '../../internal/watch.js';
import { chevron_down } from '../../internal/icon.js';
import ripplet from 'ripplet.js';
import baseStyles from '../../styles/base.js';
import type { CSSResultGroup } from 'lit'; 

@customElement('e-tree-menu-item')
export default class ETreeMenuItem extends EElement {
    static styles: CSSResultGroup = [baseStyles, css`
    :host {
        display: block;
        outline: 0;
        z-index: 0;
    }

    :host(:focus) {
        outline: none;
    }

    .tree-item {
        position: relative;
        display: flex;
        align-items: stretch;
        flex-direction: column;
        color: var(--e-font-color);
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
    }

    .tree-item__expand-button,
    .tree-item__label {
        font-family: var(--e-font);
        font-size: var(--e-font-size);
        font-weight: var(--e-font-weight);
        line-height: var(--e-line-height);
    }

    .tree-item__indentation {
        display: block;
        width: 1em;
        flex-shrink: 0;
    }

    .tree-item__expand-button {
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: content-box;
        padding: 0.5rem;
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        cursor: pointer;
        font-size: var(--e-icon-font-size);
    }

    .prefix-icon{
        align-items: center;
        display: inline-flex;
        font-feature-settings: "liga";
        font-size: var(--e-icon-font-size);
        justify-content: center;
        letter-spacing: normal;
        line-height: 1;
        position: relative;
        text-indent: 0;
        transition: .3s cubic-bezier(.25,.8,.5,1), visibility 0s;
        vertical-align: middle;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;           
        margin-inline-end: 1rem;
    }

    .tree-item__expand-button {
        transition: 250ms rotate ease;
        rotate: 180deg;
    }

    .tree-item--expanded{
        color: var(--e-menu-item__active-color);
    }

    .tree-item--expanded .tree-item__expand-button {
        rotate: 0deg;
    }

    .tree-item__expand-button--hidden {
        display: none;
    }

    .tree-item__item {
        display: flex;
        align-items: center;
        /*border-inline-end: solid 3px transparent;*/
        min-height:3rem;
        padding-inline: 1rem;
        position: relative;
        color: inherit;
    }

    .tree-item--disabled .tree-item__item {
        opacity: 0.5;
        outline: none;
        cursor: not-allowed;
    }

    /*
    :host(:focus-visible) .tree-item__item {
        outline: solid 3px var(--e-color-primary);
        outline-offset: 1px;
        z-index: 2;
    }

    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item{
        color: var(--e-color-primary-text);
        background-color: var(--e-color-primary);
        border-inline-end-color: var(--e-color-primary-text);
    }

    :host(:not([aria-disabled='true'])) .tree-item__item:hover{
        background-color: var(--e-color-neutral-300);
    }
    */

    :host(:not([aria-disabled='true'])) .tree-item__item:before {
        background-color: currentColor;
        bottom: 0;
        content: "";
        left: 0;
        opacity: 0;
        pointer-events: none;
        position: absolute;
        right: 0;
        top: 0;
        transition: .3s cubic-bezier(.25,.8,.5,1);
    }

    :host(:not([aria-disabled='true'])) .tree-item__item:hover::before {
        opacity: var(--e-menu-item__hover-opacity);
    }

    :host(:not([aria-disabled='true'])) .tree-item__item:focus::before,
    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item::before,
    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item:hover::before {
        opacity: var(--e-menu-item__active-opacity);
    }

    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item:focus::before{
        opacity: var(--e-menu-item__focus-opacity);
    }


    .tree-item__label {
        transition: 150ms color;
        flex: 1 1 auto;
        display: inline-block;
        text-overflow: ellipsis;
        overflow: hidden;
    }

    .tree-item__children {
        display: block;
        font-size: calc(1em + var(--indent-size, 1rem));
    }

    /* Indentation lines */
    .tree-item__children {
        position: relative;
    }

    .tree-item__children::before {
        content: '';
        position: absolute;
        top: var(--indent-guide-offset);
        bottom: var(--indent-guide-offset);
        left: calc(1em - (var(--indent-guide-width) / 2) + 8px);
        border-inline-end: var(--indent-guide-width) var(--indent-guide-style) var(--indent-guide-color);
        /*z-index: 1;*/
    }

    .tree-item--rtl .tree-item__children::before {
        left: auto;
        right: 1em;
    }

    .icon {
        display: inline-block;
        width: 1em;
        height: 1em;
        box-sizing: content-box !important;
    }

    @media (forced-colors: active) {
    :host(:not([aria-disabled='true'])) .tree-item--selected .tree-item__item {
        outline: dashed 1px SelectedItem;
    }
    }`];

    static isTreeItem(node: Node) {
        return node instanceof Element && node.getAttribute('role') === 'treeitem';
    }

    @state() isLeaf = false;
    @state() selectable = false;

    @property({ type: Boolean, reflect: true }) expanded = false;
    @property({ type: Boolean, reflect: true }) selected = false;
    @property({ type: Boolean, reflect: true }) disabled = false;

    //@query('slot:not([name])') defaultSlot: HTMLSlotElement;
    @query('slot[name=children]') childrenSlot: HTMLSlotElement;
    //@query('.tree-item__item') itemElement: HTMLDivElement;
    @query('.tree-item__children') childrenContainer: HTMLDivElement;
    //@query('.tree-item__expand-button slot') expandButtonSlot: HTMLSlotElement;

    private itemRef = createRef();
     

    connectedCallback() {
        super.connectedCallback();

        this.setAttribute('role', 'treeitem');
        this.setAttribute('tabindex', '-1');

        if (this.isNestedItem()) {
            this.slot = 'children';
        }
    }

    firstUpdated() {
        this.childrenContainer.hidden = !this.expanded;
        this.childrenContainer.style.height = this.expanded ? 'auto' : '0';

        this.itemRef.value!.addEventListener('pointerdown', ripplet);

        this.isLeaf = this.getChildrenItems().length === 0;
        this.handleExpandedChange();
    }

    private async animateCollapse() {
        await stopAnimations(this.childrenContainer);

        const { keyframes, options } = getAnimation(this, 'tree-item.collapse', { dir: this.calcDir() });
        await animateTo(
            this.childrenContainer,
            shimKeyframesHeightAuto(keyframes, this.childrenContainer.scrollHeight),
            options
        );
        this.childrenContainer.hidden = true;
    }

    // Checks whether the item is nested into an item
    private isNestedItem(): boolean {
        const parent = this.parentElement;
        return !!parent && ETreeMenuItem.isTreeItem(parent);
    }

    private handleChildrenSlotChange() {
        this.isLeaf = this.getChildrenItems().length === 0;
    }

    private async animateExpand() {
        await stopAnimations(this.childrenContainer);
        this.childrenContainer.hidden = false;

        const { keyframes, options } = getAnimation(this, 'tree-item.expand', { dir: this.calcDir() });
        await animateTo(
            this.childrenContainer,
            shimKeyframesHeightAuto(keyframes, this.childrenContainer.scrollHeight),
            options
        );
        this.childrenContainer.style.height = 'auto';
    }

    @watch('disabled')
    handleDisabledChange() {
        this.setAttribute('aria-disabled', this.disabled ? 'true' : 'false');
    }

    @watch('selected')
    handleSelectedChange() {
        this.setAttribute('aria-selected', this.selected ? 'true' : 'false');
    }

    @watch('expanded', { waitUntilFirstUpdate: true })
    handleExpandedChange() {
        if (!this.isLeaf) {
            this.setAttribute('aria-expanded', this.expanded ? 'true' : 'false');
        } else {
            this.removeAttribute('aria-expanded');
        }
    }

    @watch('expanded', { waitUntilFirstUpdate: true })
    handleExpandAnimation() {
        if (this.expanded) {
            this.animateExpand();
        } else {
            this.animateCollapse();
        }
    }

    /** Gets all the nested tree items in this node. */
    getChildrenItems({ includeDisabled = true }: { includeDisabled?: boolean } = {}): ETreeMenuItem[] {
        return this.childrenSlot
            ? ([...this.childrenSlot.assignedElements({ flatten: true })].filter(
                (item: ETreeMenuItem) => ETreeMenuItem.isTreeItem(item) && (includeDisabled || !item.disabled)
            ) as ETreeMenuItem[])
            : [];
    }

    render() {
        return html`
          <div
            part="base"
            class="${classMap({
                'tree-item': true,
                'tree-item--expanded': this.expanded,
                'tree-item--selected': this.selected,
                'tree-item--disabled': this.disabled,
                'tree-item--leaf': this.isLeaf,
                'tree-item--has-expand-button': !this.isLeaf,
                'tree-item--rtl': this.calcDir() === 'rtl'
            })}"
          >
            <div
              ${ref(this.itemRef)}
              class="tree-item__item"
              part="item ${this.disabled ? 'item--disabled' : ''} ${this.expanded ? 'item--expanded' : ''} ${this.selected ? 'item--selected' : ''}">
              <div class="tree-item__indentation" part="indentation"></div>

              <div part="prefix-icon" class="prefix-icon">
                <slot name="prefix-icon"></slot>
              </div>

              <slot class="tree-item__label" part="label"></slot>

              <div part="expand-button" class=${classMap({'tree-item__expand-button': true,'tree-item__expand-button--hidden': this.isLeaf})} aria-hidden="true">
                <div class="icon" aria-hidden="true">
                    ${chevron_down}
                </div>
              </div>
            </div>

            <div class="tree-item__children" part="children" role="group">
              <slot name="children" @slotchange="${this.handleChildrenSlotChange}"></slot>
            </div>
          </div>`;
    }
}

setDefaultAnimation('tree-item.expand', {
  keyframes: [
    { height: '0', opacity: '0', overflow: 'hidden' },
    { height: 'auto', opacity: '1', overflow: 'hidden' }
  ],
  options: { duration: 250, easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)' }
});

setDefaultAnimation('tree-item.collapse', {
  keyframes: [
    { height: 'auto', opacity: '1', overflow: 'hidden' },
    { height: '0', opacity: '0', overflow: 'hidden' }
  ],
  options: { duration: 200, easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)' }
});
