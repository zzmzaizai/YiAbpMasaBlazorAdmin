import { LitElement } from 'lit';

// Match event type name strings that are registered on GlobalEventHandlersEventMap...
type EventTypeRequiresDetail<T> = T extends keyof GlobalEventHandlersEventMap
  ? // ...where the event detail is an object...
    GlobalEventHandlersEventMap[T] extends CustomEvent<Record<PropertyKey, unknown>>
    ? // ...that is non-empty...
      GlobalEventHandlersEventMap[T] extends CustomEvent<Record<PropertyKey, never>>
      ? never
      : // ...and has at least one non-optional property
        Partial<GlobalEventHandlersEventMap[T]['detail']> extends GlobalEventHandlersEventMap[T]['detail']
        ? never
        : T
    : never
  : never;

// The inverse of the above (match any type that doesn't match EventTypeRequiresDetail)
type EventTypeDoesNotRequireDetail<T> = T extends keyof GlobalEventHandlersEventMap
  ? GlobalEventHandlersEventMap[T] extends CustomEvent<Record<PropertyKey, unknown>>
    ? GlobalEventHandlersEventMap[T] extends CustomEvent<Record<PropertyKey, never>>
      ? T
      : Partial<GlobalEventHandlersEventMap[T]['detail']> extends GlobalEventHandlersEventMap[T]['detail']
        ? T
        : never
    : T
  : T;

// `keyof EventTypesWithRequiredDetail` lists all registered event types that require detail
type EventTypesWithRequiredDetail = {
  [EventType in keyof GlobalEventHandlersEventMap as EventTypeRequiresDetail<EventType>]: true;
};

// `keyof EventTypesWithoutRequiredDetail` lists all registered event types that do NOT require detail
type EventTypesWithoutRequiredDetail = {
  [EventType in keyof GlobalEventHandlersEventMap as EventTypeDoesNotRequireDetail<EventType>]: true;
};

// Helper to make a specific property of an object non-optional
type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

// Given an event name string, get a valid type for the options to initialize the event that is more restrictive than
// just CustomEventInit when appropriate (validate the type of the event detail, and require it to be provided if the
// event requires it)
type MEventInit<T> = T extends keyof GlobalEventHandlersEventMap
  ? GlobalEventHandlersEventMap[T] extends CustomEvent<Record<PropertyKey, unknown>>
    ? GlobalEventHandlersEventMap[T] extends CustomEvent<Record<PropertyKey, never>>
      ? CustomEventInit<GlobalEventHandlersEventMap[T]['detail']>
      : Partial<GlobalEventHandlersEventMap[T]['detail']> extends GlobalEventHandlersEventMap[T]['detail']
        ? CustomEventInit<GlobalEventHandlersEventMap[T]['detail']>
        : WithRequired<CustomEventInit<GlobalEventHandlersEventMap[T]['detail']>, 'detail'>
    : CustomEventInit
  : CustomEventInit;

// Given an event name string, get the type of the event
type GetCustomEventType<T> = T extends keyof GlobalEventHandlersEventMap
  ? GlobalEventHandlersEventMap[T] extends CustomEvent<unknown>
    ? GlobalEventHandlersEventMap[T]
    : CustomEvent<unknown>
  : CustomEvent<unknown>;

// `keyof ValidEventTypeMap` is equivalent to `keyof GlobalEventHandlersEventMap` but gives a nicer error message
type ValidEventTypeMap = EventTypesWithRequiredDetail | EventTypesWithoutRequiredDetail;

let autoId = 0;
export default abstract class EElement extends LitElement {
    __id?: string;
    _getRealDomRef?: () => HTMLElement;
    _eventRegistry: Map<string, Array<(param: any) => any>> = new Map();

    get _id() {
        if (!this.__id) {
            this.__id = `ewc_${++autoId}`;
        }

        return this.__id;
    }

    get isEElement(): boolean {
        return true;
    }

    getDomRef(): HTMLElement | undefined {
        // If a component set _getRealDomRef to its children, use the return value of this function
        if (typeof this._getRealDomRef === "function") {
            return this._getRealDomRef();
        }

        if (!this.shadowRoot || this.shadowRoot.children.length === 0) {
            return;
        }

        return this.shadowRoot.children[0] as HTMLElement;
    }

    getFocusDomRef(): HTMLElement | undefined {
        const domRef = this.getDomRef();
        if (domRef) {
            const focusRef = domRef.querySelector("[data-sap-focus-ref]") as HTMLElement;
            return focusRef || domRef;
        }
    }

    /** Emits a custom event with more convenient defaults. */
    emit<T extends string & keyof EventTypesWithoutRequiredDetail>(name: EventTypeDoesNotRequireDetail<T>, options?: MEventInit<T> | undefined): GetCustomEventType<T>;
    emit<T extends string & keyof EventTypesWithRequiredDetail>(name: EventTypeRequiresDetail<T>, options: MEventInit<T>): GetCustomEventType<T>;
    emit<T extends string & keyof ValidEventTypeMap>(name: T, options?: MEventInit<T> | undefined): GetCustomEventType<T> {
        const event = new CustomEvent(name, { bubbles: true, cancelable: false, composed: true, detail: {}, ...options });
        this.dispatchEvent(event);
        return event as GetCustomEventType<T>;
    }

    static define(name: string, elementConstructor = this, options: ElementDefinitionOptions = {}) {
        const currentlyRegisteredConstructor = customElements.get(name) as | CustomElementConstructor | typeof EElement;

        if (!currentlyRegisteredConstructor) {
            customElements.define(name, class extends elementConstructor { } as unknown as CustomElementConstructor, options);
            return;
        }
    }

    static dependencies: Record<string, typeof EElement> = {};

    constructor() {
        super();
        Object.entries((this.constructor as typeof EElement).dependencies).forEach(([name, component]) => {
            (this.constructor as typeof EElement).define(name, component);
        });
    }
}

/**
* Always use duck-typing to cover all runtimes on the page.
*/
const instanceOfEElement = (object: any): object is EElement => {
    return "isEElement" in object;
};

export {
    instanceOfEElement,
};