declare class EPageScript extends HTMLElement {
    static observedAttributes: string[];
    src: string | null;
    attributeChangedCallback(name: string | null, oldValue: string | null, newValue: string | null): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    registerPageScriptElement(src: string | null): void;
    unregisterPageScriptElement(src: string | null): void;
    initializePageScriptModule(src: string, pageScriptInfo: any): Promise<void>;
}
export declare function onEnhancedLoad(): void;
export { EPageScript };
