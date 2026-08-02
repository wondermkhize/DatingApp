import { En as ElementRef, Eo as ɵɵgetInheritedFactory, Fc as PLATFORM_ID, Fn as Injectable, Hi as setClassMetadata, In as Input, Nc as NgZone, Ol as ɵɵinject, Pn as Inject, Qn as Optional, Tl as ɵɵdefineInjector, dl as makeEnvironmentProviders, eo as ɵɵdefineDirective, er as Pipe, io as ɵɵdirectiveInject, no as ɵɵdefinePipe, qn as NgModule, r as ChangeDetectorRef, sa as ɵɵNgOnChangesFeature, to as ɵɵdefineNgModule, wl as ɵɵdefineInjectable, wn as Directive } from "./core-btcLWRjE.js";
import { E as skip, Pn as EMPTY, Qt as filter, Sn as of, Wn as Subject, rn as timer, ut as expand } from "./zipWith-DkrnN79P.js";
import { u as isPlatformBrowser } from "./common-CGEcmgct.js";
//#region node_modules/ngx-timeago/fesm2022/ngx-timeago.mjs
function isDefined(value) {
	return typeof value !== "undefined" && value !== null;
}
function coerceBooleanProperty(value) {
	return value != null && `${value}` !== "false";
}
function dateParser(date) {
	const parsed = new Date(date);
	if (!Number.isNaN(parsed.valueOf())) return parsed;
	const parts = String(date).match(/\d+/g);
	if (parts === null || parts.length <= 2) return parsed;
	else {
		const [firstP, secondP, ...restPs] = parts.map((x) => parseInt(x, 10));
		return new Date(Date.UTC(firstP, secondP - 1, ...restPs));
	}
}
var MINUTE = 60;
var HOUR = MINUTE * 60;
var DAY = HOUR * 24;
var WEEK = DAY * 7;
var MONTH = DAY * 30;
var YEAR = DAY * 365;
/**
* To modify the text displayed, create a new instance of TimeagoIntl and
* include it in a custom provider
*/
var TimeagoIntl = class TimeagoIntl {
	constructor() {
		/**
		* Stream that emits whenever the l10n strings are changed
		* Use this to notify directives if the l10n strings have changed after initialization.
		*/
		this.changes = new Subject();
	}
	static {
		this.ɵfac = function TimeagoIntl_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimeagoIntl)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimeagoIntl,
			factory: TimeagoIntl.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoIntl, [{ type: Injectable }], null, null);
})();
var defaultFormattter = function(then) {
	const now = Date.now();
	const seconds = Math.round(Math.abs(now - then) / 1e3);
	const suffix = then < now ? "ago" : "from now";
	const [value, unit] = seconds < MINUTE ? [Math.round(seconds), "second"] : seconds < HOUR ? [Math.round(seconds / MINUTE), "minute"] : seconds < DAY ? [Math.round(seconds / HOUR), "hour"] : seconds < WEEK ? [Math.round(seconds / DAY), "day"] : seconds < MONTH ? [Math.round(seconds / WEEK), "week"] : seconds < YEAR ? [Math.round(seconds / MONTH), "month"] : [Math.round(seconds / YEAR), "year"];
	return {
		value,
		unit,
		suffix
	};
};
var TimeagoFormatter = class {};
var TimeagoDefaultFormatter = class TimeagoDefaultFormatter extends TimeagoFormatter {
	format(then) {
		const { suffix, value, unit } = defaultFormattter(then);
		return this.parse(value, unit, suffix);
	}
	parse(value, unit, suffix) {
		if (value !== 1) unit += "s";
		return value + " " + unit + " " + suffix;
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵTimeagoDefaultFormatter_BaseFactory;
			return function TimeagoDefaultFormatter_Factory(__ngFactoryType__) {
				return (ɵTimeagoDefaultFormatter_BaseFactory || (ɵTimeagoDefaultFormatter_BaseFactory = ɵɵgetInheritedFactory(TimeagoDefaultFormatter)))(__ngFactoryType__ || TimeagoDefaultFormatter);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimeagoDefaultFormatter,
			factory: TimeagoDefaultFormatter.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoDefaultFormatter, [{ type: Injectable }], null, null);
})();
var TimeagoCustomFormatter = class TimeagoCustomFormatter extends TimeagoFormatter {
	constructor(intl) {
		super();
		this.intl = intl;
	}
	format(then) {
		const { suffix, value, unit } = defaultFormattter(then);
		return this.parse(value, unit, suffix, Date.now(), then);
	}
	parse(value, unit, suffix, now, then) {
		/** convert weeks to days if strings don't handle weeks */
		if (unit === "week" && !this.intl.strings.week && !this.intl.strings.weeks) {
			value = Math.round(Math.abs(now - then) / (1e3 * 60 * 60 * 24));
			unit = "day";
		}
		/** create a normalize function for given value */
		const normalize = this.normalizeFn(value, now - then, this.intl.strings.numbers);
		/** The eventual return value stored in an array so that the wordSeparator can be used */
		const dateString = [];
		/** handle prefixes */
		if (suffix === "ago" && this.intl.strings.prefixAgo) dateString.push(normalize(this.intl.strings.prefixAgo));
		if (suffix === "from now" && this.intl.strings.prefixFromNow) dateString.push(normalize(this.intl.strings.prefixFromNow));
		if (value > 1) {
			const stringFn = this.intl.strings[unit + "s"] || this.intl.strings[unit] || "%d " + unit;
			dateString.push(normalize(stringFn));
		} else {
			const stringFn = this.intl.strings[unit] || this.intl.strings[unit + "s"] || "%d " + unit;
			dateString.push(normalize(stringFn));
		}
		/** Handle Suffixes */
		if (suffix === "ago" && this.intl.strings.suffixAgo) dateString.push(normalize(this.intl.strings.suffixAgo));
		if (suffix === "from now" && this.intl.strings.suffixFromNow) dateString.push(normalize(this.intl.strings.suffixFromNow));
		/** join the array into a string and return it */
		const wordSeparator = typeof this.intl.strings.wordSeparator === "string" ? this.intl.strings.wordSeparator : " ";
		return dateString.join(wordSeparator);
	}
	/**
	* If the numbers array is present, format numbers with it,
	* otherwise just cast the number to a string and return it
	*/
	normalizeNumber(numbers, value) {
		return numbers && numbers.length === 10 ? String(value).split("").map((digit) => digit.match(/^[0-9]$/) ? numbers[parseInt(digit, 10)] : digit).join("") : String(value);
	}
	/**
	* Take a string or a function that takes number of days and returns a string
	* and provide a uniform API to create string parts
	*/
	normalizeFn(value, millisDelta, numbers) {
		return (stringOrFn) => typeof stringOrFn === "function" ? stringOrFn(value, millisDelta).replace(/%d/g, this.normalizeNumber(numbers, value)) : stringOrFn.replace(/%d/g, this.normalizeNumber(numbers, value));
	}
	static {
		this.ɵfac = function TimeagoCustomFormatter_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimeagoCustomFormatter)(ɵɵinject(TimeagoIntl));
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimeagoCustomFormatter,
			factory: TimeagoCustomFormatter.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoCustomFormatter, [{ type: Injectable }], () => [{ type: TimeagoIntl }], null);
})();
var TimeagoClock = class {};
var TimeagoDefaultClock = class TimeagoDefaultClock extends TimeagoClock {
	constructor(platformId) {
		super();
		this.platformId = platformId;
	}
	tick(then) {
		return isPlatformBrowser(this.platformId) ? this.browserTick(then) : EMPTY;
	}
	browserTick(then) {
		return of(0).pipe(expand(() => {
			const seconds = Math.round(Math.abs(Date.now() - then) / 1e3);
			const period = seconds < MINUTE ? 1e3 : seconds < HOUR ? 1e3 * MINUTE : seconds < DAY ? 1e3 * HOUR : 0;
			return period ? timer(period) : EMPTY;
		}), skip(1));
	}
	static {
		this.ɵfac = function TimeagoDefaultClock_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimeagoDefaultClock)(ɵɵinject(PLATFORM_ID));
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimeagoDefaultClock,
			factory: TimeagoDefaultClock.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoDefaultClock, [{ type: Injectable }], () => [{
		type: Object,
		decorators: [{
			type: Inject,
			args: [PLATFORM_ID]
		}]
	}], null);
})();
var TimeagoDirective = class TimeagoDirective {
	/** The Date to display. An actual Date object or something that can be fed to new Date. */
	get date() {
		return this._date;
	}
	set date(date) {
		this._date = dateParser(date).valueOf();
		if (this._date) {
			if (this.clockSubscription) {
				this.clockSubscription.unsubscribe();
				this.clockSubscription = void 0;
			}
			this.clockSubscription = this.clock.tick(this.date).pipe(filter(() => this.live, this)).subscribe(() => this.stateChanges.next());
		} else throw new SyntaxError(`Wrong parameter in TimeagoDirective. Expected a valid date, received: ${date}`);
	}
	/** If the directive should update itself over time */
	get live() {
		return this._live;
	}
	set live(live) {
		this._live = coerceBooleanProperty(live);
	}
	constructor(intl, formatter, element, cd, clock, ngZone) {
		this.cd = cd;
		this.clock = clock;
		this.ngZone = ngZone;
		/**
		* Emits on:
		* - Input change
		* - Intl change
		* - Clock tick
		*/
		this.stateChanges = new Subject();
		this._live = true;
		if (intl) this.intlSubscription = intl.changes.subscribe(() => this.stateChanges.next());
		this.ngZone.runOutsideAngular(() => {
			this.stateChanges.subscribe(() => {
				this.setContent(element.nativeElement, formatter.format(this.date));
				this.ngZone.run(() => this.cd.markForCheck());
			});
		});
	}
	ngOnChanges() {
		this.stateChanges.next();
	}
	setContent(node, content) {
		if (isDefined(node.textContent)) node.textContent = content;
		else node.data = content;
	}
	ngOnDestroy() {
		if (this.intlSubscription) {
			this.intlSubscription.unsubscribe();
			this.intlSubscription = void 0;
		}
		if (this.clockSubscription) {
			this.clockSubscription.unsubscribe();
			this.clockSubscription = void 0;
		}
		this.stateChanges.complete();
	}
	static {
		this.ɵfac = function TimeagoDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimeagoDirective)(ɵɵdirectiveInject(TimeagoIntl, 8), ɵɵdirectiveInject(TimeagoFormatter), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(TimeagoClock), ɵɵdirectiveInject(NgZone));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: TimeagoDirective,
			selectors: [[
				"",
				"timeago",
				""
			]],
			inputs: {
				date: "date",
				live: "live"
			},
			exportAs: ["timeago"],
			features: [ɵɵNgOnChangesFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoDirective, [{
		type: Directive,
		args: [{
			selector: "[timeago]",
			exportAs: "timeago",
			standalone: true
		}]
	}], () => [
		{
			type: TimeagoIntl,
			decorators: [{ type: Optional }]
		},
		{ type: TimeagoFormatter },
		{ type: ElementRef },
		{ type: ChangeDetectorRef },
		{ type: TimeagoClock },
		{ type: NgZone }
	], {
		date: [{ type: Input }],
		live: [{ type: Input }]
	});
})();
var TimeagoPipe = class TimeagoPipe {
	constructor(intl, cd, formatter, clock, ngZone) {
		this.clock = clock;
		this.ngZone = ngZone;
		this.live = true;
		/**
		* Emits on:
		* - Input change
		* - Intl change
		* - Clock tick
		*/
		this.stateChanges = new Subject();
		if (intl) this.intlSubscription = intl.changes.subscribe(() => this.stateChanges.next());
		this.ngZone.runOutsideAngular(() => {
			this.stateChanges.subscribe(() => {
				this.value = formatter.format(this.date);
				this.ngZone.run(() => cd.markForCheck());
			});
		});
	}
	transform(date, ...args) {
		const _date = dateParser(date).valueOf();
		let _live;
		_live = isDefined(args[0]) ? coerceBooleanProperty(args[0]) : this.live;
		if (this.date === _date && this.live === _live) return this.value;
		this.date = _date;
		this.live = _live;
		if (this.date) {
			if (this.clockSubscription) {
				this.clockSubscription.unsubscribe();
				this.clockSubscription = void 0;
			}
			this.clockSubscription = this.clock.tick(this.date).pipe(filter(() => this.live, this)).subscribe(() => this.stateChanges.next());
			this.stateChanges.next();
		} else throw new SyntaxError(`Wrong parameter in TimeagoPipe. Expected a valid date, received: ${date}`);
		return this.value;
	}
	ngOnDestroy() {
		if (this.intlSubscription) {
			this.intlSubscription.unsubscribe();
			this.intlSubscription = void 0;
		}
		if (this.clockSubscription) {
			this.clockSubscription.unsubscribe();
			this.clockSubscription = void 0;
		}
		this.stateChanges.complete();
	}
	static {
		this.ɵfac = function TimeagoPipe_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimeagoPipe)(ɵɵdirectiveInject(TimeagoIntl, 24), ɵɵdirectiveInject(ChangeDetectorRef, 16), ɵɵdirectiveInject(TimeagoFormatter, 16), ɵɵdirectiveInject(TimeagoClock, 16), ɵɵdirectiveInject(NgZone, 16));
		};
	}
	static {
		this.ɵpipe = /* @__PURE__ */ ɵɵdefinePipe({
			name: "timeago",
			type: TimeagoPipe,
			pure: false
		});
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimeagoPipe,
			factory: TimeagoPipe.ɵfac
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoPipe, [{ type: Injectable }, {
		type: Pipe,
		args: [{
			name: "timeago",
			pure: false,
			standalone: true
		}]
	}], () => [
		{
			type: TimeagoIntl,
			decorators: [{ type: Optional }]
		},
		{ type: ChangeDetectorRef },
		{ type: TimeagoFormatter },
		{ type: TimeagoClock },
		{ type: NgZone }
	], null);
})();
var TimeagoModule = class TimeagoModule {
	/**
	* Use this method in your root module to provide the TimeagoModule
	*/
	static forRoot(config = {}) {
		return {
			ngModule: TimeagoModule,
			providers: [
				config.clock || {
					provide: TimeagoClock,
					useClass: TimeagoDefaultClock
				},
				config.intl || [],
				config.formatter || {
					provide: TimeagoFormatter,
					useClass: TimeagoDefaultFormatter
				}
			]
		};
	}
	/**
	* Use this method in your other (non root) modules to import the directive/pipe
	*/
	static forChild(config = {}) {
		return {
			ngModule: TimeagoModule,
			providers: [
				config.clock || {
					provide: TimeagoClock,
					useClass: TimeagoDefaultClock
				},
				config.intl || [],
				config.formatter || {
					provide: TimeagoFormatter,
					useClass: TimeagoDefaultFormatter
				}
			]
		};
	}
	static {
		this.ɵfac = function TimeagoModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimeagoModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: TimeagoModule,
			imports: [TimeagoDirective, TimeagoPipe],
			exports: [TimeagoDirective, TimeagoPipe]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimeagoModule, [{
		type: NgModule,
		args: [{
			imports: [TimeagoDirective, TimeagoPipe],
			exports: [TimeagoDirective, TimeagoPipe]
		}]
	}], null, null);
})();
/**
* Provides the TimeagoModule services for standalone components.
* Use this function in your application config when using standalone components.
*
* @example
* ```ts
* import { provideTimeago } from 'ngx-timeago';
*
* export const appConfig: ApplicationConfig = {
*   providers: [
*     provideTimeago({ clock: { provide: TimeagoClock, useClass: MyClock } })
*   ]
* };
* ```
*/
function provideTimeago(config = {}) {
	const providers = [config.clock || {
		provide: TimeagoClock,
		useClass: TimeagoDefaultClock
	}, config.formatter || {
		provide: TimeagoFormatter,
		useClass: TimeagoDefaultFormatter
	}];
	if (config.intl) providers.push(config.intl);
	return makeEnvironmentProviders(providers);
}
//#endregion
export { TimeagoClock, TimeagoCustomFormatter, TimeagoDefaultClock, TimeagoDefaultFormatter, TimeagoDirective, TimeagoFormatter, TimeagoIntl, TimeagoModule, TimeagoPipe, provideTimeago };
