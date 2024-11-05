import './style.scss'
import './components/EScript'
import './components/EToggle'
import './components/EOverlay'
import './components/EBusy'
import './components/EDisplay'
import './components/EAnimation'
import './components/EResize'
import './components/EPopup'
import './components/ETooltip'
/*import './components/EOutside'*/
import './components/menu/EMenuItem'
import './components/menu/EMenu'
import './components/menu/ETreeMenuItem'
import './components/menu/ETreeMenu'
import './components/datagrid/EDG'
import './components/datagrid/EDGCheckbox'
import './components/datagrid/EDGBody'
import './components/datagrid/EDGHead'
import './components/datagrid/EDGHeadGroup'
import './components/datagrid/EDGHeadCell'
import './components/datagrid/EDGRow'
import './components/datagrid/EDGFilterRow'
import './components/datagrid/EDGRowCell'
import './components/datagrid/EDGRowDetail'
import './components/datagrid/EDGRowLoading'
import { EPageScript, onEnhancedLoad } from './components/EPageScript'

let beforeStartCalled = false
let afterStartedCalled = false


export function afterWebStarted(blazor: any) {
    if (!afterStartedCalled) {
        afterStarted(blazor, 'web')
    }
}

export function beforeWebStart(options: any) {
    if (!beforeStartCalled) {
        beforeStart(options)
    }
}

export function beforeWebAssemblyStart(options: any) {
    if (!beforeStartCalled) {
        beforeStart(options)
    }
}

export function afterWebAssemblyStarted(blazor: any) {
    if (!afterStartedCalled) {
        afterStarted(blazor, 'wasm')
    }
}

export function beforeServerStart(options: any) {
    if (!beforeStartCalled) {
        beforeStart(options)
    }
}

export function afterServerStarted(blazor: any) {
    if (!afterStartedCalled) {
        afterStarted(blazor, 'server')
    }
}

export function afterStarted(blazor: Blazor, mode: string) {
    blazor.bindDotNetWithElement = (elementId: string, dotNetObjectReference: any, setting?: object) => {
        const element = document.getElementById(elementId) as any;
        if (element) {
            const rect = element.getBoundingClientRect();
            if (element.bindDotNetWithElement)
                element.bindDotNetWithElement(dotNetObjectReference, setting)

            console.info('bindDotNetWithElement ' + elementId + ',width:' + rect.width);
            return Math.ceil(rect.width);
        }
        return -1;
    }

    if (!document.head.querySelector('#enjoy-blazor-style')) {
        const link = document.createElement('link')
        link.id = 'enjoy-blazor-style'
        link.rel = 'stylesheet'
        link.href = '_content/Enjoy.Blazor/all.css'
        document.head.insertAdjacentElement('beforeend', link)
    }

    //blazor.registerCustomEventType('postbackdrop', {
    //    browserEventName: "drop",
    //    createEventArgs: event => {
    //        console.info(event)
    //        return {
    //            tag: event.target.tagName,
    //            postback: event.target.getAttribute('postback'),
    //            transferText: event.dataTransfer.getData("text/plain")
    //        };
    //    }
    //});
    //[
    //    "mouseover",
    //    "mouseout",
    //    "mouseleave",
    //    "mouseenter",
    //    "mousemove",
    //    "mousedown",
    //    "mouseup",
    //    "click",
    //    "dblclick",
    //    "wheel",
    //    "mousewheel",
    //    "contextmenu"
    //].forEach(name =>
    //    blazor.registerCustomEventType('postback' + name, {
    //        browserEventName: name,
    //        createEventArgs: event => {
    //            console.info(event)
    //            return {
    //                postback: event.target.getAttribute('postback'),
    //            }
    //        }
    //    })
    //)

    blazor.registerCustomEventType('e_notify', {
            browserEventName: 'e-notify',
            createEventArgs: event => {
                console.info(event)
                return {
                    notify: event.target.getAttribute('notify'),
                }
            }
        })

    if (typeof blazor.addEventListener === 'function' && mode === 'web')
        blazor.addEventListener('enhancedload', onEnhancedLoad)

    afterStartedCalled = true
}

export function beforeStart(options: any) {
    console.info('Enjoy.Blazor modules init start.')
    console.info(options)
    customElements.define('e-page-script', EPageScript)
    beforeStartCalled = true
}