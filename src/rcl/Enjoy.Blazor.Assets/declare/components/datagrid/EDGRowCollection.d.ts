import EElement from '../../internal/EElement.js';
export default class MDGRowCollection extends EElement {
    get isRowCollection(): boolean;
    childRowCount: number;
    childSelected: number;
    childIndeterminate: number;
    parent?: MDGRowCollection;
    indeterminate: boolean;
    selected: boolean;
    getParent: () => MDGRowCollection | undefined;
    select: () => void;
    connectedCallback(): void;
    disconnectedCallback(): void;
}
