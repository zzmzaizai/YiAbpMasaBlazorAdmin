import { CSSResultGroup, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

function throttle<T extends Function>(func: T, wait: number) {
    let timeout: number | undefined;
    let previous = 0;
    return function (this: any, ...args: any[]) {
        const context = this;
        const now = Date.now();
        const remaining = wait - (now - previous);
        clearTimeout(timeout);
        if (remaining <= 0) {
            previous = now;
            func.apply(context, args);
        } else {
            timeout = setTimeout(() => {
                previous = Date.now();
                func.apply(context, args);
            }, remaining);
        }
    };
}
function getWidth(element: HTMLElement): number {
    return element.clientWidth == 0 ? (element.parentElement ? getWidth(element.parentElement) : 0) : element.clientWidth;
}

@customElement('e-dg')
export default class EDG extends EElement {
    static styles: CSSResultGroup = [css`
    :host {
        display: flex;
        flex-direction: column;
        position: relative;
        font-size: var(--e-dg__font-size);
        font-family: var(--e-dg__cfont-family);
        color: var(--e-dg__color);
        box-sizing: border-box!important;
        border-radius: 4px;
        border: var(--e-dg__border-width) solid var(--e-dg__border-color);
        box-shadow: 0px 2px 1px -1px rgba(0, 0, 0, 0.2), 0px 1px 1px 0px rgba(0, 0, 0, 0.14), 0px 1px 3px 0px rgba(0, 0, 0, 0.12);
        background: var(--e-dg__background);
        min-width: 480px;
        min-height: 400px;
        height: 100%;
    }
    ::slotted(.e-dg__topbar) {
        display: contents;
    }
    ::slotted(.e-dg__pager){
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        font-size: .75rem;
        padding: 0 8px;
    }
    ::slotted(.e-dg__ghost) {
      position: absolute;
      top: -200px;
      left: -200px;
      border-radius: 4px;
      box-sizing: border-box;
      border: var(--e-dg__border-width) solid var(--e-dg__border-color);
      opacity: 1;
      font-weight: bold;
      font-size: 1rem;
      padding: 2px 2px 2px 16px;
      width: 120px;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      color: var(--e-dg__color);
      background: var(--e-dg__background);
    }`]

    private _isBreaked: boolean;
    private _resizeObserver?: ResizeObserver;
    private _clickTimer = 0;
    private _clickTimeStamp = 0;
    private _dotNetInternop?: any;
    private _elementSetting?: any;
    private _dragingData?: any;

    _dgDrag?: any;

    dgHead?: any;
    dgBody?: any;

    @property({ type: Number, reflect: true, attribute: 'break-width' }) breakWidth = 0;

    bindDotNetWithElement = (dotNetObjectReference: any, setting?: object) => {
        this._dotNetInternop = dotNetObjectReference;
        this._elementSetting = setting;
    }

    connectedCallback() {
        super.connectedCallback()

        const container = this;
        const isIgnore = (target: HTMLElement, effects: Array<string>) => {
            const effect = target.dataset.effect;
            if (!effect || (effect && effects.indexOf(effect) === -1))
                return true;

            return target.dataset.tblId !== container.id;
        }
        const createClickArg = (event: MouseEvent, isDblClick: boolean, rowName: string, colId: string) => {
            return {
                isDblClick,
                rowName,
                colId,
                detail: event.detail,
                screenX: event.screenX,
                screenY: event.screenY,
                clientX: event.clientX,
                clientY: event.clientY,
                offsetX: event.offsetX,
                offsetY: event.offsetY,
                pageX: event.pageX,
                pageY: event.pageY,
                movementX: event.movementX,
                movementY: event.movementY,
                button: event.button,
                buttons: event.buttons,
                ctrlKey: event.ctrlKey,
                shiftKey: event.shiftKey,
                altKey: event.altKey,
                metaKey: event.metaKey,
                type: event.type
            };
        }

        // Monitor changes in size and make initial judgments based on the value of BreakWidth.
        if (this.breakWidth > 0)
            this._isBreaked = getWidth(container) <= this.breakWidth;

        this._resizeObserver = new ResizeObserver((entries => {
            requestAnimationFrame(() => {
                if (this.breakWidth > 0) {
                    var size = entries[0].contentBoxSize[0].inlineSize;
                    var breaked = size <= this.breakWidth && size > 0;
                    if (this._isBreaked != breaked) {
                        this._isBreaked = breaked;
                        container._dotNetInternop?.invokeMethodAsync('OnBreak', breaked);
                    }
                }

                this.dgHead?.updateWidth();
            });
        }));
        this._resizeObserver.observe(container, { threshold: [0.01] } as any);

        // Monitor element events with resize effect to adjust column width.
        container.addEventListener('mousedown', event => {
            const target = event.target as HTMLElement;
            if (isIgnore(target, ['resize']))
                return;

            const colId = target.dataset.colId;
            var resizer: any = {
                colId: colId,
                value: null as unknown as number,
                property: `--${colId}`,
                clientX: event.clientX,
                width: target.parentElement!.getBoundingClientRect().width,
                minWidth: parseInt(target.dataset.minWidth || '0', 10),
                maxWidth: parseInt(target.dataset.maxWidth || '0', 10),
                mouseUpHandler: () => {
                    if (resizer) {
                        document.removeEventListener('mousemove', resizer.throttledMouseMoveHandler);
                        document.removeEventListener('mouseup', resizer.mouseUpHandler);
                        document.removeEventListener('touchmove', resizer.throttledTouchMoveHandler)
                        document.removeEventListener('touchend', resizer.mouseUpHandler);
                        const resizeColId = resizer.colId;
                        const resizeWidth = resizer.value;
                        resizer = undefined;
                        container._dotNetInternop?.invokeMethodAsync('OnResize', resizeColId, resizeWidth);
                    }
                },
                throttledMouseMoveHandler: throttle((e: any) => {
                    if (resizer) {
                        var width = resizer.width - (resizer.clientX - e.clientX);
                        if ((resizer.minWidth <= 0 || (width >= resizer.minWidth && width > 0)) && (resizer.maxWidth <= 0 || width <= resizer.maxWidth)) {
                            resizer.value = width;
                            requestAnimationFrame(() => {
                                if (resizer) {
                                    container.dgBody?.style.setProperty(resizer.property, resizer.value + 'px');
                                    container.dgHead?.updateWidth();
                                }
                            });
                        }
                    }
                }, 100),
                throttledTouchMoveHandler: throttle((e: any) => {
                    if (e.targetTouches[0]) resizer.throttledMouseMoveHandler(e.targetTouches[0]);
                }, 100)
            };
            document.addEventListener('mousemove', resizer.throttledMouseMoveHandler);
            document.addEventListener('mouseup', resizer.mouseUpHandler);
            document.addEventListener('touchmove', resizer.throttledTouchMoveHandler, { passive: true })
            document.addEventListener('touchend', resizer.mouseUpHandler, { passive: true });
        });

        // Listen for element events with the effect of drop, place them in a dropable container, 
        // and use column dragging to reorder, group, and configure them.
        container.addEventListener('dragstart', event => {
            const target = event.target as HTMLElement;
            if (isIgnore(target, ['drag']))
                return;

            const colId = target.dataset.colId;
            if (!colId || !event.dataTransfer)
                return;

            var ghost = document.createElement('div');
            ghost.id = `${colId}-ghost`;
            ghost.className = "e-dg__ghost";
            ghost.innerHTML = target.nextElementSibling?.innerHTML || '';
            container.appendChild(ghost);

            event.dataTransfer.dropEffect = 'move';
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('colId', colId);
            event.dataTransfer.setDragImage(ghost, 0, 0);

            const current = event.currentTarget as HTMLElement | null;
            if (current)
                current.style.cursor = 'move';

            this._dragingData = { colId: colId, reordering: false, grouping: false, ghost: ghost };
            const accepts = target.dataset.accepts;
            if (accepts) {
                if (accepts.indexOf('reorder') > -1) {
                    this._dragingData.reordering = true;
                    container.classList.add('reordering');
                }
                if (accepts.indexOf('group') > -1) {
                    this._dragingData.grouping = true;
                    container.classList.add('grouping');
                }
            }
        });
        container.addEventListener('dragend', event => {
            const target = event.target as HTMLElement;
            if (isIgnore(target, ['drag']))
                return;

            const colId = target.dataset.colId;
            if (!colId)
                return;

            const current = event.currentTarget as HTMLElement | null;
            if (current)
                current.style.cursor = '';

            if (container._dragingData) {
                container.classList.remove('grouping');
                container.classList.remove('reordering');
                container.removeChild(this._dragingData.ghost);
                this._dragingData = null;
            }
        });
        container.addEventListener('dragenter', event => {
            const target = event.target as HTMLElement;
            console.info(target.tagName + ' : ' + target.dataset.effect);
            if (isIgnore(target, ['reorder', 'group']) || !this._dragingData)
                return;

            if (event.dataTransfer)
                event.dataTransfer.dropEffect = 'move';

            if (!target.classList.contains('overed')) {
                switch (target.dataset.effect) {
                    case 'group': {
                        if (this._dragingData.grouping) {
                            const groupableIds = container.dgHead?.dataset.groupableIds;
                            if (groupableIds && groupableIds.indexOf(this._dragingData.colId) > -1)
                                target.classList.add('overed');
                        }
                    } break;
                    case 'reorder': {
                        if (this._dragingData.reordering) {
                            const colId = target.dataset.colId;
                            if (colId && colId !== this._dragingData.colId)
                                target.classList.add('overed');
                        }
                    } break;
                }
            }
        });
        container.addEventListener('dragleave', event => {
            const target = event.target as HTMLElement;
            if (isIgnore(target, ['reorder', 'group']))
                return;

            target.classList.remove('overed');
        });
        container.addEventListener('dragover', event => {
            const target = event.target as HTMLElement;
            if (!isIgnore(target, ['reorder','group']))
                event.preventDefault();
        });
        container.addEventListener('drop', event => {
            const target = event.target as HTMLElement;
            if (target.dataset.tblId !== container.id)
                return;

            if (target.classList.contains('overed')) {
                target.classList.remove('overed');
                const effect = target.dataset.effect;
                const from = event.dataTransfer!.getData('colId');
                const to = target.dataset.colId;

                console.info(new Date().toLocaleString('zh-cn') + ' ' + effect + ' from [' + from + "] to [" + to + ']');

                switch (effect) {
                    case 'group':
                        container._dotNetInternop?.invokeMethodAsync('OnGroup', from);
                        break;
                    case 'reorder':
                        container._dotNetInternop?.invokeMethodAsync('OnReorder', from, to);
                        break;
                }
            }
        });

        // Single click processing, through delayed judgment, compatible with double clicking.
        container.addEventListener('click', async event => {
            const target = event.target as HTMLElement;
            const timeStamp = event.timeStamp - (container._clickTimeStamp || 0);
            container._clickTimeStamp = event.timeStamp;

            //Need to determine if it is an effect element
            const effect = target.dataset.effect;
            if (effect) {
                //Optimize high-frequency clicks.
                if (event.detail > 1) {
                    event.stopPropagation();
                    return;
                }

                //Need to determine if it is in a nested e-dg
                if (target.dataset.tblId !== container.id)
                    return;

                //Handling click events for effect elements
                console.info('Handling click events for effect elements,effect:' + effect
                    + ',tagName:' + target.tagName
                    + ',detail:' + event.detail);

                switch (effect) {
                    case 'group':
                    case 'reorder':
                    case 'drag':
                    case 'resize':
                        event.stopPropagation();
                        return;
                    case 'selectall':
                        {
                            event.stopPropagation();
                            container.dgBody?.select();
                            container._dotNetInternop?.invokeMethodAsync('OnSelect', 'r-0.0');
                            return;
                        }
                    case 'selectrow':
                        {
                            event.stopPropagation();
                            const row = target.closest("e-dgrow") as any;
                            const rowName = row.getAttribute('name');
                            row.select();
                            container._dotNetInternop?.invokeMethodAsync('OnSelect', rowName);
                            return;
                        }
                }
            }
            else {
                //Find the nearest e-dg-row-cell element and recursively search to the e-dg element
                const ancestry = target.closest('e-dgrow-cell,e-dgrow,e-dg') as any;
                if (ancestry?.tagName === "E-DGROW-CELL") {
                    //Only data cells trigger click events
                    if (ancestry.getAttribute('role') !== "gridcell")
                        return;

                    const row = ancestry.parentElement;
                    if (row.dataset.tblId !== container.id)
                        return;

                    //Adding and editing rows will not trigger click events
                    if (!row?.classList.contains('editing') && !row.classList.contains('added')) {

                        const rowName = row.getAttribute('name');
                        const colId = ancestry.dataset.colId;

                        //Clicking twice within 250ms is considered double clicking
                        if (event.detail === 2 && timeStamp <= 250) {
                            clearTimeout(container._clickTimer);
                            console.info('dblclick ' + target.tagName + ' at ' + event.timeStamp);

                            container._dotNetInternop?.invokeMethodAsync('OnClick',createClickArg(event, true, rowName, colId));
                        }

                        //Clicking with an interval of more than 500ms is considered as clicking
                        if (timeStamp > 500 && event.detail === 1) {
                            container._clickTimer = setTimeout(() => {
                                console.info('click ' + target.tagName + ' at ' + event.timeStamp);

                                if (this._elementSetting?.clickToSelect === true)
                                    row.select();

                                container._dotNetInternop?.invokeMethodAsync('OnClick',createClickArg(event, false, rowName, colId));
                            }, 250);
                        }
                    }
                }
            }

            //Limit the time interval between two clicks on the blazor to 500ms or more
            if (timeStamp < 500)
                event.stopPropagation();
        });
    }

    disconnectedCallback() {
        super.disconnectedCallback()
        if (this._resizeObserver) {
            this._resizeObserver.unobserve(this);
            this._resizeObserver.disconnect();
            this._resizeObserver = undefined;
        }
        this._dotNetInternop = null
        this.dgBody = null
    }

    render() {
        return html`<slot></slot>`
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'e-dg': EDG
    }
}