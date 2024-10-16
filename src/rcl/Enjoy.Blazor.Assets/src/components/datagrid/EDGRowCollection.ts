import { property } from 'lit/decorators.js'
import EElement from '../../internal/EElement.js'

function updateStatus(row: MDGRowCollection) {
    //console.info(
    //    new Date().getTime()
    //    + ', ' + (row.getAttribute('name') || 'r-0.0')
    //    + ', childRowCount: ' + row.childRowCount
    //    + ', childSelected: ' + row.childSelected
    //    + ', childIndeterminate: ' + row.childIndeterminate
    //    + ', selected: ' + row.selected
    //    + ', indeterminate: ' + row.indeterminate
    //);
    const selected = row.selected;
    const indeterminate = row.indeterminate;

    row.indeterminate = (row.childRowCount > row.childSelected && row.childSelected > 0) || row.childIndeterminate > 0;
    if (row.parent) {
        row.selected = row.childRowCount == row.childSelected;

        if (row.selected !== selected) {
            if (row.selected)
                row.parent.childSelected += 1;
            else
                row.parent.childSelected -= 1;
        }

        if (row.indeterminate !== indeterminate) {
            if (row.indeterminate)
                row.parent.childIndeterminate += 1;
            else
                row.parent.childIndeterminate -= 1;
        }

        if (row.selected !== selected || row.indeterminate !== indeterminate) {
            updateStatus(row.parent);
        }
    } else {
        row.selected = row.childRowCount == row.childSelected && row.childRowCount > 0;
    }
}

function updateChild(row: MDGRowCollection, selected: boolean) {
    for (var i = row.children.length; i > 0; i--) {
        const child = row.children[i - 1] as MDGRowCollection | null;
        if (child?.isRowCollection === true) {
            child.indeterminate = false;
            child.childIndeterminate = 0;

            if (selected) {
                child.selected = true;
                child.childSelected = child.childRowCount;
            } else {
                child.selected = false;
                child.childSelected = 0;
            }

            updateChild(child, selected);
        }
        else if (child?.tagName === "E-DGROW-CELL") {
            break;
        }
    }
}

export default class MDGRowCollection extends EElement {
    get isRowCollection() {
        return true;
    }

    childRowCount = 0;
    childSelected = 0;
    childIndeterminate = 0;

    parent?: MDGRowCollection;

    @property({ type: Boolean, reflect: true }) indeterminate = false;

    @property({ type: Boolean, reflect: true }) selected = false;

    getParent = (): MDGRowCollection | undefined => {
        return undefined;
    }

    select = () => {
        const selected = this.selected;
        const indeterminate = this.indeterminate;

        this.childIndeterminate = 0;
        this.indeterminate = false;
        if (selected) {
            this.selected = false;
            this.childSelected = 0;
        } else {
            this.selected = true;
            this.childSelected = this.childRowCount;
        }

        updateChild(this, !selected);

        if (this.parent) {
            if (selected) 
                this.parent.childSelected -= 1;
            else
                this.parent.childSelected += 1

            if (indeterminate)
                this.parent.childIndeterminate -= 1;

            updateStatus(this.parent);
        }
    }

    connectedCallback() {
        super.connectedCallback()
        this.parent = this.getParent();
        if (this.parent) {
            this.parent.childRowCount += 1;

            if (this.selected)
                this.parent.childSelected += 1;

            if (this.indeterminate)
                this.parent.childIndeterminate += 1;

            updateStatus(this.parent);
        }
    }

    disconnectedCallback() {
        super.disconnectedCallback()
        if (this.parent) {
            this.parent.childRowCount -= 1;

            if (this.selected) 
                this.parent.childSelected -= 1;
            
            if (this.indeterminate) 
                this.parent.childIndeterminate -= 1;

            updateStatus(this.parent);
        }
    }
}
