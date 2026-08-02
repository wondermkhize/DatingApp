import { $a as ɵɵdefineComponent, $c as effect, $n as Output, En as ElementRef, Er as ViewContainerRef, Fn as Injectable, Hi as setClassMetadata, In as Input, On as HostBinding, Tl as ɵɵdefineInjector, X as input, _a as ɵɵattribute, an as ChangeDetectionStrategy, at as output, ca as ɵɵProvidersFeature, cn as Component, eo as ɵɵdefineDirective, io as ɵɵdirectiveInject, ir as Renderer2, is as ɵɵproperty, kn as HostListener, ns as ɵɵprojection, os as ɵɵpureFunction1, qn as NgModule, qo as ɵɵlistener, r as ChangeDetectorRef, rs as ɵɵprojectionDef, to as ɵɵdefineNgModule, vc as EventEmitter, vo as ɵɵelementEnd, vr as TemplateRef, wl as ɵɵdefineInjectable, wn as Directive, ya as ɵɵclassProp, yo as ɵɵelementStart } from "./core-btcLWRjE.js";
import { Qt as filter } from "./zipWith-DkrnN79P.js";
import { F as NgClass } from "./common-CGEcmgct.js";
import { i as animateExpand, t as ComponentLoaderFactory } from "./ngx-bootstrap-component-loader-DOPfF5YS.js";
//#region node_modules/ngx-bootstrap/dropdown/fesm2022/ngx-bootstrap-dropdown.mjs
/** Default dropdown configuration */
var _c0 = ["*"];
var _c1 = (a0) => ({ dropdown: a0 });
var BsDropdownConfig = class BsDropdownConfig {
	constructor() {
		/** default dropdown auto closing behavior */
		this.autoClose = true;
		/** default dropdown auto closing behavior */
		this.insideClick = false;
		/** turn on/off animation */
		this.isAnimated = false;
		/** value true of stopOnClickPropagation allows event stopPropagation*/
		this.stopOnClickPropagation = false;
	}
	static {
		this.ɵfac = function BsDropdownConfig_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownConfig)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDropdownConfig,
			factory: BsDropdownConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var BsDropdownState = class BsDropdownState {
	constructor() {
		this.direction = "down";
		this.autoClose = true;
		this.insideClick = false;
		this.isAnimated = false;
		this.stopOnClickPropagation = false;
		this.isOpenChange = new EventEmitter();
		this.isDisabledChange = new EventEmitter();
		this.toggleClick = new EventEmitter();
		this.counts = 0;
		this.dropdownMenu = new Promise((resolve) => {
			this.resolveDropdownMenu = resolve;
		});
	}
	static {
		this.ɵfac = function BsDropdownState_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownState)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDropdownState,
			factory: BsDropdownState.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownState, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], () => [], null);
})();
var DROPDOWN_ANIMATION_DURATION_MS = 220;
var DROPDOWN_ANIMATION_TIMING = `${DROPDOWN_ANIMATION_DURATION_MS}ms cubic-bezier(0, 0, 0.2, 1)`;
var BsDropdownContainerComponent = class BsDropdownContainerComponent {
	get direction() {
		return this._state.direction;
	}
	constructor(_state, cd, _renderer, _element) {
		this._state = _state;
		this.cd = cd;
		this._renderer = _renderer;
		this._element = _element;
		this.isOpen = false;
		this._subscription = _state.isOpenChange.subscribe((value) => {
			this.isOpen = value;
			const dropdown = this._element.nativeElement.querySelector(".dropdown-menu");
			this._renderer.addClass(this._element.nativeElement.querySelector("div"), "open");
			if (dropdown) {
				if (this._state.isAnimated) {
					this._renderer.setStyle(dropdown, "height", "0");
					this._renderer.setStyle(dropdown, "overflow", "hidden");
				}
				this._renderer.addClass(dropdown, "show");
				if (dropdown.classList.contains("dropdown-menu-right") || dropdown.classList.contains("dropdown-menu-end")) {
					this._renderer.setStyle(dropdown, "left", "auto");
					this._renderer.setStyle(dropdown, "right", "0");
				}
				if (this.direction === "up") {
					this._renderer.setStyle(dropdown, "top", "auto");
					this._renderer.setStyle(dropdown, "transform", "translateY(-101%)");
				}
			}
			if (dropdown && this._state.isAnimated) {
				this._cancelExpandAnimation?.();
				this._cancelExpandAnimation = animateExpand(this._renderer, dropdown, {
					timing: DROPDOWN_ANIMATION_TIMING,
					durationMs: DROPDOWN_ANIMATION_DURATION_MS
				});
			}
			this.cd.markForCheck();
			this.cd.detectChanges();
		});
	}
	/** @internal */
	_contains(el) {
		return this._element.nativeElement.contains(el);
	}
	ngOnDestroy() {
		this._cancelExpandAnimation?.();
		this._subscription.unsubscribe();
	}
	static {
		this.ɵfac = function BsDropdownContainerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownContainerComponent)(ɵɵdirectiveInject(BsDropdownState), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDropdownContainerComponent,
			selectors: [["bs-dropdown-container"]],
			hostAttrs: [
				2,
				"display",
				"block",
				"position",
				"absolute",
				"z-index",
				"1040"
			],
			ngContentSelectors: _c0,
			decls: 2,
			vars: 9,
			consts: [[3, "ngClass"]],
			template: function BsDropdownContainerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵprojectionDef();
					ɵɵelementStart(0, "div", 0);
					ɵɵprojection(1);
					ɵɵelementEnd();
				}
				if (rf & 2) {
					ɵɵclassProp("dropup", ctx.direction === "up")("show", ctx.isOpen)("open", ctx.isOpen);
					ɵɵproperty("ngClass", ɵɵpureFunction1(7, _c1, ctx.direction === "down"));
				}
			},
			dependencies: [NgClass],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownContainerComponent, [{
		type: Component,
		args: [{
			selector: "bs-dropdown-container",
			changeDetection: ChangeDetectionStrategy.OnPush,
			standalone: true,
			imports: [NgClass],
			host: { style: "display:block;position: absolute;z-index: 1040" },
			template: `
    <div [class.dropup]="direction === 'up'"
         [ngClass]="{dropdown: direction === 'down'}"
         [class.show]="isOpen"
         [class.open]="isOpen"><ng-content></ng-content>
    </div>
  `
		}]
	}], () => [
		{ type: BsDropdownState },
		{ type: ChangeDetectorRef },
		{ type: Renderer2 },
		{ type: ElementRef }
	], null);
})();
var BsDropdownDirective = class BsDropdownDirective {
	get isDisabled() {
		return this._isDisabled;
	}
	get isOpen() {
		if (this._showInline) return this._isInlineOpen;
		return this._dropdown.isShown;
	}
	get _showInline() {
		return !this.container();
	}
	constructor(_elementRef, _renderer, _viewContainerRef, _cis, _state, _config) {
		this._elementRef = _elementRef;
		this._renderer = _renderer;
		this._viewContainerRef = _viewContainerRef;
		this._cis = _cis;
		this._state = _state;
		this._config = _config;
		/**
		* Placement of a popover. Accepts: "top", "bottom", "left", "right"
		*/
		this.placement = input(...ngDevMode ? [void 0, { debugName: "placement" }] : []);
		/**
		* Specifies events that should trigger. Supports a space separated list of
		* event names.
		*/
		this.triggers = input(...ngDevMode ? [void 0, { debugName: "triggers" }] : []);
		/**
		* A selector specifying the element the popover should be appended to.
		*/
		this.container = input(...ngDevMode ? [void 0, { debugName: "container" }] : []);
		/**
		* This attribute indicates that the dropdown should be opened upwards
		*/
		this.dropup = input(false, ...ngDevMode ? [{ debugName: "dropup" }] : []);
		this._dropup = false;
		/**
		* Indicates that dropdown will be closed on item or document click,
		* and after pressing ESC
		*/
		this.autoClose = input(void 0, ...ngDevMode ? [{ debugName: "autoClose" }] : []);
		/**
		* Indicates that dropdown will be animated
		*/
		this.isAnimated = input(void 0, ...ngDevMode ? [{ debugName: "isAnimated" }] : []);
		/**
		* This attribute indicates that the dropdown shouldn't close on inside click when autoClose is set to true
		*/
		this.insideClick = input(void 0, ...ngDevMode ? [{ debugName: "insideClick" }] : []);
		/**
		* Disables dropdown toggle and hides dropdown menu if opened
		*/
		this.isDisabledInput = input(false, {
			...ngDevMode ? { debugName: "isDisabledInput" } : {},
			alias: "isDisabled"
		});
		/**
		* Returns whether or not the popover is currently being shown
		*/
		this.isOpenInput = input(false, {
			...ngDevMode ? { debugName: "isOpenInput" } : {},
			alias: "isOpen"
		});
		/**
		* Emits an event when isOpen change
		*/
		this.isOpenChange = output();
		/**
		* Emits an event when the popover is shown
		*/
		this.onShown = output();
		/**
		* Emits an event when the popover is hidden
		*/
		this.onHidden = output();
		this._isInlineOpen = false;
		this._isDisabled = false;
		this._subscriptions = [];
		this._isInited = false;
		this._state.autoClose = this._config.autoClose;
		this._state.insideClick = this._config.insideClick;
		this._state.isAnimated = this._config.isAnimated;
		this._state.stopOnClickPropagation = this._config.stopOnClickPropagation;
		this._dropdown = this._cis.createLoader(this._elementRef, this._viewContainerRef, this._renderer).provide({
			provide: BsDropdownState,
			useValue: this._state
		});
		this._dropdown.onShown.subscribe((v) => this.onShown.emit(v));
		this._dropdown.onHidden.subscribe((v) => this.onHidden.emit(v));
		this._state.isOpenChange.subscribe((v) => this.isOpenChange.emit(v));
		effect(() => {
			this._dropup = this.dropup();
		});
		effect(() => {
			const val = this.autoClose();
			if (val !== void 0) this._state.autoClose = val;
		});
		effect(() => {
			const val = this.isAnimated();
			if (val !== void 0) this._state.isAnimated = val;
		});
		effect(() => {
			const val = this.insideClick();
			if (val !== void 0) this._state.insideClick = val;
		});
		effect(() => {
			const val = this.isDisabledInput();
			this._isDisabled = val;
			this._state.isDisabledChange.emit(val);
			if (val) this.hide();
		});
		effect(() => {
			if (this.isOpenInput()) this.show();
			else this.hide();
		});
	}
	ngOnInit() {
		if (this._isInited) return;
		this._isInited = true;
		this._dropdown.listen({
			outsideClick: false,
			triggers: this.triggers(),
			show: () => this.show()
		});
		this._subscriptions.push(this._state.toggleClick.subscribe((value) => this.toggle(value)));
		this._subscriptions.push(this._state.isDisabledChange.pipe(filter((value) => value)).subscribe(() => this.hide()));
	}
	/**
	* Opens an element’s popover. This is considered a “manual” triggering of
	* the popover.
	*/
	show() {
		if (this.isOpen || this.isDisabled) return;
		if (this._showInline) {
			if (!this._inlinedMenu) this._state.dropdownMenu.then((dropdownMenu) => {
				this._dropdown.attachInline(dropdownMenu.viewContainer, dropdownMenu.templateRef);
				this._inlinedMenu = this._dropdown._inlineViewRef;
				this.addBs4Polyfills();
				if (this._inlinedMenu) this._renderer.addClass(this._inlinedMenu.rootNodes[0].parentNode, "open");
				this.playAnimation();
			}).catch();
			this.addBs4Polyfills();
			this._isInlineOpen = true;
			this.onShown.emit(true);
			this._state.isOpenChange.emit(true);
			this.playAnimation();
			return;
		}
		this._state.dropdownMenu.then((dropdownMenu) => {
			const _dropup = this._dropup || typeof this._dropup !== "undefined" && this._dropup;
			this._state.direction = _dropup ? "up" : "down";
			const _placement = this.placement() || (_dropup ? "top start" : "bottom start");
			this._dropdown.attach(BsDropdownContainerComponent).to(this.container()).position({ attachment: _placement }).show({
				content: dropdownMenu.templateRef,
				placement: _placement
			});
			this._state.isOpenChange.emit(true);
		}).catch();
	}
	/**
	* Closes an element’s popover. This is considered a “manual” triggering of
	* the popover.
	*/
	hide() {
		if (!this.isOpen) return;
		if (this._showInline) {
			this.removeShowClass();
			this.removeDropupStyles();
			this._isInlineOpen = false;
			this.onHidden.emit(true);
		} else this._dropdown.hide();
		this._state.isOpenChange.emit(false);
	}
	/**
	* Toggles an element’s popover. This is considered a “manual” triggering of
	* the popover. With parameter <code>true</code> allows toggling, with parameter <code>false</code>
	* only hides opened dropdown. Parameter usage will be removed in ngx-bootstrap v3
	*/
	toggle(value) {
		if (this.isOpen || !value) return this.hide();
		return this.show();
	}
	/** @internal */
	_contains(event) {
		if (!(event.target instanceof Node)) return false;
		return this._elementRef.nativeElement.contains(event.target) || this._dropdown.instance && this._dropdown.instance._contains(event.target);
	}
	navigationClick(event) {
		const ke = event;
		const ref = this._elementRef.nativeElement.querySelector(".dropdown-menu");
		if (!ref) return;
		const firstActive = this._elementRef.nativeElement.ownerDocument.activeElement;
		const allRef = ref.querySelectorAll(".dropdown-item");
		switch (ke.keyCode) {
			case 38:
				if (this._state.counts > 0) allRef[--this._state.counts].focus();
				break;
			case 40:
				if (this._state.counts + 1 < allRef.length) if (firstActive.classList !== allRef[this._state.counts].classList) allRef[this._state.counts].focus();
				else allRef[++this._state.counts].focus();
				break;
			default:
		}
		if ("preventDefault" in ke) ke.preventDefault();
	}
	ngOnDestroy() {
		for (const sub of this._subscriptions) sub.unsubscribe();
		this._cancelExpandAnimation?.();
		this._dropdown.dispose();
	}
	addBs4Polyfills() {
		this.addShowClass();
		this.checkRightAlignment();
		this.addDropupStyles();
	}
	playAnimation() {
		if (this._state.isAnimated && this._inlinedMenu) {
			const el = this._inlinedMenu.rootNodes[0];
			if (!el) return;
			this._cancelExpandAnimation?.();
			this._cancelExpandAnimation = animateExpand(this._renderer, el, {
				timing: DROPDOWN_ANIMATION_TIMING,
				durationMs: DROPDOWN_ANIMATION_DURATION_MS,
				useRaf: true,
				manageDisplay: true
			});
		}
	}
	addShowClass() {
		if (this._inlinedMenu && this._inlinedMenu.rootNodes[0]) this._renderer.addClass(this._inlinedMenu.rootNodes[0], "show");
	}
	removeShowClass() {
		if (this._inlinedMenu && this._inlinedMenu.rootNodes[0]) this._renderer.removeClass(this._inlinedMenu.rootNodes[0], "show");
	}
	checkRightAlignment() {
		if (this._inlinedMenu && this._inlinedMenu.rootNodes[0]) {
			const isRightAligned = this._inlinedMenu.rootNodes[0].classList.contains("dropdown-menu-right") || this._inlinedMenu.rootNodes[0].classList.contains("dropdown-menu-end");
			this._renderer.setStyle(this._inlinedMenu.rootNodes[0], "left", isRightAligned ? "auto" : "0");
			this._renderer.setStyle(this._inlinedMenu.rootNodes[0], "right", isRightAligned ? "0" : "auto");
		}
	}
	addDropupStyles() {
		if (this._inlinedMenu && this._inlinedMenu.rootNodes[0]) {
			this._renderer.setStyle(this._inlinedMenu.rootNodes[0], "top", this.dropup() ? "auto" : "100%");
			this._renderer.setStyle(this._inlinedMenu.rootNodes[0], "transform", this.dropup() ? "translateY(-101%)" : "translateY(0)");
			this._renderer.setStyle(this._inlinedMenu.rootNodes[0], "bottom", "auto");
		}
	}
	removeDropupStyles() {
		if (this._inlinedMenu && this._inlinedMenu.rootNodes[0]) {
			this._renderer.removeStyle(this._inlinedMenu.rootNodes[0], "top");
			this._renderer.removeStyle(this._inlinedMenu.rootNodes[0], "transform");
			this._renderer.removeStyle(this._inlinedMenu.rootNodes[0], "bottom");
		}
	}
	static {
		this.ɵfac = function BsDropdownDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownDirective)(ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentLoaderFactory), ɵɵdirectiveInject(BsDropdownState), ɵɵdirectiveInject(BsDropdownConfig));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDropdownDirective,
			selectors: [[
				"",
				"bsDropdown",
				""
			], [
				"",
				"dropdown",
				""
			]],
			hostVars: 6,
			hostBindings: function BsDropdownDirective_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("keydown.arrowDown", function BsDropdownDirective_keydown_arrowDown_HostBindingHandler($event) {
					return ctx.navigationClick($event);
				})("keydown.arrowUp", function BsDropdownDirective_keydown_arrowUp_HostBindingHandler($event) {
					return ctx.navigationClick($event);
				});
				if (rf & 2) ɵɵclassProp("dropup", ctx._dropup)("open", ctx.isOpen)("show", ctx.isOpen);
			},
			inputs: {
				placement: [1, "placement"],
				triggers: [1, "triggers"],
				container: [1, "container"],
				dropup: [1, "dropup"],
				autoClose: [1, "autoClose"],
				isAnimated: [1, "isAnimated"],
				insideClick: [1, "insideClick"],
				isDisabledInput: [
					1,
					"isDisabled",
					"isDisabledInput"
				],
				isOpenInput: [
					1,
					"isOpen",
					"isOpenInput"
				]
			},
			outputs: {
				isOpenChange: "isOpenChange",
				onShown: "onShown",
				onHidden: "onHidden"
			},
			exportAs: ["bs-dropdown"],
			features: [ɵɵProvidersFeature([
				BsDropdownState,
				ComponentLoaderFactory,
				BsDropdownConfig
			])]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownDirective, [{
		type: Directive,
		args: [{
			selector: "[bsDropdown], [dropdown]",
			exportAs: "bs-dropdown",
			providers: [
				BsDropdownState,
				ComponentLoaderFactory,
				BsDropdownConfig
			],
			standalone: true,
			host: {
				"[class.dropup]": "_dropup",
				"[class.open]": "isOpen",
				"[class.show]": "isOpen"
			}
		}]
	}], () => [
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: ViewContainerRef },
		{ type: ComponentLoaderFactory },
		{ type: BsDropdownState },
		{ type: BsDropdownConfig }
	], {
		placement: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "placement",
				required: false
			}]
		}],
		triggers: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "triggers",
				required: false
			}]
		}],
		container: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "container",
				required: false
			}]
		}],
		dropup: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "dropup",
				required: false
			}]
		}],
		autoClose: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "autoClose",
				required: false
			}]
		}],
		isAnimated: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "isAnimated",
				required: false
			}]
		}],
		insideClick: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "insideClick",
				required: false
			}]
		}],
		isDisabledInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "isDisabled",
				required: false
			}]
		}],
		isOpenInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "isOpen",
				required: false
			}]
		}],
		isOpenChange: [{
			type: Output,
			args: ["isOpenChange"]
		}],
		onShown: [{
			type: Output,
			args: ["onShown"]
		}],
		onHidden: [{
			type: Output,
			args: ["onHidden"]
		}],
		navigationClick: [{
			type: HostListener,
			args: ["keydown.arrowDown", ["$event"]]
		}, {
			type: HostListener,
			args: ["keydown.arrowUp", ["$event"]]
		}]
	});
})();
var BsDropdownMenuDirective = class BsDropdownMenuDirective {
	constructor(_state, _viewContainer, _templateRef) {
		_state.resolveDropdownMenu({
			templateRef: _templateRef,
			viewContainer: _viewContainer
		});
	}
	static {
		this.ɵfac = function BsDropdownMenuDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownMenuDirective)(ɵɵdirectiveInject(BsDropdownState), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(TemplateRef));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDropdownMenuDirective,
			selectors: [[
				"",
				"bsDropdownMenu",
				""
			], [
				"",
				"dropdownMenu",
				""
			]],
			exportAs: ["bs-dropdown-menu"]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownMenuDirective, [{
		type: Directive,
		args: [{
			selector: "[bsDropdownMenu],[dropdownMenu]",
			exportAs: "bs-dropdown-menu",
			standalone: true
		}]
	}], () => [
		{ type: BsDropdownState },
		{ type: ViewContainerRef },
		{ type: TemplateRef }
	], null);
})();
var BsDropdownToggleDirective = class BsDropdownToggleDirective {
	constructor(_changeDetectorRef, _dropdown, _element, _renderer, _state) {
		this._changeDetectorRef = _changeDetectorRef;
		this._dropdown = _dropdown;
		this._element = _element;
		this._renderer = _renderer;
		this._state = _state;
		this.isOpen = false;
		this._subscriptions = [];
		this._subscriptions.push(this._state.isOpenChange.subscribe((value) => {
			this.isOpen = value;
			if (value) {
				this._documentClickListener = this._renderer.listen("document", "click", (event) => {
					if (!(event.target instanceof Node)) return;
					const isPrimaryClick = event instanceof MouseEvent ? event.button !== 2 : true;
					if (this._state.autoClose && isPrimaryClick && !this._element.nativeElement.contains(event.target) && !(this._state.insideClick && this._dropdown._contains(event))) {
						this._state.toggleClick.emit(false);
						this._changeDetectorRef.detectChanges();
					}
				});
				this._escKeyUpListener = this._renderer.listen(this._element.nativeElement, "keyup.esc", () => {
					if (this._state.autoClose) {
						this._state.toggleClick.emit(false);
						this._changeDetectorRef.detectChanges();
					}
				});
			} else {
				this._documentClickListener && this._documentClickListener();
				this._escKeyUpListener && this._escKeyUpListener();
			}
		}));
		this._subscriptions.push(this._state.isDisabledChange.subscribe((value) => this.isDisabled = value || void 0));
	}
	onClick(event) {
		if (this._state.stopOnClickPropagation) event.stopPropagation();
		if (this.isDisabled) return;
		this._state.toggleClick.emit(true);
	}
	ngOnDestroy() {
		if (this._documentClickListener) this._documentClickListener();
		if (this._escKeyUpListener) this._escKeyUpListener();
		for (const sub of this._subscriptions) sub.unsubscribe();
	}
	static {
		this.ɵfac = function BsDropdownToggleDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownToggleDirective)(ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(BsDropdownDirective), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(BsDropdownState));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDropdownToggleDirective,
			selectors: [[
				"",
				"bsDropdownToggle",
				""
			], [
				"",
				"dropdownToggle",
				""
			]],
			hostVars: 3,
			hostBindings: function BsDropdownToggleDirective_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("click", function BsDropdownToggleDirective_click_HostBindingHandler($event) {
					return ctx.onClick($event);
				});
				if (rf & 2) ɵɵattribute("aria-haspopup", true)("disabled", ctx.isDisabled)("aria-expanded", ctx.isOpen);
			},
			exportAs: ["bs-dropdown-toggle"]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownToggleDirective, [{
		type: Directive,
		args: [{
			selector: "[bsDropdownToggle],[dropdownToggle]",
			exportAs: "bs-dropdown-toggle",
			host: { "[attr.aria-haspopup]": "true" },
			standalone: true
		}]
	}], () => [
		{ type: ChangeDetectorRef },
		{ type: BsDropdownDirective },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: BsDropdownState }
	], {
		isDisabled: [{
			type: HostBinding,
			args: ["attr.disabled"]
		}],
		isOpen: [{
			type: HostBinding,
			args: ["attr.aria-expanded"]
		}],
		onClick: [{
			type: HostListener,
			args: ["click", ["$event"]]
		}]
	});
})();
var BsDropdownModule = class BsDropdownModule {
	static {
		this.ɵfac = function BsDropdownModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDropdownModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: BsDropdownModule,
			imports: [
				BsDropdownDirective,
				BsDropdownContainerComponent,
				BsDropdownMenuDirective,
				BsDropdownToggleDirective
			],
			exports: [
				BsDropdownMenuDirective,
				BsDropdownToggleDirective,
				BsDropdownDirective
			]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDropdownModule, [{
		type: NgModule,
		args: [{
			imports: [
				BsDropdownDirective,
				BsDropdownContainerComponent,
				BsDropdownMenuDirective,
				BsDropdownToggleDirective
			],
			exports: [
				BsDropdownMenuDirective,
				BsDropdownToggleDirective,
				BsDropdownDirective
			]
		}]
	}], null, null);
})();
//#endregion
export { BsDropdownConfig, BsDropdownContainerComponent, BsDropdownDirective, BsDropdownMenuDirective, BsDropdownModule, BsDropdownState, BsDropdownToggleDirective };
