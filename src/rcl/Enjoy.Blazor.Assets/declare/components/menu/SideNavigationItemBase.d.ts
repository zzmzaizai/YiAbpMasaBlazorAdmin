import EElement from '../../internal/EElement.js';
import type SideNavigation from "./SideNavigation.js";
declare class SideNavigationItemBase extends EElement {
    text?: string;
    disabled: boolean;
    tooltip?: string;
    forcedTabIndex?: string;
    sideNavCollapsed: boolean;
    inPopover: boolean;
    _sideNavigation: SideNavigation;
    connectedCallback(): Promise<void>;
    get _tooltip(): string | undefined;
    get classesArray(): string[];
    get _classes(): string;
    get effectiveTabIndex(): string | undefined;
    get sideNavigation(): SideNavigation;
    set sideNavigation(sideNavigation: SideNavigation);
    get isFixedItem(): boolean;
    get isSideNavigationItemBase(): boolean;
}
declare const isInstanceOfSideNavigationItemBase: (object: any) => object is SideNavigationItemBase;
export default SideNavigationItemBase;
export { isInstanceOfSideNavigationItemBase };
