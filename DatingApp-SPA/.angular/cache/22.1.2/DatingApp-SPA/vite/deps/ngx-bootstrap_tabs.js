import { $a as ɵɵdefineComponent, $c as effect, $n as Output, Ca as ɵɵconditionalCreate, En as ElementRef, Er as ViewContainerRef, Fn as Injectable, Hi as setClassMetadata, Hs as ɵɵtext, In as Input, Nl as ɵɵresetView, On as HostBinding, Pl as ɵɵrestoreView, Tl as ɵɵdefineInjector, To as ɵɵgetCurrentView, Us as ɵɵtextInterpolate, X as input, Yo as ɵɵnextContext, _a as ɵɵattribute, at as output, bs as ɵɵrepeaterCreate, cn as Component, eo as ɵɵdefineDirective, io as ɵɵdirectiveInject, ir as Renderer2, is as ɵɵproperty, la as ɵɵadvance, ns as ɵɵprojection, os as ɵɵpureFunction1, qn as NgModule, qo as ɵɵlistener, r as ChangeDetectorRef, rs as ɵɵprojectionDef, to as ɵɵdefineNgModule, vo as ɵɵelementEnd, vr as TemplateRef, wl as ɵɵdefineInjectable, wn as Directive, xa as ɵɵconditional, xs as ɵɵrepeaterTrackByIdentity, ya as ɵɵclassProp, yo as ɵɵelementStart, ys as ɵɵrepeater } from "./core-btcLWRjE.js";
import { F as NgClass, x as CommonModule } from "./common-CGEcmgct.js";
//#region node_modules/ngx-bootstrap/tabs/fesm2022/ngx-bootstrap-tabs.mjs
var _c0 = ["*"];
var _c1 = (a0) => ["nav-item", a0];
function TabsetComponent_For_2_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "span", 7);
		ɵɵlistener("click", function TabsetComponent_For_2_Conditional_4_Template_span_click_0_listener($event) {
			ɵɵrestoreView(_r5);
			const tabz_r4 = ɵɵnextContext().$implicit;
			const ctx_r2 = ɵɵnextContext();
			$event.preventDefault();
			return ɵɵresetView(ctx_r2.removeTab(tabz_r4));
		});
		ɵɵtext(1, " ❌");
		ɵɵelementEnd();
	}
}
function TabsetComponent_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "li", 3);
		ɵɵlistener("keydown", function TabsetComponent_For_2_Template_li_keydown_0_listener($event) {
			const ɵ$index_3_r2 = ɵɵrestoreView(_r1).$index;
			return ɵɵresetView(ɵɵnextContext().keyNavActions($event, ɵ$index_3_r2));
		});
		ɵɵelementStart(1, "a", 4);
		ɵɵlistener("click", function TabsetComponent_For_2_Template_a_click_1_listener() {
			const tabz_r4 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(tabz_r4.active = true);
		});
		ɵɵelementStart(2, "span", 5);
		ɵɵtext(3);
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, TabsetComponent_For_2_Conditional_4_Template, 2, 0, "span", 6);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const tabz_r4 = ctx.$implicit;
		ɵɵclassProp("active", tabz_r4.active)("disabled", tabz_r4.disabled);
		ɵɵproperty("ngClass", ɵɵpureFunction1(15, _c1, tabz_r4._customClass || ""));
		ɵɵadvance();
		ɵɵclassProp("active", tabz_r4.active)("disabled", tabz_r4.disabled);
		ɵɵattribute("aria-controls", tabz_r4.id ? tabz_r4.id : "")("aria-selected", !!tabz_r4.active)("id", tabz_r4.id ? tabz_r4.id + "-link" : "");
		ɵɵadvance();
		ɵɵproperty("ngTransclude", tabz_r4.headingRef);
		ɵɵadvance();
		ɵɵtextInterpolate(tabz_r4.heading());
		ɵɵadvance();
		ɵɵconditional(tabz_r4.removable ? 4 : -1);
	}
}
var NgTranscludeDirective = class NgTranscludeDirective {
	constructor(viewRef) {
		this.ngTransclude = input(...ngDevMode ? [void 0, { debugName: "ngTransclude" }] : []);
		this.viewRef = viewRef;
		effect(() => {
			const templateRef = this.ngTransclude();
			this._ngTransclude = templateRef;
			if (templateRef) this.viewRef.createEmbeddedView(templateRef);
		});
	}
	static {
		this.ɵfac = function NgTranscludeDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || NgTranscludeDirective)(ɵɵdirectiveInject(ViewContainerRef));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: NgTranscludeDirective,
			selectors: [[
				"",
				"ngTransclude",
				""
			]],
			inputs: { ngTransclude: [1, "ngTransclude"] }
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NgTranscludeDirective, [{
		type: Directive,
		args: [{
			selector: "[ngTransclude]",
			standalone: true
		}]
	}], () => [{ type: ViewContainerRef }], { ngTransclude: [{
		type: Input,
		args: [{
			isSignal: true,
			alias: "ngTransclude",
			required: false
		}]
	}] });
})();
var TabsetConfig = class TabsetConfig {
	constructor() {
		/** provides default navigation context class: 'tabs' or 'pills' */
		this.type = "tabs";
		/** provides possibility to set keyNavigations enable or disable, by default is enable */
		this.isKeysAllowed = true;
		/** aria label for tab list */
		this.ariaLabel = "Tabs";
	}
	static {
		this.ɵfac = function TabsetConfig_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TabsetConfig)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TabsetConfig,
			factory: TabsetConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabsetConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var TabsetComponent = class TabsetComponent {
	get isKeysAllowed() {
		return this._isKeysAllowed;
	}
	set isKeysAllowed(value) {
		this._isKeysAllowed = value;
	}
	constructor(_config, renderer, elementRef) {
		this._config = _config;
		this.renderer = renderer;
		this.elementRef = elementRef;
		/** if true tabs will be placed vertically */
		this.vertical = input(false, ...ngDevMode ? [{ debugName: "vertical" }] : []);
		/** if true tabs fill the container and have a consistent width */
		this.justified = input(false, ...ngDevMode ? [{ debugName: "justified" }] : []);
		/** navigation context class: 'tabs' or 'pills' */
		this.type = input(this._config.type, ...ngDevMode ? [{ debugName: "type" }] : []);
		this.clazz = true;
		this.tabs = [];
		this.classMap = {};
		/** aria label for tab list */
		this.ariaLabel = "Tabs";
		this.isDestroyed = false;
		this._isKeysAllowed = true;
		this.defaultActivationScheduled = false;
		this._isKeysAllowed = _config.isKeysAllowed;
		this.ariaLabel = _config.ariaLabel;
		effect(() => {
			this.vertical(), this.justified(), this.type();
			this.setClassMap();
		});
	}
	ngOnDestroy() {
		this.isDestroyed = true;
	}
	addTab(tab) {
		if (tab.tabOrder !== void 0) this.insertTabByOrder(tab);
		else this.tabs.push(tab);
		if (tab.active) {
			tab.active = true;
			return;
		}
		if (!this.defaultActivationScheduled) {
			this.defaultActivationScheduled = true;
			Promise.resolve().then(() => {
				this.defaultActivationScheduled = false;
				if (!this.tabs.length) return;
				if (this.tabs.some((t) => !!t.active)) return;
				const firstEnabled = this.tabs.find((t) => !t.disabled);
				if (firstEnabled) firstEnabled.active = true;
			});
		}
	}
	insertTabByOrder(tab) {
		let insertIndex = this.tabs.length;
		for (let i = 0; i < this.tabs.length; i++) {
			const existingTab = this.tabs[i];
			if (existingTab.tabOrder !== void 0 && tab.tabOrder !== void 0 && tab.tabOrder < existingTab.tabOrder) {
				insertIndex = i;
				break;
			}
			if (existingTab.tabOrder === void 0) {
				insertIndex = i;
				break;
			}
		}
		this.tabs.splice(insertIndex, 0, tab);
	}
	removeTab(tab, options = {
		reselect: true,
		emit: true
	}) {
		const index = this.tabs.indexOf(tab);
		if (index === -1 || this.isDestroyed) return;
		if (options.reselect && tab.active && this.hasAvailableTabs(index)) {
			const newActiveIndex = this.getClosestTabIndex(index);
			this.tabs[newActiveIndex].active = true;
		}
		if (options.emit) tab.removed.emit(tab);
		this.tabs.splice(index, 1);
		if (tab.elementRef.nativeElement.parentNode) this.renderer.removeChild(tab.elementRef.nativeElement.parentNode, tab.elementRef.nativeElement);
	}
	keyNavActions(event, index) {
		if (!this.isKeysAllowed) return;
		const list = Array.from(this.elementRef.nativeElement.querySelectorAll(".nav-link"));
		if (event.keyCode === 13 || event.key === "Enter" || event.keyCode === 32 || event.key === "Space") {
			event.preventDefault();
			list[index % list.length].click();
			return;
		}
		if (event.keyCode === 39 || event.key === "RightArrow") {
			let nextTab;
			let shift = 1;
			do {
				nextTab = list[(index + shift) % list.length];
				shift++;
			} while (nextTab.classList.contains("disabled"));
			nextTab.focus();
			return;
		}
		if (event.keyCode === 37 || event.key === "LeftArrow") {
			let previousTab;
			let shift = 1;
			let i = index;
			do {
				if (i - shift < 0) {
					i = list.length - 1;
					previousTab = list[i];
					shift = 0;
				} else previousTab = list[i - shift];
				shift++;
			} while (previousTab.classList.contains("disabled"));
			previousTab.focus();
			return;
		}
		if (event.keyCode === 36 || event.key === "Home") {
			event.preventDefault();
			let firstTab;
			let shift = 0;
			do {
				firstTab = list[shift % list.length];
				shift++;
			} while (firstTab.classList.contains("disabled"));
			firstTab.focus();
			return;
		}
		if (event.keyCode === 35 || event.key === "End") {
			event.preventDefault();
			let lastTab;
			let shift = 1;
			let i = index;
			do {
				if (i - shift < 0) {
					i = list.length - 1;
					lastTab = list[i];
					shift = 0;
				} else lastTab = list[i - shift];
				shift++;
			} while (lastTab.classList.contains("disabled"));
			lastTab.focus();
			return;
		}
		if (event.keyCode === 46 || event.key === "Delete") {
			if (this.tabs[index].removable) {
				this.removeTab(this.tabs[index]);
				if (list[index + 1]) {
					list[(index + 1) % list.length].focus();
					return;
				}
				if (list[list.length - 1]) list[0].focus();
			}
		}
	}
	getClosestTabIndex(index) {
		const tabsLength = this.tabs.length;
		if (!tabsLength) return -1;
		for (let step = 1; step <= tabsLength; step += 1) {
			const prevIndex = index - step;
			const nextIndex = index + step;
			if (this.tabs[prevIndex] && !this.tabs[prevIndex].disabled) return prevIndex;
			if (this.tabs[nextIndex] && !this.tabs[nextIndex].disabled) return nextIndex;
		}
		return -1;
	}
	hasAvailableTabs(index) {
		const tabsLength = this.tabs.length;
		if (!tabsLength) return false;
		for (let i = 0; i < tabsLength; i += 1) if (!this.tabs[i].disabled && i !== index) return true;
		return false;
	}
	setClassMap() {
		this.classMap = {
			"nav-stacked": this.vertical(),
			"flex-column": this.vertical(),
			"nav-justified": this.justified(),
			[`nav-${this.type()}`]: true
		};
	}
	static {
		this.ɵfac = function TabsetComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TabsetComponent)(ɵɵdirectiveInject(TabsetConfig), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: TabsetComponent,
			selectors: [["tabset"]],
			hostVars: 2,
			hostBindings: function TabsetComponent_HostBindings(rf, ctx) {
				if (rf & 2) ɵɵclassProp("tab-container", ctx.clazz);
			},
			inputs: {
				vertical: [1, "vertical"],
				justified: [1, "justified"],
				type: [1, "type"]
			},
			ngContentSelectors: _c0,
			decls: 5,
			vars: 2,
			consts: [
				[
					"role",
					"tablist",
					1,
					"nav",
					3,
					"click",
					"ngClass"
				],
				[
					3,
					"ngClass",
					"active",
					"disabled"
				],
				[1, "tab-content"],
				[
					3,
					"keydown",
					"ngClass"
				],
				[
					"href",
					"javascript:void(0);",
					"role",
					"tab",
					1,
					"nav-link",
					3,
					"click"
				],
				[3, "ngTransclude"],
				[1, "bs-remove-tab"],
				[
					1,
					"bs-remove-tab",
					3,
					"click"
				]
			],
			template: function TabsetComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵprojectionDef();
					ɵɵelementStart(0, "ul", 0);
					ɵɵlistener("click", function TabsetComponent_Template_ul_click_0_listener($event) {
						return $event.preventDefault();
					});
					ɵɵrepeaterCreate(1, TabsetComponent_For_2_Template, 5, 17, "li", 1, ɵɵrepeaterTrackByIdentity);
					ɵɵelementEnd();
					ɵɵelementStart(3, "div", 2);
					ɵɵprojection(4);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵproperty("ngClass", ctx.classMap);
					ɵɵattribute("aria-label", ctx.ariaLabel);
					ɵɵadvance();
					ɵɵrepeater(ctx.tabs);
				}
			},
			dependencies: [NgClass, NgTranscludeDirective],
			styles: ["[_nghost-%COMP%]   .nav-tabs[_ngcontent-%COMP%]   .nav-item.disabled[_ngcontent-%COMP%]   a.disabled[_ngcontent-%COMP%]{cursor:default}"],
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabsetComponent, [{
		type: Component,
		args: [{
			selector: "tabset",
			standalone: true,
			imports: [NgClass, NgTranscludeDirective],
			template: "<ul class=\"nav\" [ngClass]=\"classMap\"\n    (click)=\"$event.preventDefault()\"\n    [attr.aria-label]=\"ariaLabel\"\n    role=\"tablist\">\n  @for (tabz of tabs; track tabz; let i = $index) {\n    <li [ngClass]=\"['nav-item', tabz._customClass || '']\"\n      [class.active]=\"tabz.active\" [class.disabled]=\"tabz.disabled\" (keydown)=\"keyNavActions($event, i)\">\n      <a href=\"javascript:void(0);\" class=\"nav-link\" role=\"tab\"\n        [attr.aria-controls]=\"tabz.id ? tabz.id : ''\"\n        [attr.aria-selected]=\"!!tabz.active\"\n        [attr.id]=\"tabz.id ? tabz.id + '-link' : ''\"\n        [class.active]=\"tabz.active\" [class.disabled]=\"tabz.disabled\"\n        (click)=\"tabz.active = true\">\n        <span [ngTransclude]=\"tabz.headingRef\">{{ tabz.heading() }}</span>\n        @if (tabz.removable) {\n          <span (click)=\"$event.preventDefault(); removeTab(tabz);\" class=\"bs-remove-tab\"> &#10060;</span>\n        }\n      </a>\n    </li>\n  }\n</ul>\n<div class=\"tab-content\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [":host .nav-tabs .nav-item.disabled a.disabled{cursor:default}\n"]
		}]
	}], () => [
		{ type: TabsetConfig },
		{ type: Renderer2 },
		{ type: ElementRef }
	], {
		vertical: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "vertical",
				required: false
			}]
		}],
		justified: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "justified",
				required: false
			}]
		}],
		type: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		clazz: [{
			type: HostBinding,
			args: ["class.tab-container"]
		}]
	});
})();
var TabDirective = class TabDirective {
	/** tab active state toggle */
	get active() {
		return this._active;
	}
	set active(active) {
		if (this._active === active) return;
		if (this.disabled && active || !active) {
			if (this._active && !active) {
				this.deselect.emit(this);
				this._active = active;
				this._cdr.markForCheck();
			}
			return;
		}
		this._active = active;
		this._cdr.markForCheck();
		this.selectTab.emit(this);
		this.tabset.tabs.forEach((tab) => {
			if (tab !== this) tab.active = false;
		});
	}
	get ariaLabelledby() {
		return this.id ? `${this.id}-link` : "";
	}
	constructor(tabset, elementRef, renderer, _cdr) {
		this.elementRef = elementRef;
		this.renderer = renderer;
		this._cdr = _cdr;
		/** tab header text */
		this.heading = input(...ngDevMode ? [void 0, { debugName: "heading" }] : []);
		this.idInput = input(void 0, {
			...ngDevMode ? { debugName: "idInput" } : {},
			alias: "id"
		});
		/** if true tab can not be activated */
		this.disabled = false;
		this.disabledInput = input(false, {
			...ngDevMode ? { debugName: "disabledInput" } : {},
			alias: "disabled"
		});
		/** if true tab can be removable, additional button will appear */
		this.removable = false;
		this.removableInput = input(false, {
			...ngDevMode ? { debugName: "removableInput" } : {},
			alias: "removable"
		});
		this.tabOrderInput = input(void 0, {
			...ngDevMode ? { debugName: "tabOrderInput" } : {},
			alias: "tabOrder"
		});
		/** if set, will be added to the tab's class attribute. Multiple classes are supported. */
		this.customClassInput = input(void 0, {
			...ngDevMode ? { debugName: "customClassInput" } : {},
			alias: "customClass"
		});
		/** tab active state - can be set via input */
		this.activeInput = input(void 0, {
			...ngDevMode ? { debugName: "activeInput" } : {},
			alias: "active"
		});
		/** fired when tab became active, $event:Tab equals to selected instance of Tab component */
		this.selectTab = output();
		/** fired when tab became inactive, $event:Tab equals to deselected instance of Tab component */
		this.deselect = output();
		/** fired before tab will be removed, $event:Tab equals to instance of removed tab */
		this.removed = output();
		this.addClass = true;
		this.role = "tabpanel";
		this._active = false;
		this._customClass = "";
		this.tabset = tabset;
		effect(() => {
			const idValue = this.idInput();
			if (idValue !== void 0) this.id = idValue;
		});
		effect(() => {
			this.disabled = this.disabledInput();
		});
		effect(() => {
			this.removable = this.removableInput();
		});
		effect(() => {
			this.tabOrder = this.tabOrderInput();
		});
		effect(() => {
			const customClass = this.customClassInput();
			if (this._customClass) this._customClass.split(" ").forEach((cssClass) => {
				this.renderer.removeClass(this.elementRef.nativeElement, cssClass);
			});
			this._customClass = customClass ? customClass.trim() : "";
			if (this._customClass) this._customClass.split(" ").forEach((cssClass) => {
				this.renderer.addClass(this.elementRef.nativeElement, cssClass);
			});
		});
		effect(() => {
			const activeValue = this.activeInput();
			if (activeValue !== void 0) this.active = activeValue;
		});
	}
	ngOnInit() {
		this.removable = !!this.removableInput();
		this.tabOrder = this.tabOrderInput();
		this.disabled = this.disabledInput();
		this.tabset.addTab(this);
	}
	ngOnDestroy() {
		this.tabset.removeTab(this, {
			reselect: false,
			emit: false
		});
	}
	static {
		this.ɵfac = function TabDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TabDirective)(ɵɵdirectiveInject(TabsetComponent), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ChangeDetectorRef));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: TabDirective,
			selectors: [["tab"], [
				"",
				"tab",
				""
			]],
			hostVars: 7,
			hostBindings: function TabDirective_HostBindings(rf, ctx) {
				if (rf & 2) {
					ɵɵattribute("id", ctx.id)("role", ctx.role)("aria-labelledby", ctx.ariaLabelledby);
					ɵɵclassProp("active", ctx.active)("tab-pane", ctx.addClass);
				}
			},
			inputs: {
				heading: [1, "heading"],
				idInput: [
					1,
					"id",
					"idInput"
				],
				disabledInput: [
					1,
					"disabled",
					"disabledInput"
				],
				removableInput: [
					1,
					"removable",
					"removableInput"
				],
				tabOrderInput: [
					1,
					"tabOrder",
					"tabOrderInput"
				],
				customClassInput: [
					1,
					"customClass",
					"customClassInput"
				],
				activeInput: [
					1,
					"active",
					"activeInput"
				]
			},
			outputs: {
				selectTab: "selectTab",
				deselect: "deselect",
				removed: "removed"
			},
			exportAs: ["tab"]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabDirective, [{
		type: Directive,
		args: [{
			selector: "tab, [tab]",
			exportAs: "tab",
			standalone: true
		}]
	}], () => [
		{ type: TabsetComponent },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: ChangeDetectorRef }
	], {
		heading: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "heading",
				required: false
			}]
		}],
		id: [{
			type: HostBinding,
			args: ["attr.id"]
		}],
		idInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "id",
				required: false
			}]
		}],
		disabledInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "disabled",
				required: false
			}]
		}],
		removableInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "removable",
				required: false
			}]
		}],
		tabOrderInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tabOrder",
				required: false
			}]
		}],
		customClassInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "customClass",
				required: false
			}]
		}],
		activeInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "active",
				required: false
			}]
		}],
		active: [{
			type: HostBinding,
			args: ["class.active"]
		}],
		selectTab: [{
			type: Output,
			args: ["selectTab"]
		}],
		deselect: [{
			type: Output,
			args: ["deselect"]
		}],
		removed: [{
			type: Output,
			args: ["removed"]
		}],
		addClass: [{
			type: HostBinding,
			args: ["class.tab-pane"]
		}],
		role: [{
			type: HostBinding,
			args: ["attr.role"]
		}],
		ariaLabelledby: [{
			type: HostBinding,
			args: ["attr.aria-labelledby"]
		}]
	});
})();
/** Should be used to mark <ng-template> element as a template for tab heading */
var TabHeadingDirective = class TabHeadingDirective {
	constructor(templateRef, tab) {
		tab.headingRef = templateRef;
	}
	static {
		this.ɵfac = function TabHeadingDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TabHeadingDirective)(ɵɵdirectiveInject(TemplateRef), ɵɵdirectiveInject(TabDirective));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: TabHeadingDirective,
			selectors: [[
				"",
				"tabHeading",
				""
			]]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabHeadingDirective, [{
		type: Directive,
		args: [{
			selector: "[tabHeading]",
			standalone: true
		}]
	}], () => [{ type: TemplateRef }, { type: TabDirective }], null);
})();
var TabsModule = class TabsModule {
	static {
		this.ɵfac = function TabsModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TabsModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: TabsModule,
			imports: [
				CommonModule,
				NgTranscludeDirective,
				TabDirective,
				TabsetComponent,
				TabHeadingDirective
			],
			exports: [
				TabDirective,
				TabsetComponent,
				TabHeadingDirective,
				NgTranscludeDirective
			]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ imports: [CommonModule] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TabsModule, [{
		type: NgModule,
		args: [{
			imports: [
				CommonModule,
				NgTranscludeDirective,
				TabDirective,
				TabsetComponent,
				TabHeadingDirective
			],
			exports: [
				TabDirective,
				TabsetComponent,
				TabHeadingDirective,
				NgTranscludeDirective
			]
		}]
	}], null, null);
})();
//#endregion
export { NgTranscludeDirective, TabDirective, TabHeadingDirective, TabsModule, TabsetComponent, TabsetConfig };
