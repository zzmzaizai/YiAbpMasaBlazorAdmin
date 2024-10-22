declare interface Document extends DocumentViewTransition { }

declare interface DocumentViewTransition {
    /** @see https://drafts.csswg.org/css-view-transitions/#additions-to-document-api */
    startViewTransition?(updateCallback?: UpdateCallback): ViewTransition;
}

/* eslint-disable */
interface CloseWatcher extends EventTarget {
    new(options?: CloseWatcherOptions): CloseWatcher;
    requestClose(): void;
    close(): void;
    destroy(): void;

    oncancel: (event: Event) => void | null;
    onclose: (event: Event) => void | null;
}

declare const CloseWatcher: CloseWatcher;

interface CloseWatcherOptions {
    signal: AbortSignal;
}
declare interface Window {
    CloseWatcher?: CloseWatcher,
    UI5Blazor: {
        get AppName(): string,
        get AppThemeMode(): string | null,
        get IsSystemDark(): boolean,
        SetTheme(isDark: boolean, translation: boolean): void,
        SetThemeMode(mode: string | null, transition: boolean): void,
        SwitchTheme(e: MouseEvent): void,
        ShowPreload(): void,
        HidePreload(): void,
        Invoke(elelemtId: string, methodName: string): void
    }
}
/* eslint-enable */

interface Blazor {
    registerCustomEventType: (name: string, options: CustomEventTypeOptions) => void
    addEventListener: (name: string, callback: (event: any) => void) => void,
    bindDotNetWithElement: (elementId: string, dotNetObjectReference: any, setting?: object) => number
}

interface CustomEventTypeOptions {
    browserEventName: string
    createEventArgs: (event: any) => any
}

interface ITabbable {
    id: string,
    forcedTabIndex?: string,
}

type NavigationMode = "Auto" | "Vertical" | "Horizontal" | "Paging";
type ItemNavigationBehavior = "Static" | "Cyclic";

type ItemNavigationOptions = {
    currentIndex?: number,
    navigationMode?: NavigationMode,
    rowSize?: number
    skipItemsSize?: number,
    behavior?: ItemNavigationBehavior,
    getItemsCallback: () => Array<ITabbable>,
    affectedPropertiesNames?: Array<string>,
};