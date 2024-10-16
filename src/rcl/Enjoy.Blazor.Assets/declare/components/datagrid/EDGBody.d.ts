import { CSSResultGroup } from 'lit';
import MDGRowCollection from './EDGRowCollection';
export default class EDGBody extends MDGRowCollection {
    static styles: CSSResultGroup;
    private _body?;
    private _container?;
    updateWidth: (clientWidth: number, scrollWidth: number) => void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    firstUpdated(): void;
    render(): import("lit-html").TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'e-dgbody': EDGBody;
    }
}
