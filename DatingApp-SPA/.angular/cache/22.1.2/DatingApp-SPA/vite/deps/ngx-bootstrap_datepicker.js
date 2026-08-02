import { $a as ɵɵdefineComponent, $n as Output, Ca as ɵɵconditionalCreate, Dn as Host, Dr as ViewEncapsulation, En as ElementRef, Eo as ɵɵgetInheritedFactory, Er as ViewContainerRef, Fn as Injectable, Hi as setClassMetadata, Hs as ɵɵtext, In as Input, Io as ɵɵinterpolate, Jo as ɵɵloadQuery, Ls as ɵɵstyleProp, Nl as ɵɵresetView, Ol as ɵɵinject, On as HostBinding, Pl as ɵɵrestoreView, S as ViewChild, Sa as ɵɵconditionalBranchCreate, Tl as ɵɵdefineInjector, To as ɵɵgetCurrentView, Us as ɵɵtextInterpolate, Ws as ɵɵtextInterpolate1, X as input, Xo as ɵɵpipe, Yo as ɵɵnextContext, Zo as ɵɵpipeBind1, _a as ɵɵattribute, ac as ɵɵviewQuery, an as ChangeDetectionStrategy, ao as ɵɵdomElement, at as output, bs as ɵɵrepeaterCreate, ca as ɵɵProvidersFeature, cn as Component, do as ɵɵdomListener, eo as ɵɵdefineDirective, fo as ɵɵdomProperty, gs as ɵɵqueryRefresh, io as ɵɵdirectiveInject, ir as Renderer2, is as ɵɵproperty, kn as HostListener, la as ɵɵadvance, lo as ɵɵdomElementEnd, mo as ɵɵelement, ns as ɵɵprojection, nt as model, oa as ɵɵInheritDefinitionFeature, qn as NgModule, qo as ɵɵlistener, r as ChangeDetectorRef, rs as ɵɵprojectionDef, sa as ɵɵNgOnChangesFeature, tl as forwardRef, to as ɵɵdefineNgModule, uo as ɵɵdomElementStart, va as ɵɵclassMap, vc as EventEmitter, vo as ɵɵelementEnd, wl as ɵɵdefineInjectable, wn as Directive, xa as ɵɵconditional, xs as ɵɵrepeaterTrackByIdentity, ya as ɵɵclassProp, yo as ɵɵelementStart, ys as ɵɵrepeater } from "./core-btcLWRjE.js";
import { Dn as observeOn, Et as take, Qt as filter, Un as BehaviorSubject, Wn as Subject, Yn as Observable, _ as takeUntil, cn as combineLatest, fn as map, j as scan, rn as timer, rr as Subscription, yt as distinctUntilChanged } from "./zipWith-DkrnN79P.js";
import { T as queueScheduler } from "./esm5-1bPjeIHk.js";
import { F as NgClass, b as AsyncPipe, x as CommonModule } from "./common-CGEcmgct.js";
import { NG_VALIDATORS, NG_VALUE_ACCESSOR } from "./@angular_forms.js";
import { a as getBsVer, i as animateExpand, n as PlacementForBs5, o as parseTriggers, r as PositioningService, s as warnOnce, t as ComponentLoaderFactory } from "./ngx-bootstrap-component-loader-DOPfF5YS.js";
//#region node_modules/ngx-bootstrap/chronos/fesm2022/ngx-bootstrap-chronos.mjs
function mod(n, x) {
	return (n % x + x) % x;
}
function absFloor(num) {
	return num < 0 ? Math.ceil(num) || 0 : Math.floor(num);
}
function isString(str) {
	return typeof str === "string";
}
function isDate(value) {
	return value instanceof Date || Object.prototype.toString.call(value) === "[object Date]";
}
function isDateValid(date) {
	return date && date.getTime && !isNaN(date.getTime());
}
function isFunction(fn) {
	return fn instanceof Function || Object.prototype.toString.call(fn) === "[object Function]";
}
function isNumber(value) {
	return typeof value === "number" || Object.prototype.toString.call(value) === "[object Number]";
}
function isArray(input) {
	return input instanceof Array || Object.prototype.toString.call(input) === "[object Array]";
}
function hasOwnProp(a, b) {
	return Object.prototype.hasOwnProperty.call(a, b);
}
function isObject(input) {
	return input != null && Object.prototype.toString.call(input) === "[object Object]";
}
function isObjectEmpty(obj) {
	if (Object.getOwnPropertyNames) return Object.getOwnPropertyNames(obj).length === 0;
	let k;
	for (k in obj) if (obj.hasOwnProperty(k)) return false;
	return true;
}
function isUndefined(input) {
	return input === void 0;
}
function toInt(argumentForCoercion) {
	const coercedNumber = +argumentForCoercion;
	let value = 0;
	if (coercedNumber !== 0 && isFinite(coercedNumber)) value = absFloor(coercedNumber);
	return value;
}
var aliases = {};
var _mapUnits = {
	date: "day",
	hour: "hours",
	minute: "minutes",
	second: "seconds",
	millisecond: "milliseconds"
};
function addUnitAlias(unit, shorthand) {
	const lowerCase = unit.toLowerCase();
	let _unit = unit;
	if (lowerCase in _mapUnits) _unit = _mapUnits[lowerCase];
	aliases[lowerCase] = aliases[`${lowerCase}s`] = aliases[shorthand] = _unit;
}
function normalizeUnits(units) {
	return isString(units) ? aliases[units] || aliases[units.toLowerCase()] : void 0;
}
function normalizeObjectUnits(inputObject) {
	const normalizedInput = {};
	let normalizedProp;
	let prop;
	for (prop in inputObject) if (hasOwnProp(inputObject, prop)) {
		normalizedProp = normalizeUnits(prop);
		if (normalizedProp) normalizedInput[normalizedProp] = inputObject[prop];
	}
	return normalizedInput;
}
var YEAR = 0;
var MONTH = 1;
var DATE = 2;
var HOUR = 3;
var MINUTE = 4;
var SECOND = 5;
var MILLISECOND = 6;
var WEEK = 7;
var WEEKDAY = 8;
function zeroFill(num, targetLength, forceSign) {
	const absNumber = `${Math.abs(num)}`;
	const zerosToFill = targetLength - absNumber.length;
	return (num >= 0 ? forceSign ? "+" : "" : "-") + Math.pow(10, Math.max(0, zerosToFill)).toString().substr(1) + absNumber;
}
var formatFunctions = {};
var formatTokenFunctions = {};
var formattingTokens = /(\[[^\[]*\])|(\\)?([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|YYYYYY|YYYYY|YYYY|YY|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g;
function addFormatToken(token, padded, ordinal, callback) {
	if (token) formatTokenFunctions[token] = callback;
	if (padded) formatTokenFunctions[padded[0]] = function() {
		return zeroFill(callback.apply(null, arguments), padded[1], padded[2]);
	};
	if (ordinal) formatTokenFunctions[ordinal] = function(date, opts) {
		return opts.locale.ordinal(callback.apply(null, arguments), token);
	};
}
function makeFormatFunction(format) {
	const array = format.match(formattingTokens);
	const length = array.length;
	const formatArr = new Array(length);
	for (let i = 0; i < length; i++) formatArr[i] = formatTokenFunctions[array[i]] ? formatTokenFunctions[array[i]] : removeFormattingTokens(array[i]);
	return function(date, locale, isUTC, offset = 0) {
		let output = "";
		for (let j = 0; j < length; j++) output += isFunction(formatArr[j]) ? formatArr[j].call(null, date, {
			format,
			locale,
			isUTC,
			offset
		}) : formatArr[j];
		return output;
	};
}
function removeFormattingTokens(input) {
	if (input.match(/\[[\s\S]/)) return input.replace(/^\[|\]$/g, "");
	return input.replace(/\\/g, "");
}
function createUTCDate(y, m, d) {
	const date = new Date(Date.UTC.apply(null, arguments));
	if (y < 100 && y >= 0 && isFinite(date.getUTCFullYear())) date.setUTCFullYear(y);
	return date;
}
function createDate$1(y, m = 0, d = 1, h = 0, M = 0, s = 0, ms = 0) {
	const date = new Date(y, m, d, h, M, s, ms);
	if (y < 100 && y >= 0 && isFinite(date.getFullYear())) date.setFullYear(y);
	return date;
}
function getHours(date, isUTC = false) {
	return isUTC ? date.getUTCHours() : date.getHours();
}
function getMinutes(date, isUTC = false) {
	return isUTC ? date.getUTCMinutes() : date.getMinutes();
}
function getSeconds(date, isUTC = false) {
	return isUTC ? date.getUTCSeconds() : date.getSeconds();
}
function getMilliseconds(date, isUTC = false) {
	return isUTC ? date.getUTCMilliseconds() : date.getMilliseconds();
}
function getTime(date) {
	return date.getTime();
}
function getDay(date, isUTC = false) {
	return isUTC ? date.getUTCDay() : date.getDay();
}
function getDate(date, isUTC = false) {
	return isUTC ? date.getUTCDate() : date.getDate();
}
function getMonth(date, isUTC = false) {
	return isUTC ? date.getUTCMonth() : date.getMonth();
}
function getFullYear(date, isUTC = false) {
	return isUTC ? date.getUTCFullYear() : date.getFullYear();
}
function unix(date) {
	return Math.floor(date.valueOf() / 1e3);
}
function getFirstDayOfMonth(date) {
	return createDate$1(date.getFullYear(), date.getMonth(), 1, date.getHours(), date.getMinutes(), date.getSeconds());
}
function isFirstDayOfWeek(date, firstDayOfWeek) {
	return date.getDay() === Number(firstDayOfWeek);
}
function isSameMonth(date1, date2) {
	if (!date1 || !date2) return false;
	return isSameYear(date1, date2) && getMonth(date1) === getMonth(date2);
}
function isSameYear(date1, date2) {
	if (!date1 || !date2) return false;
	return getFullYear(date1) === getFullYear(date2);
}
function isSameDay$1(date1, date2) {
	if (!date1 || !date2) return false;
	return isSameYear(date1, date2) && isSameMonth(date1, date2) && getDate(date1) === getDate(date2);
}
var match1 = /\d/;
var match2 = /\d\d/;
var match3 = /\d{3}/;
var match4 = /\d{4}/;
var match6 = /[+-]?\d{6}/;
var match1to2 = /\d\d?/;
var match3to4 = /\d\d\d\d?/;
var match5to6 = /\d\d\d\d\d\d?/;
var match1to3 = /\d{1,3}/;
var match1to4 = /\d{1,4}/;
var match1to6 = /[+-]?\d{1,6}/;
var matchUnsigned = /\d+/;
var matchSigned = /[+-]?\d+/;
var matchShortOffset = /Z|[+-]\d\d(?::?\d\d)?/gi;
var matchTimestamp = /[+-]?\d+(\.\d{1,3})?/;
var matchWord = /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{1,256}|[\u0600-\u06FF\/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i;
var regexes = {};
function addRegexToken(token, regex, strictRegex) {
	if (isFunction(regex)) {
		regexes[token] = regex;
		return;
	}
	regexes[token] = function(isStrict, locale) {
		return isStrict && strictRegex ? strictRegex : regex;
	};
}
function getParseRegexForToken(token, locale) {
	const _strict = false;
	if (!hasOwnProp(regexes, token)) return new RegExp(unescapeFormat(token));
	return regexes[token](_strict, locale);
}
function unescapeFormat(str) {
	return regexEscape(str.replace("\\", "").replace(/\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g, (matched, p1, p2, p3, p4) => p1 || p2 || p3 || p4));
}
function regexEscape(str) {
	return str.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
}
var tokens = {};
function addParseToken(token, callback) {
	const _token = isString(token) ? [token] : token;
	let func = callback;
	if (isNumber(callback)) func = function(input, array, config) {
		array[callback] = toInt(input);
		return config;
	};
	if (isArray(_token) && isFunction(func)) {
		let i;
		for (i = 0; i < _token.length; i++) tokens[_token[i]] = func;
	}
}
function addWeekParseToken(token, callback) {
	addParseToken(token, function(input, array, config, _token) {
		config._w = config._w || {};
		return callback(input, config._w, config, _token);
	});
}
function addTimeToArrayFromToken(token, input, config) {
	if (input != null && hasOwnProp(tokens, token)) tokens[token](input, config._a, config, token);
	return config;
}
var priorities = {};
function addUnitPriority(unit, priority) {
	priorities[unit] = priority;
}
function initDayOfMonth() {
	addFormatToken("D", [
		"DD",
		2,
		false
	], "Do", function(date, opts) {
		return getDate(date, opts.isUTC).toString(10);
	});
	addUnitAlias("date", "D");
	addUnitPriority("date", 9);
	addRegexToken("D", match1to2);
	addRegexToken("DD", match1to2, match2);
	addRegexToken("Do", function(isStrict, locale) {
		return locale._dayOfMonthOrdinalParse || locale._ordinalParse;
	});
	addParseToken(["D", "DD"], DATE);
	addParseToken("Do", function(input, array, config) {
		array[DATE] = toInt(input.match(match1to2)[0]);
		return config;
	});
}
function defaultParsingFlags() {
	return {
		empty: false,
		unusedTokens: [],
		unusedInput: [],
		overflow: -2,
		charsLeftOver: 0,
		nullInput: false,
		invalidMonth: null,
		invalidFormat: false,
		userInvalidated: false,
		iso: false,
		parsedDateParts: [],
		meridiem: null,
		rfc2822: false,
		weekdayMismatch: false
	};
}
function getParsingFlags(config) {
	if (config._pf == null) config._pf = defaultParsingFlags();
	return config._pf;
}
function getYear(date, opts) {
	if (opts.locale.getFullYear) return opts.locale.getFullYear(date, opts.isUTC).toString();
	return getFullYear(date, opts.isUTC).toString();
}
function initYear() {
	addFormatToken("Y", null, null, function(date, opts) {
		const y = getFullYear(date, opts.isUTC);
		return y <= 9999 ? y.toString(10) : `+${y}`;
	});
	addFormatToken(null, [
		"YY",
		2,
		false
	], null, function(date, opts) {
		return (getFullYear(date, opts.isUTC) % 100).toString(10);
	});
	addFormatToken(null, [
		"YYYY",
		4,
		false
	], null, getYear);
	addFormatToken(null, [
		"YYYYY",
		5,
		false
	], null, getYear);
	addFormatToken(null, [
		"YYYYYY",
		6,
		true
	], null, getYear);
	addUnitAlias("year", "y");
	addUnitPriority("year", 1);
	addRegexToken("Y", matchSigned);
	addRegexToken("YY", match1to2, match2);
	addRegexToken("YYYY", match1to4, match4);
	addRegexToken("YYYYY", match1to6, match6);
	addRegexToken("YYYYYY", match1to6, match6);
	addParseToken(["YYYYY", "YYYYYY"], YEAR);
	addParseToken("YYYY", function(input, array, config) {
		array[YEAR] = input.length === 2 ? parseTwoDigitYear(input) : toInt(input);
		return config;
	});
	addParseToken("YY", function(input, array, config) {
		array[YEAR] = parseTwoDigitYear(input);
		return config;
	});
	addParseToken("Y", function(input, array, config) {
		array[YEAR] = parseInt(input, 10);
		return config;
	});
}
function parseTwoDigitYear(input) {
	return toInt(input) + (toInt(input) > 68 ? 1900 : 2e3);
}
function daysInYear(year) {
	return isLeapYear(year) ? 366 : 365;
}
function isLeapYear(year) {
	return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
}
function daysInMonth(year, month) {
	if (isNaN(year) || isNaN(month)) return NaN;
	const modMonth = mod(month, 12);
	const _year = year + (month - modMonth) / 12;
	return modMonth === 1 ? isLeapYear(_year) ? 29 : 28 : 31 - modMonth % 7 % 2;
}
function initMonth() {
	addFormatToken("M", [
		"MM",
		2,
		false
	], "Mo", function(date, opts) {
		return (getMonth(date, opts.isUTC) + 1).toString(10);
	});
	addFormatToken("MMM", null, null, function(date, opts) {
		return opts.locale.monthsShort(date, opts.format, opts.isUTC);
	});
	addFormatToken("MMMM", null, null, function(date, opts) {
		return opts.locale.months(date, opts.format, opts.isUTC);
	});
	addUnitAlias("month", "M");
	addUnitPriority("month", 8);
	addRegexToken("M", match1to2);
	addRegexToken("MM", match1to2, match2);
	addRegexToken("MMM", function(isStrict, locale) {
		return locale.monthsShortRegex(isStrict);
	});
	addRegexToken("MMMM", function(isStrict, locale) {
		return locale.monthsRegex(isStrict);
	});
	addParseToken(["M", "MM"], function(input, array, config) {
		array[MONTH] = toInt(input) - 1;
		return config;
	});
	addParseToken(["MMM", "MMMM"], function(input, array, config, token) {
		const month = config._locale.monthsParse(input, token, config._strict);
		if (month != null) array[MONTH] = month;
		else getParsingFlags(config).invalidMonth = !!input;
		return config;
	});
}
var defaultTimeUnit = {
	year: 0,
	month: 0,
	day: 0,
	hour: 0,
	minute: 0,
	seconds: 0
};
function shiftDate(date, unit) {
	const _unit = Object.assign({}, defaultTimeUnit, unit);
	const year = date.getFullYear() + (_unit.year || 0);
	const month = date.getMonth() + (_unit.month || 0);
	let day = date.getDate() + (_unit.day || 0);
	if (_unit.month && !_unit.day) day = Math.min(day, daysInMonth(year, month));
	return createDate$1(year, month, day, date.getHours() + (_unit.hour || 0), date.getMinutes() + (_unit.minute || 0), date.getSeconds() + (_unit.seconds || 0));
}
function setFullDate(date, unit) {
	return createDate$1(getNum(date.getFullYear(), unit.year), getNum(date.getMonth(), unit.month), 1, getNum(date.getHours(), unit.hour), getNum(date.getMinutes(), unit.minute), getNum(date.getSeconds(), unit.seconds), getNum(date.getMilliseconds(), unit.milliseconds));
}
function getNum(def, num) {
	return isNumber(num) ? num : def;
}
function setMonth(date, value, isUTC) {
	const dayOfMonth = Math.min(getDate(date), daysInMonth(getFullYear(date), value));
	isUTC ? date.setUTCMonth(value, dayOfMonth) : date.setMonth(value, dayOfMonth);
	return date;
}
function setHours(date, value, isUTC) {
	isUTC ? date.setUTCHours(value) : date.setHours(value);
	return date;
}
function setMinutes(date, value, isUTC) {
	isUTC ? date.setUTCMinutes(value) : date.setMinutes(value);
	return date;
}
function setSeconds(date, value, isUTC) {
	isUTC ? date.setUTCSeconds(value) : date.setSeconds(value);
	return date;
}
function setMilliseconds(date, value, isUTC) {
	isUTC ? date.setUTCMilliseconds(value) : date.setMilliseconds(value);
	return date;
}
function setDate(date, value, isUTC) {
	isUTC ? date.setUTCDate(value) : date.setDate(value);
	return date;
}
function setTime$1(date, value) {
	date.setTime(value);
	return date;
}
function cloneDate(date) {
	return new Date(date.getTime());
}
function startOf(date, unit, isUTC) {
	const _date = cloneDate(date);
	switch (unit) {
		case "year": setMonth(_date, 0, isUTC);
		case "quarter":
		case "month": setDate(_date, 1, isUTC);
		case "week":
		case "isoWeek":
		case "day":
		case "date": setHours(_date, 0, isUTC);
		case "hours": setMinutes(_date, 0, isUTC);
		case "minutes": setSeconds(_date, 0, isUTC);
		case "seconds": setMilliseconds(_date, 0, isUTC);
	}
	if (unit === "week") setLocaleDayOfWeek(_date, 0, { isUTC });
	if (unit === "isoWeek") setISODayOfWeek(_date, 1);
	if (unit === "quarter") setMonth(_date, Math.floor(getMonth(_date, isUTC) / 3) * 3, isUTC);
	return _date;
}
function endOf(date, unit, isUTC) {
	let _unit = unit;
	if (_unit === "date") _unit = "day";
	return subtract(add(startOf(date, _unit, isUTC), 1, _unit === "isoWeek" ? "week" : _unit, isUTC), 1, "milliseconds", isUTC);
}
function initDayOfYear() {
	addFormatToken("DDD", [
		"DDDD",
		3,
		false
	], "DDDo", function(date) {
		return getDayOfYear(date).toString(10);
	});
	addUnitAlias("dayOfYear", "DDD");
	addUnitPriority("dayOfYear", 4);
	addRegexToken("DDD", match1to3);
	addRegexToken("DDDD", match3);
	addParseToken(["DDD", "DDDD"], function(input, array, config) {
		config._dayOfYear = toInt(input);
		return config;
	});
}
function getDayOfYear(date, isUTC) {
	const someDate = +startOf(date, "day", isUTC) - +startOf(date, "year", isUTC);
	return Math.round(someDate / (1e3 * 60 * 60 * 24)) + 1;
}
/**
*
* @param {number} year
* @param {number} dow - start-of-first-week
* @param {number} doy - start-of-year
* @returns {number}
*/
function firstWeekOffset(year, dow, doy) {
	const fwd = dow - doy + 7;
	return -((createUTCDate(year, 0, fwd).getUTCDay() - dow + 7) % 7) + fwd - 1;
}
function dayOfYearFromWeeks(year, week, weekday, dow, doy) {
	const localWeekday = (7 + weekday - dow) % 7;
	const weekOffset = firstWeekOffset(year, dow, doy);
	const dayOfYear = 1 + 7 * (week - 1) + localWeekday + weekOffset;
	let resYear;
	let resDayOfYear;
	if (dayOfYear <= 0) {
		resYear = year - 1;
		resDayOfYear = daysInYear(resYear) + dayOfYear;
	} else if (dayOfYear > daysInYear(year)) {
		resYear = year + 1;
		resDayOfYear = dayOfYear - daysInYear(year);
	} else {
		resYear = year;
		resDayOfYear = dayOfYear;
	}
	return {
		year: resYear,
		dayOfYear: resDayOfYear
	};
}
function weekOfYear(date, dow, doy, isUTC) {
	const weekOffset = firstWeekOffset(getFullYear(date, isUTC), dow, doy);
	const week = Math.floor((getDayOfYear(date, isUTC) - weekOffset - 1) / 7) + 1;
	let resWeek;
	let resYear;
	if (week < 1) {
		resYear = getFullYear(date, isUTC) - 1;
		resWeek = week + weeksInYear(resYear, dow, doy);
	} else if (week > weeksInYear(getFullYear(date, isUTC), dow, doy)) {
		resWeek = week - weeksInYear(getFullYear(date, isUTC), dow, doy);
		resYear = getFullYear(date, isUTC) + 1;
	} else {
		resYear = getFullYear(date, isUTC);
		resWeek = week;
	}
	return {
		week: resWeek,
		year: resYear
	};
}
function weeksInYear(year, dow, doy) {
	const weekOffset = firstWeekOffset(year, dow, doy);
	const weekOffsetNext = firstWeekOffset(year + 1, dow, doy);
	return (daysInYear(year) - weekOffset + weekOffsetNext) / 7;
}
var MONTHS_IN_FORMAT = /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?/;
var defaultLocaleMonths = "January_February_March_April_May_June_July_August_September_October_November_December".split("_");
var defaultLocaleMonthsShort = "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_");
var defaultLocaleWeekdays = "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_");
var defaultLocaleWeekdaysShort = "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_");
var defaultLocaleWeekdaysMin = "Su_Mo_Tu_We_Th_Fr_Sa".split("_");
var defaultLongDateFormat = {
	LTS: "h:mm:ss A",
	LT: "h:mm A",
	L: "MM/DD/YYYY",
	LL: "MMMM D, YYYY",
	LLL: "MMMM D, YYYY h:mm A",
	LLLL: "dddd, MMMM D, YYYY h:mm A"
};
var defaultOrdinal = "%d";
var defaultDayOfMonthOrdinalParse = /\d{1,2}/;
var defaultMonthsShortRegex = matchWord;
var defaultMonthsRegex = matchWord;
var Locale = class {
	constructor(config) {
		if (config) this.set(config);
	}
	set(config) {
		let confKey;
		for (confKey in config) {
			if (!config.hasOwnProperty(confKey)) continue;
			const prop = config[confKey];
			const key = isFunction(prop) ? confKey : `_${confKey}`;
			this[key] = prop;
		}
		this._config = config;
	}
	calendar(key, date, now) {
		const output = this._calendar[key] || this._calendar["sameElse"];
		return isFunction(output) ? output.call(null, date, now) : output;
	}
	longDateFormat(key) {
		const format = this._longDateFormat[key];
		const formatUpper = this._longDateFormat[key.toUpperCase()];
		if (format || !formatUpper) return format;
		this._longDateFormat[key] = formatUpper.replace(/MMMM|MM|DD|dddd/g, function(val) {
			return val.slice(1);
		});
		return this._longDateFormat[key];
	}
	get invalidDate() {
		return this._invalidDate;
	}
	set invalidDate(val) {
		this._invalidDate = val;
	}
	ordinal(num, token) {
		return this._ordinal.replace("%d", num.toString(10));
	}
	preparse(str, format) {
		return str;
	}
	getFullYear(date, isUTC = false) {
		return getFullYear(date, isUTC);
	}
	postformat(str) {
		return str;
	}
	relativeTime(num, withoutSuffix, str, isFuture) {
		const output = this._relativeTime[str];
		return isFunction(output) ? output(num, withoutSuffix, str, isFuture) : output.replace(/%d/i, num.toString(10));
	}
	pastFuture(diff, output) {
		const format = this._relativeTime[diff > 0 ? "future" : "past"];
		return isFunction(format) ? format(output) : format.replace(/%s/i, output);
	}
	months(date, format, isUTC = false) {
		if (!date) return isArray(this._months) ? this._months : this._months.standalone;
		if (isArray(this._months)) return this._months[getMonth(date, isUTC)];
		const key = (this._months.isFormat || MONTHS_IN_FORMAT).test(format) ? "format" : "standalone";
		return this._months[key][getMonth(date, isUTC)];
	}
	monthsShort(date, format, isUTC = false) {
		if (!date) return isArray(this._monthsShort) ? this._monthsShort : this._monthsShort.standalone;
		if (isArray(this._monthsShort)) return this._monthsShort[getMonth(date, isUTC)];
		const key = MONTHS_IN_FORMAT.test(format) ? "format" : "standalone";
		return this._monthsShort[key][getMonth(date, isUTC)];
	}
	monthsParse(monthName, format, strict) {
		let date;
		let regex;
		if (this._monthsParseExact) return this.handleMonthStrictParse(monthName, format, strict);
		if (!this._monthsParse) {
			this._monthsParse = [];
			this._longMonthsParse = [];
			this._shortMonthsParse = [];
		}
		let i;
		for (i = 0; i < 12; i++) {
			date = new Date(Date.UTC(2e3, i));
			if (strict && !this._longMonthsParse[i]) {
				const _months = this.months(date, "", true).replace(".", "");
				const _shortMonths = this.monthsShort(date, "", true).replace(".", "");
				this._longMonthsParse[i] = new RegExp(`^${_months}$`, "i");
				this._shortMonthsParse[i] = new RegExp(`^${_shortMonths}$`, "i");
			}
			if (!strict && !this._monthsParse[i]) {
				regex = `^${this.months(date, "", true)}|^${this.monthsShort(date, "", true)}`;
				this._monthsParse[i] = new RegExp(regex.replace(".", ""), "i");
			}
			if (strict && format === "MMMM" && this._longMonthsParse[i].test(monthName)) return i;
			if (strict && format === "MMM" && this._shortMonthsParse[i].test(monthName)) return i;
			if (!strict && this._monthsParse[i].test(monthName)) return i;
		}
	}
	monthsRegex(isStrict) {
		if (this._monthsParseExact) {
			if (!hasOwnProp(this, "_monthsRegex")) this.computeMonthsParse();
			if (isStrict) return this._monthsStrictRegex;
			return this._monthsRegex;
		}
		if (!hasOwnProp(this, "_monthsRegex")) this._monthsRegex = defaultMonthsRegex;
		return this._monthsStrictRegex && isStrict ? this._monthsStrictRegex : this._monthsRegex;
	}
	monthsShortRegex(isStrict) {
		if (this._monthsParseExact) {
			if (!hasOwnProp(this, "_monthsRegex")) this.computeMonthsParse();
			if (isStrict) return this._monthsShortStrictRegex;
			return this._monthsShortRegex;
		}
		if (!hasOwnProp(this, "_monthsShortRegex")) this._monthsShortRegex = defaultMonthsShortRegex;
		return this._monthsShortStrictRegex && isStrict ? this._monthsShortStrictRegex : this._monthsShortRegex;
	}
	/** Week */
	week(date, isUTC) {
		return weekOfYear(date, this._week.dow, this._week.doy, isUTC).week;
	}
	firstDayOfWeek() {
		return this._week.dow;
	}
	firstDayOfYear() {
		return this._week.doy;
	}
	weekdays(date, format, isUTC) {
		if (!date) return isArray(this._weekdays) ? this._weekdays : this._weekdays.standalone;
		if (isArray(this._weekdays)) return this._weekdays[getDay(date, isUTC)];
		const _key = this._weekdays.isFormat.test(format) ? "format" : "standalone";
		return this._weekdays[_key][getDay(date, isUTC)];
	}
	weekdaysMin(date, format, isUTC) {
		return date ? this._weekdaysMin[getDay(date, isUTC)] : this._weekdaysMin;
	}
	weekdaysShort(date, format, isUTC) {
		return date ? this._weekdaysShort[getDay(date, isUTC)] : this._weekdaysShort;
	}
	weekdaysParse(weekdayName, format, strict) {
		let i;
		let regex;
		if (this._weekdaysParseExact) return this.handleWeekStrictParse(weekdayName, format, strict);
		if (!this._weekdaysParse) {
			this._weekdaysParse = [];
			this._minWeekdaysParse = [];
			this._shortWeekdaysParse = [];
			this._fullWeekdaysParse = [];
		}
		for (i = 0; i < 7; i++) {
			const date = setDayOfWeek(new Date(Date.UTC(2e3, 1)), i, null, true);
			if (strict && !this._fullWeekdaysParse[i]) {
				this._fullWeekdaysParse[i] = new RegExp(`^${this.weekdays(date, "", true).replace(".", ".?")}$`, "i");
				this._shortWeekdaysParse[i] = new RegExp(`^${this.weekdaysShort(date, "", true).replace(".", ".?")}$`, "i");
				this._minWeekdaysParse[i] = new RegExp(`^${this.weekdaysMin(date, "", true).replace(".", ".?")}$`, "i");
			}
			if (!this._weekdaysParse[i]) {
				regex = `^${this.weekdays(date, "", true)}|^${this.weekdaysShort(date, "", true)}|^${this.weekdaysMin(date, "", true)}`;
				this._weekdaysParse[i] = new RegExp(regex.replace(".", ""), "i");
			}
			if (!isArray(this._fullWeekdaysParse) || !isArray(this._shortWeekdaysParse) || !isArray(this._minWeekdaysParse) || !isArray(this._weekdaysParse)) return;
			if (strict && format === "dddd" && this._fullWeekdaysParse[i].test(weekdayName)) return i;
			else if (strict && format === "ddd" && this._shortWeekdaysParse[i].test(weekdayName)) return i;
			else if (strict && format === "dd" && this._minWeekdaysParse[i].test(weekdayName)) return i;
			else if (!strict && this._weekdaysParse[i].test(weekdayName)) return i;
		}
	}
	weekdaysRegex(isStrict) {
		if (this._weekdaysParseExact) {
			if (!hasOwnProp(this, "_weekdaysRegex")) this.computeWeekdaysParse();
			if (isStrict) return this._weekdaysStrictRegex;
			else return this._weekdaysRegex;
		} else {
			if (!hasOwnProp(this, "_weekdaysRegex")) this._weekdaysRegex = matchWord;
			return this._weekdaysStrictRegex && isStrict ? this._weekdaysStrictRegex : this._weekdaysRegex;
		}
	}
	weekdaysShortRegex(isStrict) {
		if (this._weekdaysParseExact) {
			if (!hasOwnProp(this, "_weekdaysRegex")) this.computeWeekdaysParse();
			if (isStrict) return this._weekdaysShortStrictRegex;
			else return this._weekdaysShortRegex;
		} else {
			if (!hasOwnProp(this, "_weekdaysShortRegex")) this._weekdaysShortRegex = matchWord;
			return this._weekdaysShortStrictRegex && isStrict ? this._weekdaysShortStrictRegex : this._weekdaysShortRegex;
		}
	}
	weekdaysMinRegex(isStrict) {
		if (this._weekdaysParseExact) {
			if (!hasOwnProp(this, "_weekdaysRegex")) this.computeWeekdaysParse();
			if (isStrict) return this._weekdaysMinStrictRegex;
			else return this._weekdaysMinRegex;
		} else {
			if (!hasOwnProp(this, "_weekdaysMinRegex")) this._weekdaysMinRegex = matchWord;
			return this._weekdaysMinStrictRegex && isStrict ? this._weekdaysMinStrictRegex : this._weekdaysMinRegex;
		}
	}
	isPM(input) {
		return input.toLowerCase().charAt(0) === "p";
	}
	meridiem(hours, minutes, isLower) {
		if (hours > 11) return isLower ? "pm" : "PM";
		return isLower ? "am" : "AM";
	}
	formatLongDate(key) {
		this._longDateFormat = this._longDateFormat ? this._longDateFormat : defaultLongDateFormat;
		const format = this._longDateFormat[key];
		const formatUpper = this._longDateFormat[key.toUpperCase()];
		if (format || !formatUpper) return format;
		this._longDateFormat[key] = formatUpper.replace(/MMMM|MM|DD|dddd/g, (val) => {
			return val.slice(1);
		});
		return this._longDateFormat[key];
	}
	handleMonthStrictParse(monthName, format, strict) {
		const llc = monthName.toLocaleLowerCase();
		let i;
		let ii;
		let mom;
		if (!this._monthsParse) {
			this._monthsParse = [];
			this._longMonthsParse = [];
			this._shortMonthsParse = [];
			for (i = 0; i < 12; ++i) {
				mom = new Date(2e3, i);
				this._shortMonthsParse[i] = this.monthsShort(mom, "").toLocaleLowerCase();
				this._longMonthsParse[i] = this.months(mom, "").toLocaleLowerCase();
			}
		}
		if (strict) {
			if (format === "MMM") {
				ii = this._shortMonthsParse.indexOf(llc);
				return ii !== -1 ? ii : null;
			}
			ii = this._longMonthsParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		}
		if (format === "MMM") {
			ii = this._shortMonthsParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._longMonthsParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		}
		ii = this._longMonthsParse.indexOf(llc);
		if (ii !== -1) return ii;
		ii = this._shortMonthsParse.indexOf(llc);
		return ii !== -1 ? ii : null;
	}
	handleWeekStrictParse(weekdayName, format, strict) {
		let ii;
		const llc = weekdayName.toLocaleLowerCase();
		if (!this._weekdaysParse) {
			this._weekdaysParse = [];
			this._shortWeekdaysParse = [];
			this._minWeekdaysParse = [];
			let i;
			for (i = 0; i < 7; ++i) {
				const date = setDayOfWeek(new Date(Date.UTC(2e3, 1)), i, null, true);
				this._minWeekdaysParse[i] = this.weekdaysMin(date).toLocaleLowerCase();
				this._shortWeekdaysParse[i] = this.weekdaysShort(date).toLocaleLowerCase();
				this._weekdaysParse[i] = this.weekdays(date, "").toLocaleLowerCase();
			}
		}
		if (!isArray(this._weekdaysParse) || !isArray(this._shortWeekdaysParse) || !isArray(this._minWeekdaysParse)) return;
		if (strict) if (format === "dddd") {
			ii = this._weekdaysParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		} else if (format === "ddd") {
			ii = this._shortWeekdaysParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		} else {
			ii = this._minWeekdaysParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		}
		else if (format === "dddd") {
			ii = this._weekdaysParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._shortWeekdaysParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._minWeekdaysParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		} else if (format === "ddd") {
			ii = this._shortWeekdaysParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._weekdaysParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._minWeekdaysParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		} else {
			ii = this._minWeekdaysParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._weekdaysParse.indexOf(llc);
			if (ii !== -1) return ii;
			ii = this._shortWeekdaysParse.indexOf(llc);
			return ii !== -1 ? ii : null;
		}
	}
	computeMonthsParse() {
		const shortPieces = [];
		const longPieces = [];
		const mixedPieces = [];
		let date;
		let i;
		for (i = 0; i < 12; i++) {
			date = new Date(2e3, i);
			shortPieces.push(this.monthsShort(date, ""));
			longPieces.push(this.months(date, ""));
			mixedPieces.push(this.months(date, ""));
			mixedPieces.push(this.monthsShort(date, ""));
		}
		shortPieces.sort(cmpLenRev);
		longPieces.sort(cmpLenRev);
		mixedPieces.sort(cmpLenRev);
		for (i = 0; i < 12; i++) {
			shortPieces[i] = regexEscape(shortPieces[i]);
			longPieces[i] = regexEscape(longPieces[i]);
		}
		for (i = 0; i < 24; i++) mixedPieces[i] = regexEscape(mixedPieces[i]);
		this._monthsRegex = new RegExp(`^(${mixedPieces.join("|")})`, "i");
		this._monthsShortRegex = this._monthsRegex;
		this._monthsStrictRegex = new RegExp(`^(${longPieces.join("|")})`, "i");
		this._monthsShortStrictRegex = new RegExp(`^(${shortPieces.join("|")})`, "i");
	}
	computeWeekdaysParse() {
		const minPieces = [];
		const shortPieces = [];
		const longPieces = [];
		const mixedPieces = [];
		let i;
		for (i = 0; i < 7; i++) {
			const date = setDayOfWeek(new Date(Date.UTC(2e3, 1)), i, null, true);
			const minp = this.weekdaysMin(date);
			const shortp = this.weekdaysShort(date);
			const longp = this.weekdays(date);
			minPieces.push(minp);
			shortPieces.push(shortp);
			longPieces.push(longp);
			mixedPieces.push(minp);
			mixedPieces.push(shortp);
			mixedPieces.push(longp);
		}
		minPieces.sort(cmpLenRev);
		shortPieces.sort(cmpLenRev);
		longPieces.sort(cmpLenRev);
		mixedPieces.sort(cmpLenRev);
		for (i = 0; i < 7; i++) {
			shortPieces[i] = regexEscape(shortPieces[i]);
			longPieces[i] = regexEscape(longPieces[i]);
			mixedPieces[i] = regexEscape(mixedPieces[i]);
		}
		this._weekdaysRegex = new RegExp(`^(${mixedPieces.join("|")})`, "i");
		this._weekdaysShortRegex = this._weekdaysRegex;
		this._weekdaysMinRegex = this._weekdaysRegex;
		this._weekdaysStrictRegex = new RegExp(`^(${longPieces.join("|")})`, "i");
		this._weekdaysShortStrictRegex = new RegExp(`^(${shortPieces.join("|")})`, "i");
		this._weekdaysMinStrictRegex = new RegExp(`^(${minPieces.join("|")})`, "i");
	}
};
function cmpLenRev(a, b) {
	return b.length - a.length;
}
var baseConfig = {
	calendar: {
		sameDay: "[Today at] LT",
		nextDay: "[Tomorrow at] LT",
		nextWeek: "dddd [at] LT",
		lastDay: "[Yesterday at] LT",
		lastWeek: "[Last] dddd [at] LT",
		sameElse: "L"
	},
	longDateFormat: defaultLongDateFormat,
	invalidDate: "Invalid date",
	ordinal: defaultOrdinal,
	dayOfMonthOrdinalParse: defaultDayOfMonthOrdinalParse,
	relativeTime: {
		future: "in %s",
		past: "%s ago",
		s: "a few seconds",
		ss: "%d seconds",
		m: "a minute",
		mm: "%d minutes",
		h: "an hour",
		hh: "%d hours",
		d: "a day",
		dd: "%d days",
		M: "a month",
		MM: "%d months",
		y: "a year",
		yy: "%d years"
	},
	months: defaultLocaleMonths,
	monthsShort: defaultLocaleMonthsShort,
	week: {
		dow: 0,
		doy: 6
	},
	weekdays: defaultLocaleWeekdays,
	weekdaysMin: defaultLocaleWeekdaysMin,
	weekdaysShort: defaultLocaleWeekdaysShort,
	meridiemParse: /[ap]\.?m?\.?/i
};
function compareArrays(array1, array2, dontConvert) {
	const len = Math.min(array1.length, array2.length);
	const lengthDiff = Math.abs(array1.length - array2.length);
	let diffs = 0;
	let i;
	for (i = 0; i < len; i++) if (dontConvert && array1[i] !== array2[i] || !dontConvert && toInt(array1[i]) !== toInt(array2[i])) diffs++;
	return diffs + lengthDiff;
}
function initWeek() {
	addFormatToken("w", [
		"ww",
		2,
		false
	], "wo", function(date, opts) {
		return getWeek(date, opts.locale).toString(10);
	});
	addFormatToken("W", [
		"WW",
		2,
		false
	], "Wo", function(date) {
		return getISOWeek(date).toString(10);
	});
	addUnitAlias("week", "w");
	addUnitAlias("isoWeek", "W");
	addUnitPriority("week", 5);
	addUnitPriority("isoWeek", 5);
	addRegexToken("w", match1to2);
	addRegexToken("ww", match1to2, match2);
	addRegexToken("W", match1to2);
	addRegexToken("WW", match1to2, match2);
	addWeekParseToken([
		"w",
		"ww",
		"W",
		"WW"
	], function(input, week, config, token) {
		week[token.substr(0, 1)] = toInt(input);
		return config;
	});
}
function getWeek(date, locale = getLocale(), isUTC) {
	return locale.week(date, isUTC);
}
function getISOWeek(date, isUTC) {
	return weekOfYear(date, 1, 4, isUTC).week;
}
function initWeekYear() {
	addFormatToken(null, [
		"gg",
		2,
		false
	], null, function(date, opts) {
		return (getWeekYear(date, opts.locale) % 100).toString();
	});
	addFormatToken(null, [
		"GG",
		2,
		false
	], null, function(date) {
		return (getISOWeekYear(date) % 100).toString();
	});
	addWeekYearFormatToken("gggg", _getWeekYearFormatCb);
	addWeekYearFormatToken("ggggg", _getWeekYearFormatCb);
	addWeekYearFormatToken("GGGG", _getISOWeekYearFormatCb);
	addWeekYearFormatToken("GGGGG", _getISOWeekYearFormatCb);
	addUnitAlias("weekYear", "gg");
	addUnitAlias("isoWeekYear", "GG");
	addUnitPriority("weekYear", 1);
	addUnitPriority("isoWeekYear", 1);
	addRegexToken("G", matchSigned);
	addRegexToken("g", matchSigned);
	addRegexToken("GG", match1to2, match2);
	addRegexToken("gg", match1to2, match2);
	addRegexToken("GGGG", match1to4, match4);
	addRegexToken("gggg", match1to4, match4);
	addRegexToken("GGGGG", match1to6, match6);
	addRegexToken("ggggg", match1to6, match6);
	addWeekParseToken([
		"gggg",
		"ggggg",
		"GGGG",
		"GGGGG"
	], function(input, week, config, token) {
		week[token.substr(0, 2)] = toInt(input);
		return config;
	});
	addWeekParseToken(["gg", "GG"], function(input, week, config, token) {
		week[token] = parseTwoDigitYear(input);
		return config;
	});
}
function addWeekYearFormatToken(token, getter) {
	addFormatToken(null, [
		token,
		token.length,
		false
	], null, getter);
}
function _getWeekYearFormatCb(date, opts) {
	return getWeekYear(date, opts.locale).toString();
}
function _getISOWeekYearFormatCb(date) {
	return getISOWeekYear(date).toString();
}
function getWeekYear(date, locale = getLocale(), isUTC) {
	return weekOfYear(date, locale.firstDayOfWeek(), locale.firstDayOfYear(), isUTC).year;
}
function getISOWeekYear(date, isUTC) {
	return weekOfYear(date, 1, 4, isUTC).year;
}
function initTimezone() {
	addFormatToken("z", null, null, function(date, opts) {
		return opts.isUTC ? "UTC" : "";
	});
	addFormatToken("zz", null, null, function(date, opts) {
		return opts.isUTC ? "Coordinated Universal Time" : "";
	});
}
function initTimestamp() {
	addFormatToken("X", null, null, function(date) {
		return unix(date).toString(10);
	});
	addFormatToken("x", null, null, function(date) {
		return date.valueOf().toString(10);
	});
	addRegexToken("x", matchSigned);
	addRegexToken("X", matchTimestamp);
	addParseToken("X", function(input, array, config) {
		config._d = /* @__PURE__ */ new Date(parseFloat(input) * 1e3);
		return config;
	});
	addParseToken("x", function(input, array, config) {
		config._d = new Date(toInt(input));
		return config;
	});
}
function initSecond() {
	addFormatToken("s", [
		"ss",
		2,
		false
	], null, function(date, opts) {
		return getSeconds(date, opts.isUTC).toString(10);
	});
	addUnitAlias("second", "s");
	addUnitPriority("second", 15);
	addRegexToken("s", match1to2);
	addRegexToken("ss", match1to2, match2);
	addParseToken(["s", "ss"], SECOND);
}
function initQuarter() {
	addFormatToken("Q", null, "Qo", function(date, opts) {
		return getQuarter(date, opts.isUTC).toString(10);
	});
	addUnitAlias("quarter", "Q");
	addUnitPriority("quarter", 7);
	addRegexToken("Q", match1);
	addParseToken("Q", function(input, array, config) {
		array[MONTH] = (toInt(input) - 1) * 3;
		return config;
	});
}
function getQuarter(date, isUTC = false) {
	return Math.ceil((getMonth(date, isUTC) + 1) / 3);
}
function addOffsetFormatToken(token, separator) {
	addFormatToken(token, null, null, function(date, config) {
		let offset = getUTCOffset(date, {
			_isUTC: config.isUTC,
			_offset: config.offset
		});
		let sign = "+";
		if (offset < 0) {
			offset = -offset;
			sign = "-";
		}
		return sign + zeroFill(~~(offset / 60), 2) + separator + zeroFill(~~offset % 60, 2);
	});
}
function initOffset() {
	addOffsetFormatToken("Z", ":");
	addOffsetFormatToken("ZZ", "");
	addRegexToken("Z", matchShortOffset);
	addRegexToken("ZZ", matchShortOffset);
	addParseToken(["Z", "ZZ"], function(input, array, config) {
		config._useUTC = true;
		config._tzm = offsetFromString(matchShortOffset, input);
		return config;
	});
}
var chunkOffset = /([\+\-]|\d\d)/gi;
function offsetFromString(matcher, str) {
	const matches = (str || "").match(matcher);
	if (matches === null) return null;
	const parts = matches[matches.length - 1].match(chunkOffset) || [
		"-",
		"0",
		"0"
	];
	const minutes = parseInt(parts[1], 10) * 60 + toInt(parts[2]);
	const _min = parts[0] === "+" ? minutes : -minutes;
	return minutes === 0 ? 0 : _min;
}
function cloneWithOffset(input, date, config = {}) {
	if (!config._isUTC) return input;
	const res = cloneDate(date);
	const offsetDiff = (config._offset || 0) * 6e4;
	const diff = input.valueOf() - res.valueOf() + offsetDiff;
	res.setTime(res.valueOf() + diff);
	return res;
}
function getDateOffset(date) {
	return -Math.round(date.getTimezoneOffset() / 15) * 15;
}
function getUTCOffset(date, config = {}) {
	const _offset = config._offset || 0;
	return config._isUTC ? _offset : getDateOffset(date);
}
function initMinute() {
	addFormatToken("m", [
		"mm",
		2,
		false
	], null, function(date, opts) {
		return getMinutes(date, opts.isUTC).toString(10);
	});
	addUnitAlias("minute", "m");
	addUnitPriority("minute", 14);
	addRegexToken("m", match1to2);
	addRegexToken("mm", match1to2, match2);
	addParseToken(["m", "mm"], MINUTE);
}
function initMillisecond() {
	addFormatToken("S", null, null, function(date, opts) {
		return (~~(getMilliseconds(date, opts.isUTC) / 100)).toString(10);
	});
	addFormatToken(null, [
		"SS",
		2,
		false
	], null, function(date, opts) {
		return (~~(getMilliseconds(date, opts.isUTC) / 10)).toString(10);
	});
	addFormatToken(null, [
		"SSS",
		3,
		false
	], null, function(date, opts) {
		return getMilliseconds(date, opts.isUTC).toString(10);
	});
	addFormatToken(null, [
		"SSSS",
		4,
		false
	], null, function(date, opts) {
		return (getMilliseconds(date, opts.isUTC) * 10).toString(10);
	});
	addFormatToken(null, [
		"SSSSS",
		5,
		false
	], null, function(date, opts) {
		return (getMilliseconds(date, opts.isUTC) * 100).toString(10);
	});
	addFormatToken(null, [
		"SSSSSS",
		6,
		false
	], null, function(date, opts) {
		return (getMilliseconds(date, opts.isUTC) * 1e3).toString(10);
	});
	addFormatToken(null, [
		"SSSSSSS",
		7,
		false
	], null, function(date, opts) {
		return (getMilliseconds(date, opts.isUTC) * 1e4).toString(10);
	});
	addFormatToken(null, [
		"SSSSSSSS",
		8,
		false
	], null, function(date, opts) {
		return (getMilliseconds(date, opts.isUTC) * 1e5).toString(10);
	});
	addFormatToken(null, [
		"SSSSSSSSS",
		9,
		false
	], null, function(date, opts) {
		return (getMilliseconds(date, opts.isUTC) * 1e6).toString(10);
	});
	addUnitAlias("millisecond", "ms");
	addUnitPriority("millisecond", 16);
	addRegexToken("S", match1to3, match1);
	addRegexToken("SS", match1to3, match2);
	addRegexToken("SSS", match1to3, match3);
	let token;
	for (token = "SSSS"; token.length <= 9; token += "S") addRegexToken(token, matchUnsigned);
	function parseMs(input, array, config) {
		array[MILLISECOND] = toInt(parseFloat(`0.${input}`) * 1e3);
		return config;
	}
	for (token = "S"; token.length <= 9; token += "S") addParseToken(token, parseMs);
}
function initHour() {
	function hFormat(date, isUTC) {
		return getHours(date, isUTC) % 12 || 12;
	}
	function kFormat(date, isUTC) {
		return getHours(date, isUTC) || 24;
	}
	addFormatToken("H", [
		"HH",
		2,
		false
	], null, function(date, opts) {
		return getHours(date, opts.isUTC).toString(10);
	});
	addFormatToken("h", [
		"hh",
		2,
		false
	], null, function(date, opts) {
		return hFormat(date, opts.isUTC).toString(10);
	});
	addFormatToken("k", [
		"kk",
		2,
		false
	], null, function(date, opts) {
		return kFormat(date, opts.isUTC).toString(10);
	});
	addFormatToken("hmm", null, null, function(date, opts) {
		return `${hFormat(date, opts.isUTC)}${zeroFill(getMinutes(date, opts.isUTC), 2)}`;
	});
	addFormatToken("hmmss", null, null, function(date, opts) {
		return `${hFormat(date, opts.isUTC)}${zeroFill(getMinutes(date, opts.isUTC), 2)}${zeroFill(getSeconds(date, opts.isUTC), 2)}`;
	});
	addFormatToken("Hmm", null, null, function(date, opts) {
		return `${getHours(date, opts.isUTC)}${zeroFill(getMinutes(date, opts.isUTC), 2)}`;
	});
	addFormatToken("Hmmss", null, null, function(date, opts) {
		return `${getHours(date, opts.isUTC)}${zeroFill(getMinutes(date, opts.isUTC), 2)}${zeroFill(getSeconds(date, opts.isUTC), 2)}`;
	});
	function meridiem(token, lowercase) {
		addFormatToken(token, null, null, function(date, opts) {
			return opts.locale.meridiem(getHours(date, opts.isUTC), getMinutes(date, opts.isUTC), lowercase);
		});
	}
	meridiem("a", true);
	meridiem("A", false);
	addUnitAlias("hour", "h");
	addUnitPriority("hour", 13);
	function matchMeridiem(isStrict, locale) {
		return locale._meridiemParse;
	}
	addRegexToken("a", matchMeridiem);
	addRegexToken("A", matchMeridiem);
	addRegexToken("H", match1to2);
	addRegexToken("h", match1to2);
	addRegexToken("k", match1to2);
	addRegexToken("HH", match1to2, match2);
	addRegexToken("hh", match1to2, match2);
	addRegexToken("kk", match1to2, match2);
	addRegexToken("hmm", match3to4);
	addRegexToken("hmmss", match5to6);
	addRegexToken("Hmm", match3to4);
	addRegexToken("Hmmss", match5to6);
	addParseToken(["H", "HH"], HOUR);
	addParseToken(["k", "kk"], function(input, array, config) {
		const kInput = toInt(input);
		array[HOUR] = kInput === 24 ? 0 : kInput;
		return config;
	});
	addParseToken(["a", "A"], function(input, array, config) {
		config._isPm = config._locale.isPM(input);
		config._meridiem = input;
		return config;
	});
	addParseToken(["h", "hh"], function(input, array, config) {
		array[HOUR] = toInt(input);
		getParsingFlags(config).bigHour = true;
		return config;
	});
	addParseToken("hmm", function(input, array, config) {
		const pos = input.length - 2;
		array[HOUR] = toInt(input.substr(0, pos));
		array[MINUTE] = toInt(input.substr(pos));
		getParsingFlags(config).bigHour = true;
		return config;
	});
	addParseToken("hmmss", function(input, array, config) {
		const pos1 = input.length - 4;
		const pos2 = input.length - 2;
		array[HOUR] = toInt(input.substr(0, pos1));
		array[MINUTE] = toInt(input.substr(pos1, 2));
		array[SECOND] = toInt(input.substr(pos2));
		getParsingFlags(config).bigHour = true;
		return config;
	});
	addParseToken("Hmm", function(input, array, config) {
		const pos = input.length - 2;
		array[HOUR] = toInt(input.substr(0, pos));
		array[MINUTE] = toInt(input.substr(pos));
		return config;
	});
	addParseToken("Hmmss", function(input, array, config) {
		const pos1 = input.length - 4;
		const pos2 = input.length - 2;
		array[HOUR] = toInt(input.substr(0, pos1));
		array[MINUTE] = toInt(input.substr(pos1, 2));
		array[SECOND] = toInt(input.substr(pos2));
		return config;
	});
}
var locales = {};
var localeFamilies = {};
var globalLocale;
function normalizeLocale(key) {
	return key ? key.toLowerCase().replace("_", "-") : key;
}
function chooseLocale(names) {
	let next;
	let locale;
	let i = 0;
	while (i < names.length) {
		const split = normalizeLocale(names[i]).split("-");
		let j = split.length;
		next = normalizeLocale(names[i + 1]);
		next = next ? next.split("-") : null;
		while (j > 0) {
			locale = loadLocale(split.slice(0, j).join("-"));
			if (locale) return locale;
			if (next && next.length >= j && compareArrays(split, next, true) >= j - 1) break;
			j--;
		}
		i++;
	}
	return null;
}
function mergeConfigs(parentConfig, childConfig) {
	const res = Object.assign({}, parentConfig);
	for (const childProp in childConfig) {
		if (!hasOwnProp(childConfig, childProp)) continue;
		if (isObject(parentConfig[childProp]) && isObject(childConfig[childProp])) {
			res[childProp] = {};
			Object.assign(res[childProp], parentConfig[childProp]);
			Object.assign(res[childProp], childConfig[childProp]);
		} else if (childConfig[childProp] != null) res[childProp] = childConfig[childProp];
		else delete res[childProp];
	}
	for (const parentProp in parentConfig) if (hasOwnProp(parentConfig, parentProp) && !hasOwnProp(childConfig, parentProp) && isObject(parentConfig[parentProp])) res[parentProp] = Object.assign({}, res[parentProp]);
	return res;
}
function loadLocale(name) {
	if (!locales[name]) console.error(`Khronos locale error: please load locale "${name}" before using it`);
	return locales[name];
}
function getSetGlobalLocale(key, values) {
	let data;
	if (key) {
		if (isUndefined(values)) data = getLocale(key);
		else if (isString(key)) data = defineLocale(key, values);
		if (data) globalLocale = data;
	}
	return globalLocale && globalLocale._abbr;
}
function defineLocale(name, config) {
	if (config === null) {
		delete locales[name];
		globalLocale = getLocale("en");
		return null;
	}
	if (!config) return;
	let parentConfig = baseConfig;
	config.abbr = name;
	if (config.parentLocale != null) if (locales[config.parentLocale] != null) parentConfig = locales[config.parentLocale]._config;
	else {
		if (!localeFamilies[config.parentLocale]) localeFamilies[config.parentLocale] = [];
		localeFamilies[config.parentLocale].push({
			name,
			config
		});
		return null;
	}
	locales[name] = new Locale(mergeConfigs(parentConfig, config));
	if (localeFamilies[name]) localeFamilies[name].forEach(function(x) {
		defineLocale(x.name, x.config);
	});
	getSetGlobalLocale(name);
	return locales[name];
}
function getLocale(key) {
	setDefaultLocale();
	if (!key) return globalLocale;
	return chooseLocale(isArray(key) ? key : [key]);
}
function setDefaultLocale() {
	if (locales[`en`]) return;
	getSetGlobalLocale("en", {
		dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
		ordinal(num) {
			const b = num % 10;
			return num + (toInt(num % 100 / 10) === 1 ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th");
		}
	});
	initWeek();
	initWeekYear();
	initYear();
	initTimezone();
	initTimestamp();
	initSecond();
	initQuarter();
	initOffset();
	initMonth();
	initMinute();
	initMillisecond();
	initHour();
	initDayOfYear();
	initDayOfWeek();
	initDayOfMonth();
}
var ordering = [
	"year",
	"quarter",
	"month",
	"week",
	"day",
	"hours",
	"minutes",
	"seconds",
	"milliseconds"
];
var orderingHash = ordering.reduce((mem, order) => {
	mem[order] = true;
	return mem;
}, {});
function isDurationValid(duration) {
	if (Object.keys(duration).some((key) => {
		return key in orderingHash && duration[key] === null || isNaN(duration[key]);
	})) return false;
	let unitHasDecimal = false;
	for (let i = 0; i < ordering.length; ++i) if (duration[ordering[i]]) {
		if (unitHasDecimal) return false;
		if (duration[ordering[i]] !== toInt(duration[ordering[i]])) unitHasDecimal = true;
	}
	return true;
}
function absCeil(number) {
	return number < 0 ? Math.floor(number) : Math.ceil(number);
}
function bubble(dur) {
	let milliseconds = dur._milliseconds;
	let days = dur._days;
	let months = dur._months;
	const data = dur._data;
	if (!(milliseconds >= 0 && days >= 0 && months >= 0 || milliseconds <= 0 && days <= 0 && months <= 0)) {
		milliseconds += absCeil(monthsToDays(months) + days) * 864e5;
		days = 0;
		months = 0;
	}
	data.milliseconds = milliseconds % 1e3;
	const seconds = absFloor(milliseconds / 1e3);
	data.seconds = seconds % 60;
	const minutes = absFloor(seconds / 60);
	data.minutes = minutes % 60;
	const hours = absFloor(minutes / 60);
	data.hours = hours % 24;
	days += absFloor(hours / 24);
	const monthsFromDays = absFloor(daysToMonths(days));
	months += monthsFromDays;
	days -= absCeil(monthsToDays(monthsFromDays));
	const years = absFloor(months / 12);
	months %= 12;
	data.day = days;
	data.month = months;
	data.year = years;
	return dur;
}
function daysToMonths(day) {
	return day * 4800 / 146097;
}
function monthsToDays(month) {
	return month * 146097 / 4800;
}
var round = Math.round;
var thresholds = {
	ss: 44,
	s: 45,
	m: 45,
	h: 22,
	d: 26,
	M: 11
};
function substituteTimeAgo(str, num, withoutSuffix, isFuture, locale) {
	return locale.relativeTime(num || 1, !!withoutSuffix, str, isFuture);
}
function relativeTime(posNegDuration, withoutSuffix, locale) {
	const duration = createDuration(posNegDuration).abs();
	const seconds = round(duration.as("s"));
	const minutes = round(duration.as("m"));
	const hours = round(duration.as("h"));
	const days = round(duration.as("d"));
	const months = round(duration.as("M"));
	const years = round(duration.as("y"));
	const a = seconds <= thresholds["ss"] && ["s", seconds] || seconds < thresholds["s"] && ["ss", seconds] || minutes <= 1 && ["m"] || minutes < thresholds["m"] && ["mm", minutes] || hours <= 1 && ["h"] || hours < thresholds["h"] && ["hh", hours] || days <= 1 && ["d"] || days < thresholds["d"] && ["dd", days] || months <= 1 && ["M"] || months < thresholds["M"] && ["MM", months] || years <= 1 && ["y"] || ["yy", years];
	const b = [
		a[0],
		a[1],
		withoutSuffix,
		+posNegDuration > 0,
		locale
	];
	return substituteTimeAgo.apply(null, b);
}
var Duration = class {
	constructor(duration, config = {}) {
		this._data = {};
		this._locale = getLocale();
		this._locale = config && config._locale || getLocale();
		const normalizedInput = duration;
		const years = normalizedInput.year || 0;
		const quarters = normalizedInput.quarter || 0;
		const months = normalizedInput.month || 0;
		const weeks = normalizedInput.week || 0;
		const days = normalizedInput.day || 0;
		const hours = normalizedInput.hours || 0;
		const minutes = normalizedInput.minutes || 0;
		const seconds = normalizedInput.seconds || 0;
		const milliseconds = normalizedInput.milliseconds || 0;
		this._isValid = isDurationValid(normalizedInput);
		this._milliseconds = +milliseconds + seconds * 1e3 + minutes * 60 * 1e3 + hours * 1e3 * 60 * 60;
		this._days = +days + weeks * 7;
		this._months = +months + quarters * 3 + years * 12;
		return bubble(this);
	}
	isValid() {
		return this._isValid;
	}
	humanize(withSuffix) {
		if (!this.isValid()) return this.localeData().invalidDate;
		const locale = this.localeData();
		let output = relativeTime(this, !withSuffix, locale);
		if (withSuffix) output = locale.pastFuture(+this, output);
		return locale.postformat(output);
	}
	localeData() {
		return this._locale;
	}
	locale(localeKey) {
		if (!localeKey) return this._locale._abbr;
		this._locale = getLocale(localeKey) || this._locale;
		return this;
	}
	abs() {
		const mathAbs = Math.abs;
		const data = this._data;
		this._milliseconds = mathAbs(this._milliseconds);
		this._days = mathAbs(this._days);
		this._months = mathAbs(this._months);
		data.milliseconds = mathAbs(data.milliseconds);
		data.seconds = mathAbs(data.seconds);
		data.minutes = mathAbs(data.minutes);
		data.hours = mathAbs(data.hours);
		data.month = mathAbs(data.month);
		data.year = mathAbs(data.year);
		return this;
	}
	as(_units) {
		if (!this.isValid()) return NaN;
		let days;
		let months;
		const milliseconds = this._milliseconds;
		const units = normalizeUnits(_units);
		if (units === "month" || units === "year") {
			days = this._days + milliseconds / 864e5;
			months = this._months + daysToMonths(days);
			return units === "month" ? months : months / 12;
		}
		days = this._days + Math.round(monthsToDays(this._months));
		switch (units) {
			case "week": return days / 7 + milliseconds / 6048e5;
			case "day": return days + milliseconds / 864e5;
			case "hours": return days * 24 + milliseconds / 36e5;
			case "minutes": return days * 1440 + milliseconds / 6e4;
			case "seconds": return days * 86400 + milliseconds / 1e3;
			case "milliseconds": return Math.floor(days * 864e5) + milliseconds;
			default: throw new Error(`Unknown unit ${units}`);
		}
	}
	valueOf() {
		if (!this.isValid()) return NaN;
		return this._milliseconds + this._days * 864e5 + this._months % 12 * 2592e6 + toInt(this._months / 12) * 31536e6;
	}
};
function isDuration(obj) {
	return obj instanceof Duration;
}
function isValid(config) {
	if (config._isValid == null) {
		const flags = getParsingFlags(config);
		const parsedParts = Array.prototype.some.call(flags.parsedDateParts, function(i) {
			return i != null;
		});
		let isNowValid = !isNaN(config._d && config._d.getTime()) && flags.overflow < 0 && !flags.empty && !flags.invalidMonth && !flags.invalidWeekday && !flags.weekdayMismatch && !flags.nullInput && !flags.invalidFormat && !flags.userInvalidated && (!flags.meridiem || flags.meridiem && parsedParts);
		if (config._strict) isNowValid = isNowValid && flags.charsLeftOver === 0 && flags.unusedTokens.length === 0 && flags.bigHour === void 0;
		if (Object.isFrozen == null || !Object.isFrozen(config)) config._isValid = isNowValid;
		else return isNowValid;
	}
	return config._isValid;
}
function createInvalid(config, flags) {
	config._d = /* @__PURE__ */ new Date(NaN);
	Object.assign(getParsingFlags(config), flags || { userInvalidated: true });
	return config;
}
function markInvalid(config) {
	config._isValid = false;
	return config;
}
var extendedIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|W\d\d-\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/;
var basicIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|W\d\d\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/;
var tzRegex = /Z|[+-]\d\d(?::?\d\d)?/;
var isoDates = [
	[
		"YYYYYY-MM-DD",
		/[+-]\d{6}-\d\d-\d\d/,
		true
	],
	[
		"YYYY-MM-DD",
		/\d{4}-\d\d-\d\d/,
		true
	],
	[
		"GGGG-[W]WW-E",
		/\d{4}-W\d\d-\d/,
		true
	],
	[
		"GGGG-[W]WW",
		/\d{4}-W\d\d/,
		false
	],
	[
		"YYYY-DDD",
		/\d{4}-\d{3}/,
		true
	],
	[
		"YYYY-MM",
		/\d{4}-\d\d/,
		false
	],
	[
		"YYYYYYMMDD",
		/[+-]\d{10}/,
		true
	],
	[
		"YYYYMMDD",
		/\d{8}/,
		true
	],
	[
		"GGGG[W]WWE",
		/\d{4}W\d{3}/,
		true
	],
	[
		"GGGG[W]WW",
		/\d{4}W\d{2}/,
		false
	],
	[
		"YYYYDDD",
		/\d{7}/,
		true
	]
];
var isoTimes = [
	["HH:mm:ss.SSSS", /\d\d:\d\d:\d\d\.\d+/],
	["HH:mm:ss,SSSS", /\d\d:\d\d:\d\d,\d+/],
	["HH:mm:ss", /\d\d:\d\d:\d\d/],
	["HH:mm", /\d\d:\d\d/],
	["HHmmss.SSSS", /\d\d\d\d\d\d\.\d+/],
	["HHmmss,SSSS", /\d\d\d\d\d\d,\d+/],
	["HHmmss", /\d\d\d\d\d\d/],
	["HHmm", /\d\d\d\d/],
	["HH", /\d\d/]
];
var aspNetJsonRegex = /^\/?Date\((\-?\d+)/i;
var obsOffsets = {
	UT: 0,
	GMT: 0,
	EDT: -240,
	EST: -300,
	CDT: -300,
	CST: -360,
	MDT: -360,
	MST: -420,
	PDT: -420,
	PST: -480
};
var rfc2822 = /^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|([+-]\d{4}))$/;
function configFromISO(config) {
	if (!isString(config._i)) return config;
	const input = config._i;
	const match = extendedIsoRegex.exec(input) || basicIsoRegex.exec(input);
	let allowTime;
	let dateFormat;
	let timeFormat;
	let tzFormat;
	if (!match) {
		config._isValid = false;
		return config;
	}
	let i;
	let l;
	for (i = 0, l = isoDates.length; i < l; i++) if (isoDates[i][1].exec(match[1])) {
		dateFormat = isoDates[i][0];
		allowTime = isoDates[i][2] !== false;
		break;
	}
	if (dateFormat == null) {
		config._isValid = false;
		return config;
	}
	if (match[3]) {
		for (i = 0, l = isoTimes.length; i < l; i++) if (isoTimes[i][1].exec(match[3])) {
			timeFormat = (match[2] || " ") + isoTimes[i][0];
			break;
		}
		if (timeFormat == null) {
			config._isValid = false;
			return config;
		}
	}
	if (!allowTime && timeFormat != null) {
		config._isValid = false;
		return config;
	}
	if (match[4]) if (tzRegex.exec(match[4])) tzFormat = "Z";
	else {
		config._isValid = false;
		return config;
	}
	config._f = dateFormat + (timeFormat || "") + (tzFormat || "");
	return configFromStringAndFormat(config);
}
function extractFromRFC2822Strings(yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr) {
	const result = [
		untruncateYear(yearStr),
		defaultLocaleMonthsShort.indexOf(monthStr),
		parseInt(dayStr, 10),
		parseInt(hourStr, 10),
		parseInt(minuteStr, 10)
	];
	if (secondStr) result.push(parseInt(secondStr, 10));
	return result;
}
function untruncateYear(yearStr) {
	const year = parseInt(yearStr, 10);
	return year <= 49 ? year + 2e3 : year;
}
function preprocessRFC2822(str) {
	return str.replace(/\([^)]*\)|[\n\t]/g, " ").replace(/(\s\s+)/g, " ").trim();
}
function checkWeekday(weekdayStr, parsedInput, config) {
	if (weekdayStr) {
		if (defaultLocaleWeekdaysShort.indexOf(weekdayStr) !== new Date(parsedInput[0], parsedInput[1], parsedInput[2]).getDay()) {
			getParsingFlags(config).weekdayMismatch = true;
			config._isValid = false;
			return false;
		}
	}
	return true;
}
function calculateOffset(obsOffset, militaryOffset, numOffset) {
	if (obsOffset) return obsOffsets[obsOffset];
	else if (militaryOffset) return 0;
	else {
		const hm = parseInt(numOffset, 10);
		const m = hm % 100;
		return (hm - m) / 100 * 60 + m;
	}
}
function configFromRFC2822(config) {
	if (!isString(config._i)) return config;
	const match = rfc2822.exec(preprocessRFC2822(config._i));
	if (!match) return markInvalid(config);
	const parsedArray = extractFromRFC2822Strings(match[4], match[3], match[2], match[5], match[6], match[7]);
	if (!checkWeekday(match[1], parsedArray, config)) return config;
	config._a = parsedArray;
	config._tzm = calculateOffset(match[8], match[9], match[10]);
	config._d = createUTCDate.apply(null, config._a);
	config._d.setUTCMinutes(config._d.getUTCMinutes() - config._tzm);
	getParsingFlags(config).rfc2822 = true;
	return config;
}
function configFromString(config) {
	if (!isString(config._i)) return config;
	const matched = aspNetJsonRegex.exec(config._i);
	if (matched !== null) {
		config._d = /* @__PURE__ */ new Date(+matched[1]);
		return config;
	}
	configFromISO(config);
	if (config._isValid === false) delete config._isValid;
	else return config;
	configFromRFC2822(config);
	if (config._isValid === false) delete config._isValid;
	else return config;
	return createInvalid(config);
}
function formatDate(date, format, locale, isUTC, offset = 0) {
	const _locale = getLocale(locale || "en");
	if (!_locale) throw new Error(`Locale "${locale}" is not defined, please add it with "defineLocale(...)"`);
	const output = formatMoment(date, format || (isUTC ? "YYYY-MM-DDTHH:mm:ss[Z]" : "YYYY-MM-DDTHH:mm:ssZ"), _locale, isUTC, offset);
	if (!output) return output;
	return _locale.postformat(output);
}
function formatMoment(date, _format, locale, isUTC, offset = 0) {
	if (!isDateValid(date)) return locale.invalidDate;
	const format = expandFormat(_format, locale);
	formatFunctions[format] = formatFunctions[format] || makeFormatFunction(format);
	return formatFunctions[format](date, locale, isUTC, offset);
}
function expandFormat(_format, locale) {
	let format = _format;
	let i = 5;
	const localFormattingTokens = /(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g;
	const replaceLongDateFormatTokens = (input) => {
		return locale.formatLongDate(input) || input;
	};
	localFormattingTokens.lastIndex = 0;
	while (i >= 0 && localFormattingTokens.test(format)) {
		format = format.replace(localFormattingTokens, replaceLongDateFormatTokens);
		localFormattingTokens.lastIndex = 0;
		i -= 1;
	}
	return format;
}
function defaults(a, b, c) {
	if (a != null) return a;
	if (b != null) return b;
	return c;
}
function currentDateArray(config) {
	const nowValue = /* @__PURE__ */ new Date();
	if (config._useUTC) return [
		nowValue.getUTCFullYear(),
		nowValue.getUTCMonth(),
		nowValue.getUTCDate()
	];
	return [
		nowValue.getFullYear(),
		nowValue.getMonth(),
		nowValue.getDate()
	];
}
function configFromArray(config) {
	const input = [];
	let i;
	let date;
	let yearToUse;
	if (config._d) return config;
	const currentDate = currentDateArray(config);
	if (config._w && config._a[DATE] == null && config._a[MONTH] == null) dayOfYearFromWeekInfo(config);
	if (config._dayOfYear != null) {
		yearToUse = defaults(config._a[YEAR], currentDate[YEAR]);
		if (config._dayOfYear > daysInYear(yearToUse) || config._dayOfYear === 0) getParsingFlags(config)._overflowDayOfYear = true;
		date = new Date(Date.UTC(yearToUse, 0, config._dayOfYear));
		config._a[MONTH] = date.getUTCMonth();
		config._a[DATE] = date.getUTCDate();
	}
	for (i = 0; i < 3 && config._a[i] == null; ++i) config._a[i] = input[i] = currentDate[i];
	for (; i < 7; i++) config._a[i] = input[i] = config._a[i] == null ? i === 2 ? 1 : 0 : config._a[i];
	if (config._a[HOUR] === 24 && config._a[MINUTE] === 0 && config._a[SECOND] === 0 && config._a[MILLISECOND] === 0) {
		config._nextDay = true;
		config._a[HOUR] = 0;
	}
	config._d = (config._useUTC ? createUTCDate : createDate$1).apply(null, input);
	const expectedWeekday = config._useUTC ? config._d.getUTCDay() : config._d.getDay();
	if (config._tzm != null) config._d.setUTCMinutes(config._d.getUTCMinutes() - config._tzm);
	if (config._nextDay) config._a[HOUR] = 24;
	if (config._w && typeof config._w["d"] !== "undefined" && config._w["d"] !== expectedWeekday) getParsingFlags(config).weekdayMismatch = true;
	return config;
}
function dayOfYearFromWeekInfo(config) {
	let weekYear, week, weekday, dow, doy, temp, weekdayOverflow;
	const w = config._w;
	if (w["GG"] != null || w["W"] != null || w["E"] != null) {
		dow = 1;
		doy = 4;
		weekYear = defaults(w["GG"], config._a[YEAR], weekOfYear(/* @__PURE__ */ new Date(), 1, 4).year);
		week = defaults(w["W"], 1);
		weekday = defaults(w["E"], 1);
		if (weekday < 1 || weekday > 7) weekdayOverflow = true;
	} else {
		dow = config._locale._week.dow;
		doy = config._locale._week.doy;
		const curWeek = weekOfYear(/* @__PURE__ */ new Date(), dow, doy);
		weekYear = defaults(w["gg"], config._a[YEAR], curWeek.year);
		week = defaults(w["w"], curWeek.week);
		if (w["d"] != null) {
			weekday = w["d"];
			if (weekday < 0 || weekday > 6) weekdayOverflow = true;
		} else if (w["e"] != null) {
			weekday = w["e"] + dow;
			if (w["e"] < 0 || w["e"] > 6) weekdayOverflow = true;
		} else weekday = dow;
	}
	if (week < 1 || week > weeksInYear(weekYear, dow, doy)) getParsingFlags(config)._overflowWeeks = true;
	else if (weekdayOverflow != null) getParsingFlags(config)._overflowWeekday = true;
	else {
		temp = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
		config._a[YEAR] = temp.year;
		config._dayOfYear = temp.dayOfYear;
	}
	return config;
}
function checkOverflow(config) {
	let overflow;
	const a = config._a;
	if (a && getParsingFlags(config).overflow === -2) {
		overflow = a[MONTH] < 0 || a[MONTH] > 11 ? MONTH : a[DATE] < 1 || a[DATE] > daysInMonth(a[YEAR], a[MONTH]) ? DATE : a[HOUR] < 0 || a[HOUR] > 24 || a[HOUR] === 24 && (a[MINUTE] !== 0 || a[SECOND] !== 0 || a[MILLISECOND] !== 0) ? HOUR : a[MINUTE] < 0 || a[MINUTE] > 59 ? MINUTE : a[SECOND] < 0 || a[SECOND] > 59 ? SECOND : a[MILLISECOND] < 0 || a[MILLISECOND] > 999 ? MILLISECOND : -1;
		if (getParsingFlags(config)._overflowDayOfYear && (overflow < YEAR || overflow > DATE)) overflow = DATE;
		if (getParsingFlags(config)._overflowWeeks && overflow === -1) overflow = WEEK;
		if (getParsingFlags(config)._overflowWeekday && overflow === -1) overflow = WEEKDAY;
		getParsingFlags(config).overflow = overflow;
	}
	return config;
}
var ISO_8601 = "ISO_8601";
var RFC_2822 = "RFC_2822";
function configFromStringAndFormat(config) {
	if (config._f === ISO_8601) return configFromISO(config);
	if (config._f === RFC_2822) return configFromRFC2822(config);
	config._a = [];
	getParsingFlags(config).empty = true;
	if (isArray(config._f) || !config._i && config._i !== 0) return config;
	let input = config._i.toString();
	let totalParsedInputLength = 0;
	const inputLength = input.length;
	const tokens = expandFormat(config._f, config._locale).match(formattingTokens) || [];
	let i;
	let token;
	let parsedInput;
	let skipped;
	for (i = 0; i < tokens.length; i++) {
		token = tokens[i];
		parsedInput = (input.match(getParseRegexForToken(token, config._locale)) || [])[0];
		if (parsedInput) {
			skipped = input.substr(0, input.indexOf(parsedInput));
			if (skipped.length > 0) getParsingFlags(config).unusedInput.push(skipped);
			input = input.slice(input.indexOf(parsedInput) + parsedInput.length);
			totalParsedInputLength += parsedInput.length;
		}
		if (formatTokenFunctions[token]) {
			if (parsedInput) getParsingFlags(config).empty = false;
			else getParsingFlags(config).unusedTokens.push(token);
			addTimeToArrayFromToken(token, parsedInput, config);
		} else if (config._strict && !parsedInput) getParsingFlags(config).unusedTokens.push(token);
	}
	getParsingFlags(config).charsLeftOver = inputLength - totalParsedInputLength;
	if (input.length > 0) getParsingFlags(config).unusedInput.push(input);
	if (config._a[HOUR] <= 12 && getParsingFlags(config).bigHour === true && config._a[HOUR] > 0) getParsingFlags(config).bigHour = void 0;
	getParsingFlags(config).parsedDateParts = config._a.slice(0);
	getParsingFlags(config).meridiem = config._meridiem;
	config._a[HOUR] = meridiemFixWrap(config._locale, config._a[HOUR], config._meridiem);
	configFromArray(config);
	return checkOverflow(config);
}
function meridiemFixWrap(locale, _hour, meridiem) {
	let hour = _hour;
	if (meridiem == null) return hour;
	if (locale.meridiemHour != null) return locale.meridiemHour(hour, meridiem);
	if (locale.isPM == null) return hour;
	const isPm = locale.isPM(meridiem);
	if (isPm && hour < 12) hour += 12;
	if (!isPm && hour === 12) hour = 0;
	return hour;
}
function configFromStringAndArray(config) {
	let tempConfig;
	let bestMoment;
	let scoreToBeat;
	let currentScore;
	if (!config._f || config._f.length === 0) {
		getParsingFlags(config).invalidFormat = true;
		return createInvalid(config);
	}
	let i;
	for (i = 0; i < config._f.length; i++) {
		currentScore = 0;
		tempConfig = Object.assign({}, config);
		if (config._useUTC != null) tempConfig._useUTC = config._useUTC;
		tempConfig._f = config._f[i];
		configFromStringAndFormat(tempConfig);
		if (!isValid(tempConfig)) continue;
		currentScore += getParsingFlags(tempConfig).charsLeftOver;
		currentScore += getParsingFlags(tempConfig).unusedTokens.length * 10;
		getParsingFlags(tempConfig).score = currentScore;
		if (scoreToBeat == null || currentScore < scoreToBeat) {
			scoreToBeat = currentScore;
			bestMoment = tempConfig;
		}
	}
	return Object.assign(config, bestMoment || tempConfig);
}
function configFromObject(config) {
	if (config._d) return config;
	const input = config._i;
	if (isObject(input)) {
		const i = normalizeObjectUnits(input);
		config._a = [
			i.year,
			i.month,
			i.day,
			i.hours,
			i.minutes,
			i.seconds,
			i.milliseconds
		].map((obj) => isString(obj) ? parseInt(obj, 10) : obj);
	}
	return configFromArray(config);
}
function createFromConfig(config) {
	const res = checkOverflow(prepareConfig(config));
	res._d = new Date(res._d != null ? res._d.getTime() : NaN);
	if (!isValid(Object.assign({}, res, { _isValid: null }))) res._d = /* @__PURE__ */ new Date(NaN);
	return res;
}
function prepareConfig(config) {
	let input = config._i;
	const format = config._f;
	config._locale = config._locale || getLocale(config._l);
	if (input === null || format === void 0 && input === "") return createInvalid(config, { nullInput: true });
	if (isString(input)) config._i = input = config._locale.preparse(input, format);
	if (isDate(input)) {
		config._d = cloneDate(input);
		return config;
	}
	if (isArray(format)) configFromStringAndArray(config);
	else if (format) configFromStringAndFormat(config);
	else configFromInput(config);
	if (!isValid(config)) config._d = null;
	return config;
}
function configFromInput(config) {
	const input = config._i;
	if (isUndefined(input)) config._d = /* @__PURE__ */ new Date();
	else if (isDate(input)) config._d = cloneDate(input);
	else if (isString(input)) configFromString(config);
	else if (isArray(input) && input.length) {
		config._a = input.slice(0).map((obj) => isString(obj) ? parseInt(obj, 10) : obj);
		configFromArray(config);
	} else if (isObject(input)) configFromObject(config);
	else if (isNumber(input)) config._d = new Date(input);
	else return createInvalid(config);
	return config;
}
function createLocalOrUTC(input, format, localeKey, strict, isUTC) {
	const config = {};
	let _input = input;
	if (isObject(_input) && isObjectEmpty(_input) || isArray(_input) && _input.length === 0) _input = void 0;
	config._useUTC = config._isUTC = isUTC;
	config._l = localeKey;
	config._i = _input;
	config._f = format;
	config._strict = strict;
	return createFromConfig(config);
}
function parseDate(input, format, localeKey, strict, isUTC) {
	if (isDate(input)) return input;
	return createLocalOrUTC(input, format, localeKey, strict, isUTC)._d;
}
function utcAsLocal(date) {
	if (!(date instanceof Date)) return null;
	return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), date.getUTCHours(), date.getUTCMinutes(), date.getUTCSeconds(), date.getUTCMilliseconds());
}
function absRound(num) {
	return num < 0 ? Math.round(num * -1) * -1 : Math.round(num);
}
function isAfter(date1, date2, units = "milliseconds") {
	if (!date1 || !date2) return false;
	if (units === "milliseconds") return date1.valueOf() > date2.valueOf();
	return date2.valueOf() < startOf(date1, units).valueOf();
}
function isBefore(date1, date2, units = "milliseconds") {
	if (!date1 || !date2) return false;
	if (units === "milliseconds") return date1.valueOf() < date2.valueOf();
	return endOf(date1, units).valueOf() < date2.valueOf();
}
function isDisabledDay(date, daysDisabled) {
	if (typeof daysDisabled === "undefined" || !daysDisabled || !daysDisabled.length) return false;
	return daysDisabled.some((day) => day === date.getDay());
}
function isSame(date1, date2, units = "milliseconds") {
	if (!date1 || !date2) return false;
	if (units === "milliseconds") return date1.valueOf() === date2.valueOf();
	const inputMs = date2.valueOf();
	return startOf(date1, units).valueOf() <= inputMs && inputMs <= endOf(date1, units).valueOf();
}
var aspNetRegex = /^(\-|\+)?(?:(\d*)[. ])?(\d+)\:(\d+)(?:\:(\d+)(\.\d*)?)?$/;
var isoRegex = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;
function createDuration(input, key, config = {}) {
	return new Duration(convertDuration(input, key), config);
}
function convertDuration(input, key) {
	if (input == null) return {};
	if (isDuration(input)) return {
		milliseconds: input._milliseconds,
		day: input._days,
		month: input._months
	};
	if (isNumber(input)) return key ? { [key]: input } : { milliseconds: input };
	if (isString(input)) {
		let match = aspNetRegex.exec(input);
		if (match) {
			const sign = match[1] === "-" ? -1 : 1;
			return {
				year: 0,
				day: toInt(match[DATE]) * sign,
				hours: toInt(match[HOUR]) * sign,
				minutes: toInt(match[MINUTE]) * sign,
				seconds: toInt(match[SECOND]) * sign,
				milliseconds: toInt(absRound(toInt(match[MILLISECOND]) * 1e3)) * sign
			};
		}
		match = isoRegex.exec(input);
		if (match) {
			const sign = match[1] === "-" ? -1 : match[1] === "+" ? 1 : 1;
			return {
				year: parseIso(match[2], sign),
				month: parseIso(match[3], sign),
				week: parseIso(match[4], sign),
				day: parseIso(match[5], sign),
				hours: parseIso(match[6], sign),
				minutes: parseIso(match[7], sign),
				seconds: parseIso(match[8], sign)
			};
		}
	}
	if (isObject(input) && ("from" in input || "to" in input)) {
		const diffRes = momentsDifference(parseDate(input.from), parseDate(input.to));
		return {
			milliseconds: diffRes.milliseconds,
			month: diffRes.months
		};
	}
	return input;
}
function parseIso(inp, sign) {
	const res = inp && parseFloat(inp.replace(",", "."));
	return (isNaN(res) ? 0 : res) * sign;
}
function positiveMomentsDifference(base, other) {
	const res = {
		milliseconds: 0,
		months: 0
	};
	res.months = getMonth(other) - getMonth(base) + (getFullYear(other) - getFullYear(base)) * 12;
	if (isAfter(add(cloneDate(base), res.months, "month"), other)) --res.months;
	res.milliseconds = +other - +add(cloneDate(base), res.months, "month");
	return res;
}
function momentsDifference(base, other) {
	if (!(isDateValid(base) && isDateValid(other))) return {
		milliseconds: 0,
		months: 0
	};
	let res;
	const _other = cloneWithOffset(other, base, { _offset: base.getTimezoneOffset() });
	if (isBefore(base, _other)) res = positiveMomentsDifference(base, _other);
	else {
		res = positiveMomentsDifference(_other, base);
		res.milliseconds = -res.milliseconds;
		res.months = -res.months;
	}
	return res;
}
function add(date, val, period, isUTC) {
	return addSubtract(date, createDuration(val, period), 1, isUTC);
}
function subtract(date, val, period, isUTC) {
	return addSubtract(date, createDuration(val, period), -1, isUTC);
}
function addSubtract(date, duration, isAdding, isUTC) {
	const milliseconds = duration._milliseconds;
	const days = absRound(duration._days);
	const months = absRound(duration._months);
	if (months) setMonth(date, getMonth(date, isUTC) + months * isAdding, isUTC);
	if (days) setDate(date, getDate(date, isUTC) + days * isAdding, isUTC);
	if (milliseconds) setTime$1(date, getTime(date) + milliseconds * isAdding);
	return cloneDate(date);
}
function initDayOfWeek() {
	addFormatToken("d", null, "do", function(date, opts) {
		return getDay(date, opts.isUTC).toString(10);
	});
	addFormatToken("dd", null, null, function(date, opts) {
		return opts.locale.weekdaysMin(date, opts.format, opts.isUTC);
	});
	addFormatToken("ddd", null, null, function(date, opts) {
		return opts.locale.weekdaysShort(date, opts.format, opts.isUTC);
	});
	addFormatToken("dddd", null, null, function(date, opts) {
		return opts.locale.weekdays(date, opts.format, opts.isUTC);
	});
	addFormatToken("e", null, null, function(date, opts) {
		return getLocaleDayOfWeek(date, opts.locale, opts.isUTC).toString(10);
	});
	addFormatToken("E", null, null, function(date, opts) {
		return getISODayOfWeek(date, opts.isUTC).toString(10);
	});
	addUnitAlias("day", "d");
	addUnitAlias("weekday", "e");
	addUnitAlias("isoWeekday", "E");
	addUnitPriority("day", 11);
	addUnitPriority("weekday", 11);
	addUnitPriority("isoWeekday", 11);
	addRegexToken("d", match1to2);
	addRegexToken("e", match1to2);
	addRegexToken("E", match1to2);
	addRegexToken("dd", function(isStrict, locale) {
		return locale.weekdaysMinRegex(isStrict);
	});
	addRegexToken("ddd", function(isStrict, locale) {
		return locale.weekdaysShortRegex(isStrict);
	});
	addRegexToken("dddd", function(isStrict, locale) {
		return locale.weekdaysRegex(isStrict);
	});
	addWeekParseToken([
		"dd",
		"ddd",
		"dddd"
	], function(input, week, config, token) {
		const weekday = config._locale.weekdaysParse(input, token, config._strict);
		if (weekday != null) week["d"] = weekday;
		else getParsingFlags(config).invalidWeekday = !!input;
		return config;
	});
	addWeekParseToken([
		"d",
		"e",
		"E"
	], function(input, week, config, token) {
		week[token] = toInt(input);
		return config;
	});
}
function parseWeekday(input, locale) {
	if (!isString(input)) return input;
	const _num = parseInt(input, 10);
	if (!isNaN(_num)) return _num;
	const _weekDay = locale.weekdaysParse(input);
	if (isNumber(_weekDay)) return _weekDay;
	return null;
}
function parseIsoWeekday(input, locale = getLocale()) {
	if (isString(input)) return locale.weekdaysParse(input) % 7 || 7;
	return isNumber(input) && isNaN(input) ? null : input;
}
function setDayOfWeek(date, input, locale = getLocale(), isUTC) {
	const day = getDay(date, isUTC);
	return add(date, parseWeekday(input, locale) - day, "day");
}
function getDayOfWeek(date, isUTC) {
	return getDay(date, isUTC);
}
function getLocaleDayOfWeek(date, locale = getLocale(), isUTC) {
	return (getDay(date, isUTC) + 7 - locale.firstDayOfWeek()) % 7;
}
function setLocaleDayOfWeek(date, input, opts = {}) {
	return add(date, input - getLocaleDayOfWeek(date, opts.locale, opts.isUTC), "day");
}
function getISODayOfWeek(date, isUTC) {
	return getDay(date, isUTC) || 7;
}
function setISODayOfWeek(date, input, opts = {}) {
	const weekday = parseIsoWeekday(input, opts.locale);
	return setDayOfWeek(date, getDayOfWeek(date) % 7 ? weekday : weekday - 7);
}
//! moment.js locale configuration
//! locale : Arabic [ar]
//! author : Abdel Said: https://github.com/abdelsaid
//! author : Ahmed Elkhatib
//! author : forabi https://github.com/forabi
"الأحد_الإثنين_الثلاثاء_الأربعاء_الخميس_الجمعة_السبت".split("_"), "أحد_إثنين_ثلاثاء_أربعاء_خميس_جمعة_سبت".split("_"), "ح_ن_ث_ر_خ_ج_س".split("_");
//! moment.js locale configuration
//! locale : Bulgarian [bg]
//! author : Iskren Ivov Chernev : https://github.com/ichernev
//! author : Kunal Marwaha : https://github.com/marwahaha
//! author : Matt Grande : https://github.com/mattgrande
//! author : Isaac Cambron : https://github.com/icambron
//! author : Venelin Manchev : https://github.com/vmanchev
"януари_февруари_март_април_май_юни_юли_август_септември_октомври_ноември_декември".split("_"), "янр_фев_мар_апр_май_юни_юли_авг_сеп_окт_ное_дек".split("_"), "неделя_понеделник_вторник_сряда_четвъртък_петък_събота".split("_"), "нед_пон_вто_сря_чет_пет_съб".split("_"), "нд_пн_вт_ср_чт_пт_сб".split("_");
//! moment.js locale configuration
//! locale : Catalan [ca]
//! author : Xavier Arbat : https://github.com/XavisaurusRex
"gen._feb._mar._abr._mai._jun._jul._ago._set._oct._nov._des.".split("_");
"ene_feb_mar_abr_mai_jun_jul_ago_set_oct_nov_des".split("_");
"gener_febrer_març_abril_maig_juny_juliol_agost_setembre_octubre_novembre_desembre".split("_"), "diumenge_dilluns_dimarts_dimecres_dijous_divendres_dissabte".split("_"), "diu._dil._dim._dix._dij._div._dis.".split("_"), "dg_dl_dt_dc_dj_dv_ds".split("_");
//! moment.js locale configuration
//! locale : Czech [cs]
//! author : petrbela : https://github.com/petrbela
var months$2 = "leden_únor_březen_duben_květen_červen_červenec_srpen_září_říjen_listopad_prosinec".split("_");
var monthsShort$6 = "led_úno_bře_dub_kvě_čvn_čvc_srp_zář_říj_lis_pro".split("_");
(function(months, monthsShort) {
	let i, _monthsParse = [];
	for (i = 0; i < 12; i++) _monthsParse[i] = new RegExp("^" + months[i] + "$|^" + monthsShort[i] + "$", "i");
	return _monthsParse;
})(months$2, monthsShort$6), function(monthsShort) {
	let i, _shortMonthsParse = [];
	for (i = 0; i < 12; i++) _shortMonthsParse[i] = new RegExp("^" + monthsShort[i] + "$", "i");
	return _shortMonthsParse;
}(monthsShort$6), function(months) {
	let i, _longMonthsParse = [];
	for (i = 0; i < 12; i++) _longMonthsParse[i] = new RegExp("^" + months[i] + "$", "i");
	return _longMonthsParse;
}(months$2), "neděle_pondělí_úterý_středa_čtvrtek_pátek_sobota".split("_"), "ne_po_út_st_čt_pá_so".split("_"), "ne_po_út_st_čt_pá_so".split("_");
//! moment.js locale configuration
//! locale : Danish (Denmark) [da]
//! author : Per Hansen : https://github.com/perhp
"Januar_Februar_Marts_April_Maj_Juni_Juli_August_September_Oktober_November_December".split("_"), "Jan_Feb_Mar_Apr_Maj_Jun_Jul_Aug_Sep_Okt_Nov_Dec".split("_"), "Søndag_Mandag_Tirsdag_Onsdag_Torsdag_Fredag_Lørdag".split("_"), "Søn_Man_Tir_Ons_Tor_Fre_Lør".split("_"), "Sø_Ma_Ti_On_To_Fr_Lø".split("_");
//! moment.js locale configuration
//! locale : German [de]
//! author : lluchs : https://github.com/lluchs
//! author: Menelion Elensúle: https://github.com/Oire
//! author : Mikolaj Dadela : https://github.com/mik01aj
"Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"), "Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sep._Okt._Nov._Dez.".split("_"), "Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"), "So._Mo._Di._Mi._Do._Fr._Sa.".split("_"), "So_Mo_Di_Mi_Do_Fr_Sa".split("_");
//! moment.js locale configuration
//! locale : English (United Kingdom) [en-gb]
//! author : Chris Gedrim : https://github.com/chrisgedrim
"January_February_March_April_May_June_July_August_September_October_November_December".split("_"), "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"), "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"), "Su_Mo_Tu_We_Th_Fr_Sa".split("_");
//! moment.js locale configuration
//! locale : Spanish (Dominican Republic) [es-do]
"ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split("_");
"ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_");
"enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split("_"), "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"), "dom._lun._mar._mié._jue._vie._sáb.".split("_"), "do_lu_ma_mi_ju_vi_sá".split("_");
//! moment.js locale configuration
//! locale : Spanish [es]
//! author : Julio Napurí : https://github.com/julionc
"ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split("_");
"ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_");
"enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split("_"), "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"), "dom._lun._mar._mié._jue._vie._sáb.".split("_"), "do_lu_ma_mi_ju_vi_sá".split("_");
//! moment.js locale configuration
//! locale : Spanish (Puerto Rico) [es-pr]
"ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split("_");
"ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_");
"enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split("_"), "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"), "dom._lun._mar._mié._jue._vie._sáb.".split("_"), "do_lu_ma_mi_ju_vi_sá".split("_");
//! moment.js locale configuration
//! locale : Spanish (United States) [es-us]
//! author : bustta : https://github.com/bustta
"ene._feb._mar._abr._may._jun._jul._ago._sep._oct._nov._dic.".split("_");
"ene_feb_mar_abr_may_jun_jul_ago_sep_oct_nov_dic".split("_");
"enero_febrero_marzo_abril_mayo_junio_julio_agosto_septiembre_octubre_noviembre_diciembre".split("_"), "domingo_lunes_martes_miércoles_jueves_viernes_sábado".split("_"), "dom._lun._mar._mié._jue._vie._sáb.".split("_"), "do_lu_ma_mi_ju_vi_sá".split("_");
//! moment.js locale configuration
//! locale : Estonian [et]
//! author : Chris Gedrim : https://github.com/a90machado
"jaanuar_veebruar_märts_aprill_mai_juuni_juuli_august_september_oktoober_november_detsember".split("_"), "jaan_veebr_märts_apr_mai_juuni_juuli_aug_sept_okt_nov_dets".split("_"), "pühapäev_esmaspäev_teisipäev_kolmapäev_neljapäev_reede_laupäev".split("_"), "P_E_T_K_N_R_L".split("_"), "P_E_T_K_N_R_L".split("_");
//! moment.js locale configuration
var numbersPast = "nolla yksi kaksi kolme neljä viisi kuusi seitsemän kahdeksan yhdeksän".split(" ");
numbersPast[7], numbersPast[8], numbersPast[9];
"tammikuu_helmikuu_maaliskuu_huhtikuu_toukokuu_kesäkuu_heinäkuu_elokuu_syyskuu_lokakuu_marraskuu_joulukuu".split("_"), "tammi_helmi_maalis_huhti_touko_kesä_heinä_elo_syys_loka_marras_joulu".split("_"), "sunnuntai_maanantai_tiistai_keskiviikko_torstai_perjantai_lauantai".split("_"), "su_ma_ti_ke_to_pe_la".split("_"), "su_ma_ti_ke_to_pe_la".split("_");
//! moment.js locale configuration
//! locale : French [fr]
//! author : John Fischer : https://github.com/jfroffice
"janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split("_"), "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split("_"), "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"), "dim._lun._mar._mer._jeu._ven._sam.".split("_"), "di_lu_ma_me_je_ve_sa".split("_");
//! moment.js locale configuration
//! locale : French Canadian [fr-ca]
//! author : Ali Hasan : https://github.com/alihasan00
"janvier_février_mars_avril_mai_juin_juillet_août_septembre_octobre_novembre_décembre".split("_"), "janv._févr._mars_avr._mai_juin_juil._août_sept._oct._nov._déc.".split("_"), "dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi".split("_"), "dim._lun._mar._mer._jeu._ven._sam.".split("_"), "di_lu_ma_me_je_ve_sa".split("_");
//! moment.js locale configuration
//! locale : Galician [gl]
//! author : Darío Beiró : https://github.com/quinobravo
"xan._feb._mar._abr._mai._xuñ._xul._ago._set._out._nov._dec.".split("_");
"xan_feb_mar_abr_mai_xuñ_xul_ago_set_out_nov_dec".split("_");
"xaneiro_febreiro_marzo_abril_maio_xuño_xullo_agosto_setembro_outubro_novembro_decembro".split("_"), "domingo_luns_martes_mércores_xoves_venres_sábado".split("_"), "dom._lun._mar._mér._xov._ven._sáb.".split("_"), "do_lu_ma_mé_xo_ve_sá".split("_");
//! moment.js locale configuration
//! locale : Hebrew [he]
//! author : Tomer Cohen : https://github.com/tomer
//! author : Moshe Simantov : https://github.com/DevelopmentIL
//! author : Tal Ater : https://github.com/TalAter
"ינואר_פברואר_מרץ_אפריל_מאי_יוני_יולי_אוגוסט_ספטמבר_אוקטובר_נובמבר_דצמבר".split("_"), "ינו׳_פבר׳_מרץ_אפר׳_מאי_יוני_יולי_אוג׳_ספט׳_אוק׳_נוב׳_דצמ׳".split("_"), "ראשון_שני_שלישי_רביעי_חמישי_שישי_שבת".split("_"), "א׳_ב׳_ג׳_ד׳_ה׳_ו׳_ש׳".split("_"), "א_ב_ג_ד_ה_ו_ש".split("_");
//! moment.js locale configuration
//! locale : Hindi [hi]
//! author : Mayank Singhal : https://github.com/mayanksinghal
"जनवरी_फ़रवरी_मार्च_अप्रैल_मई_जून_जुलाई_अगस्त_सितम्बर_अक्टूबर_नवम्बर_दिसम्बर".split("_"), "जन._फ़र._मार्च_अप्रै._मई_जून_जुल._अग._सित._अक्टू._नव._दिस.".split("_"), "रविवार_सोमवार_मंगलवार_बुधवार_गुरूवार_शुक्रवार_शनिवार".split("_"), "रवि_सोम_मंगल_बुध_गुरू_शुक्र_शनि".split("_"), "र_सो_मं_बु_गु_शु_श".split("_");
//! moment.js locale configuration
//! locale : Hungarian [hu]
//! author : Adam Brunner : https://github.com/adambrunner
"vasárnap hétfőn kedden szerdán csütörtökön pénteken szombaton".split(" ");
"január_február_március_április_május_június_július_augusztus_szeptember_október_november_december".split("_"), "jan_feb_márc_ápr_máj_jún_júl_aug_szept_okt_nov_dec".split("_"), "vasárnap_hétfő_kedd_szerda_csütörtök_péntek_szombat".split("_"), "vas_hét_kedd_sze_csüt_pén_szo".split("_"), "v_h_k_sze_cs_p_szo".split("_");
//! moment.js locale configuration
//! locale : Croatian [hr]
//! author : Danijel Grmec : https://github.com/cobaltsis
"Siječanj_Veljača_Ožujak_Travanj_Svibanj_Lipanj_Srpanj_Kolovoz_Rujan_Listopad_Studeni_Prosinac".split("_"), "Sij_Velj_Ožu_Tra_Svi_Lip_Srp_Kol_Ruj_Lis_Stu_Pro".split("_"), "Nedjelja_Ponedjeljak_Utorak_Srijeda_Četvrtak_Petak_Subota".split("_"), "Ned_Pon_Uto_Sri_Čet_Pet_Sub".split("_"), "Ne_Po_Ut_Sr_Če_Pe_Su".split("_");
//! moment.js locale configuration
//! locale : Indonesia [id]
//! author : Romy Kusuma : https://github.com/rkusuma
//! reference: https://github.com/moment/moment/blob/develop/locale/id.js
"Januari_Februari_Maret_April_Mei_Juni_Juli_Agustus_September_Oktober_November_Desember".split("_"), "Jan_Feb_Mar_Apr_Mei_Jun_Jul_Ags_Sep_Okt_Nov_Des".split("_"), "Minggu_Senin_Selasa_Rabu_Kamis_Jumat_Sabtu".split("_"), "Min_Sen_Sel_Rab_Kam_Jum_Sab".split("_"), "Mg_Sn_Sl_Rb_Km_Jm_Sb".split("_");
//! moment.js locale configuration
//! locale : Italian [it]
//! author : Lorenzo : https://github.com/aliem
//! author: Mattia Larentis: https://github.com/nostalgiaz
"gennaio_febbraio_marzo_aprile_maggio_giugno_luglio_agosto_settembre_ottobre_novembre_dicembre".split("_"), "gen_feb_mar_apr_mag_giu_lug_ago_set_ott_nov_dic".split("_"), "domenica_lunedì_martedì_mercoledì_giovedì_venerdì_sabato".split("_"), "dom_lun_mar_mer_gio_ven_sab".split("_"), "do_lu_ma_me_gi_ve_sa".split("_");
//! moment.js locale configuration
//! locale : Japanese [ja]
//! author : LI Long : https://github.com/baryon
"1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"), "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"), "日曜日_月曜日_火曜日_水曜日_木曜日_金曜日_土曜日".split("_"), "日_月_火_水_木_金_土".split("_"), "日_月_火_水_木_金_土".split("_");
//! moment.js locale configuration
//! locale : Georgian [ka]
//! author : Irakli Janiashvili : https://github.com/irakli-janiashvili
//! author : Levan Tskipuri : https://github.com/tskipa
"იანვარს_თებერვალს_მარტს_აპრილის_მაისს_ივნისს_ივლისს_აგვისტს_სექტემბერს_ოქტომბერს_ნოემბერს_დეკემბერს".split("_"), "იანვარი_თებერვალი_მარტი_აპრილი_მაისი_ივნისი_ივლისი_აგვისტო_სექტემბერი_ოქტომბერი_ნოემბერი_დეკემბერი".split("_"), "იან_თებ_მარ_აპრ_მაი_ივნ_ივლ_აგვ_სექ_ოქტ_ნოე_დეკ".split("_"), "კვირა_ორშაბათი_სამშაბათი_ოთხშაბათი_ხუთშაბათი_პარასკევი_შაბათი".split("_"), "კვირას_ორშაბათს_სამშაბათს_ოთხშაბათს_ხუთშაბათს_პარასკევს_შაბათს".split("_"), "კვი_ორშ_სამ_ოთხ_ხუთ_პარ_შაბ".split("_"), "კვ_ორ_სა_ოთ_ხუ_პა_შა".split("_");
"қаңтар_ақпан_наурыз_сәуір_мамыр_маусым_шілде_тамыз_қыркүйек_қазан_қараша_желтоқсан".split("_"), "қаң_ақп_нау_сәу_мам_мау_шіл_там_қыр_қаз_қар_жел".split("_"), "жексенбі_дүйсенбі_сейсенбі_сәрсенбі_бейсенбі_жұма_сенбі".split("_"), "жек_дүй_сей_сәр_бей_жұм_сен".split("_"), "жк_дй_сй_ср_бй_жм_сн".split("_");
//! moment.js locale configuration
//! locale : Korean [ko]
//! author : Kyungwook, Park : https://github.com/kyungw00k
//! author : Jeeeyul Lee <jeeeyul@gmail.com>
"1월_2월_3월_4월_5월_6월_7월_8월_9월_10월_11월_12월".split("_"), "1월_2월_3월_4월_5월_6월_7월_8월_9월_10월_11월_12월".split("_"), "일요일_월요일_화요일_수요일_목요일_금요일_토요일".split("_"), "일_월_화_수_목_금_토".split("_"), "일_월_화_수_목_금_토".split("_");
//! moment.js locale configuration
//! locale : Lithuanian [lt]
//! author : Stanislavas Guk : https://github.com/ixoster
"sausio_vasario_kovo_balandžio_gegužės_birželio_liepos_rugpjūčio_rugsėjo_spalio_lapkričio_gruodžio".split("_"), "sausis_vasaris_kovas_balandis_gegužė_birželis_liepa_rugpjūtis_rugsėjis_spalis_lapkritis_gruodis".split("_"), "sau_vas_kov_bal_geg_bir_lie_rgp_rgs_spa_lap_grd".split("_"), "sekmadienį_pirmadienį_antradienį_trečiadienį_ketvirtadienį_penktadienį_šeštadienį".split("_"), "sekmadienis_pirmadienis_antradienis_trečiadienis_ketvirtadienis_penktadienis_šeštadienis".split("_"), "Sek_Pir_Ant_Tre_Ket_Pen_Šeš".split("_"), "S_P_A_T_K_Pn_Š".split("_");
//! moment.js locale configuration
//! locale : Latvian [lv]
//! author : Matiss Janis Aboltins : https://github.com/matissjanis
"Janvāris_Februāris_Marts_Aprīlis_Maijs_Jūnijs_Jūlijs_Augusts_Septembris_Oktobris_Novembris_Decembris".split("_"), "Jan_Feb_Mar_Apr_Mai_Jūn_Jūl_Aug_Sep_Okt_Nov_Dec".split("_"), "Svētdiena_Pirmdiena_Otrdiena_Trešdiena_Ceturtdiena_Piektdiena_Sestdiena".split("_"), "Svētd_Pirmd_Otrd_Trešd_Ceturtd_Piektd_Sestd".split("_"), "Sv_Pi_Ot_Tr_Ce_Pk_Se".split("_");
//! moment.js locale configuration
//! locale : Mongolian [mn]
//! author : Javkhlantugs Nyamdorj : https://github.com/javkhaanj7
"Нэгдүгээр сар_Хоёрдугаар сар_Гуравдугаар сар_Дөрөвдүгээр сар_Тавдугаар сар_Зургадугаар сар_Долдугаар сар_Наймдугаар сар_Есдүгээр сар_Аравдугаар сар_Арван нэгдүгээр сар_Арван хоёрдугаар сар".split("_"), "1 сар_2 сар_3 сар_4 сар_5 сар_6 сар_7 сар_8 сар_9 сар_10 сар_11 сар_12 сар".split("_"), "Ням_Даваа_Мягмар_Лхагва_Пүрэв_Баасан_Бямба".split("_"), "Ням_Дав_Мяг_Лха_Пүр_Баа_Бям".split("_"), "Ня_Да_Мя_Лх_Пү_Ба_Бя".split("_");
//! moment.js locale configuration
//! locale : Norwegian Bokmål [nb]
//! authors : Espen Hovlandsdal : https://github.com/rexxars
//!           Sigurd Gartmann : https://github.com/sigurdga
"januar_februar_mars_april_mai_juni_juli_august_september_oktober_november_desember".split("_"), "jan._feb._mars_april_mai_juni_juli_aug._sep._okt._nov._des.".split("_"), "søndag_mandag_tirsdag_onsdag_torsdag_fredag_lørdag".split("_"), "sø._ma._ti._on._to._fr._lø.".split("_"), "sø_ma_ti_on_to_fr_lø".split("_");
//! moment.js locale configuration
//! locale : Dutch (Belgium) [nl-be]
//! author : Joris Röling : https://github.com/jorisroling
//! author : Jacob Middag : https://github.com/middagj
"jan._feb._mrt._apr._mei_jun._jul._aug._sep._okt._nov._dec.".split("_");
"jan_feb_mrt_apr_mei_jun_jul_aug_sep_okt_nov_dec".split("_");
"januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december".split("_"), "zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag".split("_"), "zo._ma._di._wo._do._vr._za.".split("_"), "zo_ma_di_wo_do_vr_za".split("_");
//! moment.js locale configuration
//! locale : Dutch [nl]
//! author : Joris Röling : https://github.com/jorisroling
//! author : Jacob Middag : https://github.com/middagj
"jan._feb._mrt._apr._mei_jun._jul._aug._sep._okt._nov._dec.".split("_");
"jan_feb_mrt_apr_mei_jun_jul_aug_sep_okt_nov_dec".split("_");
"januari_februari_maart_april_mei_juni_juli_augustus_september_oktober_november_december".split("_"), "zondag_maandag_dinsdag_woensdag_donderdag_vrijdag_zaterdag".split("_"), "zo._ma._di._wo._do._vr._za.".split("_"), "zo_ma_di_wo_do_vr_za".split("_");
//! moment.js locale configuration
//! locale : Polish [pl]
//! author : Rafal Hirsz : https://github.com/evoL
"styczeń_luty_marzec_kwiecień_maj_czerwiec_lipiec_sierpień_wrzesień_październik_listopad_grudzień".split("_");
"stycznia_lutego_marca_kwietnia_maja_czerwca_lipca_sierpnia_września_października_listopada_grudnia".split("_");
"sty_lut_mar_kwi_maj_cze_lip_sie_wrz_paź_lis_gru".split("_"), "niedziela_poniedziałek_wtorek_środa_czwartek_piątek_sobota".split("_"), "ndz_pon_wt_śr_czw_pt_sob".split("_"), "Nd_Pn_Wt_Śr_Cz_Pt_So".split("_");
//! moment.js locale configuration
//! locale : Portuguese (Brazil) [pt-br]
//! author : Caio Ribeiro Pereira : https://github.com/caio-ribeiro-pereira
"Janeiro_Fevereiro_Março_Abril_Maio_Junho_Julho_Agosto_Setembro_Outubro_Novembro_Dezembro".split("_"), "Jan_Fev_Mar_Abr_Mai_Jun_Jul_Ago_Set_Out_Nov_Dez".split("_"), "Domingo_Segunda-feira_Terça-feira_Quarta-feira_Quinta-feira_Sexta-feira_Sábado".split("_"), "Dom_Seg_Ter_Qua_Qui_Sex_Sáb".split("_"), "Do_2ª_3ª_4ª_5ª_6ª_Sá".split("_");
//! author : Vlad Gurdiga : https://github.com/gurdiga
//! author : Valentin Agachi : https://github.com/avaly
"ianuarie_februarie_martie_aprilie_mai_iunie_iulie_august_septembrie_octombrie_noiembrie_decembrie".split("_"), "ian._febr._mart._apr._mai_iun._iul._aug._sept._oct._nov._dec.".split("_"), "duminică_luni_marți_miercuri_joi_vineri_sâmbătă".split("_"), "Dum_Lun_Mar_Mie_Joi_Vin_Sâm".split("_"), "Du_Lu_Ma_Mi_Jo_Vi_Sâ".split("_");
//! moment.js locale configuration
//! locale : Russian [ru]
//! author : Viktorminator : https://github.com/Viktorminator
//! Author : Menelion Elensúle : https://github.com/Oire
//! author : Коренберг Марк : https://github.com/socketpair
"января_февраля_марта_апреля_мая_июня_июля_августа_сентября_октября_ноября_декабря".split("_"), "январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь".split("_"), "янв._февр._мар._апр._мая_июня_июля_авг._сент._окт._нояб._дек.".split("_"), "янв._февр._март_апр._май_июнь_июль_авг._сент._окт._нояб._дек.".split("_"), "воскресенье_понедельник_вторник_среда_четверг_пятница_суббота".split("_"), "воскресенье_понедельник_вторник_среду_четверг_пятницу_субботу".split("_"), "вс_пн_вт_ср_чт_пт_сб".split("_"), "вс_пн_вт_ср_чт_пт_сб".split("_");
//! moment.js locale configuration
//! locale : Slovak [sk]
//! author : Jozef Pažin : https://github.com/atiris
"január_február_marec_apríl_máj_jún_júl_august_september_október_november_december".split("_");
"jan_feb_mar_apr_máj_jún_júl_aug_sep_okt_nov_dec".split("_");
"nedeľa_pondelok_utorok_streda_štvrtok_piatok_sobota".split("_"), "ne_po_ut_st_št_pi_so".split("_"), "ne_po_ut_st_št_pi_so".split("_");
//! moment.js locale configuration
//! locale : Slovenian [sl]
//! author : mihan : https://github.com/mihan
"januar_februar_marec_april_maj_junij_julij_avgust_september_oktober_november_december".split("_"), "jan._feb._mar._apr._maj._jun._jul._avg._sep._okt._nov._dec.".split("_"), "nedelja_ponedeljek_torek_sreda_četrtek_petek_sobota".split("_"), "ned._pon._tor._sre._čet._pet._sob.".split("_"), "ne_po_to_sr_če_pe_so".split("_");
//! moment.js locale configuration
//! locale : Albanian [sq]
//! author : Agon Cecelia : https://github.com/agoncecelia
"Janar_Shkurt_Mars_Prill_Maj_Qershor_Korrik_Gusht_Shtator_Tetor_Nëntor_Dhjetor".split("_"), "Jan_Shk_Mar_Pri_Maj_Qer_Kor_Gus_Sht_Tet_Nën_Dhj".split("_"), "E Dielë_E Hënë_E Martë_E Mërkurë_E Enjte_E Premte_E Shtunë".split("_"), "Die_Hën_Mar_Mër_Enj_Pre_Sht".split("_"), "Di_He_Ma_Me_En_Pr_Sh".split("_");
//! moment.js locale configuration
//! locale : Swedish [sv]
//! author : Jens Alm : https://github.com/ulmus
"januari_februari_mars_april_maj_juni_juli_augusti_september_oktober_november_december".split("_"), "jan_feb_mar_apr_maj_jun_jul_aug_sep_okt_nov_dec".split("_"), "söndag_måndag_tisdag_onsdag_torsdag_fredag_lördag".split("_"), "sön_mån_tis_ons_tor_fre_lör".split("_"), "sö_må_ti_on_to_fr_lö".split("_");
"มกราคม_กุมภาพันธ์_มีนาคม_เมษายน_พฤษภาคม_มิถุนายน_กรกฎาคม_สิงหาคม_กันยายน_ตุลาคม_พฤศจิกายน_ธันวาคม".split("_"), "ม.ค._ก.พ._มี.ค._เม.ย._พ.ค._มิ.ย._ก.ค._ส.ค._ก.ย._ต.ค._พ.ย._ธ.ค.".split("_"), "อาทิตย์_จันทร์_อังคาร_พุธ_พฤหัสบดี_ศุกร์_เสาร์".split("_"), "อา._จ._อ._พ._พฤ._ศ._ส.".split("_"), "อา._จ._อ._พ._พฤ._ศ._ส.".split("_");
var thBeLocale = {
	abbr: "th-be",
	months: "มกราคม_กุมภาพันธ์_มีนาคม_เมษายน_พฤษภาคม_มิถุนายน_กรกฎาคม_สิงหาคม_กันยายน_ตุลาคม_พฤศจิกายน_ธันวาคม".split("_"),
	monthsShort: "ม.ค._ก.พ._มี.ค._เม.ย._พ.ค._มิ.ย._ก.ค._ส.ค._ก.ย._ต.ค._พ.ย._ธ.ค.".split("_"),
	monthsParseExact: true,
	weekdays: "อาทิตย์_จันทร์_อังคาร_พุธ_พฤหัสบดี_ศุกร์_เสาร์".split("_"),
	weekdaysShort: "อา._จ._อ._พ._พฤ._ศ._ส.".split("_"),
	weekdaysMin: "อา._จ._อ._พ._พฤ._ศ._ส.".split("_"),
	weekdaysParseExact: true,
	longDateFormat: {
		LT: "H:mm",
		LTS: "H:mm:ss",
		L: "DD/MM/YYYY",
		LL: "D MMMM YYYY",
		LLL: "D MMMM YYYY เวลา H:mm",
		LLLL: "วันddddที่ D MMMM YYYY เวลา H:mm"
	},
	meridiemParse: /ก่อนเที่ยง|หลังเที่ยง/,
	isPM(input) {
		return input === "หลังเที่ยง";
	},
	meridiem(hour, minute, isLower) {
		if (hour < 12) return "ก่อนเที่ยง";
		else return "หลังเที่ยง";
	},
	calendar: {
		sameDay: "[วันนี้ เวลา] LT",
		nextDay: "[พรุ่งนี้ เวลา] LT",
		nextWeek: "dddd[หน้า เวลา] LT",
		lastDay: "[เมื่อวานนี้ เวลา] LT",
		lastWeek: "[วัน]dddd[ที่แล้ว เวลา] LT",
		sameElse: "L"
	},
	relativeTime: {
		future: "อีก %s",
		past: "%sที่แล้ว",
		s: "ไม่กี่วินาที",
		ss: "%d วินาที",
		m: "1 นาที",
		mm: "%d นาที",
		h: "1 ชั่วโมง",
		hh: "%d ชั่วโมง",
		d: "1 วัน",
		dd: "%d วัน",
		M: "1 เดือน",
		MM: "%d เดือน",
		y: "1 ปี",
		yy: "%d ปี"
	},
	preparse(str, format) {
		const _format = thBeLocale.longDateFormat[format] ? thBeLocale.longDateFormat[format] : format;
		if (_format.indexOf("YYYY", _format.length - 4) !== -1) return str.substr(0, str.length - 4) + (parseInt(str.substr(str.length - 4), 10) - 543);
		return str;
	},
	getFullYear(date, isUTC = false) {
		return 543 + (isUTC ? date.getUTCFullYear() : date.getFullYear());
	}
};
//! moment.js locale configuration
//! locale : Turkish [tr]
//! authors : Erhan Gundogan : https://github.com/erhangundogan,
//!           Burak Yiğit Kaya: https://github.com/BYK
"Ocak_Şubat_Mart_Nisan_Mayıs_Haziran_Temmuz_Ağustos_Eylül_Ekim_Kasım_Aralık".split("_"), "Oca_Şub_Mar_Nis_May_Haz_Tem_Ağu_Eyl_Eki_Kas_Ara".split("_"), "Pazar_Pazartesi_Salı_Çarşamba_Perşembe_Cuma_Cumartesi".split("_"), "Paz_Pts_Sal_Çar_Per_Cum_Cts".split("_"), "Pz_Pt_Sa_Ça_Pe_Cu_Ct".split("_");
//! moment.js locale configuration
//! locale : Ukrainian [uk]
//! author : zemlanin : https://github.com/zemlanin
//! Author : Menelion Elensúle : https://github.com/Oire
"січня_лютого_березня_квітня_травня_червня_липня_серпня_вересня_жовтня_листопада_грудня".split("_"), "січень_лютий_березень_квітень_травень_червень_липень_серпень_вересень_жовтень_листопад_грудень".split("_"), "січ_лют_бер_квіт_трав_черв_лип_серп_вер_жовт_лист_груд".split("_"), "нд_пн_вт_ср_чт_пт_сб".split("_"), "нд_пн_вт_ср_чт_пт_сб".split("_");
//! moment.js locale configuration
//! locale : Việt Nam [vi]
//! author : Chris Gedrim : https://github.com/chrisgedrim
"tháng 1_tháng 2_tháng 3_tháng 4_tháng 5_tháng 6_tháng 7_tháng 8_tháng 9_tháng 10_tháng 11_tháng 12".split("_"), "Th01_Th02_Th03_Th04_Th05_Th06_Th07_Th08_Th09_Th10_Th11_Th12".split("_"), "chủ nhật_thứ hai_thứ ba_thứ tư_thứ năm_thứ sáu_thứ bảy".split("_"), "CN_T2_T3_T4_T5_T6_T7".split("_"), "CN_T2_T3_T4_T5_T6_T7".split("_");
//! moment.js locale configuration
//! locale : Chinese (China) [zh-cn]
//! author : suupic : https://github.com/suupic
//! author : Zeno Zeng : https://github.com/zenozeng
"一月_二月_三月_四月_五月_六月_七月_八月_九月_十月_十一月_十二月".split("_"), "1月_2月_3月_4月_5月_6月_7月_8月_9月_10月_11月_12月".split("_"), "星期日_星期一_星期二_星期三_星期四_星期五_星期六".split("_"), "周日_周一_周二_周三_周四_周五_周六".split("_"), "日_一_二_三_四_五_六".split("_");
//! moment.js locale configuration
//! locale : Persian [fa]
//! author : Meysam Bahadori: https://github.com/MeysamBahadori
"یکشنبه_دوشنبه_سه شنبه_چهارشنبه_پنج شنبه_جمعه_شنبه".split("_"), "یکشنبه_دو‌شنبه_سه‌شنبه_چهار‌شنبه_پنج‌شنبه_جمعه_شنبه".split("_"), "ی_د_س_چ_پ_ج_ش".split("_");
//#endregion
//#region node_modules/ngx-bootstrap/mini-ngrx/fesm2022/ngx-bootstrap-mini-ngrx.mjs
var MiniState = class extends BehaviorSubject {
	constructor(_initialState, actionsDispatcher$, reducer) {
		super(_initialState);
		actionsDispatcher$.pipe(observeOn(queueScheduler)).pipe(scan((state, action) => {
			if (!action) return state;
			return reducer(state, action);
		}, _initialState)).subscribe((value) => this.next(value));
	}
};
/**
* @copyright ngrx
*/
var MiniStore = class MiniStore extends Observable {
	constructor(_dispatcher, _reducer, state$) {
		super();
		this._dispatcher = _dispatcher;
		this._reducer = _reducer;
		this.source = state$;
	}
	select(pathOrMapFn) {
		return (this.source?.pipe(map(pathOrMapFn)) || new Observable().pipe(map(pathOrMapFn))).pipe(distinctUntilChanged());
	}
	lift(operator) {
		const store = new MiniStore(this._dispatcher, this._reducer, this);
		store.operator = operator;
		return store;
	}
	dispatch(action) {
		this._dispatcher.next(action);
	}
	next(action) {
		this._dispatcher.next(action);
	}
	error(err) {
		this._dispatcher.error(err);
	}
	complete() {}
};
//#endregion
//#region node_modules/ngx-bootstrap/timepicker/fesm2022/ngx-bootstrap-timepicker.mjs
function TimepickerComponent_Conditional_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0\xA0\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td")(1, "a", 1);
		ɵɵdomListener("click", function TimepickerComponent_Conditional_7_Template_a_click_1_listener() {
			ɵɵrestoreView(_r1);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeMinutes(ctx_r1.minuteStep()));
		});
		ɵɵdomElement(2, "span", 2);
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵclassProp("disabled", !ctx_r1.canIncrementMinutes || !ctx_r1.isEditable);
	}
}
function TimepickerComponent_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td")(1, "a", 1);
		ɵɵdomListener("click", function TimepickerComponent_Conditional_9_Template_a_click_1_listener() {
			ɵɵrestoreView(_r3);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeSeconds(ctx_r1.secondsStep()));
		});
		ɵɵdomElement(2, "span", 2);
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵclassProp("disabled", !ctx_r1.canIncrementSeconds || !ctx_r1.isEditable);
	}
}
function TimepickerComponent_Conditional_10_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0\xA0\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_11_Template(rf, ctx) {
	if (rf & 1) ɵɵdomElement(0, "td");
}
function TimepickerComponent_Conditional_15_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0:\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_16_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td", 3)(1, "input", 4);
		ɵɵdomListener("wheel", function TimepickerComponent_Conditional_16_Template_input_wheel_1_listener($event) {
			ɵɵrestoreView(_r4);
			const ctx_r1 = ɵɵnextContext();
			ctx_r1.prevDef($event);
			return ɵɵresetView(ctx_r1.changeMinutes(ctx_r1.minuteStep() * ctx_r1.wheelSign($event), "wheel"));
		})("keydown.ArrowUp", function TimepickerComponent_Conditional_16_Template_input_keydown_ArrowUp_1_listener() {
			ɵɵrestoreView(_r4);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeMinutes(ctx_r1.minuteStep(), "key"));
		})("keydown.ArrowDown", function TimepickerComponent_Conditional_16_Template_input_keydown_ArrowDown_1_listener() {
			ɵɵrestoreView(_r4);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeMinutes(-ctx_r1.minuteStep(), "key"));
		})("change", function TimepickerComponent_Conditional_16_Template_input_change_1_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext().updateMinutes($event.target));
		});
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵclassProp("has-error", ctx_r1.invalidMinutes);
		ɵɵadvance();
		ɵɵclassProp("is-invalid", ctx_r1.invalidMinutes);
		ɵɵdomProperty("placeholder", ctx_r1.minutesPlaceholder())("readOnly", ctx_r1.readonlyInput())("disabled", ctx_r1.disabled)("value", ctx_r1.minutes);
		ɵɵattribute("aria-label", ctx_r1.labelMinutes);
	}
}
function TimepickerComponent_Conditional_17_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0:\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_18_Template(rf, ctx) {
	if (rf & 1) {
		const _r5 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td", 3)(1, "input", 4);
		ɵɵdomListener("wheel", function TimepickerComponent_Conditional_18_Template_input_wheel_1_listener($event) {
			ɵɵrestoreView(_r5);
			const ctx_r1 = ɵɵnextContext();
			ctx_r1.prevDef($event);
			return ɵɵresetView(ctx_r1.changeSeconds(ctx_r1.secondsStep() * ctx_r1.wheelSign($event), "wheel"));
		})("keydown.ArrowUp", function TimepickerComponent_Conditional_18_Template_input_keydown_ArrowUp_1_listener() {
			ɵɵrestoreView(_r5);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeSeconds(ctx_r1.secondsStep(), "key"));
		})("keydown.ArrowDown", function TimepickerComponent_Conditional_18_Template_input_keydown_ArrowDown_1_listener() {
			ɵɵrestoreView(_r5);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeSeconds(-ctx_r1.secondsStep(), "key"));
		})("change", function TimepickerComponent_Conditional_18_Template_input_change_1_listener($event) {
			ɵɵrestoreView(_r5);
			return ɵɵresetView(ɵɵnextContext().updateSeconds($event.target));
		});
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵclassProp("has-error", ctx_r1.invalidSeconds);
		ɵɵadvance();
		ɵɵclassProp("is-invalid", ctx_r1.invalidSeconds);
		ɵɵdomProperty("placeholder", ctx_r1.secondsPlaceholder())("readOnly", ctx_r1.readonlyInput())("disabled", ctx_r1.disabled)("value", ctx_r1.seconds);
		ɵɵattribute("aria-label", ctx_r1.labelSeconds);
	}
}
function TimepickerComponent_Conditional_19_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0\xA0\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_20_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td")(1, "button", 7);
		ɵɵdomListener("click", function TimepickerComponent_Conditional_20_Template_button_click_1_listener() {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext().toggleMeridian());
		});
		ɵɵtext(2);
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵclassProp("disabled", !ctx_r1.isEditable || !ctx_r1.canToggleMeridian);
		ɵɵdomProperty("disabled", !ctx_r1.isEditable || !ctx_r1.canToggleMeridian);
		ɵɵadvance();
		ɵɵtextInterpolate1("", ctx_r1.meridian, " ");
	}
}
function TimepickerComponent_Conditional_25_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0\xA0\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_26_Template(rf, ctx) {
	if (rf & 1) {
		const _r7 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td")(1, "a", 1);
		ɵɵdomListener("click", function TimepickerComponent_Conditional_26_Template_a_click_1_listener() {
			ɵɵrestoreView(_r7);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeMinutes(-ctx_r1.minuteStep()));
		});
		ɵɵdomElement(2, "span", 6);
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵclassProp("disabled", !ctx_r1.canDecrementMinutes || !ctx_r1.isEditable);
	}
}
function TimepickerComponent_Conditional_27_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_28_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "td")(1, "a", 1);
		ɵɵdomListener("click", function TimepickerComponent_Conditional_28_Template_a_click_1_listener() {
			ɵɵrestoreView(_r8);
			const ctx_r1 = ɵɵnextContext();
			return ɵɵresetView(ctx_r1.changeSeconds(-ctx_r1.secondsStep()));
		});
		ɵɵdomElement(2, "span", 6);
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵclassProp("disabled", !ctx_r1.canDecrementSeconds || !ctx_r1.isEditable);
	}
}
function TimepickerComponent_Conditional_29_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵdomElementStart(0, "td");
		ɵɵtext(1, "\xA0\xA0\xA0");
		ɵɵdomElementEnd();
	}
}
function TimepickerComponent_Conditional_30_Template(rf, ctx) {
	if (rf & 1) ɵɵdomElement(0, "td");
}
var TimepickerActions = class TimepickerActions {
	static {
		this.WRITE_VALUE = "[timepicker] write value from ng model";
	}
	static {
		this.CHANGE_HOURS = "[timepicker] change hours";
	}
	static {
		this.CHANGE_MINUTES = "[timepicker] change minutes";
	}
	static {
		this.CHANGE_SECONDS = "[timepicker] change seconds";
	}
	static {
		this.SET_TIME_UNIT = "[timepicker] set time unit";
	}
	static {
		this.UPDATE_CONTROLS = "[timepicker] update controls";
	}
	writeValue(value) {
		return {
			type: TimepickerActions.WRITE_VALUE,
			payload: value
		};
	}
	changeHours(event) {
		return {
			type: TimepickerActions.CHANGE_HOURS,
			payload: event
		};
	}
	changeMinutes(event) {
		return {
			type: TimepickerActions.CHANGE_MINUTES,
			payload: event
		};
	}
	changeSeconds(event) {
		return {
			type: TimepickerActions.CHANGE_SECONDS,
			payload: event
		};
	}
	setTime(value) {
		return {
			type: TimepickerActions.SET_TIME_UNIT,
			payload: value
		};
	}
	updateControls(value) {
		return {
			type: TimepickerActions.UPDATE_CONTROLS,
			payload: value
		};
	}
	static {
		this.ɵfac = function TimepickerActions_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimepickerActions)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimepickerActions,
			factory: TimepickerActions.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimepickerActions, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], null, null);
})();
var dex = 10;
var hoursPerDay = 24;
var hoursPerDayHalf = 12;
var minutesPerHour = 60;
var secondsPerMinute = 60;
function isValidDate(value) {
	if (!value) return false;
	if (value instanceof Date && isNaN(value.getHours())) return false;
	if (typeof value === "string") return isValidDate(new Date(value));
	return true;
}
function isValidLimit(controls, newDate) {
	if (controls.min && newDate < controls.min) return false;
	if (controls.max && newDate > controls.max) return false;
	return true;
}
function toNumber(value) {
	if (typeof value === "undefined") return NaN;
	if (typeof value === "number") return value;
	return parseInt(value, dex);
}
function parseHours(value, isPM = false) {
	const hour = toNumber(value);
	if (isNaN(hour) || hour < 0 || hour > (isPM ? hoursPerDayHalf : hoursPerDay)) return NaN;
	return hour;
}
function parseMinutes(value) {
	const minute = toNumber(value);
	if (isNaN(minute) || minute < 0 || minute > minutesPerHour) return NaN;
	return minute;
}
function parseSeconds(value) {
	const seconds = toNumber(value);
	if (isNaN(seconds) || seconds < 0 || seconds > secondsPerMinute) return NaN;
	return seconds;
}
function parseTime(value) {
	if (typeof value === "string") return new Date(value);
	return value;
}
function changeTime(value, diff) {
	if (!value) return changeTime(createDate(/* @__PURE__ */ new Date(), 0, 0, 0), diff);
	if (!diff) return value;
	let hour = value.getHours();
	let minutes = value.getMinutes();
	let seconds = value.getSeconds();
	if (diff.hour) hour = hour + toNumber(diff.hour);
	if (diff.minute) minutes = minutes + toNumber(diff.minute);
	if (diff.seconds) seconds = seconds + toNumber(diff.seconds);
	return createDate(value, hour, minutes, seconds);
}
function setTime(value, opts) {
	let hour = parseHours(opts.hour);
	const minute = parseMinutes(opts.minute);
	const seconds = parseSeconds(opts.seconds) || 0;
	if (opts.isPM && hour !== 12) hour += hoursPerDayHalf;
	if (!value) {
		if (!isNaN(hour) && !isNaN(minute)) return createDate(/* @__PURE__ */ new Date(), hour, minute, seconds);
		return value;
	}
	if (isNaN(hour) || isNaN(minute)) return value;
	return createDate(value, hour, minute, seconds);
}
function createDate(value, hours, minutes, seconds) {
	const newValue = new Date(value.getFullYear(), value.getMonth(), value.getDate(), hours, minutes, seconds, value.getMilliseconds());
	newValue.setFullYear(value.getFullYear());
	newValue.setMonth(value.getMonth());
	newValue.setDate(value.getDate());
	return newValue;
}
function padNumber(value) {
	const _value = value.toString();
	if (_value.length > 1) return _value;
	return `0${_value}`;
}
function isHourInputValid(hours, isPM) {
	return !isNaN(parseHours(hours, isPM));
}
function isMinuteInputValid(minutes) {
	return !isNaN(parseMinutes(minutes));
}
function isSecondInputValid(seconds) {
	return !isNaN(parseSeconds(seconds));
}
function isInputLimitValid(diff, max, min) {
	const newDate = setTime(/* @__PURE__ */ new Date(), diff);
	if (!newDate) return false;
	if (max && newDate > max) return false;
	if (min && newDate < min) return false;
	return true;
}
function isOneOfDatesEmpty(hours, minutes, seconds) {
	return hours.length === 0 || minutes.length === 0 || seconds.length === 0;
}
function isInputValid(hours, minutes = "0", seconds = "0", isPM) {
	return isHourInputValid(hours, isPM) && isMinuteInputValid(minutes) && isSecondInputValid(seconds);
}
function canChangeValue(state, event) {
	if (state.readonlyInput || state.disabled) return false;
	if (event) {
		if (event.source === "wheel" && !state.mousewheel) return false;
		if (event.source === "key" && !state.arrowkeys) return false;
	}
	return true;
}
function canChangeHours(event, controls) {
	if (!event.step) return false;
	if (event.step > 0 && !controls.canIncrementHours) return false;
	if (event.step < 0 && !controls.canDecrementHours) return false;
	return true;
}
function canChangeMinutes(event, controls) {
	if (!event.step) return false;
	if (event.step > 0 && !controls.canIncrementMinutes) return false;
	if (event.step < 0 && !controls.canDecrementMinutes) return false;
	return true;
}
function canChangeSeconds(event, controls) {
	if (!event.step) return false;
	if (event.step > 0 && !controls.canIncrementSeconds) return false;
	if (event.step < 0 && !controls.canDecrementSeconds) return false;
	return true;
}
function getControlsValue(state) {
	const { hourStep, minuteStep, secondsStep, readonlyInput, disabled, mousewheel, arrowkeys, showSpinners, showMeridian, showSeconds, meridians, min, max } = state;
	return {
		hourStep,
		minuteStep,
		secondsStep,
		readonlyInput,
		disabled,
		mousewheel,
		arrowkeys,
		showSpinners,
		showMeridian,
		showSeconds,
		meridians,
		min,
		max
	};
}
function timepickerControls(value, state) {
	const hoursPerDay = 24;
	const hoursPerDayHalf = 12;
	const { min, max, hourStep, minuteStep, secondsStep, showSeconds } = state;
	const res = {
		canIncrementHours: true,
		canIncrementMinutes: true,
		canIncrementSeconds: true,
		canDecrementHours: true,
		canDecrementMinutes: true,
		canDecrementSeconds: true,
		canToggleMeridian: true
	};
	if (!value) return res;
	if (max) {
		res.canIncrementHours = max > changeTime(value, { hour: hourStep }) && value.getHours() + hourStep < hoursPerDay;
		if (!res.canIncrementHours) {
			const _newMinutes = changeTime(value, { minute: minuteStep });
			res.canIncrementMinutes = showSeconds ? max > _newMinutes : max >= _newMinutes;
		}
		if (!res.canIncrementMinutes) res.canIncrementSeconds = max >= changeTime(value, { seconds: secondsStep });
		if (value.getHours() < hoursPerDayHalf) res.canToggleMeridian = changeTime(value, { hour: hoursPerDayHalf }) < max;
	}
	if (min) {
		res.canDecrementHours = min < changeTime(value, { hour: -hourStep });
		if (!res.canDecrementHours) {
			const _newMinutes = changeTime(value, { minute: -minuteStep });
			res.canDecrementMinutes = showSeconds ? min < _newMinutes : min <= _newMinutes;
		}
		if (!res.canDecrementMinutes) res.canDecrementSeconds = min <= changeTime(value, { seconds: -secondsStep });
		if (value.getHours() >= hoursPerDayHalf) res.canToggleMeridian = changeTime(value, { hour: -12 }) > min;
	}
	return res;
}
/** Provides default configuration values for timepicker */
var TimepickerConfig = class TimepickerConfig {
	constructor() {
		/** hours change step */
		this.hourStep = 1;
		/** minutes change step */
		this.minuteStep = 5;
		/** seconds changes step */
		this.secondsStep = 10;
		/** if true works in 12H mode and displays AM/PM. If false works in 24H mode and hides AM/PM */
		this.showMeridian = true;
		/** meridian labels based on locale */
		this.meridians = ["AM", "PM"];
		/** if true hours and minutes fields will be readonly */
		this.readonlyInput = false;
		/** if true hours and minutes fields will be disabled */
		this.disabled = false;
		/** if true emptyTime is not marked as invalid */
		this.allowEmptyTime = false;
		/** if true scroll inside hours and minutes inputs will change time */
		this.mousewheel = true;
		/** if true the values of hours and minutes can be changed using the up/down arrow keys on the keyboard */
		this.arrowkeys = true;
		/** if true spinner arrows above and below the inputs will be shown */
		this.showSpinners = true;
		/** show seconds in timepicker */
		this.showSeconds = false;
		/** show minutes in timepicker */
		this.showMinutes = true;
		/** placeholder for hours field in timepicker */
		this.hoursPlaceholder = "HH";
		/** placeholder for minutes field in timepicker */
		this.minutesPlaceholder = "MM";
		/** placeholder for seconds field in timepicker */
		this.secondsPlaceholder = "SS";
		/** hours aria label */
		this.ariaLabelHours = "hours";
		/** minutes aria label */
		this.ariaLabelMinutes = "minutes";
		/** seconds aria label */
		this.ariaLabelSeconds = "seconds";
	}
	static {
		this.ɵfac = function TimepickerConfig_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimepickerConfig)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimepickerConfig,
			factory: TimepickerConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimepickerConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var initialState = {
	value: void 0,
	config: new TimepickerConfig(),
	controls: {
		canIncrementHours: true,
		canIncrementMinutes: true,
		canIncrementSeconds: true,
		canDecrementHours: true,
		canDecrementMinutes: true,
		canDecrementSeconds: true,
		canToggleMeridian: true
	}
};
function timepickerReducer(state = initialState, action) {
	switch (action.type) {
		case TimepickerActions.WRITE_VALUE: return Object.assign({}, state, { value: action.payload });
		case TimepickerActions.CHANGE_HOURS: {
			if (!canChangeValue(state.config, action.payload) || !canChangeHours(action.payload, state.controls)) return state;
			const _newTime = changeTime(state.value, { hour: action.payload.step });
			if ((state.config.max || state.config.min) && !isValidLimit(state.config, _newTime)) return state;
			return Object.assign({}, state, { value: _newTime });
		}
		case TimepickerActions.CHANGE_MINUTES: {
			if (!canChangeValue(state.config, action.payload) || !canChangeMinutes(action.payload, state.controls)) return state;
			const _newTime = changeTime(state.value, { minute: action.payload.step });
			if ((state.config.max || state.config.min) && !isValidLimit(state.config, _newTime)) return state;
			return Object.assign({}, state, { value: _newTime });
		}
		case TimepickerActions.CHANGE_SECONDS: {
			if (!canChangeValue(state.config, action.payload) || !canChangeSeconds(action.payload, state.controls)) return state;
			const _newTime = changeTime(state.value, { seconds: action.payload.step });
			if ((state.config.max || state.config.min) && !isValidLimit(state.config, _newTime)) return state;
			return Object.assign({}, state, { value: _newTime });
		}
		case TimepickerActions.SET_TIME_UNIT: {
			if (!canChangeValue(state.config)) return state;
			const _newTime = setTime(state.value, action.payload);
			return Object.assign({}, state, { value: _newTime });
		}
		case TimepickerActions.UPDATE_CONTROLS: {
			const _newControlsState = timepickerControls(state.value, action.payload);
			const _newState = {
				value: state.value,
				config: action.payload,
				controls: _newControlsState
			};
			if (state.config.showMeridian !== _newState.config.showMeridian) {
				if (state.value) _newState.value = new Date(state.value);
			}
			return Object.assign({}, state, _newState);
		}
		default: return state;
	}
}
var TimepickerStore = class TimepickerStore extends MiniStore {
	constructor() {
		const _dispatcher = new BehaviorSubject({ type: "[mini-ngrx] dispatcher init" });
		const state = new MiniState(initialState, _dispatcher, timepickerReducer);
		super(_dispatcher, timepickerReducer, state);
	}
	static {
		this.ɵfac = function TimepickerStore_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimepickerStore)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TimepickerStore,
			factory: TimepickerStore.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimepickerStore, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], () => [], null);
})();
var TIMEPICKER_CONTROL_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => TimepickerComponent),
	multi: true
};
var TimepickerComponent = class TimepickerComponent {
	getComponentState() {
		return {
			hourStep: this.hourStep(),
			minuteStep: this.minuteStep(),
			secondsStep: this.secondsStep(),
			readonlyInput: this.readonlyInput(),
			disabled: this.disabled,
			mousewheel: this.mousewheel(),
			arrowkeys: this.arrowkeys(),
			showSpinners: this.showSpinners(),
			showMeridian: this.showMeridian(),
			showSeconds: this.showSeconds(),
			meridians: this.meridians(),
			min: this.min(),
			max: this.max()
		};
	}
	constructor(_config, _cd, _store, _timepickerActions) {
		this._config = _config;
		this._cd = _cd;
		this._store = _store;
		this._timepickerActions = _timepickerActions;
		/** hours change step */
		this.hourStep = input(this._config.hourStep, ...ngDevMode ? [{ debugName: "hourStep" }] : []);
		/** minutes change step */
		this.minuteStep = input(this._config.minuteStep, ...ngDevMode ? [{ debugName: "minuteStep" }] : []);
		/** seconds change step */
		this.secondsStep = input(this._config.secondsStep, ...ngDevMode ? [{ debugName: "secondsStep" }] : []);
		/** if true hours and minutes fields will be readonly */
		this.readonlyInput = input(this._config.readonlyInput, ...ngDevMode ? [{ debugName: "readonlyInput" }] : []);
		/** if true hours and minutes fields will be disabled */
		this.disabledInput = input(this._config.disabled, {
			...ngDevMode ? { debugName: "disabledInput" } : {},
			alias: "disabled"
		});
		/** if true scroll inside hours and minutes inputs will change time */
		this.mousewheel = input(this._config.mousewheel, ...ngDevMode ? [{ debugName: "mousewheel" }] : []);
		/** if true the values of hours and minutes can be changed using the up/down arrow keys on the keyboard */
		this.arrowkeys = input(this._config.arrowkeys, ...ngDevMode ? [{ debugName: "arrowkeys" }] : []);
		/** if true spinner arrows above and below the inputs will be shown */
		this.showSpinners = input(this._config.showSpinners, ...ngDevMode ? [{ debugName: "showSpinners" }] : []);
		/** if true meridian button will be shown */
		this.showMeridian = input(this._config.showMeridian, ...ngDevMode ? [{ debugName: "showMeridian" }] : []);
		/** show minutes in timepicker */
		this.showMinutes = input(this._config.showMinutes, ...ngDevMode ? [{ debugName: "showMinutes" }] : []);
		/** show seconds in timepicker */
		this.showSeconds = input(this._config.showSeconds, ...ngDevMode ? [{ debugName: "showSeconds" }] : []);
		/** meridian labels based on locale */
		this.meridians = input(this._config.meridians, ...ngDevMode ? [{ debugName: "meridians" }] : []);
		/** minimum time user can select */
		this.min = input(this._config.min, ...ngDevMode ? [{ debugName: "min" }] : []);
		/** maximum time user can select */
		this.max = input(this._config.max, ...ngDevMode ? [{ debugName: "max" }] : []);
		/** placeholder for hours field in timepicker */
		this.hoursPlaceholder = input(this._config.hoursPlaceholder, ...ngDevMode ? [{ debugName: "hoursPlaceholder" }] : []);
		/** placeholder for minutes field in timepicker */
		this.minutesPlaceholder = input(this._config.minutesPlaceholder, ...ngDevMode ? [{ debugName: "minutesPlaceholder" }] : []);
		/** placeholder for seconds field in timepicker */
		this.secondsPlaceholder = input(this._config.secondsPlaceholder, ...ngDevMode ? [{ debugName: "secondsPlaceholder" }] : []);
		/** emits true if value is a valid date */
		this.isValid = output();
		/** emits value of meridian*/
		this.meridianChange = output();
		this.hours = "";
		this.minutes = "";
		this.seconds = "";
		this.meridian = "";
		this.disabled = false;
		this.invalidHours = false;
		this.invalidMinutes = false;
		this.invalidSeconds = false;
		this.labelHours = "hours";
		this.labelMinutes = "minutes";
		this.labelSeconds = "seconds";
		this.canIncrementHours = true;
		this.canIncrementMinutes = true;
		this.canIncrementSeconds = true;
		this.canDecrementHours = true;
		this.canDecrementMinutes = true;
		this.canDecrementSeconds = true;
		this.canToggleMeridian = true;
		this.onChange = Function.prototype;
		this.onTouched = Function.prototype;
		this.config = _config;
		this.timepickerSub = _store.select((state) => state.value).subscribe((value) => {
			this._renderTime(value);
			this.onChange(value);
			this._store.dispatch(this._timepickerActions.updateControls(getControlsValue(this.getComponentState())));
		});
		_store.select((state) => state.controls).subscribe((controlsState) => {
			const isTimepickerInputValid = isInputValid(this.hours, this.minutes, this.seconds, this.isPM());
			const isValidResult = this.config.allowEmptyTime ? this.isOneOfDatesIsEmpty() || isTimepickerInputValid : isTimepickerInputValid;
			this.isValid.emit(isValidResult);
			Object.assign(this, controlsState);
			_cd.markForCheck();
		});
	}
	/** @deprecated - please use `isEditable` instead */
	get isSpinnersVisible() {
		return this.showSpinners() && !this.readonlyInput();
	}
	get isEditable() {
		return !(this.readonlyInput() || this.disabled);
	}
	resetValidation() {
		this.invalidHours = false;
		this.invalidMinutes = false;
		this.invalidSeconds = false;
	}
	isPM() {
		return this.showMeridian() && this.meridian === this.meridians()[1];
	}
	prevDef($event) {
		$event.preventDefault();
	}
	wheelSign($event) {
		return Math.sign($event.deltaY || 0) * -1;
	}
	ngOnChanges() {
		this._store.dispatch(this._timepickerActions.updateControls(getControlsValue(this.getComponentState())));
	}
	changeHours(step, source = "") {
		this.resetValidation();
		this._store.dispatch(this._timepickerActions.changeHours({
			step,
			source
		}));
	}
	changeMinutes(step, source = "") {
		this.resetValidation();
		this._store.dispatch(this._timepickerActions.changeMinutes({
			step,
			source
		}));
	}
	changeSeconds(step, source = "") {
		this.resetValidation();
		this._store.dispatch(this._timepickerActions.changeSeconds({
			step,
			source
		}));
	}
	updateHours(target) {
		this.resetValidation();
		this.hours = target.value;
		const isTimepickerInputValid = isHourInputValid(this.hours, this.isPM()) && this.isValidLimit();
		if (!(this.config.allowEmptyTime ? this.isOneOfDatesIsEmpty() || isTimepickerInputValid : isTimepickerInputValid)) {
			this.invalidHours = true;
			this.isValid.emit(false);
			this.onChange(null);
			return;
		}
		this._updateTime();
	}
	updateMinutes(target) {
		this.resetValidation();
		this.minutes = target.value;
		const isTimepickerInputValid = isMinuteInputValid(this.minutes) && this.isValidLimit();
		if (!(this.config.allowEmptyTime ? this.isOneOfDatesIsEmpty() || isTimepickerInputValid : isTimepickerInputValid)) {
			this.invalidMinutes = true;
			this.isValid.emit(false);
			this.onChange(null);
			return;
		}
		this._updateTime();
	}
	updateSeconds(target) {
		this.resetValidation();
		this.seconds = target.value;
		const isTimepickerInputValid = isSecondInputValid(this.seconds) && this.isValidLimit();
		if (!(this.config.allowEmptyTime ? this.isOneOfDatesIsEmpty() || isTimepickerInputValid : isTimepickerInputValid)) {
			this.invalidSeconds = true;
			this.isValid.emit(false);
			this.onChange(null);
			return;
		}
		this._updateTime();
	}
	isValidLimit() {
		return isInputLimitValid({
			hour: this.hours,
			minute: this.minutes,
			seconds: this.seconds,
			isPM: this.isPM()
		}, this.max(), this.min());
	}
	isOneOfDatesIsEmpty() {
		return isOneOfDatesEmpty(this.hours, this.minutes, this.seconds);
	}
	_updateTime() {
		const _seconds = this.showSeconds() ? this.seconds : void 0;
		const _minutes = this.showMinutes() ? this.minutes : void 0;
		const isTimepickerInputValid = isInputValid(this.hours, _minutes, _seconds, this.isPM());
		if (!(this.config.allowEmptyTime ? this.isOneOfDatesIsEmpty() || isTimepickerInputValid : isTimepickerInputValid)) {
			this.isValid.emit(false);
			this.onChange(null);
			return;
		}
		this._store.dispatch(this._timepickerActions.setTime({
			hour: this.hours,
			minute: this.minutes,
			seconds: this.seconds,
			isPM: this.isPM()
		}));
	}
	toggleMeridian() {
		if (!this.showMeridian() || !this.isEditable) return;
		this._store.dispatch(this._timepickerActions.changeHours({
			step: 12,
			source: ""
		}));
	}
	/**
	* Write a new value to the element.
	*/
	writeValue(obj) {
		if (isValidDate(obj)) {
			this.resetValidation();
			this._store.dispatch(this._timepickerActions.writeValue(parseTime(obj)));
		} else if (obj == null) this._store.dispatch(this._timepickerActions.writeValue());
	}
	/**
	* Set the function to be called when the control receives a change event.
	*/
	registerOnChange(fn) {
		this.onChange = fn;
	}
	/**
	* Set the function to be called when the control receives a touch event.
	*/
	registerOnTouched(fn) {
		this.onTouched = fn;
	}
	/**
	* This function is called when the control status changes to or from "disabled".
	* Depending on the value, it will enable or disable the appropriate DOM element.
	*
	* @param isDisabled
	*/
	setDisabledState(isDisabled) {
		this.disabled = isDisabled;
		this._cd.markForCheck();
	}
	ngOnDestroy() {
		this.timepickerSub?.unsubscribe();
	}
	_renderTime(value) {
		if (!value || !isValidDate(value)) {
			this.hours = "";
			this.minutes = "";
			this.seconds = "";
			this.meridian = this.meridians()[0];
			this.meridianChange.emit(this.meridian);
			return;
		}
		const _value = parseTime(value);
		if (!_value) return;
		const _hoursPerDayHalf = 12;
		let _hours = _value.getHours();
		if (this.showMeridian()) {
			this.meridian = this.meridians()[_hours >= _hoursPerDayHalf ? 1 : 0];
			this.meridianChange.emit(this.meridian);
			_hours = _hours % _hoursPerDayHalf;
			if (_hours === 0) _hours = _hoursPerDayHalf;
		}
		this.hours = padNumber(_hours);
		this.minutes = padNumber(_value.getMinutes());
		this.seconds = padNumber(_value.getUTCSeconds());
	}
	static {
		this.ɵfac = function TimepickerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimepickerComponent)(ɵɵdirectiveInject(TimepickerConfig), ɵɵdirectiveInject(ChangeDetectorRef), ɵɵdirectiveInject(TimepickerStore), ɵɵdirectiveInject(TimepickerActions));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: TimepickerComponent,
			selectors: [["timepicker"]],
			inputs: {
				hourStep: [1, "hourStep"],
				minuteStep: [1, "minuteStep"],
				secondsStep: [1, "secondsStep"],
				readonlyInput: [1, "readonlyInput"],
				disabledInput: [
					1,
					"disabled",
					"disabledInput"
				],
				mousewheel: [1, "mousewheel"],
				arrowkeys: [1, "arrowkeys"],
				showSpinners: [1, "showSpinners"],
				showMeridian: [1, "showMeridian"],
				showMinutes: [1, "showMinutes"],
				showSeconds: [1, "showSeconds"],
				meridians: [1, "meridians"],
				min: [1, "min"],
				max: [1, "max"],
				hoursPlaceholder: [1, "hoursPlaceholder"],
				minutesPlaceholder: [1, "minutesPlaceholder"],
				secondsPlaceholder: [1, "secondsPlaceholder"]
			},
			outputs: {
				isValid: "isValid",
				meridianChange: "meridianChange"
			},
			features: [ɵɵProvidersFeature([
				TIMEPICKER_CONTROL_VALUE_ACCESSOR,
				TimepickerStore,
				TimepickerActions
			]), ɵɵNgOnChangesFeature],
			decls: 31,
			vars: 33,
			consts: [
				[
					1,
					"text-center",
					3,
					"hidden"
				],
				[
					"href",
					"javascript:void(0);",
					1,
					"btn",
					"btn-link",
					3,
					"click"
				],
				[
					1,
					"bs-chevron",
					"bs-chevron-up"
				],
				[
					1,
					"form-group",
					"mb-3"
				],
				[
					"type",
					"text",
					"maxlength",
					"2",
					1,
					"form-control",
					"text-center",
					"bs-timepicker-field",
					3,
					"wheel",
					"keydown.ArrowUp",
					"keydown.ArrowDown",
					"change",
					"placeholder",
					"readonly",
					"disabled",
					"value"
				],
				[
					1,
					"form-group",
					"mb-3",
					3,
					"has-error"
				],
				[
					1,
					"bs-chevron",
					"bs-chevron-down"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-default",
					"text-center",
					3,
					"click",
					"disabled"
				]
			],
			template: function TimepickerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdomElementStart(0, "table")(1, "tbody")(2, "tr", 0)(3, "td")(4, "a", 1);
					ɵɵdomListener("click", function TimepickerComponent_Template_a_click_4_listener() {
						return ctx.changeHours(ctx.hourStep());
					});
					ɵɵdomElement(5, "span", 2);
					ɵɵdomElementEnd()();
					ɵɵconditionalCreate(6, TimepickerComponent_Conditional_6_Template, 2, 0, "td");
					ɵɵconditionalCreate(7, TimepickerComponent_Conditional_7_Template, 3, 2, "td");
					ɵɵconditionalCreate(8, TimepickerComponent_Conditional_8_Template, 2, 0, "td");
					ɵɵconditionalCreate(9, TimepickerComponent_Conditional_9_Template, 3, 2, "td");
					ɵɵconditionalCreate(10, TimepickerComponent_Conditional_10_Template, 2, 0, "td");
					ɵɵconditionalCreate(11, TimepickerComponent_Conditional_11_Template, 1, 0, "td");
					ɵɵdomElementEnd();
					ɵɵdomElementStart(12, "tr")(13, "td", 3)(14, "input", 4);
					ɵɵdomListener("wheel", function TimepickerComponent_Template_input_wheel_14_listener($event) {
						ctx.prevDef($event);
						return ctx.changeHours(ctx.hourStep() * ctx.wheelSign($event), "wheel");
					})("keydown.ArrowUp", function TimepickerComponent_Template_input_keydown_ArrowUp_14_listener() {
						return ctx.changeHours(ctx.hourStep(), "key");
					})("keydown.ArrowDown", function TimepickerComponent_Template_input_keydown_ArrowDown_14_listener() {
						return ctx.changeHours(-ctx.hourStep(), "key");
					})("change", function TimepickerComponent_Template_input_change_14_listener($event) {
						return ctx.updateHours($event.target);
					});
					ɵɵdomElementEnd()();
					ɵɵconditionalCreate(15, TimepickerComponent_Conditional_15_Template, 2, 0, "td");
					ɵɵconditionalCreate(16, TimepickerComponent_Conditional_16_Template, 2, 9, "td", 5);
					ɵɵconditionalCreate(17, TimepickerComponent_Conditional_17_Template, 2, 0, "td");
					ɵɵconditionalCreate(18, TimepickerComponent_Conditional_18_Template, 2, 9, "td", 5);
					ɵɵconditionalCreate(19, TimepickerComponent_Conditional_19_Template, 2, 0, "td");
					ɵɵconditionalCreate(20, TimepickerComponent_Conditional_20_Template, 3, 4, "td");
					ɵɵdomElementEnd();
					ɵɵdomElementStart(21, "tr", 0)(22, "td")(23, "a", 1);
					ɵɵdomListener("click", function TimepickerComponent_Template_a_click_23_listener() {
						return ctx.changeHours(-ctx.hourStep());
					});
					ɵɵdomElement(24, "span", 6);
					ɵɵdomElementEnd()();
					ɵɵconditionalCreate(25, TimepickerComponent_Conditional_25_Template, 2, 0, "td");
					ɵɵconditionalCreate(26, TimepickerComponent_Conditional_26_Template, 3, 2, "td");
					ɵɵconditionalCreate(27, TimepickerComponent_Conditional_27_Template, 2, 0, "td");
					ɵɵconditionalCreate(28, TimepickerComponent_Conditional_28_Template, 3, 2, "td");
					ɵɵconditionalCreate(29, TimepickerComponent_Conditional_29_Template, 2, 0, "td");
					ɵɵconditionalCreate(30, TimepickerComponent_Conditional_30_Template, 1, 0, "td");
					ɵɵdomElementEnd()()();
				}
				if (rf & 2) {
					ɵɵadvance(2);
					ɵɵdomProperty("hidden", !ctx.showSpinners());
					ɵɵadvance(2);
					ɵɵclassProp("disabled", !ctx.canIncrementHours || !ctx.isEditable);
					ɵɵadvance(2);
					ɵɵconditional(ctx.showMinutes() ? 6 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMinutes() ? 7 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showSeconds() ? 8 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showSeconds() ? 9 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMeridian() ? 10 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMeridian() ? 11 : -1);
					ɵɵadvance(2);
					ɵɵclassProp("has-error", ctx.invalidHours);
					ɵɵadvance();
					ɵɵclassProp("is-invalid", ctx.invalidHours);
					ɵɵdomProperty("placeholder", ctx.hoursPlaceholder())("readOnly", ctx.readonlyInput())("disabled", ctx.disabled)("value", ctx.hours);
					ɵɵattribute("aria-label", ctx.labelHours);
					ɵɵadvance();
					ɵɵconditional(ctx.showMinutes() ? 15 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMinutes() ? 16 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showSeconds() ? 17 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showSeconds() ? 18 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMeridian() ? 19 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMeridian() ? 20 : -1);
					ɵɵadvance();
					ɵɵdomProperty("hidden", !ctx.showSpinners());
					ɵɵadvance(2);
					ɵɵclassProp("disabled", !ctx.canDecrementHours || !ctx.isEditable);
					ɵɵadvance(2);
					ɵɵconditional(ctx.showMinutes() ? 25 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMinutes() ? 26 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showSeconds() ? 27 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showSeconds() ? 28 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMeridian() ? 29 : -1);
					ɵɵadvance();
					ɵɵconditional(ctx.showMeridian() ? 30 : -1);
				}
			},
			styles: [".bs-chevron{border-style:solid;display:block;width:9px;height:9px;position:relative;border-width:3px 0px 0 3px}.bs-chevron-up{-webkit-transform:rotate(45deg);transform:rotate(45deg);top:2px}.bs-chevron-down{-webkit-transform:rotate(-135deg);transform:rotate(-135deg);top:-2px}.bs-timepicker-field{width:65px;padding:.375rem .55rem}\n"],
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimepickerComponent, [{
		type: Component,
		args: [{
			selector: "timepicker",
			changeDetection: ChangeDetectionStrategy.OnPush,
			providers: [
				TIMEPICKER_CONTROL_VALUE_ACCESSOR,
				TimepickerStore,
				TimepickerActions
			],
			encapsulation: ViewEncapsulation.None,
			standalone: true,
			imports: [],
			template: "<table>\n  <tbody>\n  <tr class=\"text-center\" [hidden]=\"!showSpinners()\">\n    <!-- increment hours button-->\n    <td>\n      <a class=\"btn btn-link\" [class.disabled]=\"!canIncrementHours || !isEditable\"\n         (click)=\"changeHours(hourStep())\"\n         href=\"javascript:void(0);\"\n      ><span class=\"bs-chevron bs-chevron-up\"></span></a>\n    </td>\n    <!-- divider -->\n    @if (showMinutes()) {\n      <td>&nbsp;&nbsp;&nbsp;</td>\n    }\n    <!-- increment minutes button -->\n    @if (showMinutes()) {\n      <td>\n        <a class=\"btn btn-link\" [class.disabled]=\"!canIncrementMinutes || !isEditable\"\n           (click)=\"changeMinutes(minuteStep())\"\n           href=\"javascript:void(0);\"\n        ><span class=\"bs-chevron bs-chevron-up\"></span></a>\n      </td>\n    }\n    <!-- divider -->\n    @if (showSeconds()) {\n      <td>&nbsp;</td>\n    }\n    <!-- increment seconds button -->\n    @if (showSeconds()) {\n      <td>\n        <a class=\"btn btn-link\" [class.disabled]=\"!canIncrementSeconds || !isEditable\"\n           (click)=\"changeSeconds(secondsStep())\"\n           href=\"javascript:void(0);\"\n        >\n          <span class=\"bs-chevron bs-chevron-up\"></span>\n        </a>\n      </td>\n    }\n    <!-- space between -->\n    @if (showMeridian()) {\n      <td>&nbsp;&nbsp;&nbsp;</td>\n    }\n    <!-- meridian placeholder-->\n    @if (showMeridian()) {\n      <td></td>\n    }\n  </tr>\n  <tr>\n    <!-- hours -->\n    <td class=\"form-group mb-3\" [class.has-error]=\"invalidHours\">\n      <input type=\"text\" [class.is-invalid]=\"invalidHours\"\n             class=\"form-control text-center bs-timepicker-field\"\n             [placeholder]=\"hoursPlaceholder()\"\n             maxlength=\"2\"\n             [readonly]=\"readonlyInput()\"\n             [disabled]=\"disabled\"\n             [value]=\"hours\"\n             (wheel)=\"prevDef($event);changeHours(hourStep() * wheelSign($event), 'wheel')\"\n             (keydown.ArrowUp)=\"changeHours(hourStep(), 'key')\"\n             (keydown.ArrowDown)=\"changeHours(-hourStep(), 'key')\"\n             (change)=\"updateHours($event.target)\" [attr.aria-label]=\"labelHours\"></td>\n    <!-- divider -->\n    @if (showMinutes()) {\n      <td>&nbsp;:&nbsp;</td>\n    }\n    <!-- minutes -->\n    @if (showMinutes()) {\n      <td class=\"form-group mb-3\" [class.has-error]=\"invalidMinutes\">\n        <input type=\"text\" [class.is-invalid]=\"invalidMinutes\"\n               class=\"form-control text-center bs-timepicker-field\"\n               [placeholder]=\"minutesPlaceholder()\"\n               maxlength=\"2\"\n               [readonly]=\"readonlyInput()\"\n               [disabled]=\"disabled\"\n               [value]=\"minutes\"\n               (wheel)=\"prevDef($event);changeMinutes(minuteStep() * wheelSign($event), 'wheel')\"\n               (keydown.ArrowUp)=\"changeMinutes(minuteStep(), 'key')\"\n               (keydown.ArrowDown)=\"changeMinutes(-minuteStep(), 'key')\"\n               (change)=\"updateMinutes($event.target)\" [attr.aria-label]=\"labelMinutes\">\n      </td>\n    }\n    <!-- divider -->\n    @if (showSeconds()) {\n      <td>&nbsp;:&nbsp;</td>\n    }\n    <!-- seconds -->\n    @if (showSeconds()) {\n      <td class=\"form-group mb-3\" [class.has-error]=\"invalidSeconds\">\n        <input type=\"text\" [class.is-invalid]=\"invalidSeconds\"\n               class=\"form-control text-center bs-timepicker-field\"\n               [placeholder]=\"secondsPlaceholder()\"\n               maxlength=\"2\"\n               [readonly]=\"readonlyInput()\"\n               [disabled]=\"disabled\"\n               [value]=\"seconds\"\n               (wheel)=\"prevDef($event);changeSeconds(secondsStep() * wheelSign($event), 'wheel')\"\n               (keydown.ArrowUp)=\"changeSeconds(secondsStep(), 'key')\"\n               (keydown.ArrowDown)=\"changeSeconds(-secondsStep(), 'key')\"\n               (change)=\"updateSeconds($event.target)\" [attr.aria-label]=\"labelSeconds\">\n      </td>\n    }\n    <!-- space between -->\n    @if (showMeridian()) {\n      <td>&nbsp;&nbsp;&nbsp;</td>\n    }\n    <!-- meridian -->\n    @if (showMeridian()) {\n      <td>\n        <button type=\"button\" class=\"btn btn-default text-center\"\n                [disabled]=\"!isEditable || !canToggleMeridian\"\n                [class.disabled]=\"!isEditable || !canToggleMeridian\"\n                (click)=\"toggleMeridian()\"\n        >{{ meridian }}\n        </button>\n      </td>\n    }\n  </tr>\n  <tr class=\"text-center\" [hidden]=\"!showSpinners()\">\n    <!-- decrement hours button-->\n    <td>\n      <a class=\"btn btn-link\" [class.disabled]=\"!canDecrementHours || !isEditable\"\n         (click)=\"changeHours(-hourStep())\"\n         href=\"javascript:void(0);\"\n      >\n        <span class=\"bs-chevron bs-chevron-down\"></span>\n      </a>\n    </td>\n    <!-- divider -->\n    @if (showMinutes()) {\n      <td>&nbsp;&nbsp;&nbsp;</td>\n    }\n    <!-- decrement minutes button-->\n    @if (showMinutes()) {\n      <td>\n        <a class=\"btn btn-link\" [class.disabled]=\"!canDecrementMinutes || !isEditable\"\n           (click)=\"changeMinutes(-minuteStep())\"\n           href=\"javascript:void(0);\"\n        >\n          <span class=\"bs-chevron bs-chevron-down\"></span>\n        </a>\n      </td>\n    }\n    <!-- divider -->\n    @if (showSeconds()) {\n      <td>&nbsp;</td>\n    }\n    <!-- decrement seconds button-->\n    @if (showSeconds()) {\n      <td>\n        <a class=\"btn btn-link\" [class.disabled]=\"!canDecrementSeconds || !isEditable\"\n           (click)=\"changeSeconds(-secondsStep())\"\n           href=\"javascript:void(0);\"\n        >\n          <span class=\"bs-chevron bs-chevron-down\"></span>\n        </a>\n      </td>\n    }\n    <!-- space between -->\n    @if (showMeridian()) {\n      <td>&nbsp;&nbsp;&nbsp;</td>\n    }\n    <!-- meridian placeholder-->\n    @if (showMeridian()) {\n      <td></td>\n    }\n  </tr>\n  </tbody>\n</table>\n",
			styles: [".bs-chevron{border-style:solid;display:block;width:9px;height:9px;position:relative;border-width:3px 0px 0 3px}.bs-chevron-up{-webkit-transform:rotate(45deg);transform:rotate(45deg);top:2px}.bs-chevron-down{-webkit-transform:rotate(-135deg);transform:rotate(-135deg);top:-2px}.bs-timepicker-field{width:65px;padding:.375rem .55rem}\n"]
		}]
	}], () => [
		{ type: TimepickerConfig },
		{ type: ChangeDetectorRef },
		{ type: TimepickerStore },
		{ type: TimepickerActions }
	], {
		hourStep: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "hourStep",
				required: false
			}]
		}],
		minuteStep: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "minuteStep",
				required: false
			}]
		}],
		secondsStep: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "secondsStep",
				required: false
			}]
		}],
		readonlyInput: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "readonlyInput",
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
		mousewheel: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "mousewheel",
				required: false
			}]
		}],
		arrowkeys: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "arrowkeys",
				required: false
			}]
		}],
		showSpinners: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "showSpinners",
				required: false
			}]
		}],
		showMeridian: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "showMeridian",
				required: false
			}]
		}],
		showMinutes: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "showMinutes",
				required: false
			}]
		}],
		showSeconds: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "showSeconds",
				required: false
			}]
		}],
		meridians: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "meridians",
				required: false
			}]
		}],
		min: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "min",
				required: false
			}]
		}],
		max: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "max",
				required: false
			}]
		}],
		hoursPlaceholder: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "hoursPlaceholder",
				required: false
			}]
		}],
		minutesPlaceholder: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "minutesPlaceholder",
				required: false
			}]
		}],
		secondsPlaceholder: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "secondsPlaceholder",
				required: false
			}]
		}],
		isValid: [{
			type: Output,
			args: ["isValid"]
		}],
		meridianChange: [{
			type: Output,
			args: ["meridianChange"]
		}]
	});
})();
var TimepickerModule = class TimepickerModule {
	static {
		this.ɵfac = function TimepickerModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TimepickerModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: TimepickerModule,
			imports: [TimepickerComponent],
			exports: [TimepickerComponent]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TimepickerModule, [{
		type: NgModule,
		args: [{
			imports: [TimepickerComponent],
			exports: [TimepickerComponent]
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/ngx-bootstrap/tooltip/fesm2022/ngx-bootstrap-tooltip.mjs
/** Default values provider for tooltip */
var _c0$1 = ["*"];
var TooltipConfig = class TooltipConfig {
	constructor() {
		/** sets disable adaptive position */
		this.adaptivePosition = true;
		/** tooltip placement, supported positions: 'top', 'bottom', 'left', 'right' */
		this.placement = "top";
		/** array of event names which triggers tooltip opening */
		this.triggers = "hover focus";
		/** delay before showing the tooltip */
		this.delay = 0;
	}
	static {
		this.ɵfac = function TooltipConfig_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TooltipConfig)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: TooltipConfig,
			factory: TooltipConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var TooltipContainerComponent = class TooltipContainerComponent {
	get _bsVersions() {
		return getBsVer();
	}
	constructor(config) {}
	ngAfterViewInit() {
		this.classMap = {
			in: false,
			fade: false
		};
		if (this.placement) {
			if (this._bsVersions.isBs5) this.placement = PlacementForBs5[this.placement];
			this.classMap[this.placement] = true;
		}
		this.classMap[`tooltip-${this.placement}`] = true;
		this.classMap["in"] = true;
		if (this.animation) this.classMap["fade"] = true;
		if (this.containerClass) this.classMap[this.containerClass] = true;
	}
	static {
		this.ɵfac = function TooltipContainerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TooltipContainerComponent)(ɵɵdirectiveInject(TooltipConfig));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: TooltipContainerComponent,
			selectors: [["bs-tooltip-container"]],
			hostAttrs: ["role", "tooltip"],
			hostVars: 3,
			hostBindings: function TooltipContainerComponent_HostBindings(rf, ctx) {
				if (rf & 2) {
					ɵɵattribute("id", ctx.id);
					ɵɵclassMap("show tooltip in tooltip-" + ctx.placement + " bs-tooltip-" + ctx.placement + " " + ctx.placement + " " + ctx.containerClass);
				}
			},
			ngContentSelectors: _c0$1,
			decls: 3,
			vars: 0,
			consts: [[
				1,
				"tooltip-arrow",
				"arrow"
			], [1, "tooltip-inner"]],
			template: function TooltipContainerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵprojectionDef();
					ɵɵdomElement(0, "div", 0);
					ɵɵdomElementStart(1, "div", 1);
					ɵɵprojection(2);
					ɵɵdomElementEnd();
				}
			},
			styles: [".tooltip[_nghost-%COMP%]{display:block;pointer-events:none;position:absolute}.tooltip[_nghost-%COMP%]   .tooltip-arrow[_ngcontent-%COMP%]{position:absolute}"]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipContainerComponent, [{
		type: Component,
		args: [{
			selector: "bs-tooltip-container",
			changeDetection: ChangeDetectionStrategy.OnPush,
			host: {
				"[class]": "\"show tooltip in tooltip-\" + placement + \" \" + \"bs-tooltip-\" + placement + \" \" + placement + \" \" + containerClass",
				"[attr.id]": "this.id",
				role: "tooltip"
			},
			template: `
    <div class="tooltip-arrow arrow"></div>
    <div class="tooltip-inner"><ng-content></ng-content></div>
    `,
			standalone: true,
			styles: [":host.tooltip{display:block;pointer-events:none;position:absolute}:host.tooltip .tooltip-arrow{position:absolute}\n"]
		}]
	}], () => [{ type: TooltipConfig }], null);
})();
var id = 0;
var TooltipDirective = class TooltipDirective {
	/**
	* Returns whether or not the tooltip is currently being shown
	*/
	get isOpen() {
		return this._tooltip.isShown;
	}
	set isOpen(value) {
		if (value) this.show();
		else this.hide();
	}
	constructor(_viewContainerRef, cis, _config, _elementRef, _renderer, _positionService) {
		this._config = _config;
		this._elementRef = _elementRef;
		this._renderer = _renderer;
		this._positionService = _positionService;
		this.tooltipId = id++;
		/** sets disable adaptive position */
		this.adaptivePosition = input(this._config.adaptivePosition, ...ngDevMode ? [{ debugName: "adaptivePosition" }] : []);
		/**
		* Content to be displayed as tooltip.
		*/
		this.tooltip = model(...ngDevMode ? [void 0, { debugName: "tooltip" }] : []);
		/**
		* Placement of a tooltip. Accepts: "top", "bottom", "left", "right"
		*/
		this.placement = input(this._config.placement, ...ngDevMode ? [{ debugName: "placement" }] : []);
		/**
		* Specifies events that should trigger. Supports a space separated list of
		* event names.
		*/
		this.triggers = input(this._config.triggers, ...ngDevMode ? [{ debugName: "triggers" }] : []);
		/**
		* A selector specifying the element the tooltip should be appended to.
		*/
		this.container = input(this._config.container, ...ngDevMode ? [{ debugName: "container" }] : []);
		/**
		* Css class for tooltip container
		*/
		this.containerClass = input("", ...ngDevMode ? [{ debugName: "containerClass" }] : []);
		this.boundariesElement = input(...ngDevMode ? [void 0, { debugName: "boundariesElement" }] : []);
		/**
		* Allows to disable tooltip
		*/
		this.isDisabled = input(false, ...ngDevMode ? [{ debugName: "isDisabled" }] : []);
		/**
		* Delay before showing the tooltip
		*/
		this.delay = input(this._config.delay, ...ngDevMode ? [{ debugName: "delay" }] : []);
		/** @deprecated - please use `tooltip` instead */
		this.tooltipHtml = input(void 0, ...ngDevMode ? [{ debugName: "tooltipHtml" }] : []);
		/** @deprecated - please use `placement` instead */
		this.tooltipPlacement = input(void 0, ...ngDevMode ? [{ debugName: "tooltipPlacement" }] : []);
		/** @deprecated - please use `isOpen` instead */
		this.tooltipIsOpen = input(void 0, ...ngDevMode ? [{ debugName: "tooltipIsOpen" }] : []);
		/** @deprecated - please use `isDisabled` instead */
		this.tooltipEnable = input(void 0, ...ngDevMode ? [{ debugName: "tooltipEnable" }] : []);
		/** @deprecated - please use `container="body"` instead */
		this.tooltipAppendToBody = input(void 0, ...ngDevMode ? [{ debugName: "tooltipAppendToBody" }] : []);
		/** @deprecated - removed, will be added to configuration */
		this.tooltipAnimation = input(true, ...ngDevMode ? [{ debugName: "tooltipAnimation" }] : []);
		/** @deprecated - will replaced with customClass */
		this.tooltipClass = input(void 0, ...ngDevMode ? [{ debugName: "tooltipClass" }] : []);
		/** @deprecated - removed */
		this.tooltipContext = input(void 0, ...ngDevMode ? [{ debugName: "tooltipContext" }] : []);
		/** @deprecated */
		this.tooltipPopupDelay = input(void 0, ...ngDevMode ? [{ debugName: "tooltipPopupDelay" }] : []);
		/** @deprecated */
		this.tooltipFadeDuration = input(150, ...ngDevMode ? [{ debugName: "tooltipFadeDuration" }] : []);
		/** @deprecated -  please use `triggers` instead */
		this.tooltipTrigger = input(void 0, ...ngDevMode ? [{ debugName: "tooltipTrigger" }] : []);
		/** @deprecated */
		this.tooltipStateChanged = output();
		this._tooltip = cis.createLoader(this._elementRef, _viewContainerRef, this._renderer).provide({
			provide: TooltipConfig,
			useValue: _config
		});
		this.onShown = this._tooltip.onShown;
		this.onHidden = this._tooltip.onHidden;
	}
	ngOnInit() {
		const htmlContent = this.tooltipHtml();
		if (htmlContent !== void 0) {
			warnOnce("tooltipHtml was deprecated, please use `tooltip` instead");
			this.tooltip.set(htmlContent);
		}
		if (this.tooltipPlacement() !== void 0) warnOnce("tooltipPlacement was deprecated, please use `placement` instead");
		const isOpenValue = this.tooltipIsOpen();
		if (isOpenValue !== void 0) {
			warnOnce("tooltipIsOpen was deprecated, please use `isOpen` instead");
			this.isOpen = isOpenValue;
		}
		if (this.tooltipEnable() !== void 0) warnOnce("tooltipEnable was deprecated, please use `isDisabled` instead");
		if (this.tooltipAppendToBody() !== void 0) warnOnce("tooltipAppendToBody was deprecated, please use `container=\"body\"` instead");
		if (this.tooltipClass() !== void 0) warnOnce("tooltipClass deprecated");
		if (this.tooltipContext() !== void 0) warnOnce("tooltipContext deprecated");
		if (this.tooltipPopupDelay() !== void 0) warnOnce("tooltipPopupDelay is deprecated, use `delay` instead");
		if (this.tooltipTrigger() !== void 0) warnOnce("tooltipTrigger was deprecated, please use `triggers` instead");
		this._tooltip.listen({
			triggers: this.triggers(),
			show: () => this.show()
		});
		this.onShown.subscribe(() => {
			this.setAriaDescribedBy();
		});
		this.onHidden.subscribe(() => {
			this.setAriaDescribedBy();
		});
	}
	setAriaDescribedBy() {
		this._ariaDescribedby = this.isOpen ? `tooltip-${this.tooltipId}` : void 0;
		if (this._ariaDescribedby) this._renderer.setAttribute(this._elementRef.nativeElement, "aria-describedby", this._ariaDescribedby);
		else this._renderer.removeAttribute(this._elementRef.nativeElement, "aria-describedby");
	}
	/**
	* Toggles an element's tooltip. This is considered a "manual" triggering of
	* the tooltip.
	*/
	toggle() {
		if (this.isOpen) return this.hide();
		this.show();
	}
	/**
	* Opens an element's tooltip. This is considered a "manual" triggering of
	* the tooltip.
	*/
	show() {
		this._positionService.setOptions({ modifiers: {
			flip: { enabled: this.adaptivePosition() },
			preventOverflow: {
				enabled: this.adaptivePosition(),
				boundariesElement: this.boundariesElement() || "scrollParent"
			}
		} });
		const tooltipValue = this.tooltip();
		const isDisabledValue = this.isDisabled() || this.tooltipEnable() !== void 0 && !this.tooltipEnable();
		const delayValue = this.tooltipPopupDelay() ?? this.delay();
		const containerValue = this.tooltipAppendToBody() ? "body" : this.container();
		const placementValue = this.tooltipPlacement() ?? this.placement();
		const triggersValue = this.tooltipTrigger()?.toString() ?? this.triggers();
		if (this.isOpen || isDisabledValue || this._delayTimeoutId || !tooltipValue) return;
		const showTooltip = () => {
			if (this._delayTimeoutId) this._delayTimeoutId = void 0;
			this._tooltip.attach(TooltipContainerComponent).to(containerValue).position({ attachment: placementValue }).show({
				content: tooltipValue,
				placement: placementValue,
				containerClass: this.containerClass(),
				id: `tooltip-${this.tooltipId}`
			});
		};
		const cancelDelayedTooltipShowing = () => {
			if (this._tooltipCancelShowFn) this._tooltipCancelShowFn();
		};
		if (delayValue) {
			if (this._delaySubscription) this._delaySubscription.unsubscribe();
			this._delaySubscription = timer(delayValue).subscribe(() => {
				showTooltip();
				cancelDelayedTooltipShowing();
			});
			if (triggersValue) parseTriggers(triggersValue).forEach((trigger) => {
				if (!trigger.close) return;
				this._tooltipCancelShowFn = this._renderer.listen(this._elementRef.nativeElement, trigger.close, () => {
					this._delaySubscription?.unsubscribe();
					cancelDelayedTooltipShowing();
				});
			});
		} else showTooltip();
	}
	/**
	* Closes an element's tooltip. This is considered a "manual" triggering of
	* the tooltip.
	*/
	hide() {
		if (this._delayTimeoutId) {
			clearTimeout(this._delayTimeoutId);
			this._delayTimeoutId = void 0;
		}
		if (!this._tooltip.isShown) return;
		if (this._tooltip.instance?.classMap) this._tooltip.instance.classMap["in"] = false;
		setTimeout(() => {
			this._tooltip.hide();
		}, this.tooltipFadeDuration());
	}
	ngOnDestroy() {
		this._tooltip.dispose();
		if (this._delaySubscription) this._delaySubscription.unsubscribe();
		this.onShown.unsubscribe();
		this.onHidden.unsubscribe();
	}
	static {
		this.ɵfac = function TooltipDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TooltipDirective)(ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentLoaderFactory), ɵɵdirectiveInject(TooltipConfig), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(PositioningService));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: TooltipDirective,
			selectors: [[
				"",
				"tooltip",
				""
			], [
				"",
				"tooltipHtml",
				""
			]],
			inputs: {
				adaptivePosition: [1, "adaptivePosition"],
				tooltip: [1, "tooltip"],
				placement: [1, "placement"],
				triggers: [1, "triggers"],
				container: [1, "container"],
				containerClass: [1, "containerClass"],
				boundariesElement: [1, "boundariesElement"],
				isDisabled: [1, "isDisabled"],
				delay: [1, "delay"],
				tooltipHtml: [1, "tooltipHtml"],
				tooltipPlacement: [1, "tooltipPlacement"],
				tooltipIsOpen: [1, "tooltipIsOpen"],
				tooltipEnable: [1, "tooltipEnable"],
				tooltipAppendToBody: [1, "tooltipAppendToBody"],
				tooltipAnimation: [1, "tooltipAnimation"],
				tooltipClass: [1, "tooltipClass"],
				tooltipContext: [1, "tooltipContext"],
				tooltipPopupDelay: [1, "tooltipPopupDelay"],
				tooltipFadeDuration: [1, "tooltipFadeDuration"],
				tooltipTrigger: [1, "tooltipTrigger"]
			},
			outputs: {
				tooltip: "tooltipChange",
				tooltipStateChanged: "tooltipStateChanged"
			},
			exportAs: ["bs-tooltip"],
			features: [ɵɵProvidersFeature([ComponentLoaderFactory, PositioningService])]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipDirective, [{
		type: Directive,
		args: [{
			selector: "[tooltip], [tooltipHtml]",
			exportAs: "bs-tooltip",
			standalone: true,
			providers: [ComponentLoaderFactory, PositioningService]
		}]
	}], () => [
		{ type: ViewContainerRef },
		{ type: ComponentLoaderFactory },
		{ type: TooltipConfig },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: PositioningService }
	], {
		adaptivePosition: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "adaptivePosition",
				required: false
			}]
		}],
		tooltip: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltip",
				required: false
			}]
		}, {
			type: Output,
			args: ["tooltipChange"]
		}],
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
		containerClass: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "containerClass",
				required: false
			}]
		}],
		boundariesElement: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "boundariesElement",
				required: false
			}]
		}],
		isDisabled: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "isDisabled",
				required: false
			}]
		}],
		delay: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "delay",
				required: false
			}]
		}],
		tooltipHtml: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipHtml",
				required: false
			}]
		}],
		tooltipPlacement: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipPlacement",
				required: false
			}]
		}],
		tooltipIsOpen: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipIsOpen",
				required: false
			}]
		}],
		tooltipEnable: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipEnable",
				required: false
			}]
		}],
		tooltipAppendToBody: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipAppendToBody",
				required: false
			}]
		}],
		tooltipAnimation: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipAnimation",
				required: false
			}]
		}],
		tooltipClass: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipClass",
				required: false
			}]
		}],
		tooltipContext: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipContext",
				required: false
			}]
		}],
		tooltipPopupDelay: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipPopupDelay",
				required: false
			}]
		}],
		tooltipFadeDuration: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipFadeDuration",
				required: false
			}]
		}],
		tooltipTrigger: [{
			type: Input,
			args: [{
				isSignal: true,
				alias: "tooltipTrigger",
				required: false
			}]
		}],
		tooltipStateChanged: [{
			type: Output,
			args: ["tooltipStateChanged"]
		}]
	});
})();
var TooltipModule = class TooltipModule {
	static {
		this.ɵfac = function TooltipModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || TooltipModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: TooltipModule,
			imports: [
				CommonModule,
				TooltipDirective,
				TooltipContainerComponent
			],
			exports: [TooltipDirective]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ imports: [CommonModule] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TooltipModule, [{
		type: NgModule,
		args: [{
			imports: [
				CommonModule,
				TooltipDirective,
				TooltipContainerComponent
			],
			exports: [TooltipDirective]
		}]
	}], null, null);
})();
//#endregion
//#region node_modules/ngx-bootstrap/datepicker/fesm2022/ngx-bootstrap-datepicker.mjs
/**
* For date range picker there are `BsDaterangepickerConfig` which inherits all properties,
* except `displayMonths`, for range picker it default to `2`
*/
function BsCustomDatesViewComponent_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵdomElementStart(0, "button", 2);
		ɵɵdomListener("click", function BsCustomDatesViewComponent_For_2_Template_button_click_0_listener() {
			const range_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext().selectFromRanges(range_r2));
		});
		ɵɵtext(1);
		ɵɵdomElementEnd();
	}
	if (rf & 2) {
		const range_r2 = ctx.$implicit;
		ɵɵclassProp("selected", ɵɵnextContext().compareRanges(range_r2));
		ɵɵadvance();
		ɵɵtextInterpolate1(" ", range_r2.label, " ");
	}
}
function BsDatepickerNavigationViewComponent_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵtext(0, " ​ ");
		ɵɵdomElementStart(1, "button", 1);
		ɵɵdomListener("click", function BsDatepickerNavigationViewComponent_Conditional_3_Template_button_click_1_listener() {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext().view("month"));
		});
		ɵɵdomElementStart(2, "span");
		ɵɵtext(3);
		ɵɵdomElementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵdomProperty("disabled", ctx_r1.isDisabled);
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.calendar.monthTitle);
	}
}
var _c0 = [[["bs-datepicker-navigation-view"]], "*"];
var _c1 = ["bs-datepicker-navigation-view", "*"];
function BsCalendarLayoutComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "bs-current-date", 0);
}
function BsCalendarLayoutComponent_Conditional_5_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "bs-timepicker");
}
function BsYearsCalendarViewComponent_For_5_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "td", 3);
		ɵɵlistener("click", function BsYearsCalendarViewComponent_For_5_For_2_Template_td_click_0_listener() {
			const year_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext(2).viewYear(year_r2));
		})("mouseenter", function BsYearsCalendarViewComponent_For_5_For_2_Template_td_mouseenter_0_listener() {
			const year_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverYear(year_r2, true));
		})("mouseleave", function BsYearsCalendarViewComponent_For_5_For_2_Template_td_mouseleave_0_listener() {
			const year_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverYear(year_r2, false));
		});
		ɵɵelementStart(1, "span");
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const year_r2 = ctx.$implicit;
		ɵɵclassProp("disabled", year_r2.isDisabled)("is-highlighted", year_r2.isHovered);
		ɵɵadvance();
		ɵɵclassProp("selected", year_r2.isSelected);
		ɵɵadvance();
		ɵɵtextInterpolate(year_r2.label);
	}
}
function BsYearsCalendarViewComponent_For_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "tr");
		ɵɵrepeaterCreate(1, BsYearsCalendarViewComponent_For_5_For_2_Template, 3, 7, "td", 2, ɵɵrepeaterTrackByIdentity);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const row_r4 = ctx.$implicit;
		ɵɵadvance();
		ɵɵrepeater(row_r4);
	}
}
function BsMonthCalendarViewComponent_For_5_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "td", 3);
		ɵɵlistener("click", function BsMonthCalendarViewComponent_For_5_For_2_Template_td_click_0_listener() {
			const month_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext(2).viewMonth(month_r2));
		})("mouseenter", function BsMonthCalendarViewComponent_For_5_For_2_Template_td_mouseenter_0_listener() {
			const month_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverMonth(month_r2, true));
		})("mouseleave", function BsMonthCalendarViewComponent_For_5_For_2_Template_td_mouseleave_0_listener() {
			const month_r2 = ɵɵrestoreView(_r1).$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverMonth(month_r2, false));
		});
		ɵɵelementStart(1, "span");
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const month_r2 = ctx.$implicit;
		ɵɵclassProp("disabled", month_r2.isDisabled)("is-highlighted", month_r2.isHovered);
		ɵɵadvance();
		ɵɵclassProp("selected", month_r2.isSelected);
		ɵɵadvance();
		ɵɵtextInterpolate(month_r2.label);
	}
}
function BsMonthCalendarViewComponent_For_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "tr");
		ɵɵrepeaterCreate(1, BsMonthCalendarViewComponent_For_5_For_2_Template, 3, 7, "td", 2, ɵɵrepeaterTrackByIdentity);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const row_r4 = ctx.$implicit;
		ɵɵadvance();
		ɵɵrepeater(row_r4);
	}
}
function BsDaysCalendarViewComponent_Conditional_5_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "th");
}
function BsDaysCalendarViewComponent_For_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "th", 2);
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ɵ$index_14_r1 = ctx.$index;
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵtextInterpolate1("", ctx_r1.calendar.weekdays[ɵ$index_14_r1], " ");
	}
}
function BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r3 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "span", 6);
		ɵɵlistener("click", function BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_1_Template_span_click_0_listener() {
			ɵɵrestoreView(_r3);
			const week_r4 = ɵɵnextContext(2).$implicit;
			return ɵɵresetView(ɵɵnextContext().selectWeek(week_r4));
		});
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ɵ$index_20_r5 = ɵɵnextContext(2).$index;
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r1.calendar.weekNumbers[ɵ$index_20_r5]);
	}
}
function BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "span", 7);
		ɵɵlistener("click", function BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_2_Template_span_click_0_listener() {
			ɵɵrestoreView(_r6);
			const week_r4 = ɵɵnextContext(2).$implicit;
			return ɵɵresetView(ɵɵnextContext().selectWeek(week_r4));
		})("mouseenter", function BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_2_Template_span_mouseenter_0_listener() {
			ɵɵrestoreView(_r6);
			const week_r4 = ɵɵnextContext(2).$implicit;
			return ɵɵresetView(ɵɵnextContext().weekHoverHandler(week_r4, true));
		})("mouseleave", function BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_2_Template_span_mouseleave_0_listener() {
			ɵɵrestoreView(_r6);
			const week_r4 = ɵɵnextContext(2).$implicit;
			return ɵɵresetView(ɵɵnextContext().weekHoverHandler(week_r4, false));
		});
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ɵ$index_20_r5 = ɵɵnextContext(2).$index;
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵtextInterpolate(ctx_r1.calendar.weekNumbers[ɵ$index_20_r5]);
	}
}
function BsDaysCalendarViewComponent_For_10_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "td", 5);
		ɵɵconditionalCreate(1, BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_1_Template, 2, 1, "span");
		ɵɵconditionalCreate(2, BsDaysCalendarViewComponent_For_10_Conditional_1_Conditional_2_Template, 2, 1, "span");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵclassProp("active-week", ctx_r1.isWeekHovered);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.isiOS ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(!ctx_r1.isiOS ? 2 : -1);
	}
}
function BsDaysCalendarViewComponent_For_10_For_3_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r7 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "span", 10);
		ɵɵlistener("click", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_1_Template_span_click_0_listener() {
			ɵɵrestoreView(_r7);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).selectDay(day_r8));
		})("mouseenter", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_1_Template_span_mouseenter_0_listener() {
			ɵɵrestoreView(_r7);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverDay(day_r8, true));
		})("mouseleave", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_1_Template_span_mouseleave_0_listener() {
			ɵɵrestoreView(_r7);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverDay(day_r8, false));
		});
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const day_r8 = ɵɵnextContext().$implicit;
		ɵɵproperty("tooltip", ɵɵinterpolate(day_r8.tooltipText))("day", day_r8);
		ɵɵadvance();
		ɵɵtextInterpolate1("", day_r8.label, " 3");
	}
}
function BsDaysCalendarViewComponent_For_10_For_3_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "span", 11);
		ɵɵlistener("click", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_2_Template_span_click_0_listener() {
			ɵɵrestoreView(_r9);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).selectDay(day_r8));
		})("mouseenter", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_2_Template_span_mouseenter_0_listener() {
			ɵɵrestoreView(_r9);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverDay(day_r8, true));
		})("mouseleave", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_2_Template_span_mouseleave_0_listener() {
			ɵɵrestoreView(_r9);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).hoverDay(day_r8, false));
		});
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const day_r8 = ɵɵnextContext().$implicit;
		ɵɵproperty("day", day_r8);
		ɵɵadvance();
		ɵɵtextInterpolate1("", day_r8.label, " 2");
	}
}
function BsDaysCalendarViewComponent_For_10_For_3_Conditional_3_Template(rf, ctx) {
	if (rf & 1) {
		const _r10 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "span", 12);
		ɵɵlistener("click", function BsDaysCalendarViewComponent_For_10_For_3_Conditional_3_Template_span_click_0_listener() {
			ɵɵrestoreView(_r10);
			const day_r8 = ɵɵnextContext().$implicit;
			return ɵɵresetView(ɵɵnextContext(2).selectDay(day_r8));
		});
		ɵɵtext(1);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const day_r8 = ɵɵnextContext().$implicit;
		ɵɵproperty("day", day_r8);
		ɵɵadvance();
		ɵɵtextInterpolate1("", day_r8.label, " 1");
	}
}
function BsDaysCalendarViewComponent_For_10_For_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "td", 4);
		ɵɵconditionalCreate(1, BsDaysCalendarViewComponent_For_10_For_3_Conditional_1_Template, 2, 4, "span", 8);
		ɵɵconditionalCreate(2, BsDaysCalendarViewComponent_For_10_For_3_Conditional_2_Template, 2, 2, "span", 9);
		ɵɵconditionalCreate(3, BsDaysCalendarViewComponent_For_10_For_3_Conditional_3_Template, 2, 2, "span", 9);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(!ctx_r1.isiOS && ctx_r1.isShowTooltip ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(!ctx_r1.isiOS && !ctx_r1.isShowTooltip ? 2 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.isiOS ? 3 : -1);
	}
}
function BsDaysCalendarViewComponent_For_10_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "tr");
		ɵɵconditionalCreate(1, BsDaysCalendarViewComponent_For_10_Conditional_1_Template, 3, 4, "td", 3);
		ɵɵrepeaterCreate(2, BsDaysCalendarViewComponent_For_10_For_3_Template, 4, 3, "td", 4, ɵɵrepeaterTrackByIdentity);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const week_r4 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext();
		ɵɵadvance();
		ɵɵconditional(ctx_r1.options && ctx_r1.options.showWeekNumbers ? 1 : -1);
		ɵɵadvance();
		ɵɵrepeater(week_r4.days);
	}
}
var _c2 = ["startTP"];
function BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-days-calendar-view", 10);
		ɵɵpipe(1, "async");
		ɵɵlistener("onNavigate", function BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).dayHoverHandler($event));
		})("onHoverWeek", function BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHoverWeek_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).weekHoverHandler($event));
		})("onSelect", function BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).daySelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r3 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("bs-datepicker-multiple", ctx_r1.multipleCalendars);
		ɵɵproperty("calendar", calendar_r3)("isDisabled", ctx_r1.isDatePickerDisabled)("options", ɵɵpipeBind1(1, 5, ctx_r1.options$));
	}
}
function BsDatepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "timepicker", 11, 1);
	if (rf & 2) ɵɵproperty("disabled", ɵɵnextContext(4).isDatePickerDisabled);
}
function BsDatepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 9);
		ɵɵelement(1, "timepicker", 11, 0);
		ɵɵconditionalCreate(3, BsDatepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template, 2, 1, "timepicker", 11);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵadvance();
		ɵɵproperty("disabled", ctx_r1.isDatePickerDisabled);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.isRangePicker ? 3 : -1);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Case_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDatepickerContainerComponent_Conditional_0_Case_3_For_2_Template, 2, 7, "bs-days-calendar-view", 8, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, BsDatepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Template, 4, 2, "div", 9);
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 1, ctx_r1.daysCalendar$));
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.withTimepicker ? 4 : -1);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Case_5_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-month-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDatepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDatepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDatepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthHoverHandler($event));
		})("onSelect", function BsDatepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r5 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r5);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Case_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDatepickerContainerComponent_Conditional_0_Case_5_For_2_Template, 1, 3, "bs-month-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.monthsCalendar));
	}
}
function BsDatepickerContainerComponent_Conditional_0_Case_6_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-years-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDatepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDatepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDatepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearHoverHandler($event));
		})("onSelect", function BsDatepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r7 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r7);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Case_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDatepickerContainerComponent_Conditional_0_Case_6_For_2_Template, 1, 3, "bs-years-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.yearsCalendar));
	}
}
function BsDatepickerContainerComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6)(1, "button", 14);
		ɵɵtext(2, "Apply");
		ɵɵelementEnd();
		ɵɵelementStart(3, "button", 15);
		ɵɵtext(4, "Cancel");
		ɵɵelementEnd()();
	}
}
function BsDatepickerContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 18)(1, "button", 19);
		ɵɵlistener("click", function BsDatepickerContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template_button_click_1_listener() {
			ɵɵrestoreView(_r8);
			return ɵɵresetView(ɵɵnextContext(3).setToday());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("today-left", ctx_r1.todayPos === "left")("today-right", ctx_r1.todayPos === "right")("today-center", ctx_r1.todayPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.todayBtnLbl);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 20)(1, "button", 19);
		ɵɵlistener("click", function BsDatepickerContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template_button_click_1_listener() {
			ɵɵrestoreView(_r9);
			return ɵɵresetView(ɵɵnextContext(3).clearDate());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("clear-left", ctx_r1.clearPos === "left")("clear-right", ctx_r1.clearPos === "right")("clear-center", ctx_r1.clearPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.clearBtnLbl);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6);
		ɵɵconditionalCreate(1, BsDatepickerContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template, 3, 7, "div", 16);
		ɵɵconditionalCreate(2, BsDatepickerContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template, 3, 7, "div", 17);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showClearBtn ? 2 : -1);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r10 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 7)(1, "bs-custom-date-view", 21);
		ɵɵlistener("onSelect", function BsDatepickerContainerComponent_Conditional_0_Conditional_9_Template_bs_custom_date_view_onSelect_1_listener($event) {
			ɵɵrestoreView(_r10);
			return ɵɵresetView(ɵɵnextContext(2).setRangeOnCalendar($event));
		});
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵproperty("selectedRange", ctx_r1.chosenRange)("ranges", ctx_r1.customRanges)("customRangeLabel", ctx_r1.customRangeBtnLbl);
	}
}
function BsDatepickerContainerComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4);
		ɵɵconditionalCreate(3, BsDatepickerContainerComponent_Conditional_0_Case_3_Template, 5, 3);
		ɵɵpipe(4, "async");
		ɵɵconditionalBranchCreate(5, BsDatepickerContainerComponent_Conditional_0_Case_5_Template, 4, 2, "div", 5)(6, BsDatepickerContainerComponent_Conditional_0_Case_6_Template, 4, 2, "div", 5);
		ɵɵelementEnd();
		ɵɵconditionalCreate(7, BsDatepickerContainerComponent_Conditional_0_Conditional_7_Template, 5, 0, "div", 6);
		ɵɵconditionalCreate(8, BsDatepickerContainerComponent_Conditional_0_Conditional_8_Template, 3, 2, "div", 6);
		ɵɵelementEnd();
		ɵɵconditionalCreate(9, BsDatepickerContainerComponent_Conditional_0_Conditional_9_Template, 2, 3, "div", 7);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		let tmp_2_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("ngClass", ctx_r1.containerClass);
		ɵɵadvance(3);
		ɵɵconditional((tmp_2_0 = ɵɵpipeBind1(4, 5, ctx_r1.viewMode)) === "day" ? 3 : tmp_2_0 === "month" ? 5 : tmp_2_0 === "year" ? 6 : -1);
		ɵɵadvance(4);
		ɵɵconditional(-1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn || ctx_r1.showClearBtn ? 8 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.customRanges && ctx_r1.customRanges.length > 0 ? 9 : -1);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-days-calendar-view", 10);
		ɵɵpipe(1, "async");
		ɵɵlistener("onNavigate", function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).dayHoverHandler($event));
		})("onHoverWeek", function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHoverWeek_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).weekHoverHandler($event));
		})("onSelect", function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).daySelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r3 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("bs-datepicker-multiple", ctx_r1.multipleCalendars);
		ɵɵproperty("calendar", calendar_r3)("isDisabled", ctx_r1.isDatePickerDisabled)("options", ɵɵpipeBind1(1, 5, ctx_r1.options$));
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "timepicker", 11, 1);
	if (rf & 2) ɵɵproperty("disabled", ɵɵnextContext(4).isDatePickerDisabled);
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 9);
		ɵɵelement(1, "timepicker", 11, 0);
		ɵɵconditionalCreate(3, BsDatepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template, 2, 1, "timepicker", 11);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵadvance();
		ɵɵproperty("disabled", ctx_r1.isDatePickerDisabled);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.isRangePicker ? 3 : -1);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDatepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template, 2, 7, "bs-days-calendar-view", 8, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, BsDatepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Template, 4, 2, "div", 9);
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 1, ctx_r1.daysCalendar$));
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.withTimepicker ? 4 : -1);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-month-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDatepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDatepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDatepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthHoverHandler($event));
		})("onSelect", function BsDatepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r5 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r5);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDatepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template, 1, 3, "bs-month-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.monthsCalendar));
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-years-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDatepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDatepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDatepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearHoverHandler($event));
		})("onSelect", function BsDatepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r7 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r7);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Case_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDatepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template, 1, 3, "bs-years-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.yearsCalendar));
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6)(1, "button", 14);
		ɵɵtext(2, "Apply");
		ɵɵelementEnd();
		ɵɵelementStart(3, "button", 15);
		ɵɵtext(4, "Cancel");
		ɵɵelementEnd()();
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 18)(1, "button", 19);
		ɵɵlistener("click", function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template_button_click_1_listener() {
			ɵɵrestoreView(_r8);
			return ɵɵresetView(ɵɵnextContext(3).setToday());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("today-left", ctx_r1.todayPos === "left")("today-right", ctx_r1.todayPos === "right")("today-center", ctx_r1.todayPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.todayBtnLbl);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 20)(1, "button", 19);
		ɵɵlistener("click", function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template_button_click_1_listener() {
			ɵɵrestoreView(_r9);
			return ɵɵresetView(ɵɵnextContext(3).clearDate());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("clear-left", ctx_r1.clearPos === "left")("clear-right", ctx_r1.clearPos === "right")("clear-center", ctx_r1.clearPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.clearBtnLbl);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6);
		ɵɵconditionalCreate(1, BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template, 3, 7, "div", 16);
		ɵɵconditionalCreate(2, BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template, 3, 7, "div", 17);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showClearBtn ? 2 : -1);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r10 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 7)(1, "bs-custom-date-view", 21);
		ɵɵlistener("onSelect", function BsDatepickerInlineContainerComponent_Conditional_0_Conditional_9_Template_bs_custom_date_view_onSelect_1_listener($event) {
			ɵɵrestoreView(_r10);
			return ɵɵresetView(ɵɵnextContext(2).setRangeOnCalendar($event));
		});
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵproperty("selectedRange", ctx_r1.chosenRange)("ranges", ctx_r1.customRanges)("customRangeLabel", ctx_r1.customRangeBtnLbl);
	}
}
function BsDatepickerInlineContainerComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4);
		ɵɵconditionalCreate(3, BsDatepickerInlineContainerComponent_Conditional_0_Case_3_Template, 5, 3);
		ɵɵpipe(4, "async");
		ɵɵconditionalBranchCreate(5, BsDatepickerInlineContainerComponent_Conditional_0_Case_5_Template, 4, 2, "div", 5)(6, BsDatepickerInlineContainerComponent_Conditional_0_Case_6_Template, 4, 2, "div", 5);
		ɵɵelementEnd();
		ɵɵconditionalCreate(7, BsDatepickerInlineContainerComponent_Conditional_0_Conditional_7_Template, 5, 0, "div", 6);
		ɵɵconditionalCreate(8, BsDatepickerInlineContainerComponent_Conditional_0_Conditional_8_Template, 3, 2, "div", 6);
		ɵɵelementEnd();
		ɵɵconditionalCreate(9, BsDatepickerInlineContainerComponent_Conditional_0_Conditional_9_Template, 2, 3, "div", 7);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		let tmp_2_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("ngClass", ctx_r1.containerClass);
		ɵɵadvance(3);
		ɵɵconditional((tmp_2_0 = ɵɵpipeBind1(4, 5, ctx_r1.viewMode)) === "day" ? 3 : tmp_2_0 === "month" ? 5 : tmp_2_0 === "year" ? 6 : -1);
		ɵɵadvance(4);
		ɵɵconditional(-1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn || ctx_r1.showClearBtn ? 8 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.customRanges && ctx_r1.customRanges.length > 0 ? 9 : -1);
	}
}
var _c3 = ["endTP"];
function BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-days-calendar-view", 10);
		ɵɵpipe(1, "async");
		ɵɵlistener("onNavigate", function BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).dayHoverHandler($event));
		})("onHoverWeek", function BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHoverWeek_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).weekHoverHandler($event));
		})("onSelect", function BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).daySelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r3 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("bs-datepicker-multiple", ctx_r1.multipleCalendars);
		ɵɵproperty("calendar", calendar_r3)("isDisabled", ctx_r1.isDatePickerDisabled)("options", ɵɵpipeBind1(1, 5, ctx_r1.options$));
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "timepicker", 11, 1);
	if (rf & 2) ɵɵproperty("disabled", ɵɵnextContext(4).isDatePickerDisabled);
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 9);
		ɵɵelement(1, "timepicker", 11, 0);
		ɵɵconditionalCreate(3, BsDaterangepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template, 2, 1, "timepicker", 11);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵadvance();
		ɵɵproperty("disabled", ctx_r1.isDatePickerDisabled);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.isRangePicker ? 3 : -1);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDaterangepickerContainerComponent_Conditional_0_Case_3_For_2_Template, 2, 7, "bs-days-calendar-view", 8, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, BsDaterangepickerContainerComponent_Conditional_0_Case_3_Conditional_4_Template, 4, 2, "div", 9);
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 1, ctx_r1.daysCalendar$));
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.withTimepicker ? 4 : -1);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_5_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-month-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDaterangepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDaterangepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDaterangepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthHoverHandler($event));
		})("onSelect", function BsDaterangepickerContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r5 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r5);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDaterangepickerContainerComponent_Conditional_0_Case_5_For_2_Template, 1, 3, "bs-month-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.monthsCalendar));
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_6_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-years-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDaterangepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDaterangepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDaterangepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearHoverHandler($event));
		})("onSelect", function BsDaterangepickerContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r7 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r7);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Case_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDaterangepickerContainerComponent_Conditional_0_Case_6_For_2_Template, 1, 3, "bs-years-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.yearsCalendar));
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6)(1, "button", 14);
		ɵɵtext(2, "Apply");
		ɵɵelementEnd();
		ɵɵelementStart(3, "button", 15);
		ɵɵtext(4, "Cancel");
		ɵɵelementEnd()();
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 18)(1, "button", 19);
		ɵɵlistener("click", function BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template_button_click_1_listener() {
			ɵɵrestoreView(_r8);
			return ɵɵresetView(ɵɵnextContext(3).setToday());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("today-left", ctx_r1.todayPos === "left")("today-right", ctx_r1.todayPos === "right")("today-center", ctx_r1.todayPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.todayBtnLbl);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 20)(1, "button", 19);
		ɵɵlistener("click", function BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template_button_click_1_listener() {
			ɵɵrestoreView(_r9);
			return ɵɵresetView(ɵɵnextContext(3).clearDate());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("clear-left", ctx_r1.clearPos === "left")("clear-right", ctx_r1.clearPos === "right")("clear-center", ctx_r1.clearPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.clearBtnLbl);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6);
		ɵɵconditionalCreate(1, BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template, 3, 7, "div", 16);
		ɵɵconditionalCreate(2, BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template, 3, 7, "div", 17);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showClearBtn ? 2 : -1);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r10 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 7)(1, "bs-custom-date-view", 21);
		ɵɵlistener("onSelect", function BsDaterangepickerContainerComponent_Conditional_0_Conditional_9_Template_bs_custom_date_view_onSelect_1_listener($event) {
			ɵɵrestoreView(_r10);
			return ɵɵresetView(ɵɵnextContext(2).setRangeOnCalendar($event));
		});
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵproperty("selectedRange", ctx_r1.chosenRange)("ranges", ctx_r1.customRanges)("customRangeLabel", ctx_r1.customRangeBtnLbl);
	}
}
function BsDaterangepickerContainerComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4);
		ɵɵconditionalCreate(3, BsDaterangepickerContainerComponent_Conditional_0_Case_3_Template, 5, 3);
		ɵɵpipe(4, "async");
		ɵɵconditionalBranchCreate(5, BsDaterangepickerContainerComponent_Conditional_0_Case_5_Template, 4, 2, "div", 5)(6, BsDaterangepickerContainerComponent_Conditional_0_Case_6_Template, 4, 2, "div", 5);
		ɵɵelementEnd();
		ɵɵconditionalCreate(7, BsDaterangepickerContainerComponent_Conditional_0_Conditional_7_Template, 5, 0, "div", 6);
		ɵɵconditionalCreate(8, BsDaterangepickerContainerComponent_Conditional_0_Conditional_8_Template, 3, 2, "div", 6);
		ɵɵelementEnd();
		ɵɵconditionalCreate(9, BsDaterangepickerContainerComponent_Conditional_0_Conditional_9_Template, 2, 3, "div", 7);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		let tmp_2_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("ngClass", ctx_r1.containerClass);
		ɵɵadvance(3);
		ɵɵconditional((tmp_2_0 = ɵɵpipeBind1(4, 5, ctx_r1.viewMode)) === "day" ? 3 : tmp_2_0 === "month" ? 5 : tmp_2_0 === "year" ? 6 : -1);
		ɵɵadvance(4);
		ɵɵconditional(-1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn || ctx_r1.showClearBtn ? 8 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.customRanges && ctx_r1.customRanges.length > 0 ? 9 : -1);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r1 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-days-calendar-view", 10);
		ɵɵpipe(1, "async");
		ɵɵlistener("onNavigate", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).dayHoverHandler($event));
		})("onHoverWeek", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onHoverWeek_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).weekHoverHandler($event));
		})("onSelect", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template_bs_days_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r1);
			return ɵɵresetView(ɵɵnextContext(3).daySelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r3 = ctx.$implicit;
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("bs-datepicker-multiple", ctx_r1.multipleCalendars);
		ɵɵproperty("calendar", calendar_r3)("isDisabled", ctx_r1.isDatePickerDisabled)("options", ɵɵpipeBind1(1, 5, ctx_r1.options$));
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template(rf, ctx) {
	if (rf & 1) ɵɵelement(0, "timepicker", 11, 1);
	if (rf & 2) ɵɵproperty("disabled", ɵɵnextContext(4).isDatePickerDisabled);
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 9);
		ɵɵelement(1, "timepicker", 11, 0);
		ɵɵconditionalCreate(3, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Conditional_3_Template, 2, 1, "timepicker", 11);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵadvance();
		ɵɵproperty("disabled", ctx_r1.isDatePickerDisabled);
		ɵɵadvance(2);
		ɵɵconditional(ctx_r1.isRangePicker ? 3 : -1);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_For_2_Template, 2, 7, "bs-days-calendar-view", 8, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
		ɵɵconditionalCreate(4, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_Conditional_4_Template, 4, 2, "div", 9);
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 1, ctx_r1.daysCalendar$));
		ɵɵadvance(3);
		ɵɵconditional(ctx_r1.withTimepicker ? 4 : -1);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r4 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-month-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthHoverHandler($event));
		})("onSelect", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template_bs_month_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r4);
			return ɵɵresetView(ɵɵnextContext(3).monthSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r5 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r5);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_For_2_Template, 1, 3, "bs-month-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.monthsCalendar));
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r6 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "bs-years-calendar-view", 13);
		ɵɵlistener("onNavigate", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onNavigate_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).navigateTo($event));
		})("onViewMode", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onViewMode_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).setViewMode($event));
		})("onHover", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onHover_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearHoverHandler($event));
		})("onSelect", function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template_bs_years_calendar_view_onSelect_0_listener($event) {
			ɵɵrestoreView(_r6);
			return ɵɵresetView(ɵɵnextContext(3).yearSelectHandler($event));
		});
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const calendar_r7 = ctx.$implicit;
		ɵɵclassProp("bs-datepicker-multiple", ɵɵnextContext(3).multipleCalendars);
		ɵɵproperty("calendar", calendar_r7);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 5);
		ɵɵrepeaterCreate(1, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_For_2_Template, 1, 3, "bs-years-calendar-view", 12, ɵɵrepeaterTrackByIdentity);
		ɵɵpipe(3, "async");
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵrepeater(ɵɵpipeBind1(3, 0, ctx_r1.yearsCalendar));
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_7_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6)(1, "button", 14);
		ɵɵtext(2, "Apply");
		ɵɵelementEnd();
		ɵɵelementStart(3, "button", 15);
		ɵɵtext(4, "Cancel");
		ɵɵelementEnd()();
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template(rf, ctx) {
	if (rf & 1) {
		const _r8 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 18)(1, "button", 19);
		ɵɵlistener("click", function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template_button_click_1_listener() {
			ɵɵrestoreView(_r8);
			return ɵɵresetView(ɵɵnextContext(3).setToday());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("today-left", ctx_r1.todayPos === "left")("today-right", ctx_r1.todayPos === "right")("today-center", ctx_r1.todayPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.todayBtnLbl);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template(rf, ctx) {
	if (rf & 1) {
		const _r9 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 20)(1, "button", 19);
		ɵɵlistener("click", function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template_button_click_1_listener() {
			ɵɵrestoreView(_r9);
			return ɵɵresetView(ɵɵnextContext(3).clearDate());
		});
		ɵɵtext(2);
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(3);
		ɵɵclassProp("clear-left", ctx_r1.clearPos === "left")("clear-right", ctx_r1.clearPos === "right")("clear-center", ctx_r1.clearPos === "center");
		ɵɵadvance(2);
		ɵɵtextInterpolate(ctx_r1.clearBtnLbl);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 6);
		ɵɵconditionalCreate(1, BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_1_Template, 3, 7, "div", 16);
		ɵɵconditionalCreate(2, BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Conditional_2_Template, 3, 7, "div", 17);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn ? 1 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showClearBtn ? 2 : -1);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_9_Template(rf, ctx) {
	if (rf & 1) {
		const _r10 = ɵɵgetCurrentView();
		ɵɵelementStart(0, "div", 7)(1, "bs-custom-date-view", 21);
		ɵɵlistener("onSelect", function BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_9_Template_bs_custom_date_view_onSelect_1_listener($event) {
			ɵɵrestoreView(_r10);
			return ɵɵresetView(ɵɵnextContext(2).setRangeOnCalendar($event));
		});
		ɵɵelementEnd()();
	}
	if (rf & 2) {
		const ctx_r1 = ɵɵnextContext(2);
		ɵɵadvance();
		ɵɵproperty("selectedRange", ctx_r1.chosenRange)("ranges", ctx_r1.customRanges)("customRangeLabel", ctx_r1.customRangeBtnLbl);
	}
}
function BsDaterangepickerInlineContainerComponent_Conditional_0_Template(rf, ctx) {
	if (rf & 1) {
		ɵɵelementStart(0, "div", 2)(1, "div", 3)(2, "div", 4);
		ɵɵconditionalCreate(3, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_3_Template, 5, 3);
		ɵɵpipe(4, "async");
		ɵɵconditionalBranchCreate(5, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_5_Template, 4, 2, "div", 5)(6, BsDaterangepickerInlineContainerComponent_Conditional_0_Case_6_Template, 4, 2, "div", 5);
		ɵɵelementEnd();
		ɵɵconditionalCreate(7, BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_7_Template, 5, 0, "div", 6);
		ɵɵconditionalCreate(8, BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_8_Template, 3, 2, "div", 6);
		ɵɵelementEnd();
		ɵɵconditionalCreate(9, BsDaterangepickerInlineContainerComponent_Conditional_0_Conditional_9_Template, 2, 3, "div", 7);
		ɵɵelementEnd();
	}
	if (rf & 2) {
		let tmp_2_0;
		const ctx_r1 = ɵɵnextContext();
		ɵɵproperty("ngClass", ctx_r1.containerClass);
		ɵɵadvance(3);
		ɵɵconditional((tmp_2_0 = ɵɵpipeBind1(4, 5, ctx_r1.viewMode)) === "day" ? 3 : tmp_2_0 === "month" ? 5 : tmp_2_0 === "year" ? 6 : -1);
		ɵɵadvance(4);
		ɵɵconditional(-1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.showTodayBtn || ctx_r1.showClearBtn ? 8 : -1);
		ɵɵadvance();
		ɵɵconditional(ctx_r1.customRanges && ctx_r1.customRanges.length > 0 ? 9 : -1);
	}
}
var BsDatepickerConfig = class BsDatepickerConfig {
	constructor() {
		/** sets use adaptive position */
		this.adaptivePosition = false;
		/** sets use UTC date time format */
		this.useUtc = false;
		/** turn on/off animation */
		this.isAnimated = false;
		/**
		* The view that the datepicker should start in
		*/
		this.startView = "day";
		/**
		* If true, returns focus to the datepicker / daterangepicker input after date selection
		*/
		this.returnFocusToInput = false;
		/** CSS class which will be applied to datepicker container,
		* usually used to set color theme
		*/
		this.containerClass = "theme-green";
		this.displayMonths = 1;
		/**
		* Allows to hide week numbers in datepicker
		*/
		this.showWeekNumbers = true;
		this.dateInputFormat = "L";
		this.rangeSeparator = " - ";
		/**
		* Date format for date range input field
		*/
		this.rangeInputFormat = "L";
		this.monthTitle = "MMMM";
		this.yearTitle = "YYYY";
		this.dayLabel = "D";
		this.monthLabel = "MMMM";
		this.yearLabel = "YYYY";
		this.weekNumbers = "w";
		/**
		* Shows 'today' button
		*/
		this.showTodayButton = false;
		/**
		* Shows clear button
		*/
		this.showClearButton = false;
		/**
		* Positioning of 'today' button
		*/
		this.todayPosition = "center";
		/**
		* Positioning of 'clear' button
		*/
		this.clearPosition = "right";
		/**
		* Label for 'today' button
		*/
		this.todayButtonLabel = "Today";
		/**
		* Label for 'clear' button
		*/
		this.clearButtonLabel = "Clear";
		/**
		* Label for 'custom range' button
		*/
		this.customRangeButtonLabel = "Custom Range";
		/**
		* Shows timepicker under datepicker
		*/
		this.withTimepicker = false;
		/**
		* Set allowed positions of container.
		*/
		this.allowedPositions = ["top", "bottom"];
		/**
		* Set rule for datepicker closing. If value is true datepicker closes only if date is changed, if user changes only time datepicker doesn't close. It is available only if property withTimepicker is set true
		* */
		this.keepDatepickerOpened = false;
		/**
		* Allows keep invalid dates in range. Can be used with minDate, maxDate
		* */
		this.keepDatesOutOfRules = false;
	}
	static {
		this.ɵfac = function BsDatepickerConfig_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerConfig)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDatepickerConfig,
			factory: BsDatepickerConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var DATEPICKER_ANIMATION_DURATION_MS = 220;
var DATEPICKER_ANIMATION_TIMING = `${DATEPICKER_ANIMATION_DURATION_MS}ms cubic-bezier(0, 0, 0.2, 1)`;
var BsDatepickerAbstractComponent = class {
	constructor() {
		this.containerClass = "";
		this.customRanges = [];
		this.chosenRange = [];
		this._daysCalendarSub = new Subscription();
		this.selectedTimeSub = new Subscription();
	}
	set minDate(value) {
		this._effects?.setMinDate(value);
	}
	set maxDate(value) {
		this._effects?.setMaxDate(value);
	}
	set daysDisabled(value) {
		this._effects?.setDaysDisabled(value);
	}
	set datesDisabled(value) {
		this._effects?.setDatesDisabled(value);
	}
	set datesEnabled(value) {
		this._effects?.setDatesEnabled(value);
	}
	set isDisabled(value) {
		this._effects?.setDisabled(value);
	}
	set dateCustomClasses(value) {
		this._effects?.setDateCustomClasses(value);
	}
	set dateTooltipTexts(value) {
		this._effects?.setDateTooltipTexts(value);
	}
	set daysCalendar$(value) {
		this._daysCalendar$ = value;
		this._daysCalendarSub.unsubscribe();
		this._daysCalendarSub.add(this._daysCalendar$.subscribe((value) => {
			this.multipleCalendars = !!value && value.length > 1;
		}));
	}
	get daysCalendar$() {
		return this._daysCalendar$;
	}
	setViewMode(event) {}
	navigateTo(event) {}
	dayHoverHandler(event) {}
	weekHoverHandler(event) {}
	monthHoverHandler(event) {}
	yearHoverHandler(event) {}
	timeSelectHandler(date, index) {}
	daySelectHandler(day) {}
	monthSelectHandler(event) {}
	yearSelectHandler(event) {}
	setRangeOnCalendar(dates) {}
	setToday() {}
	clearDate() {}
	_stopPropagation(event) {
		event.stopPropagation();
	}
};
var BsDatepickerActions = class BsDatepickerActions {
	static {
		this.CALCULATE = "[datepicker] calculate dates matrix";
	}
	static {
		this.FORMAT = "[datepicker] format datepicker values";
	}
	static {
		this.FLAG = "[datepicker] set flags";
	}
	static {
		this.SELECT = "[datepicker] select date";
	}
	static {
		this.NAVIGATE_OFFSET = "[datepicker] shift view date";
	}
	static {
		this.NAVIGATE_TO = "[datepicker] change view date";
	}
	static {
		this.SET_OPTIONS = "[datepicker] update render options";
	}
	static {
		this.HOVER = "[datepicker] hover date";
	}
	static {
		this.CHANGE_VIEWMODE = "[datepicker] switch view mode";
	}
	static {
		this.SET_MIN_DATE = "[datepicker] set min date";
	}
	static {
		this.SET_MAX_DATE = "[datepicker] set max date";
	}
	static {
		this.SET_DAYSDISABLED = "[datepicker] set days disabled";
	}
	static {
		this.SET_DATESDISABLED = "[datepicker] set dates disabled";
	}
	static {
		this.SET_DATESENABLED = "[datepicker] set dates enabled";
	}
	static {
		this.SET_IS_DISABLED = "[datepicker] set is disabled";
	}
	static {
		this.SET_DATE_CUSTOM_CLASSES = "[datepicker] set date custom classes";
	}
	static {
		this.SET_DATE_TOOLTIP_TEXTS = "[datepicker] set date tooltip texts";
	}
	static {
		this.SET_LOCALE = "[datepicker] set datepicker locale";
	}
	static {
		this.SELECT_TIME = "[datepicker] select time";
	}
	static {
		this.SELECT_RANGE = "[daterangepicker] select dates range";
	}
	calculate() {
		return { type: BsDatepickerActions.CALCULATE };
	}
	format() {
		return { type: BsDatepickerActions.FORMAT };
	}
	flag() {
		return { type: BsDatepickerActions.FLAG };
	}
	select(date) {
		return {
			type: BsDatepickerActions.SELECT,
			payload: date
		};
	}
	selectTime(date, index) {
		return {
			type: BsDatepickerActions.SELECT_TIME,
			payload: {
				date,
				index
			}
		};
	}
	changeViewMode(event) {
		return {
			type: BsDatepickerActions.CHANGE_VIEWMODE,
			payload: event
		};
	}
	navigateTo(event) {
		return {
			type: BsDatepickerActions.NAVIGATE_TO,
			payload: event
		};
	}
	navigateStep(step) {
		return {
			type: BsDatepickerActions.NAVIGATE_OFFSET,
			payload: step
		};
	}
	setOptions(options) {
		return {
			type: BsDatepickerActions.SET_OPTIONS,
			payload: options
		};
	}
	selectRange(value) {
		return {
			type: BsDatepickerActions.SELECT_RANGE,
			payload: value
		};
	}
	hoverDay(event) {
		return {
			type: BsDatepickerActions.HOVER,
			payload: event.isHovered ? event.cell.date : null
		};
	}
	minDate(date) {
		return {
			type: BsDatepickerActions.SET_MIN_DATE,
			payload: date
		};
	}
	maxDate(date) {
		return {
			type: BsDatepickerActions.SET_MAX_DATE,
			payload: date
		};
	}
	daysDisabled(days) {
		return {
			type: BsDatepickerActions.SET_DAYSDISABLED,
			payload: days
		};
	}
	datesDisabled(dates) {
		return {
			type: BsDatepickerActions.SET_DATESDISABLED,
			payload: dates
		};
	}
	datesEnabled(dates) {
		return {
			type: BsDatepickerActions.SET_DATESENABLED,
			payload: dates
		};
	}
	isDisabled(value) {
		return {
			type: BsDatepickerActions.SET_IS_DISABLED,
			payload: value
		};
	}
	setDateCustomClasses(value) {
		return {
			type: BsDatepickerActions.SET_DATE_CUSTOM_CLASSES,
			payload: value
		};
	}
	setDateTooltipTexts(value) {
		return {
			type: BsDatepickerActions.SET_DATE_TOOLTIP_TEXTS,
			payload: value
		};
	}
	setLocale(locale) {
		return {
			type: BsDatepickerActions.SET_LOCALE,
			payload: locale
		};
	}
	static {
		this.ɵfac = function BsDatepickerActions_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerActions)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDatepickerActions,
			factory: BsDatepickerActions.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerActions, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], null, null);
})();
var BsLocaleService = class BsLocaleService {
	constructor() {
		this._defaultLocale = "en";
		this._locale = new BehaviorSubject(this._defaultLocale);
		this._localeChange = this._locale.asObservable();
	}
	get locale() {
		return this._locale;
	}
	get localeChange() {
		return this._localeChange;
	}
	get currentLocale() {
		return this._locale.getValue();
	}
	use(locale) {
		if (locale === this.currentLocale) return;
		this._locale.next(locale);
	}
	static {
		this.ɵfac = function BsLocaleService_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsLocaleService)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsLocaleService,
			factory: BsLocaleService.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsLocaleService, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], null, null);
})();
var BsDatepickerEffects = class BsDatepickerEffects {
	constructor(_actions, _localeService) {
		this._actions = _actions;
		this._localeService = _localeService;
		this._subs = [];
	}
	init(_bsDatepickerStore) {
		this._store = _bsDatepickerStore;
		return this;
	}
	/** setters */
	setValue(value) {
		this._store?.dispatch(this._actions.select(value));
	}
	setRangeValue(value) {
		this._store?.dispatch(this._actions.selectRange(value));
	}
	setMinDate(value) {
		this._store?.dispatch(this._actions.minDate(value));
		return this;
	}
	setMaxDate(value) {
		this._store?.dispatch(this._actions.maxDate(value));
		return this;
	}
	setDaysDisabled(value) {
		this._store?.dispatch(this._actions.daysDisabled(value));
		return this;
	}
	setDatesDisabled(value) {
		this._store?.dispatch(this._actions.datesDisabled(value));
		return this;
	}
	setDatesEnabled(value) {
		this._store?.dispatch(this._actions.datesEnabled(value));
		return this;
	}
	setDisabled(value) {
		this._store?.dispatch(this._actions.isDisabled(value));
		return this;
	}
	setDateCustomClasses(value) {
		this._store?.dispatch(this._actions.setDateCustomClasses(value));
		return this;
	}
	setDateTooltipTexts(value) {
		this._store?.dispatch(this._actions.setDateTooltipTexts(value));
		return this;
	}
	setOptions(_config) {
		const _options = Object.assign({ locale: this._localeService.currentLocale }, _config);
		this._store?.dispatch(this._actions.setOptions(_options));
		return this;
	}
	/** view to mode bindings */
	setBindings(container) {
		if (!this._store) return this;
		container.selectedTime = this._store.select((state) => state.selectedTime).pipe(filter((times) => !!times));
		container.daysCalendar$ = this._store.select((state) => state.flaggedMonths).pipe(filter((months) => !!months));
		container.monthsCalendar = this._store.select((state) => state.flaggedMonthsCalendar).pipe(filter((months) => !!months));
		container.yearsCalendar = this._store.select((state) => state.yearsCalendarFlagged).pipe(filter((years) => !!years));
		container.viewMode = this._store.select((state) => state.view?.mode);
		container.options$ = combineLatest([this._store.select((state) => state.showWeekNumbers), this._store.select((state) => state.displayMonths)]).pipe(map((latest) => ({
			showWeekNumbers: latest[0],
			displayMonths: latest[1]
		})));
		return this;
	}
	/** event handlers */
	setEventHandlers(container) {
		container.setViewMode = (event) => {
			this._store?.dispatch(this._actions.changeViewMode(event));
		};
		container.navigateTo = (event) => {
			this._store?.dispatch(this._actions.navigateStep(event.step));
		};
		container.dayHoverHandler = (event) => {
			const _cell = event.cell;
			if (_cell.isOtherMonth || _cell.isDisabled) return;
			this._store?.dispatch(this._actions.hoverDay(event));
			_cell.isHovered = event.isHovered;
		};
		container.monthHoverHandler = (event) => {
			event.cell.isHovered = event.isHovered;
		};
		container.yearHoverHandler = (event) => {
			event.cell.isHovered = event.isHovered;
		};
		return this;
	}
	registerDatepickerSideEffects() {
		if (!this._store) return this;
		this._subs.push(this._store.select((state) => state.view).subscribe(() => {
			this._store?.dispatch(this._actions.calculate());
		}));
		this._subs.push(this._store.select((state) => state.monthsModel).pipe(filter((monthModel) => !!monthModel)).subscribe(() => this._store?.dispatch(this._actions.format())));
		this._subs.push(this._store.select((state) => state.formattedMonths).pipe(filter((month) => !!month)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.selectedDate).pipe(filter((selectedDate) => !!selectedDate)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.selectedRange).pipe(filter((selectedRange) => !!selectedRange)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.monthsCalendar).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.yearsCalendarModel).pipe(filter((state) => !!state)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.hoveredDate).pipe(filter((hoveredDate) => !!hoveredDate)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.dateCustomClasses).pipe(filter((dateCustomClasses) => !!dateCustomClasses)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._store.select((state) => state.dateTooltipTexts).pipe(filter((dateTooltipTexts) => !!dateTooltipTexts)).subscribe(() => this._store?.dispatch(this._actions.flag())));
		this._subs.push(this._localeService.localeChange.subscribe((locale) => this._store?.dispatch(this._actions.setLocale(locale))));
		return this;
	}
	destroy() {
		for (const sub of this._subs) sub.unsubscribe();
	}
	static {
		this.ɵfac = function BsDatepickerEffects_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerEffects)(ɵɵinject(BsDatepickerActions), ɵɵinject(BsLocaleService));
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDatepickerEffects,
			factory: BsDatepickerEffects.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerEffects, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], () => [{ type: BsDatepickerActions }, { type: BsLocaleService }], null);
})();
var defaultMonthOptions = {
	width: 7,
	height: 6
};
var dayInMilliseconds = 1440 * 60 * 1e3;
var _initialView = {
	date: /* @__PURE__ */ new Date(),
	mode: "day"
};
var initialDatepickerState = Object.assign(new BsDatepickerConfig(), {
	locale: "en",
	view: _initialView,
	selectedRange: [],
	selectedTime: [],
	monthViewOptions: defaultMonthOptions
});
function getStartingDayOfCalendar(date, options) {
	if (isFirstDayOfWeek(date, options.firstDayOfWeek)) return date;
	return shiftDate(date, { day: -calculateDateOffset(getDay(date), options.firstDayOfWeek) });
}
function calculateDateOffset(weekday, startingDayOffset) {
	const _startingDayOffset = Number(startingDayOffset);
	if (isNaN(_startingDayOffset)) return 0;
	if (_startingDayOffset === 0) return weekday;
	const offset = weekday - _startingDayOffset % 7;
	return offset < 0 ? offset + 7 : offset;
}
function isMonthDisabled(date, min, max) {
	const minBound = min && isBefore(endOf(date, "month"), min, "day");
	const maxBound = max && isAfter(startOf(date, "month"), max, "day");
	return minBound || maxBound || false;
}
function isYearDisabled(date, min, max) {
	const minBound = min && isBefore(endOf(date, "year"), min, "day");
	const maxBound = max && isAfter(startOf(date, "year"), max, "day");
	return minBound || maxBound || false;
}
function isDisabledDate(date, datesDisabled, unit) {
	if (!datesDisabled || !isArray(datesDisabled) || !datesDisabled.length) return false;
	if (unit && unit === "year" && !datesDisabled[0].getDate()) return datesDisabled.some((dateDisabled) => isSame(date, dateDisabled, "year"));
	return datesDisabled.some((dateDisabled) => isSame(date, dateDisabled, "date"));
}
function isEnabledDate(date, datesEnabled, unit) {
	if (!datesEnabled || !isArray(datesEnabled) || !datesEnabled.length) return false;
	return !datesEnabled.some((enabledDate) => isSame(date, enabledDate, unit || "date"));
}
function getYearsCalendarInitialDate(state, calendarIndex = 0) {
	const model = state && state.yearsCalendarModel && state.yearsCalendarModel[calendarIndex];
	return model?.years[0] && model.years[0][0] && model.years[0][0].date;
}
function checkRangesWithMaxDate(ranges, maxDate) {
	if (!ranges) return ranges;
	if (!maxDate) return ranges;
	if (!ranges.length && !ranges[0].value) return ranges;
	ranges.forEach((item) => {
		if (!item || !item.value) return ranges;
		if (item.value instanceof Date) return ranges;
		if (!(item.value instanceof Array && item.value.length)) return ranges;
		item.value = compareDateWithMaxDateHelper(item.value, maxDate);
		return ranges;
	});
	return ranges;
}
function checkBsValue(date, maxDate) {
	if (!date) return date;
	if (!maxDate) return date;
	if (date instanceof Array && !date.length) return date;
	if (date instanceof Date) return date;
	return compareDateWithMaxDateHelper(date, maxDate);
}
function compareDateWithMaxDateHelper(date, maxDate) {
	if (date instanceof Array) return date.map((item) => {
		if (!item) return item;
		if (isAfter(item, maxDate, "date")) item = maxDate;
		return item;
	});
	return date;
}
function setCurrentTimeOnDateSelect(value) {
	if (!value) return value;
	return setCurrentTimeHelper(value);
}
function setDateRangesCurrentTimeOnDateSelect(value) {
	if (!value?.length) return value;
	value.map((date) => {
		if (!date) return date;
		return setCurrentTimeHelper(date);
	});
	return value;
}
function setCurrentTimeHelper(date) {
	const now = /* @__PURE__ */ new Date();
	date.setMilliseconds(now.getMilliseconds());
	date.setSeconds(now.getSeconds());
	date.setMinutes(now.getMinutes());
	date.setHours(now.getHours());
	return date;
}
function createMatrix(options, fn) {
	let prevValue = options.initialDate;
	const matrix = new Array(options.height);
	for (let i = 0; i < options.height; i++) {
		matrix[i] = new Array(options.width);
		for (let j = 0; j < options.width; j++) {
			matrix[i][j] = fn(prevValue);
			prevValue = shiftDate(prevValue, options.shift);
		}
	}
	return matrix;
}
function calcDaysCalendar(startingDate, options) {
	const firstDay = getFirstDayOfMonth(startingDate);
	const initialDate = getStartingDayOfCalendar(firstDay, options);
	return {
		daysMatrix: createMatrix({
			width: options.width || 0,
			height: options.height || 0,
			initialDate,
			shift: { day: 1 }
		}, (date) => date),
		month: firstDay
	};
}
function formatDaysCalendar(daysCalendar, formatOptions, monthIndex) {
	return {
		month: daysCalendar.month,
		monthTitle: formatDate(daysCalendar.month, formatOptions.monthTitle, formatOptions.locale),
		yearTitle: formatDate(daysCalendar.month, formatOptions.yearTitle, formatOptions.locale),
		weekNumbers: getWeekNumbers(daysCalendar.daysMatrix, formatOptions.weekNumbers, formatOptions.locale),
		weekdays: getShiftedWeekdays(formatOptions.locale),
		weeks: daysCalendar.daysMatrix.map((week, weekIndex) => ({ days: week.map((date, dayIndex) => ({
			date,
			label: formatDate(date, formatOptions.dayLabel, formatOptions.locale),
			monthIndex,
			weekIndex,
			dayIndex
		})) })),
		hideLeftArrow: false,
		hideRightArrow: false,
		disableLeftArrow: false,
		disableRightArrow: false
	};
}
function getWeekNumbers(daysMatrix, format, locale) {
	return daysMatrix.map((days) => days[0] ? formatDate(days[0], format, locale) : "");
}
function getShiftedWeekdays(locale) {
	const _locale = getLocale(locale);
	const weekdays = _locale.weekdaysShort();
	const firstDayOfWeek = _locale.firstDayOfWeek();
	return [...weekdays.slice(firstDayOfWeek), ...weekdays.slice(0, firstDayOfWeek)];
}
function flagDaysCalendar(formattedMonth, options) {
	formattedMonth.weeks.forEach((week) => {
		week.days.forEach((day, dayIndex) => {
			const isOtherMonth = !isSameMonth(day.date, formattedMonth.month);
			const isHovered = !isOtherMonth && isSameDay$1(day.date, options.hoveredDate);
			const isSelectionStart = !isOtherMonth && options.selectedRange && isSameDay$1(day.date, options.selectedRange[0]);
			const isSelectionEnd = !isOtherMonth && options.selectedRange && isSameDay$1(day.date, options.selectedRange[1]);
			const isSelected = !isOtherMonth && isSameDay$1(day.date, options.selectedDate) || isSelectionStart || isSelectionEnd;
			const isInRange = !isOtherMonth && options.selectedRange && isDateInRange(day.date, options.selectedRange, options.hoveredDate);
			const isDisabled = options.isDisabled || isBefore(day.date, options.minDate, "day") || isAfter(day.date, options.maxDate, "day") || isDisabledDay(day.date, options.daysDisabled) || isDisabledDate(day.date, options.datesDisabled) || isEnabledDate(day.date, options.datesEnabled);
			const currentDate = /* @__PURE__ */ new Date();
			const isToday = !isOtherMonth && isSameDay$1(day.date, currentDate);
			const customClasses = options.dateCustomClasses && options.dateCustomClasses.map((dcc) => isSameDay$1(day.date, dcc.date) ? dcc.classes : []).reduce((previousValue, currentValue) => previousValue.concat(currentValue), []).join(" ") || "";
			const tooltipText = options.dateTooltipTexts && options.dateTooltipTexts.map((tt) => isSameDay$1(day.date, tt.date) ? tt.tooltipText : "").filter((text) => !!text).join(" ") || "";
			const newDay = Object.assign({}, day, {
				isOtherMonth,
				isHovered,
				isSelected,
				isSelectionStart,
				isSelectionEnd,
				isInRange,
				isDisabled,
				isToday,
				customClasses,
				tooltipText
			});
			if (day.isOtherMonth !== newDay.isOtherMonth || day.isHovered !== newDay.isHovered || day.isSelected !== newDay.isSelected || day.isSelectionStart !== newDay.isSelectionStart || day.isSelectionEnd !== newDay.isSelectionEnd || day.isDisabled !== newDay.isDisabled || day.isInRange !== newDay.isInRange || day.customClasses !== newDay.customClasses || day.tooltipText !== newDay.tooltipText) week.days[dayIndex] = newDay;
		});
	});
	formattedMonth.hideLeftArrow = options.isDisabled || !!options.monthIndex && options.monthIndex > 0 && options.monthIndex !== options.displayMonths;
	formattedMonth.hideRightArrow = options.isDisabled || (!!options.monthIndex || options.monthIndex === 0) && !!options.displayMonths && options.monthIndex < options.displayMonths && options.monthIndex + 1 !== options.displayMonths;
	formattedMonth.disableLeftArrow = isMonthDisabled(shiftDate(formattedMonth.month, { month: -1 }), options.minDate, options.maxDate);
	formattedMonth.disableRightArrow = isMonthDisabled(shiftDate(formattedMonth.month, { month: 1 }), options.minDate, options.maxDate);
	return formattedMonth;
}
function isDateInRange(date, selectedRange, hoveredDate) {
	if (!date || !selectedRange || !selectedRange[0]) return false;
	if (selectedRange[1]) return date > selectedRange[0] && date <= selectedRange[1];
	if (hoveredDate) return date > selectedRange[0] && date <= hoveredDate;
	return false;
}
function canSwitchMode(mode, minMode) {
	return minMode ? mode >= minMode : true;
}
var height$1 = 4;
var width$1 = 3;
var shift$1 = { month: 1 };
function formatMonthsCalendar(viewDate, formatOptions) {
	return {
		months: createMatrix({
			width: width$1,
			height: height$1,
			initialDate: startOf(viewDate, "year"),
			shift: shift$1
		}, (date) => ({
			date,
			label: formatDate(date, formatOptions.monthLabel, formatOptions.locale)
		})),
		monthTitle: "",
		yearTitle: formatDate(viewDate, formatOptions.yearTitle, formatOptions.locale),
		hideRightArrow: false,
		hideLeftArrow: false,
		disableRightArrow: false,
		disableLeftArrow: false
	};
}
function flagMonthsCalendar(monthCalendar, options) {
	monthCalendar.months.forEach((months, rowIndex) => {
		months.forEach((month, monthIndex) => {
			let isSelected;
			const isHovered = isSameMonth(month.date, options.hoveredMonth);
			const isDisabled = options.isDisabled || isDisabledDate(month.date, options.datesDisabled) || isEnabledDate(month.date, options.datesEnabled, "month") || isMonthDisabled(month.date, options.minDate, options.maxDate);
			if (!options.selectedDate && options.selectedRange) {
				isSelected = isSameMonth(month.date, options.selectedRange[0]);
				if (!isSelected) isSelected = isSameMonth(month.date, options.selectedRange[1]);
			} else isSelected = isSameMonth(month.date, options.selectedDate);
			const newMonth = Object.assign(month, {
				isHovered,
				isDisabled,
				isSelected
			});
			if (month.isHovered !== newMonth.isHovered || month.isDisabled !== newMonth.isDisabled || month.isSelected !== newMonth.isSelected) monthCalendar.months[rowIndex][monthIndex] = newMonth;
		});
	});
	monthCalendar.hideLeftArrow = !!options.monthIndex && options.monthIndex > 0 && options.monthIndex !== options.displayMonths;
	monthCalendar.hideRightArrow = (!!options.monthIndex || options.monthIndex === 0) && (!!options.displayMonths || options.displayMonths === 0) && options.monthIndex < options.displayMonths && options.monthIndex + 1 !== options.displayMonths;
	monthCalendar.disableLeftArrow = isYearDisabled(shiftDate(monthCalendar.months[0][0].date, { year: -1 }), options.minDate, options.maxDate);
	monthCalendar.disableRightArrow = isYearDisabled(shiftDate(monthCalendar.months[0][0].date, { year: 1 }), options.minDate, options.maxDate);
	return monthCalendar;
}
var height = 4;
var width = 4;
var yearsPerCalendar = height * width;
var initialYearShift = (Math.floor(yearsPerCalendar / 2) - 1) * -1;
var shift = { year: 1 };
function formatYearsCalendar(viewDate, formatOptions, previousInitialDate) {
	const yearsMatrix = createMatrix({
		width,
		height,
		initialDate: calculateInitialDate(viewDate, previousInitialDate),
		shift
	}, (date) => ({
		date,
		label: formatDate(date, formatOptions.yearLabel, formatOptions.locale)
	}));
	return {
		years: yearsMatrix,
		monthTitle: "",
		yearTitle: formatYearRangeTitle(yearsMatrix, formatOptions),
		hideLeftArrow: false,
		hideRightArrow: false,
		disableLeftArrow: false,
		disableRightArrow: false
	};
}
function calculateInitialDate(viewDate, previousInitialDate) {
	if (previousInitialDate && viewDate.getFullYear() >= previousInitialDate.getFullYear() && viewDate.getFullYear() < previousInitialDate.getFullYear() + yearsPerCalendar) return previousInitialDate;
	return shiftDate(viewDate, { year: initialYearShift });
}
function formatYearRangeTitle(yearsMatrix, formatOptions) {
	return `${formatDate(yearsMatrix[0][0].date, formatOptions.yearTitle, formatOptions.locale)} - ${formatDate(yearsMatrix[height - 1][width - 1].date, formatOptions.yearTitle, formatOptions.locale)}`;
}
function flagYearsCalendar(yearsCalendar, options) {
	yearsCalendar.years.forEach((years, rowIndex) => {
		years.forEach((year, yearIndex) => {
			let isSelected;
			const isHovered = isSameYear(year.date, options.hoveredYear);
			const isDisabled = options.isDisabled || isDisabledDate(year.date, options.datesDisabled, "year") || isEnabledDate(year.date, options.datesEnabled, "year") || isYearDisabled(year.date, options.minDate, options.maxDate);
			if (!options.selectedDate && options.selectedRange) {
				isSelected = isSameYear(year.date, options.selectedRange[0]);
				if (!isSelected) isSelected = isSameYear(year.date, options.selectedRange[1]);
			} else isSelected = isSameYear(year.date, options.selectedDate);
			const newMonth = Object.assign(year, {
				isHovered,
				isDisabled,
				isSelected
			});
			if (year.isHovered !== newMonth.isHovered || year.isDisabled !== newMonth.isDisabled || year.isSelected !== newMonth.isSelected) yearsCalendar.years[rowIndex][yearIndex] = newMonth;
		});
	});
	yearsCalendar.hideLeftArrow = !!options.yearIndex && options.yearIndex > 0 && options.yearIndex !== options.displayMonths;
	yearsCalendar.hideRightArrow = !!options.yearIndex && !!options.displayMonths && options.yearIndex < options.displayMonths && options.yearIndex + 1 !== options.displayMonths;
	yearsCalendar.disableLeftArrow = isYearDisabled(shiftDate(yearsCalendar.years[0][0].date, { year: -1 }), options.minDate, options.maxDate);
	const i = yearsCalendar.years.length - 1;
	const j = yearsCalendar.years[i].length - 1;
	yearsCalendar.disableRightArrow = isYearDisabled(shiftDate(yearsCalendar.years[i][j].date, { year: 1 }), options.minDate, options.maxDate);
	return yearsCalendar;
}
function copyTime(sourceDate, time) {
	if (!sourceDate || !isNaN(sourceDate.getTime())) return;
	sourceDate.setHours(time.getHours());
	sourceDate.setMinutes(time.getMinutes());
	sourceDate.setSeconds(time.getSeconds());
	sourceDate.setMilliseconds(time.getMilliseconds());
}
function bsDatepickerReducer(state = initialDatepickerState, action) {
	switch (action.type) {
		case BsDatepickerActions.CALCULATE: return calculateReducer(state);
		case BsDatepickerActions.FORMAT: return formatReducer(state);
		case BsDatepickerActions.FLAG: return flagReducer(state);
		case BsDatepickerActions.NAVIGATE_OFFSET: return navigateOffsetReducer(state, action);
		case BsDatepickerActions.NAVIGATE_TO: {
			const payload = action.payload;
			if (!state.view || !payload.unit) return state;
			const date = setFullDate(state.view.date, payload.unit);
			let newState;
			let mode;
			if (canSwitchMode(payload.viewMode, state.minMode)) {
				mode = payload.viewMode;
				newState = { view: {
					date,
					mode
				} };
			} else {
				mode = state.view.mode;
				newState = {
					selectedDate: date,
					view: {
						date,
						mode
					}
				};
			}
			return Object.assign({}, state, newState);
		}
		case BsDatepickerActions.CHANGE_VIEWMODE: {
			if (!canSwitchMode(action.payload, state.minMode) || !state.view) return state;
			const newState = { view: {
				date: state.view.date,
				mode: action.payload
			} };
			return Object.assign({}, state, newState);
		}
		case BsDatepickerActions.HOVER: return Object.assign({}, state, { hoveredDate: action.payload });
		case BsDatepickerActions.SELECT: {
			if (!state.view) return state;
			const newState = {
				selectedDate: action.payload,
				view: state.view
			};
			if (Array.isArray(state.selectedTime)) {
				const _time = state.selectedTime[0];
				if (newState.selectedDate && _time) copyTime(newState.selectedDate, _time);
			}
			newState.view = {
				mode: state.view.mode,
				date: getViewDate(action.payload || state.view.date, state.minDate, state.maxDate)
			};
			return Object.assign({}, state, newState);
		}
		case BsDatepickerActions.SELECT_TIME: {
			const { date, index } = action.payload;
			const selectedTime = state.selectedTime ? [...state.selectedTime] : [];
			selectedTime[index] = date;
			return Object.assign({}, state, { selectedTime });
		}
		case BsDatepickerActions.SET_OPTIONS: {
			if (!state.view) return state;
			const newState = action.payload;
			newState.view = {
				mode: newState.minMode ? newState.minMode : state.view.mode,
				date: getViewDate(isDateValid(newState.value) && newState.value || isArray(newState.value) && isDateValid(newState.value[0]) && newState.value[0] || state.view.date, newState.minDate, newState.maxDate)
			};
			if (newState.value) {
				if (isArray(newState.value)) {
					newState.selectedRange = newState.value;
					newState.selectedTime = newState.value.map((i) => i);
				}
				if (newState.value instanceof Date) {
					newState.selectedDate = newState.value;
					newState.selectedTime = [newState.value];
				}
			}
			return Object.assign({}, state, newState);
		}
		case BsDatepickerActions.SELECT_RANGE: {
			if (!state.view) return state;
			const newState = {
				selectedRange: action.payload,
				view: state.view
			};
			newState.selectedRange?.forEach((dte, index) => {
				if (Array.isArray(state.selectedTime)) {
					const _time = state.selectedTime[index];
					if (_time) copyTime(dte, _time);
				}
			});
			newState.view = {
				mode: state.view.mode,
				date: getViewDate(action.payload && action.payload[0] || state.view.date, state.minDate, state.maxDate)
			};
			return Object.assign({}, state, newState);
		}
		case BsDatepickerActions.SET_MIN_DATE: return Object.assign({}, state, { minDate: action.payload });
		case BsDatepickerActions.SET_MAX_DATE: return Object.assign({}, state, { maxDate: action.payload });
		case BsDatepickerActions.SET_IS_DISABLED: return Object.assign({}, state, { isDisabled: action.payload });
		case BsDatepickerActions.SET_DATE_CUSTOM_CLASSES: return Object.assign({}, state, { dateCustomClasses: action.payload });
		case BsDatepickerActions.SET_DATE_TOOLTIP_TEXTS: return Object.assign({}, state, { dateTooltipTexts: action.payload });
		default: return state;
	}
}
function calculateReducer(state) {
	if (!state.view) return state;
	let displayMonths;
	if (state.displayOneMonthRange && isDisplayOneMonth(state.view.date, state.minDate, state.maxDate)) displayMonths = 1;
	else displayMonths = state.displayMonths || 1;
	let viewDate = state.view.date;
	if (state.view.mode === "day" && state.monthViewOptions) {
		if (state.showPreviousMonth && state.selectedRange && state.selectedRange.length === 0) viewDate = shiftDate(viewDate, { month: -1 });
		state.monthViewOptions.firstDayOfWeek = getLocale(state.locale).firstDayOfWeek();
		let monthsModel = new Array(displayMonths);
		for (let monthIndex = 0; monthIndex < displayMonths; monthIndex++) {
			monthsModel[monthIndex] = calcDaysCalendar(viewDate, state.monthViewOptions);
			viewDate = shiftDate(viewDate, { month: 1 });
		}
		if (state.preventChangeToNextMonth && state.flaggedMonths && state.hoveredDate) {
			const viewMonth = calcDaysCalendar(state.view.date, state.monthViewOptions);
			if (state.flaggedMonths.length && state.flaggedMonths[1].month.getMonth() === viewMonth.month.getMonth()) monthsModel = state.flaggedMonths.map((item) => {
				if (state.monthViewOptions) return calcDaysCalendar(item.month, state.monthViewOptions);
				return null;
			}).filter((item) => item !== null);
		}
		return Object.assign({}, state, { monthsModel });
	}
	if (state.view.mode === "month") {
		const monthsCalendar = new Array(displayMonths);
		for (let calendarIndex = 0; calendarIndex < displayMonths; calendarIndex++) {
			monthsCalendar[calendarIndex] = formatMonthsCalendar(viewDate, getFormatOptions(state));
			viewDate = shiftDate(viewDate, { year: 1 });
		}
		return Object.assign({}, state, { monthsCalendar });
	}
	if (state.view.mode === "year") {
		const yearsCalendarModel = new Array(displayMonths);
		for (let calendarIndex = 0; calendarIndex < displayMonths; calendarIndex++) {
			yearsCalendarModel[calendarIndex] = formatYearsCalendar(viewDate, getFormatOptions(state), state.minMode === "year" ? getYearsCalendarInitialDate(state, calendarIndex) : void 0);
			viewDate = shiftDate(viewDate, { year: yearsPerCalendar });
		}
		return Object.assign({}, state, { yearsCalendarModel });
	}
	return state;
}
function formatReducer(state) {
	if (!state.view) return state;
	if (state.view.mode === "day" && state.monthsModel) {
		const formattedMonths = state.monthsModel.map((month, monthIndex) => formatDaysCalendar(month, getFormatOptions(state), monthIndex));
		return Object.assign({}, state, { formattedMonths });
	}
	const displayMonths = state.displayMonths || 1;
	let viewDate = state.view.date;
	if (state.view.mode === "month") {
		const monthsCalendar = new Array(displayMonths);
		for (let calendarIndex = 0; calendarIndex < displayMonths; calendarIndex++) {
			monthsCalendar[calendarIndex] = formatMonthsCalendar(viewDate, getFormatOptions(state));
			viewDate = shiftDate(viewDate, { year: 1 });
		}
		return Object.assign({}, state, { monthsCalendar });
	}
	if (state.view.mode === "year") {
		const yearsCalendarModel = new Array(displayMonths);
		for (let calendarIndex = 0; calendarIndex < displayMonths; calendarIndex++) {
			yearsCalendarModel[calendarIndex] = formatYearsCalendar(viewDate, getFormatOptions(state));
			viewDate = shiftDate(viewDate, { year: 16 });
		}
		return Object.assign({}, state, { yearsCalendarModel });
	}
	return state;
}
function flagReducer(state) {
	if (!state.view) return state;
	const displayMonths = isDisplayOneMonth(state.view.date, state.minDate, state.maxDate) ? 1 : state.displayMonths;
	if (state.formattedMonths && state.view.mode === "day") {
		const flaggedMonths = state.formattedMonths.map((formattedMonth, monthIndex) => flagDaysCalendar(formattedMonth, {
			isDisabled: state.isDisabled,
			minDate: state.minDate,
			maxDate: state.maxDate,
			daysDisabled: state.daysDisabled,
			datesDisabled: state.datesDisabled,
			datesEnabled: state.datesEnabled,
			hoveredDate: state.hoveredDate,
			selectedDate: state.selectedDate,
			selectedRange: state.selectedRange,
			displayMonths,
			dateCustomClasses: state.dateCustomClasses,
			dateTooltipTexts: state.dateTooltipTexts,
			monthIndex
		}));
		return Object.assign({}, state, { flaggedMonths });
	}
	if (state.view.mode === "month" && state.monthsCalendar) {
		const flaggedMonthsCalendar = state.monthsCalendar.map((formattedMonth, monthIndex) => flagMonthsCalendar(formattedMonth, {
			isDisabled: state.isDisabled,
			minDate: state.minDate,
			maxDate: state.maxDate,
			hoveredMonth: state.hoveredMonth,
			selectedDate: state.selectedDate,
			datesDisabled: state.datesDisabled,
			datesEnabled: state.datesEnabled,
			selectedRange: state.selectedRange,
			displayMonths,
			monthIndex
		}));
		return Object.assign({}, state, { flaggedMonthsCalendar });
	}
	if (state.view.mode === "year" && state.yearsCalendarModel) {
		const yearsCalendarFlagged = state.yearsCalendarModel.map((formattedMonth, yearIndex) => flagYearsCalendar(formattedMonth, {
			isDisabled: state.isDisabled,
			minDate: state.minDate,
			maxDate: state.maxDate,
			hoveredYear: state.hoveredYear,
			selectedDate: state.selectedDate,
			datesDisabled: state.datesDisabled,
			datesEnabled: state.datesEnabled,
			selectedRange: state.selectedRange,
			displayMonths,
			yearIndex
		}));
		return Object.assign({}, state, { yearsCalendarFlagged });
	}
	return state;
}
function navigateOffsetReducer(state, action) {
	if (!state.view) return state;
	const date = shiftViewDate(state, action);
	if (!date) return state;
	const newState = { view: {
		mode: state.view.mode,
		date
	} };
	return Object.assign({}, state, newState);
}
function shiftViewDate(state, action) {
	if (!state.view) return;
	if (state.view.mode === "year" && state.minMode === "year") {
		const initialDate = getYearsCalendarInitialDate(state, 0);
		if (initialDate) return shiftDate(shiftDate(initialDate, { year: 7 }), action.payload);
	}
	return shiftDate(startOf(state.view.date, "month"), action.payload);
}
function getFormatOptions(state) {
	return {
		locale: state.locale,
		monthTitle: state.monthTitle,
		yearTitle: state.yearTitle,
		dayLabel: state.dayLabel,
		monthLabel: state.monthLabel,
		yearLabel: state.yearLabel,
		weekNumbers: state.weekNumbers
	};
}
/**
* if view date is provided (bsValue|ngModel) it should be shown
* if view date is not provider:
* if minDate>currentDate (default view value), show minDate
* if maxDate<currentDate(default view value) show maxDate
*/
function getViewDate(viewDate, minDate, maxDate) {
	const _date = Array.isArray(viewDate) ? viewDate[0] : viewDate;
	if (minDate && isAfter(minDate, _date, "day")) return minDate;
	if (maxDate && isBefore(maxDate, _date, "day")) return maxDate;
	return _date;
}
function isDisplayOneMonth(viewDate, minDate, maxDate) {
	if (maxDate && isSame(maxDate, viewDate, "day")) return true;
	return minDate && maxDate && minDate.getMonth() === maxDate.getMonth();
}
var BsDatepickerStore = class BsDatepickerStore extends MiniStore {
	constructor() {
		const _dispatcher = new BehaviorSubject({ type: "[datepicker] dispatcher init" });
		const state = new MiniState(initialDatepickerState, _dispatcher, bsDatepickerReducer);
		super(_dispatcher, bsDatepickerReducer, state);
	}
	static {
		this.ɵfac = function BsDatepickerStore_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerStore)();
		};
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDatepickerStore,
			factory: BsDatepickerStore.ɵfac,
			providedIn: "platform"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerStore, [{
		type: Injectable,
		args: [{ providedIn: "platform" }]
	}], () => [], null);
})();
var BsCustomDatesViewComponent = class BsCustomDatesViewComponent {
	constructor() {
		this.onSelect = new EventEmitter();
	}
	selectFromRanges(range) {
		this.onSelect.emit(range);
	}
	compareRanges(range) {
		const currentRange = range?.value;
		const selectedRange = this.selectedRange;
		if (Array.isArray(currentRange) && Array.isArray(selectedRange)) return new Date(currentRange[0]).setHours(0, 0, 0, 0) === new Date(selectedRange[0]).setHours(0, 0, 0, 0) && new Date(currentRange[1]).setHours(0, 0, 0, 0) === new Date(selectedRange[1]).setHours(0, 0, 0, 0);
		return JSON.stringify(currentRange) === JSON.stringify(selectedRange);
	}
	static {
		this.ɵfac = function BsCustomDatesViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsCustomDatesViewComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsCustomDatesViewComponent,
			selectors: [["bs-custom-date-view"]],
			inputs: {
				ranges: "ranges",
				selectedRange: "selectedRange",
				customRangeLabel: "customRangeLabel"
			},
			outputs: { onSelect: "onSelect" },
			decls: 3,
			vars: 0,
			consts: [
				[1, "bs-datepicker-predefined-btns"],
				[
					"type",
					"button",
					1,
					"btn",
					3,
					"selected"
				],
				[
					"type",
					"button",
					1,
					"btn",
					3,
					"click"
				]
			],
			template: function BsCustomDatesViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdomElementStart(0, "div", 0);
					ɵɵrepeaterCreate(1, BsCustomDatesViewComponent_For_2_Template, 2, 3, "button", 1, ɵɵrepeaterTrackByIdentity);
					ɵɵdomElementEnd();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵrepeater(ctx.ranges);
				}
			},
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsCustomDatesViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-custom-date-view",
			template: `
    <div class="bs-datepicker-predefined-btns">
      @for (range of ranges; track range) {
        <button
          type="button"
          class="btn"
          (click)="selectFromRanges(range)"
          [class.selected]="compareRanges(range)">
          {{ range.label }}
        </button>
      }
    </div>
    `,
			changeDetection: ChangeDetectionStrategy.OnPush,
			standalone: true,
			imports: []
		}]
	}], null, {
		ranges: [{ type: Input }],
		selectedRange: [{ type: Input }],
		customRangeLabel: [{ type: Input }],
		onSelect: [{ type: Output }]
	});
})();
/** *************** */
/** *************** */
var BsNavigationDirection;
(function(BsNavigationDirection) {
	BsNavigationDirection[BsNavigationDirection["UP"] = 0] = "UP";
	BsNavigationDirection[BsNavigationDirection["DOWN"] = 1] = "DOWN";
})(BsNavigationDirection || (BsNavigationDirection = {}));
var BsDatepickerNavigationViewComponent = class BsDatepickerNavigationViewComponent {
	constructor() {
		this.isDisabled = false;
		this.onNavigate = new EventEmitter();
		this.onViewMode = new EventEmitter();
	}
	navTo(down) {
		this.onNavigate.emit(down ? BsNavigationDirection.DOWN : BsNavigationDirection.UP);
	}
	view(viewMode) {
		if (this.isDisabled) return;
		this.onViewMode.emit(viewMode);
	}
	static {
		this.ɵfac = function BsDatepickerNavigationViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerNavigationViewComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDatepickerNavigationViewComponent,
			selectors: [["bs-datepicker-navigation-view"]],
			inputs: {
				calendar: "calendar",
				isDisabled: "isDisabled"
			},
			outputs: {
				onNavigate: "onNavigate",
				onViewMode: "onViewMode"
			},
			decls: 12,
			vars: 9,
			consts: [
				[
					"type",
					"button",
					1,
					"previous",
					3,
					"click",
					"disabled"
				],
				[
					"type",
					"button",
					1,
					"current",
					3,
					"click",
					"disabled"
				],
				[
					"type",
					"button",
					1,
					"next",
					3,
					"click",
					"disabled"
				]
			],
			template: function BsDatepickerNavigationViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdomElementStart(0, "button", 0);
					ɵɵdomListener("click", function BsDatepickerNavigationViewComponent_Template_button_click_0_listener() {
						return ctx.navTo(true);
					});
					ɵɵdomElementStart(1, "span");
					ɵɵtext(2, "‹");
					ɵɵdomElementEnd()();
					ɵɵconditionalCreate(3, BsDatepickerNavigationViewComponent_Conditional_3_Template, 4, 2);
					ɵɵtext(4, " ​ ");
					ɵɵdomElementStart(5, "button", 1);
					ɵɵdomListener("click", function BsDatepickerNavigationViewComponent_Template_button_click_5_listener() {
						return ctx.view("year");
					});
					ɵɵdomElementStart(6, "span");
					ɵɵtext(7);
					ɵɵdomElementEnd()();
					ɵɵtext(8, " ​ ");
					ɵɵdomElementStart(9, "button", 2);
					ɵɵdomListener("click", function BsDatepickerNavigationViewComponent_Template_button_click_9_listener() {
						return ctx.navTo(false);
					});
					ɵɵdomElementStart(10, "span");
					ɵɵtext(11, "›");
					ɵɵdomElementEnd()();
				}
				if (rf & 2) {
					ɵɵstyleProp("visibility", ctx.calendar.hideLeftArrow ? "hidden" : "visible");
					ɵɵdomProperty("disabled", ctx.calendar.disableLeftArrow);
					ɵɵadvance(3);
					ɵɵconditional(ctx.calendar && ctx.calendar.monthTitle ? 3 : -1);
					ɵɵadvance(2);
					ɵɵdomProperty("disabled", ctx.isDisabled);
					ɵɵadvance(2);
					ɵɵtextInterpolate(ctx.calendar.yearTitle);
					ɵɵadvance(2);
					ɵɵstyleProp("visibility", ctx.calendar.hideRightArrow ? "hidden" : "visible");
					ɵɵdomProperty("disabled", ctx.calendar.disableRightArrow);
				}
			},
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerNavigationViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-datepicker-navigation-view",
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: `
    <button class="previous"
      [disabled]="calendar.disableLeftArrow"
      [style.visibility]="calendar.hideLeftArrow ? 'hidden' : 'visible'"
      type="button"
      (click)="navTo(true)">
      <span>&lsaquo;</span>
    </button>
    
    @if (calendar && calendar.monthTitle) {
      &#8203;  <!-- zero-width space needed for correct alignment
      with preserveWhitespaces: false in Angular -->
      <button class="current"
        type="button"
        (click)="view('month')"
        [disabled]="isDisabled"
        ><span>{{ calendar.monthTitle }}</span>
      </button>
    }
    
    &#8203;  <!-- zero-width space needed for correct alignment
    with preserveWhitespaces: false in Angular -->
    
    <button
      class="current"
      (click)="view('year')"
      type="button"
      [disabled]="isDisabled"
      >
      <span>{{ calendar.yearTitle }}</span>
    </button>
    
    &#8203;  <!-- zero-width space needed for correct alignment
    with preserveWhitespaces: false in Angular -->
    
    <button class="next"
      [disabled]="calendar.disableRightArrow"
      [style.visibility]="calendar.hideRightArrow ? 'hidden' : 'visible'"
      type="button"
      (click)="navTo(false)"><span>&rsaquo;</span>
    </button>
    `,
			standalone: true,
			imports: []
		}]
	}], null, {
		calendar: [{ type: Input }],
		isDisabled: [{ type: Input }],
		onNavigate: [{ type: Output }],
		onViewMode: [{ type: Output }]
	});
})();
var BsTimepickerViewComponent = class BsTimepickerViewComponent {
	constructor() {
		this.ampm = "ok";
		this.hours = 0;
		this.minutes = 0;
	}
	static {
		this.ɵfac = function BsTimepickerViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsTimepickerViewComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsTimepickerViewComponent,
			selectors: [["bs-timepicker"]],
			decls: 16,
			vars: 3,
			consts: [
				[1, "bs-timepicker-container"],
				[1, "bs-timepicker-controls"],
				[
					"type",
					"button",
					1,
					"bs-decrease"
				],
				[
					"type",
					"text",
					"placeholder",
					"00",
					3,
					"value"
				],
				[
					"type",
					"button",
					1,
					"bs-increase"
				],
				[
					"type",
					"button",
					1,
					"switch-time-format"
				],
				[
					"src",
					"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAYAAABi8KSDAAABSElEQVQYV3XQPUvDUBQG4HNuagtVqc6KgouCv6GIuIntYBLB9hcIQpLStCAIV7DYmpTcRWcXqZio3Vwc/UCc/QEqfgyKGbr0I7nS1EiHeqYzPO/h5SD0jaxUZjmSLCB+OFb+UFINFwASAEAdpu9gaGXVyAHHFQBkHpKHc6a9dzECvADyY9sqlAMsK9W0jzxDXqeytr3mhQckxSji27TJJ5/rPmIpwJJq3HrtduriYOurv1a4i1p5HnhkG9OFymi0ReoO05cGwb+ayv4dysVygjeFmsP05f8wpZQ8fsdvfmuY9zjWSNqUtgYFVnOVReILYoBFzdQI5/GGFzNHhGbeZnopDGU29sZbscgldmC99w35VOATTycIMMcBXIfpSVGzZhA6C8hh00conln6VQ9TGgV32OEAKQC4DrBq7CJwd0ggR7Vq/rPrfgB+C3sGypY5DAAAAABJRU5ErkJggg==",
					"alt",
					""
				]
			],
			template: function BsTimepickerViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdomElementStart(0, "div", 0)(1, "div", 1)(2, "button", 2);
					ɵɵtext(3, "-");
					ɵɵdomElementEnd();
					ɵɵdomElement(4, "input", 3);
					ɵɵdomElementStart(5, "button", 4);
					ɵɵtext(6, "+");
					ɵɵdomElementEnd()();
					ɵɵdomElementStart(7, "div", 1)(8, "button", 2);
					ɵɵtext(9, "-");
					ɵɵdomElementEnd();
					ɵɵdomElement(10, "input", 3);
					ɵɵdomElementStart(11, "button", 4);
					ɵɵtext(12, "+");
					ɵɵdomElementEnd()();
					ɵɵdomElementStart(13, "button", 5);
					ɵɵtext(14);
					ɵɵdomElement(15, "img", 6);
					ɵɵdomElementEnd()();
				}
				if (rf & 2) {
					ɵɵadvance(4);
					ɵɵdomProperty("value", ctx.hours);
					ɵɵadvance(6);
					ɵɵdomProperty("value", ctx.minutes);
					ɵɵadvance(4);
					ɵɵtextInterpolate1("", ctx.ampm, " ");
				}
			},
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsTimepickerViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-timepicker",
			template: `
    <div class="bs-timepicker-container">
      <div class="bs-timepicker-controls">
        <button class="bs-decrease" type="button">-</button>
        <input type="text" [value]="hours" placeholder="00">
        <button class="bs-increase" type="button">+</button>
      </div>
      <div class="bs-timepicker-controls">
        <button class="bs-decrease" type="button">-</button>
        <input type="text" [value]="minutes" placeholder="00">
        <button class="bs-increase" type="button">+</button>
      </div>
      <button class="switch-time-format" type="button">{{ ampm }}
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAsAAAAKCAYAAABi8KSDAAABSElEQVQYV3XQPUvDUBQG4HNuagtVqc6KgouCv6GIuIntYBLB9hcIQpLStCAIV7DYmpTcRWcXqZio3Vwc/UCc/QEqfgyKGbr0I7nS1EiHeqYzPO/h5SD0jaxUZjmSLCB+OFb+UFINFwASAEAdpu9gaGXVyAHHFQBkHpKHc6a9dzECvADyY9sqlAMsK9W0jzxDXqeytr3mhQckxSji27TJJ5/rPmIpwJJq3HrtduriYOurv1a4i1p5HnhkG9OFymi0ReoO05cGwb+ayv4dysVygjeFmsP05f8wpZQ8fsdvfmuY9zjWSNqUtgYFVnOVReILYoBFzdQI5/GGFzNHhGbeZnopDGU29sZbscgldmC99w35VOATTycIMMcBXIfpSVGzZhA6C8hh00conln6VQ9TGgV32OEAKQC4DrBq7CJwd0ggR7Vq/rPrfgB+C3sGypY5DAAAAABJRU5ErkJggg=="
          alt="">
      </button>
    </div>
  `,
			standalone: true
		}]
	}], null, null);
})();
var BsCurrentDateViewComponent = class BsCurrentDateViewComponent {
	static {
		this.ɵfac = function BsCurrentDateViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsCurrentDateViewComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsCurrentDateViewComponent,
			selectors: [["bs-current-date"]],
			inputs: { title: "title" },
			decls: 3,
			vars: 1,
			consts: [[1, "current-timedate"]],
			template: function BsCurrentDateViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵdomElementStart(0, "div", 0)(1, "span");
					ɵɵtext(2);
					ɵɵdomElementEnd()();
				}
				if (rf & 2) {
					ɵɵadvance(2);
					ɵɵtextInterpolate(ctx.title);
				}
			},
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsCurrentDateViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-current-date",
			template: `<div class="current-timedate"><span>{{ title }}</span></div>`,
			standalone: true
		}]
	}], null, { title: [{ type: Input }] });
})();
var BsCalendarLayoutComponent = class BsCalendarLayoutComponent {
	static {
		this.ɵfac = function BsCalendarLayoutComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsCalendarLayoutComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsCalendarLayoutComponent,
			selectors: [["bs-calendar-layout"]],
			ngContentSelectors: _c1,
			decls: 6,
			vars: 2,
			consts: [
				["title", "hey there"],
				[1, "bs-datepicker-head"],
				[1, "bs-datepicker-body"]
			],
			template: function BsCalendarLayoutComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵprojectionDef(_c0);
					ɵɵconditionalCreate(0, BsCalendarLayoutComponent_Conditional_0_Template, 1, 0, "bs-current-date", 0);
					ɵɵelementStart(1, "div", 1);
					ɵɵprojection(2);
					ɵɵelementEnd();
					ɵɵelementStart(3, "div", 2);
					ɵɵprojection(4, 1);
					ɵɵelementEnd();
					ɵɵconditionalCreate(5, BsCalendarLayoutComponent_Conditional_5_Template, 1, 0, "bs-timepicker");
				}
				if (rf & 2) {
					ɵɵconditional(-1);
					ɵɵadvance(5);
					ɵɵconditional(-1);
				}
			},
			dependencies: [BsCurrentDateViewComponent, BsTimepickerViewComponent],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsCalendarLayoutComponent, [{
		type: Component,
		args: [{
			selector: "bs-calendar-layout",
			template: `
    <!-- current date, will be added in nearest releases -->
    @if (false) {
      <bs-current-date title="hey there"></bs-current-date>
    }
    
    <!--navigation-->
    <div class="bs-datepicker-head">
      <ng-content select="bs-datepicker-navigation-view"></ng-content>
    </div>
    
    <div class="bs-datepicker-body">
      <ng-content></ng-content>
    </div>
    
    <!--timepicker-->
    @if (false) {
      <bs-timepicker></bs-timepicker>
    }
    `,
			standalone: true,
			imports: [BsCurrentDateViewComponent, BsTimepickerViewComponent]
		}]
	}], null, null);
})();
var BsYearsCalendarViewComponent = class BsYearsCalendarViewComponent {
	constructor() {
		this.onNavigate = new EventEmitter();
		this.onViewMode = new EventEmitter();
		this.onSelect = new EventEmitter();
		this.onHover = new EventEmitter();
	}
	navigateTo(event) {
		const step = BsNavigationDirection.DOWN === event ? -1 : 1;
		this.onNavigate.emit({ step: { year: step * yearsPerCalendar } });
	}
	viewYear(year) {
		this.onSelect.emit(year);
	}
	hoverYear(cell, isHovered) {
		this.onHover.emit({
			cell,
			isHovered
		});
	}
	changeViewMode(event) {
		this.onViewMode.emit(event);
	}
	static {
		this.ɵfac = function BsYearsCalendarViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsYearsCalendarViewComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsYearsCalendarViewComponent,
			selectors: [["bs-years-calendar-view"]],
			inputs: { calendar: "calendar" },
			outputs: {
				onNavigate: "onNavigate",
				onViewMode: "onViewMode",
				onSelect: "onSelect",
				onHover: "onHover"
			},
			decls: 6,
			vars: 1,
			consts: [
				[
					3,
					"onNavigate",
					"onViewMode",
					"calendar"
				],
				[
					"role",
					"grid",
					1,
					"years"
				],
				[
					"role",
					"gridcell",
					3,
					"disabled",
					"is-highlighted"
				],
				[
					"role",
					"gridcell",
					3,
					"click",
					"mouseenter",
					"mouseleave"
				]
			],
			template: function BsYearsCalendarViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "bs-calendar-layout")(1, "bs-datepicker-navigation-view", 0);
					ɵɵlistener("onNavigate", function BsYearsCalendarViewComponent_Template_bs_datepicker_navigation_view_onNavigate_1_listener($event) {
						return ctx.navigateTo($event);
					})("onViewMode", function BsYearsCalendarViewComponent_Template_bs_datepicker_navigation_view_onViewMode_1_listener($event) {
						return ctx.changeViewMode($event);
					});
					ɵɵelementEnd();
					ɵɵelementStart(2, "table", 1)(3, "tbody");
					ɵɵrepeaterCreate(4, BsYearsCalendarViewComponent_For_5_Template, 3, 0, "tr", null, ɵɵrepeaterTrackByIdentity);
					ɵɵelementEnd()()();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵproperty("calendar", ctx.calendar);
					ɵɵadvance(3);
					ɵɵrepeater(ctx.calendar == null ? null : ctx.calendar.years);
				}
			},
			dependencies: [BsCalendarLayoutComponent, BsDatepickerNavigationViewComponent],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsYearsCalendarViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-years-calendar-view",
			template: `
    <bs-calendar-layout>
      <bs-datepicker-navigation-view
        [calendar]="calendar"
        (onNavigate)="navigateTo($event)"
        (onViewMode)="changeViewMode($event)"
      ></bs-datepicker-navigation-view>
    
      <table role="grid" class="years">
        <tbody>
          @for (row of calendar?.years; track row) {
            <tr>
              @for (year of row; track year) {
                <td role="gridcell"
                  (click)="viewYear(year)"
                  (mouseenter)="hoverYear(year, true)"
                  (mouseleave)="hoverYear(year, false)"
                  [class.disabled]="year.isDisabled"
                  [class.is-highlighted]="year.isHovered">
                  <span [class.selected]="year.isSelected">{{ year.label }}</span>
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </bs-calendar-layout>
    `,
			standalone: true,
			imports: [BsCalendarLayoutComponent, BsDatepickerNavigationViewComponent]
		}]
	}], null, {
		calendar: [{ type: Input }],
		onNavigate: [{ type: Output }],
		onViewMode: [{ type: Output }],
		onSelect: [{ type: Output }],
		onHover: [{ type: Output }]
	});
})();
var BsMonthCalendarViewComponent = class BsMonthCalendarViewComponent {
	constructor() {
		this.onNavigate = new EventEmitter();
		this.onViewMode = new EventEmitter();
		this.onSelect = new EventEmitter();
		this.onHover = new EventEmitter();
	}
	navigateTo(event) {
		const step = BsNavigationDirection.DOWN === event ? -1 : 1;
		this.onNavigate.emit({ step: { year: step } });
	}
	viewMonth(month) {
		this.onSelect.emit(month);
	}
	hoverMonth(cell, isHovered) {
		this.onHover.emit({
			cell,
			isHovered
		});
	}
	changeViewMode(event) {
		this.onViewMode.emit(event);
	}
	static {
		this.ɵfac = function BsMonthCalendarViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsMonthCalendarViewComponent)();
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsMonthCalendarViewComponent,
			selectors: [["bs-month-calendar-view"]],
			inputs: { calendar: "calendar" },
			outputs: {
				onNavigate: "onNavigate",
				onViewMode: "onViewMode",
				onSelect: "onSelect",
				onHover: "onHover"
			},
			decls: 6,
			vars: 1,
			consts: [
				[
					3,
					"onNavigate",
					"onViewMode",
					"calendar"
				],
				[
					"role",
					"grid",
					1,
					"months"
				],
				[
					"role",
					"gridcell",
					3,
					"disabled",
					"is-highlighted"
				],
				[
					"role",
					"gridcell",
					3,
					"click",
					"mouseenter",
					"mouseleave"
				]
			],
			template: function BsMonthCalendarViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "bs-calendar-layout")(1, "bs-datepicker-navigation-view", 0);
					ɵɵlistener("onNavigate", function BsMonthCalendarViewComponent_Template_bs_datepicker_navigation_view_onNavigate_1_listener($event) {
						return ctx.navigateTo($event);
					})("onViewMode", function BsMonthCalendarViewComponent_Template_bs_datepicker_navigation_view_onViewMode_1_listener($event) {
						return ctx.changeViewMode($event);
					});
					ɵɵelementEnd();
					ɵɵelementStart(2, "table", 1)(3, "tbody");
					ɵɵrepeaterCreate(4, BsMonthCalendarViewComponent_For_5_Template, 3, 0, "tr", null, ɵɵrepeaterTrackByIdentity);
					ɵɵelementEnd()()();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵproperty("calendar", ctx.calendar);
					ɵɵadvance(3);
					ɵɵrepeater(ctx.calendar == null ? null : ctx.calendar.months);
				}
			},
			dependencies: [BsCalendarLayoutComponent, BsDatepickerNavigationViewComponent],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsMonthCalendarViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-month-calendar-view",
			template: `
    <bs-calendar-layout>
      <bs-datepicker-navigation-view
        [calendar]="calendar"
        (onNavigate)="navigateTo($event)"
        (onViewMode)="changeViewMode($event)"
      ></bs-datepicker-navigation-view>
    
      <table role="grid" class="months">
        <tbody>
          @for (row of calendar?.months; track row) {
            <tr>
              @for (month of row; track month) {
                <td role="gridcell"
                  (click)="viewMonth(month)"
                  (mouseenter)="hoverMonth(month, true)"
                  (mouseleave)="hoverMonth(month, false)"
                  [class.disabled]="month.isDisabled"
                  [class.is-highlighted]="month.isHovered">
                  <span [class.selected]="month.isSelected">{{ month.label }}</span>
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </bs-calendar-layout>
    `,
			standalone: true,
			imports: [BsCalendarLayoutComponent, BsDatepickerNavigationViewComponent]
		}]
	}], null, {
		calendar: [{ type: Input }],
		onNavigate: [{ type: Output }],
		onViewMode: [{ type: Output }],
		onSelect: [{ type: Output }],
		onHover: [{ type: Output }]
	});
})();
var BsDatepickerDayDecoratorComponent = class BsDatepickerDayDecoratorComponent {
	constructor(_config, _elRef, _renderer) {
		this._config = _config;
		this._elRef = _elRef;
		this._renderer = _renderer;
		this.day = {
			date: /* @__PURE__ */ new Date(),
			label: ""
		};
	}
	ngOnInit() {
		if (this.day?.isToday && this._config && this._config.customTodayClass) this._renderer.addClass(this._elRef.nativeElement, this._config.customTodayClass);
		if (typeof this.day?.customClasses === "string") this.day?.customClasses.split(" ").filter((className) => className).forEach((className) => {
			this._renderer.addClass(this._elRef.nativeElement, className);
		});
	}
	static {
		this.ɵfac = function BsDatepickerDayDecoratorComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerDayDecoratorComponent)(ɵɵdirectiveInject(BsDatepickerConfig), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDatepickerDayDecoratorComponent,
			selectors: [[
				"",
				"bsDatepickerDayDecorator",
				""
			]],
			hostVars: 16,
			hostBindings: function BsDatepickerDayDecoratorComponent_HostBindings(rf, ctx) {
				if (rf & 2) ɵɵclassProp("disabled", ctx.day.isDisabled)("is-highlighted", ctx.day.isHovered)("is-other-month", ctx.day.isOtherMonth)("is-active-other-month", ctx.day.isOtherMonthHovered)("in-range", ctx.day.isInRange)("select-start", ctx.day.isSelectionStart)("select-end", ctx.day.isSelectionEnd)("selected", ctx.day.isSelected);
			},
			inputs: { day: "day" },
			decls: 1,
			vars: 1,
			template: function BsDatepickerDayDecoratorComponent_Template(rf, ctx) {
				if (rf & 1) ɵɵtext(0);
				if (rf & 2) ɵɵtextInterpolate(ctx.day && ctx.day.label || "");
			},
			encapsulation: 2
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerDayDecoratorComponent, [{
		type: Component,
		args: [{
			selector: "[bsDatepickerDayDecorator]",
			changeDetection: ChangeDetectionStrategy.OnPush,
			host: {
				"[class.disabled]": "day.isDisabled",
				"[class.is-highlighted]": "day.isHovered",
				"[class.is-other-month]": "day.isOtherMonth",
				"[class.is-active-other-month]": "day.isOtherMonthHovered",
				"[class.in-range]": "day.isInRange",
				"[class.select-start]": "day.isSelectionStart",
				"[class.select-end]": "day.isSelectionEnd",
				"[class.selected]": "day.isSelected"
			},
			template: `{{ day && day.label || '' }}`,
			standalone: true
		}]
	}], () => [
		{ type: BsDatepickerConfig },
		{ type: ElementRef },
		{ type: Renderer2 }
	], { day: [{ type: Input }] });
})();
var BsDaysCalendarViewComponent = class BsDaysCalendarViewComponent {
	constructor(_config) {
		this._config = _config;
		this.onNavigate = new EventEmitter();
		this.onViewMode = new EventEmitter();
		this.onSelect = new EventEmitter();
		this.onHover = new EventEmitter();
		this.onHoverWeek = new EventEmitter();
		this.isiOS = /iPad|iPhone|iPod/.test(navigator.platform) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
		if (this._config.dateTooltipTexts && this._config.dateTooltipTexts.length > 0) this.isShowTooltip = true;
	}
	navigateTo(event) {
		const step = BsNavigationDirection.DOWN === event ? -1 : 1;
		this.onNavigate.emit({ step: { month: step } });
	}
	changeViewMode(event) {
		this.onViewMode.emit(event);
	}
	selectDay(event) {
		this.onSelect.emit(event);
	}
	selectWeek(week) {
		if (!this._config.selectWeek && !this._config.selectWeekDateRange) return;
		if (week.days.length === 0) return;
		if (this._config.selectWeek && week.days[0] && !week.days[0].isDisabled && this._config.selectFromOtherMonth) {
			this.onSelect.emit(week.days[0]);
			return;
		}
		const selectedDay = week.days.find((day) => {
			return this._config.selectFromOtherMonth ? !day.isDisabled : !day.isOtherMonth && !day.isDisabled;
		});
		this.onSelect.emit(selectedDay);
		if (this._config.selectWeekDateRange) {
			const lastDayOfRange = week.days.slice(0).reverse().find((day) => {
				return this._config.selectFromOtherMonth ? !day.isDisabled : !day.isOtherMonth && !day.isDisabled;
			});
			this.onSelect.emit(lastDayOfRange);
		}
	}
	weekHoverHandler(cell, isHovered) {
		if (!this._config.selectWeek && !this._config.selectWeekDateRange) return;
		if (cell.days.find((day) => {
			return this._config.selectFromOtherMonth ? !day.isDisabled : !day.isOtherMonth && !day.isDisabled;
		})) {
			cell.isHovered = isHovered;
			this.isWeekHovered = isHovered;
			this.onHoverWeek.emit(cell);
		}
	}
	hoverDay(cell, isHovered) {
		if (this._config.selectFromOtherMonth && cell.isOtherMonth) cell.isOtherMonthHovered = isHovered;
		if (this._config.dateTooltipTexts) {
			cell.tooltipText = "";
			this._config.dateTooltipTexts.forEach((dateData) => {
				if (isSameDay$1(dateData.date, cell.date)) {
					cell.tooltipText = dateData.tooltipText;
					return;
				}
			});
		}
		this.onHover.emit({
			cell,
			isHovered
		});
	}
	static {
		this.ɵfac = function BsDaysCalendarViewComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDaysCalendarViewComponent)(ɵɵdirectiveInject(BsDatepickerConfig));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDaysCalendarViewComponent,
			selectors: [["bs-days-calendar-view"]],
			inputs: {
				calendar: "calendar",
				options: "options",
				isDisabled: "isDisabled"
			},
			outputs: {
				onNavigate: "onNavigate",
				onViewMode: "onViewMode",
				onSelect: "onSelect",
				onHover: "onHover",
				onHoverWeek: "onHoverWeek"
			},
			decls: 11,
			vars: 3,
			consts: [
				[
					3,
					"onNavigate",
					"onViewMode",
					"calendar",
					"isDisabled"
				],
				[
					"role",
					"grid",
					1,
					"days",
					"weeks"
				],
				["aria-label", "weekday"],
				[
					1,
					"week",
					3,
					"active-week"
				],
				["role", "gridcell"],
				[1, "week"],
				[3, "click"],
				[
					3,
					"click",
					"mouseenter",
					"mouseleave"
				],
				[
					"bsDatepickerDayDecorator",
					"",
					3,
					"day",
					"tooltip"
				],
				[
					"bsDatepickerDayDecorator",
					"",
					3,
					"day"
				],
				[
					"bsDatepickerDayDecorator",
					"",
					3,
					"click",
					"mouseenter",
					"mouseleave",
					"day",
					"tooltip"
				],
				[
					"bsDatepickerDayDecorator",
					"",
					3,
					"click",
					"mouseenter",
					"mouseleave",
					"day"
				],
				[
					"bsDatepickerDayDecorator",
					"",
					3,
					"click",
					"day"
				]
			],
			template: function BsDaysCalendarViewComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵelementStart(0, "bs-calendar-layout")(1, "bs-datepicker-navigation-view", 0);
					ɵɵlistener("onNavigate", function BsDaysCalendarViewComponent_Template_bs_datepicker_navigation_view_onNavigate_1_listener($event) {
						return ctx.navigateTo($event);
					})("onViewMode", function BsDaysCalendarViewComponent_Template_bs_datepicker_navigation_view_onViewMode_1_listener($event) {
						return ctx.changeViewMode($event);
					});
					ɵɵelementEnd();
					ɵɵelementStart(2, "table", 1)(3, "thead")(4, "tr");
					ɵɵconditionalCreate(5, BsDaysCalendarViewComponent_Conditional_5_Template, 1, 0, "th");
					ɵɵrepeaterCreate(6, BsDaysCalendarViewComponent_For_7_Template, 2, 1, "th", 2, ɵɵrepeaterTrackByIdentity);
					ɵɵelementEnd()();
					ɵɵelementStart(8, "tbody");
					ɵɵrepeaterCreate(9, BsDaysCalendarViewComponent_For_10_Template, 4, 1, "tr", null, ɵɵrepeaterTrackByIdentity);
					ɵɵelementEnd()()();
				}
				if (rf & 2) {
					ɵɵadvance();
					ɵɵproperty("calendar", ctx.calendar)("isDisabled", !!ctx.isDisabled);
					ɵɵadvance(4);
					ɵɵconditional(ctx.options && ctx.options.showWeekNumbers ? 5 : -1);
					ɵɵadvance();
					ɵɵrepeater(ctx.calendar.weekdays);
					ɵɵadvance(3);
					ɵɵrepeater(ctx.calendar.weeks);
				}
			},
			dependencies: [
				BsCalendarLayoutComponent,
				BsDatepickerNavigationViewComponent,
				BsDatepickerDayDecoratorComponent,
				TooltipModule,
				TooltipDirective
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaysCalendarViewComponent, [{
		type: Component,
		args: [{
			selector: "bs-days-calendar-view",
			template: `
    <bs-calendar-layout>
      <bs-datepicker-navigation-view
        [calendar]="calendar"
        [isDisabled]="!!isDisabled"
        (onNavigate)="navigateTo($event)"
        (onViewMode)="changeViewMode($event)"
      ></bs-datepicker-navigation-view>
      <!--days matrix-->
      <table role="grid" class="days weeks">
        <thead>
          <tr>
            <!--if show weeks-->
            @if (options && options.showWeekNumbers) {
              <th></th>
            }
            @for (weekday of calendar.weekdays; track weekday; let i = $index) {
              <th
                aria-label="weekday">{{ calendar.weekdays[i] }}
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (week of calendar.weeks; track week; let i = $index) {
            <tr>
              @if (options && options.showWeekNumbers) {
                <td class="week" [class.active-week]="isWeekHovered" >
                  @if (isiOS) {
                    <span (click)="selectWeek(week)">{{ calendar.weekNumbers[i] }}</span>
                  }
                  @if (!isiOS) {
                    <span
                      (click)="selectWeek(week)"
                      (mouseenter)="weekHoverHandler(week, true)"
                    (mouseleave)="weekHoverHandler(week, false)">{{ calendar.weekNumbers[i] }}</span>
                  }
                </td>
              }
              @for (day of week.days; track day) {
                <td role="gridcell">
                  <!-- When we want to show tooltips for dates -->
                  @if (!isiOS && isShowTooltip) {
                    <span bsDatepickerDayDecorator
                      [day]="day"
                      (click)="selectDay(day)"
                      tooltip="{{day.tooltipText}}"
                      (mouseenter)="hoverDay(day, true)"
                    (mouseleave)="hoverDay(day, false)">{{ day.label }} 3</span>
                  }
                  <!-- When tooltips for dates are disabled -->
                  @if (!isiOS && !isShowTooltip) {
                    <span bsDatepickerDayDecorator
                      [day]="day"
                      (click)="selectDay(day)"
                      (mouseenter)="hoverDay(day, true)"
                    (mouseleave)="hoverDay(day, false)">{{ day.label }} 2</span>
                  }
                  <!-- For mobile iOS view, tooltips are not needed -->
                  @if (isiOS) {
                    <span bsDatepickerDayDecorator
                      [day]="day"
                    (click)="selectDay(day)">{{ day.label }} 1</span>
                  }
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    
    </bs-calendar-layout>
    `,
			standalone: true,
			imports: [
				BsCalendarLayoutComponent,
				BsDatepickerNavigationViewComponent,
				BsDatepickerDayDecoratorComponent,
				TooltipModule
			]
		}]
	}], () => [{ type: BsDatepickerConfig }], {
		calendar: [{ type: Input }],
		options: [{ type: Input }],
		isDisabled: [{ type: Input }],
		onNavigate: [{ type: Output }],
		onViewMode: [{ type: Output }],
		onSelect: [{ type: Output }],
		onHover: [{ type: Output }],
		onHoverWeek: [{ type: Output }]
	});
})();
var BsDatepickerContainerComponent = class BsDatepickerContainerComponent extends BsDatepickerAbstractComponent {
	set value(value) {
		this._effects?.setValue(value);
	}
	get isDatePickerDisabled() {
		return !!this._config.isDisabled;
	}
	get isDatepickerDisabled() {
		return this.isDatePickerDisabled ? "" : null;
	}
	get isDatepickerReadonly() {
		return this.isDatePickerDisabled ? "" : null;
	}
	constructor(_renderer, _config, _store, _element, _actions, _effects, _positionService) {
		super();
		this._renderer = _renderer;
		this._config = _config;
		this._store = _store;
		this._element = _element;
		this._actions = _actions;
		this._positionService = _positionService;
		this.valueChange = new EventEmitter();
		this.isRangePicker = false;
		this._subs = [];
		this._effects = _effects;
		_renderer.setStyle(_element.nativeElement, "display", "block");
		_renderer.setStyle(_element.nativeElement, "position", "absolute");
	}
	ngOnInit() {
		this._positionService.setOptions({
			modifiers: {
				flip: { enabled: this._config.adaptivePosition },
				preventOverflow: { enabled: this._config.adaptivePosition }
			},
			allowedPositions: this._config.allowedPositions
		});
		this._positionService.event$?.pipe(take(1)).subscribe(() => {
			this._positionService.disable();
			if (this._config.isAnimated) {
				const containerEl = this._element.nativeElement.querySelector(".bs-datepicker-container");
				if (containerEl) this._animateExpand(containerEl, () => this.positionServiceEnable());
				else this.positionServiceEnable();
				return;
			}
			this.positionServiceEnable();
		});
		this.isOtherMonthsActive = this._config.selectFromOtherMonth;
		this.containerClass = this._config.containerClass;
		this.showTodayBtn = this._config.showTodayButton;
		this.todayBtnLbl = this._config.todayButtonLabel;
		this.todayPos = this._config.todayPosition;
		this.showClearBtn = this._config.showClearButton;
		this.clearBtnLbl = this._config.clearButtonLabel;
		this.clearPos = this._config.clearPosition;
		this.customRangeBtnLbl = this._config.customRangeButtonLabel;
		this.withTimepicker = this._config.withTimepicker;
		this._effects?.init(this._store).setOptions(this._config).setBindings(this).setEventHandlers(this).registerDatepickerSideEffects();
		let currentDate;
		this._subs.push(this._store.select((state) => state.selectedDate).subscribe((date) => {
			currentDate = date;
			this.valueChange.emit(date);
		}));
		this._subs.push(this._store.select((state) => state.selectedTime).subscribe((time) => {
			if (!time || !time[0] || !(time[0] instanceof Date) || time[0] === currentDate) return;
			this.valueChange.emit(time[0]);
		}));
		this._store.dispatch(this._actions.changeViewMode(this._config.startView));
	}
	ngAfterViewInit() {
		this.selectedTimeSub.add(this.selectedTime?.subscribe((val) => {
			if (Array.isArray(val) && val.length >= 1) this.startTimepicker?.writeValue(val[0]);
		}));
		this.startTimepicker?.registerOnChange((val) => {
			this.timeSelectHandler(val, 0);
		});
	}
	get isTopPosition() {
		return this._element.nativeElement.classList.contains("top");
	}
	positionServiceEnable() {
		this._positionService.enable();
	}
	timeSelectHandler(date, index) {
		this._store.dispatch(this._actions.selectTime(date, index));
	}
	daySelectHandler(day) {
		if (!day) return;
		if (this.isOtherMonthsActive ? day.isDisabled : day.isOtherMonth || day.isDisabled) return;
		this._store.dispatch(this._actions.select(day.date));
	}
	monthSelectHandler(day) {
		if (!day || day.isDisabled) return;
		this._store.dispatch(this._actions.navigateTo({
			unit: {
				month: getMonth(day.date),
				year: getFullYear(day.date)
			},
			viewMode: "day"
		}));
	}
	yearSelectHandler(day) {
		if (!day || day.isDisabled) return;
		this._store.dispatch(this._actions.navigateTo({
			unit: { year: getFullYear(day.date) },
			viewMode: "month"
		}));
	}
	setToday() {
		this._store.dispatch(this._actions.select(/* @__PURE__ */ new Date()));
	}
	clearDate() {
		this._store.dispatch(this._actions.select(void 0));
	}
	_animateExpand(el, onDone) {
		this._cancelExpandAnimation?.();
		this._cancelExpandAnimation = animateExpand(this._renderer, el, {
			timing: DATEPICKER_ANIMATION_TIMING,
			durationMs: DATEPICKER_ANIMATION_DURATION_MS,
			useRaf: true,
			manageDisplay: true,
			onDone
		});
	}
	ngOnDestroy() {
		this._cancelExpandAnimation?.();
		for (const sub of this._subs) sub.unsubscribe();
		this.selectedTimeSub.unsubscribe();
		this._effects?.destroy();
	}
	static {
		this.ɵfac = function BsDatepickerContainerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerContainerComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(BsDatepickerConfig), ɵɵdirectiveInject(BsDatepickerStore), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(BsDatepickerActions), ɵɵdirectiveInject(BsDatepickerEffects), ɵɵdirectiveInject(PositioningService));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDatepickerContainerComponent,
			selectors: [["bs-datepicker-container"]],
			viewQuery: function BsDatepickerContainerComponent_Query(rf, ctx) {
				if (rf & 1) ɵɵviewQuery(_c2, 5);
				if (rf & 2) {
					let _t;
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.startTimepicker = _t.first);
				}
			},
			hostAttrs: [
				"role",
				"dialog",
				"aria-label",
				"calendar",
				1,
				"bottom"
			],
			hostVars: 2,
			hostBindings: function BsDatepickerContainerComponent_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("click", function BsDatepickerContainerComponent_click_HostBindingHandler($event) {
					return ctx._stopPropagation($event);
				});
				if (rf & 2) ɵɵattribute("disabled", ctx.isDatepickerDisabled)("readonly", ctx.isDatepickerReadonly);
			},
			features: [ɵɵProvidersFeature([
				BsDatepickerStore,
				BsDatepickerEffects,
				BsDatepickerActions
			]), ɵɵInheritDefinitionFeature],
			decls: 2,
			vars: 3,
			consts: [
				["startTP", ""],
				["endTP", ""],
				[
					1,
					"bs-datepicker",
					3,
					"ngClass"
				],
				[1, "bs-datepicker-container"],
				[
					"role",
					"application",
					1,
					"bs-calendar-container"
				],
				[1, "bs-media-container"],
				[1, "bs-datepicker-buttons"],
				[1, "bs-datepicker-custom-range"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar",
					"isDisabled",
					"options"
				],
				[1, "bs-timepicker-in-datepicker-container"],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onHoverWeek",
					"onSelect",
					"calendar",
					"isDisabled",
					"options"
				],
				[3, "disabled"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar"
				],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onSelect",
					"calendar"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-success"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-default"
				],
				[
					1,
					"btn-today-wrapper",
					3,
					"today-left",
					"today-right",
					"today-center"
				],
				[
					1,
					"btn-clear-wrapper",
					3,
					"clear-left",
					"clear-right",
					"clear-center"
				],
				[1, "btn-today-wrapper"],
				[
					1,
					"btn",
					"btn-success",
					3,
					"click"
				],
				[1, "btn-clear-wrapper"],
				[
					3,
					"onSelect",
					"selectedRange",
					"ranges",
					"customRangeLabel"
				]
			],
			template: function BsDatepickerContainerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵconditionalCreate(0, BsDatepickerContainerComponent_Conditional_0_Template, 10, 7, "div", 2);
					ɵɵpipe(1, "async");
				}
				if (rf & 2) ɵɵconditional(ɵɵpipeBind1(1, 1, ctx.viewMode) ? 0 : -1);
			},
			dependencies: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				TimepickerComponent,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerContainerComponent, [{
		type: Component,
		args: [{
			selector: "bs-datepicker-container",
			providers: [
				BsDatepickerStore,
				BsDatepickerEffects,
				BsDatepickerActions
			],
			host: {
				class: "bottom",
				"(click)": "_stopPropagation($event)",
				role: "dialog",
				"aria-label": "calendar"
			},
			standalone: true,
			imports: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			template: "<!-- days calendar view mode -->\n@if (viewMode | async) {\n  <div class=\"bs-datepicker\" [ngClass]=\"containerClass\">\n    <div class=\"bs-datepicker-container\">\n      <!--calendars-->\n      <div class=\"bs-calendar-container\" role=\"application\">\n        @switch (viewMode | async) {\n          <!--days calendar-->\n          @case ('day') {\n            <div class=\"bs-media-container\">\n              @for (calendar of daysCalendar$ | async; track calendar) {\n                <bs-days-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  [isDisabled]=\"isDatePickerDisabled\"\n                  [options]=\"options$ | async\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"dayHoverHandler($event)\"\n                  (onHoverWeek)=\"weekHoverHandler($event)\"\n                  (onSelect)=\"daySelectHandler($event)\">\n                </bs-days-calendar-view>\n              }\n            </div>\n            @if (withTimepicker) {\n              <div class=\"bs-timepicker-in-datepicker-container\">\n                <timepicker #startTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                @if (isRangePicker) {\n                  <timepicker #endTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                }\n              </div>\n            }\n          }\n          <!--months calendar-->\n          @case ('month') {\n            <div class=\"bs-media-container\">\n              @for (calendar of monthsCalendar | async; track calendar) {\n                <bs-month-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"monthHoverHandler($event)\"\n                  (onSelect)=\"monthSelectHandler($event)\">\n                </bs-month-calendar-view>\n              }\n            </div>\n          }\n          <!--years calendar-->\n          @case ('year') {\n            <div class=\"bs-media-container\">\n              @for (calendar of yearsCalendar | async; track calendar) {\n                <bs-years-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"yearHoverHandler($event)\"\n                  (onSelect)=\"yearSelectHandler($event)\">\n                </bs-years-calendar-view>\n              }\n            </div>\n          }\n        }\n      </div>\n      <!--applycancel buttons-->\n      @if (false) {\n        <div class=\"bs-datepicker-buttons\">\n          <button class=\"btn btn-success\" type=\"button\">Apply</button>\n          <button class=\"btn btn-default\" type=\"button\">Cancel</button>\n        </div>\n      }\n      @if (showTodayBtn || showClearBtn) {\n        <div class=\"bs-datepicker-buttons\">\n          @if (showTodayBtn) {\n            <div class=\"btn-today-wrapper\"\n              [class.today-left]=\"todayPos === 'left'\"\n              [class.today-right]=\"todayPos === 'right'\"\n              [class.today-center]=\"todayPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"setToday()\">{{todayBtnLbl}}</button>\n            </div>\n          }\n          @if (showClearBtn) {\n            <div class=\"btn-clear-wrapper\"\n              [class.clear-left]=\"clearPos === 'left'\"\n              [class.clear-right]=\"clearPos === 'right'\"\n              [class.clear-center]=\"clearPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"clearDate()\">{{clearBtnLbl}}</button>\n            </div>\n          }\n        </div>\n      }\n    </div>\n    <!--custom dates or date ranges picker-->\n    @if (customRanges && customRanges.length > 0) {\n      <div class=\"bs-datepicker-custom-range\">\n        <bs-custom-date-view\n          [selectedRange]=\"chosenRange\"\n          [ranges]=\"customRanges\"\n          [customRangeLabel]=\"customRangeBtnLbl\"\n          (onSelect)=\"setRangeOnCalendar($event)\">\n        </bs-custom-date-view>\n      </div>\n    }\n  </div>\n}\n"
		}]
	}], () => [
		{ type: Renderer2 },
		{ type: BsDatepickerConfig },
		{ type: BsDatepickerStore },
		{ type: ElementRef },
		{ type: BsDatepickerActions },
		{ type: BsDatepickerEffects },
		{ type: PositioningService }
	], {
		startTimepicker: [{
			type: ViewChild,
			args: ["startTP"]
		}],
		isDatepickerDisabled: [{
			type: HostBinding,
			args: ["attr.disabled"]
		}],
		isDatepickerReadonly: [{
			type: HostBinding,
			args: ["attr.readonly"]
		}]
	});
})();
var previousDate$1;
var BsDatepickerDirective = class BsDatepickerDirective {
	get readonlyValue() {
		return this.isDisabled ? "" : null;
	}
	constructor(_config, _elementRef, _renderer, _viewContainerRef, cis) {
		this._config = _config;
		this._elementRef = _elementRef;
		this._renderer = _renderer;
		/**
		* Placement of a datepicker. Accepts: "top", "bottom", "left", "right"
		*/
		this.placement = "bottom";
		/**
		* Specifies events that should trigger. Supports a space separated list of
		* event names.
		*/
		this.triggers = "click";
		/**
		* Close datepicker on outside click
		*/
		this.outsideClick = true;
		/**
		* A selector specifying the element the datepicker should be appended to.
		*/
		this.container = "body";
		this.outsideEsc = true;
		this.isDestroy$ = new Subject();
		/**
		* Indicates whether datepicker's content is enabled or not
		*/
		this.isDisabled = false;
		/**
		* Emits when datepicker value has been changed
		*/
		this.bsValueChange = new EventEmitter();
		this._subs = [];
		this._dateInputFormat$ = new Subject();
		Object.assign(this, this._config);
		this._datepicker = cis.createLoader(_elementRef, _viewContainerRef, _renderer);
		this.onShown = this._datepicker.onShown;
		this.onHidden = this._datepicker.onHidden;
		this.isOpen$ = new BehaviorSubject(this.isOpen);
	}
	/**
	* Returns whether or not the datepicker is currently being shown
	*/
	get isOpen() {
		return this._datepicker.isShown;
	}
	set isOpen(value) {
		this.isOpen$.next(value);
	}
	/**
	* Initial value of datepicker
	*/
	set bsValue(value) {
		if (this._bsValue && value && this._bsValue.getTime() === value.getTime()) return;
		if (!this._bsValue && value && !this._config.withTimepicker) copyTime(value, /* @__PURE__ */ new Date());
		if (value && this.bsConfig?.initCurrentTime) value = setCurrentTimeOnDateSelect(value);
		this.initPreviousValue();
		this._bsValue = value;
		this.bsValueChange.emit(value);
	}
	get dateInputFormat$() {
		return this._dateInputFormat$;
	}
	ngOnInit() {
		this._datepicker.listen({
			outsideClick: this.outsideClick,
			outsideEsc: this.outsideEsc,
			triggers: this.triggers,
			show: () => this.show()
		});
		this.setConfig();
		this.initPreviousValue();
	}
	initPreviousValue() {
		previousDate$1 = this._bsValue;
	}
	ngOnChanges(changes) {
		if (changes["bsConfig"]) {
			if (changes["bsConfig"].currentValue?.initCurrentTime && changes["bsConfig"].currentValue?.initCurrentTime !== changes["bsConfig"].previousValue?.initCurrentTime && this._bsValue) {
				this.initPreviousValue();
				this._bsValue = setCurrentTimeOnDateSelect(this._bsValue);
				this.bsValueChange.emit(this._bsValue);
			}
			this.setConfig();
			this._dateInputFormat$.next(this.bsConfig && this.bsConfig.dateInputFormat);
		}
		if (!this._datepickerRef || !this._datepickerRef.instance) return;
		if (changes["minDate"]) this._datepickerRef.instance.minDate = this.minDate;
		if (changes["maxDate"]) this._datepickerRef.instance.maxDate = this.maxDate;
		if (changes["daysDisabled"]) this._datepickerRef.instance.daysDisabled = this.daysDisabled;
		if (changes["datesDisabled"]) this._datepickerRef.instance.datesDisabled = this.datesDisabled;
		if (changes["datesEnabled"]) this._datepickerRef.instance.datesEnabled = this.datesEnabled;
		if (changes["isDisabled"]) this._datepickerRef.instance.isDisabled = this.isDisabled;
		if (changes["dateCustomClasses"]) this._datepickerRef.instance.dateCustomClasses = this.dateCustomClasses;
		if (changes["dateTooltipTexts"]) this._datepickerRef.instance.dateTooltipTexts = this.dateTooltipTexts;
	}
	initSubscribes() {
		this._subs.push(this.bsValueChange.subscribe((value) => {
			if (this._datepickerRef) this._datepickerRef.instance.value = value;
		}));
		if (this._datepickerRef) this._subs.push(this._datepickerRef.instance.valueChange.subscribe((value) => {
			this.initPreviousValue();
			this.bsValue = value;
			if (this.keepDatepickerModalOpened()) return;
			this.hide();
		}));
	}
	keepDatepickerModalOpened() {
		if (!previousDate$1 || !this.bsConfig?.keepDatepickerOpened || !this._config.withTimepicker) return false;
		return this.isDateSame();
	}
	isDateSame() {
		return previousDate$1 instanceof Date && this._bsValue?.getDate() === previousDate$1?.getDate() && this._bsValue?.getMonth() === previousDate$1?.getMonth() && this._bsValue?.getFullYear() === previousDate$1?.getFullYear();
	}
	ngAfterViewInit() {
		this.isOpen$.pipe(filter((isOpen) => isOpen !== this.isOpen), takeUntil(this.isDestroy$)).subscribe(() => this.toggle());
	}
	/**
	* Opens an element’s datepicker. This is considered a “manual” triggering of
	* the datepicker.
	*/
	show() {
		if (this._datepicker.isShown) return;
		this.setConfig();
		this._datepickerRef = this._datepicker.provide({
			provide: BsDatepickerConfig,
			useValue: this._config
		}).attach(BsDatepickerContainerComponent).to(this.container).position({ attachment: this.placement }).show({ placement: this.placement });
		this.initSubscribes();
	}
	/**
	* Closes an element’s datepicker. This is considered a “manual” triggering of
	* the datepicker.
	*/
	hide() {
		if (this.isOpen) this._datepicker.hide();
		for (const sub of this._subs) sub.unsubscribe();
		if (this._config.returnFocusToInput) this._renderer.selectRootElement(this._elementRef.nativeElement).focus();
	}
	/**
	* Toggles an element’s datepicker. This is considered a “manual” triggering
	* of the datepicker.
	*/
	toggle() {
		if (this.isOpen) return this.hide();
		this.show();
	}
	/**
	* Set config for datepicker
	*/
	setConfig() {
		this._config = Object.assign({}, this._config, this.bsConfig, {
			value: this._config.keepDatesOutOfRules ? this._bsValue : checkBsValue(this._bsValue, this.maxDate || this.bsConfig && this.bsConfig.maxDate),
			isDisabled: this.isDisabled,
			minDate: this.minDate || this.bsConfig && this.bsConfig.minDate,
			maxDate: this.maxDate || this.bsConfig && this.bsConfig.maxDate,
			daysDisabled: this.daysDisabled || this.bsConfig && this.bsConfig.daysDisabled,
			dateCustomClasses: this.dateCustomClasses || this.bsConfig && this.bsConfig.dateCustomClasses,
			dateTooltipTexts: this.dateTooltipTexts || this.bsConfig && this.bsConfig.dateTooltipTexts,
			datesDisabled: this.datesDisabled || this.bsConfig && this.bsConfig.datesDisabled,
			datesEnabled: this.datesEnabled || this.bsConfig && this.bsConfig.datesEnabled,
			minMode: this.minMode || this.bsConfig && this.bsConfig.minMode,
			initCurrentTime: this.bsConfig?.initCurrentTime,
			keepDatepickerOpened: this.bsConfig?.keepDatepickerOpened,
			keepDatesOutOfRules: this.bsConfig?.keepDatesOutOfRules
		});
	}
	unsubscribeSubscriptions() {
		if (this._subs?.length) {
			this._subs.map((sub) => sub.unsubscribe());
			this._subs.length = 0;
		}
	}
	ngOnDestroy() {
		this._datepicker.dispose();
		this.isOpen$.next(false);
		if (this.isDestroy$) {
			this.isDestroy$.next(null);
			this.isDestroy$.complete();
		}
		this.unsubscribeSubscriptions();
	}
	static {
		this.ɵfac = function BsDatepickerDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerDirective)(ɵɵdirectiveInject(BsDatepickerConfig), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentLoaderFactory));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDatepickerDirective,
			selectors: [[
				"",
				"bsDatepicker",
				""
			]],
			hostVars: 1,
			hostBindings: function BsDatepickerDirective_HostBindings(rf, ctx) {
				if (rf & 2) ɵɵattribute("readonly", ctx.readonlyValue);
			},
			inputs: {
				placement: "placement",
				triggers: "triggers",
				outsideClick: "outsideClick",
				container: "container",
				outsideEsc: "outsideEsc",
				isDisabled: "isDisabled",
				minDate: "minDate",
				maxDate: "maxDate",
				ignoreMinMaxErrors: "ignoreMinMaxErrors",
				minMode: "minMode",
				daysDisabled: "daysDisabled",
				datesDisabled: "datesDisabled",
				datesEnabled: "datesEnabled",
				dateCustomClasses: "dateCustomClasses",
				dateTooltipTexts: "dateTooltipTexts",
				isOpen: "isOpen",
				bsValue: "bsValue",
				bsConfig: "bsConfig"
			},
			outputs: {
				onShown: "onShown",
				onHidden: "onHidden",
				bsValueChange: "bsValueChange"
			},
			exportAs: ["bsDatepicker"],
			features: [ɵɵProvidersFeature([ComponentLoaderFactory, PositioningService]), ɵɵNgOnChangesFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerDirective, [{
		type: Directive,
		args: [{
			selector: "[bsDatepicker]",
			exportAs: "bsDatepicker",
			providers: [ComponentLoaderFactory, PositioningService],
			standalone: true
		}]
	}], () => [
		{ type: BsDatepickerConfig },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: ViewContainerRef },
		{ type: ComponentLoaderFactory }
	], {
		placement: [{ type: Input }],
		triggers: [{ type: Input }],
		outsideClick: [{ type: Input }],
		container: [{ type: Input }],
		outsideEsc: [{ type: Input }],
		onShown: [{ type: Output }],
		onHidden: [{ type: Output }],
		isDisabled: [{ type: Input }],
		minDate: [{ type: Input }],
		maxDate: [{ type: Input }],
		ignoreMinMaxErrors: [{ type: Input }],
		minMode: [{ type: Input }],
		daysDisabled: [{ type: Input }],
		datesDisabled: [{ type: Input }],
		datesEnabled: [{ type: Input }],
		dateCustomClasses: [{ type: Input }],
		dateTooltipTexts: [{ type: Input }],
		bsValueChange: [{ type: Output }],
		readonlyValue: [{
			type: HostBinding,
			args: ["attr.readonly"]
		}],
		isOpen: [{ type: Input }],
		bsValue: [{ type: Input }],
		bsConfig: [{ type: Input }]
	});
})();
var BsDatepickerInlineConfig = class BsDatepickerInlineConfig extends BsDatepickerConfig {
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵBsDatepickerInlineConfig_BaseFactory;
			return function BsDatepickerInlineConfig_Factory(__ngFactoryType__) {
				return (ɵBsDatepickerInlineConfig_BaseFactory || (ɵBsDatepickerInlineConfig_BaseFactory = ɵɵgetInheritedFactory(BsDatepickerInlineConfig)))(__ngFactoryType__ || BsDatepickerInlineConfig);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDatepickerInlineConfig,
			factory: BsDatepickerInlineConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerInlineConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var BsDatepickerInlineContainerComponent = class BsDatepickerInlineContainerComponent extends BsDatepickerContainerComponent {
	get disabledValue() {
		return this.isDatePickerDisabled ? "" : null;
	}
	get readonlyValue() {
		return this.isDatePickerDisabled ? "" : null;
	}
	constructor(_renderer, _config, _store, _element, _actions, _effects, _positioningService) {
		super(_renderer, _config, _store, _element, _actions, _effects, _positioningService);
		_renderer.setStyle(_element.nativeElement, "display", "inline-block");
		_renderer.setStyle(_element.nativeElement, "position", "static");
	}
	static {
		this.ɵfac = function BsDatepickerInlineContainerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerInlineContainerComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(BsDatepickerConfig), ɵɵdirectiveInject(BsDatepickerStore), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(BsDatepickerActions), ɵɵdirectiveInject(BsDatepickerEffects), ɵɵdirectiveInject(PositioningService));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDatepickerInlineContainerComponent,
			selectors: [["bs-datepicker-inline-container"]],
			hostVars: 2,
			hostBindings: function BsDatepickerInlineContainerComponent_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("click", function BsDatepickerInlineContainerComponent_click_HostBindingHandler($event) {
					return ctx._stopPropagation($event);
				});
				if (rf & 2) ɵɵattribute("disabled", ctx.disabledValue)("readonly", ctx.readonlyValue);
			},
			features: [ɵɵProvidersFeature([BsDatepickerStore, BsDatepickerEffects]), ɵɵInheritDefinitionFeature],
			decls: 2,
			vars: 3,
			consts: [
				["startTP", ""],
				["endTP", ""],
				[
					1,
					"bs-datepicker",
					3,
					"ngClass"
				],
				[1, "bs-datepicker-container"],
				[
					"role",
					"application",
					1,
					"bs-calendar-container"
				],
				[1, "bs-media-container"],
				[1, "bs-datepicker-buttons"],
				[1, "bs-datepicker-custom-range"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar",
					"isDisabled",
					"options"
				],
				[1, "bs-timepicker-in-datepicker-container"],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onHoverWeek",
					"onSelect",
					"calendar",
					"isDisabled",
					"options"
				],
				[3, "disabled"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar"
				],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onSelect",
					"calendar"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-success"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-default"
				],
				[
					1,
					"btn-today-wrapper",
					3,
					"today-left",
					"today-right",
					"today-center"
				],
				[
					1,
					"btn-clear-wrapper",
					3,
					"clear-left",
					"clear-right",
					"clear-center"
				],
				[1, "btn-today-wrapper"],
				[
					1,
					"btn",
					"btn-success",
					3,
					"click"
				],
				[1, "btn-clear-wrapper"],
				[
					3,
					"onSelect",
					"selectedRange",
					"ranges",
					"customRangeLabel"
				]
			],
			template: function BsDatepickerInlineContainerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵconditionalCreate(0, BsDatepickerInlineContainerComponent_Conditional_0_Template, 10, 7, "div", 2);
					ɵɵpipe(1, "async");
				}
				if (rf & 2) ɵɵconditional(ɵɵpipeBind1(1, 1, ctx.viewMode) ? 0 : -1);
			},
			dependencies: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				TimepickerComponent,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerInlineContainerComponent, [{
		type: Component,
		args: [{
			selector: "bs-datepicker-inline-container",
			providers: [BsDatepickerStore, BsDatepickerEffects],
			host: { "(click)": "_stopPropagation($event)" },
			standalone: true,
			imports: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			template: "<!-- days calendar view mode -->\n@if (viewMode | async) {\n  <div class=\"bs-datepicker\" [ngClass]=\"containerClass\">\n    <div class=\"bs-datepicker-container\">\n      <!--calendars-->\n      <div class=\"bs-calendar-container\" role=\"application\">\n        @switch (viewMode | async) {\n          <!--days calendar-->\n          @case ('day') {\n            <div class=\"bs-media-container\">\n              @for (calendar of daysCalendar$ | async; track calendar) {\n                <bs-days-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  [isDisabled]=\"isDatePickerDisabled\"\n                  [options]=\"options$ | async\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"dayHoverHandler($event)\"\n                  (onHoverWeek)=\"weekHoverHandler($event)\"\n                  (onSelect)=\"daySelectHandler($event)\">\n                </bs-days-calendar-view>\n              }\n            </div>\n            @if (withTimepicker) {\n              <div class=\"bs-timepicker-in-datepicker-container\">\n                <timepicker #startTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                @if (isRangePicker) {\n                  <timepicker #endTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                }\n              </div>\n            }\n          }\n          <!--months calendar-->\n          @case ('month') {\n            <div class=\"bs-media-container\">\n              @for (calendar of monthsCalendar | async; track calendar) {\n                <bs-month-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"monthHoverHandler($event)\"\n                  (onSelect)=\"monthSelectHandler($event)\">\n                </bs-month-calendar-view>\n              }\n            </div>\n          }\n          <!--years calendar-->\n          @case ('year') {\n            <div class=\"bs-media-container\">\n              @for (calendar of yearsCalendar | async; track calendar) {\n                <bs-years-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"yearHoverHandler($event)\"\n                  (onSelect)=\"yearSelectHandler($event)\">\n                </bs-years-calendar-view>\n              }\n            </div>\n          }\n        }\n      </div>\n      <!--applycancel buttons-->\n      @if (false) {\n        <div class=\"bs-datepicker-buttons\">\n          <button class=\"btn btn-success\" type=\"button\">Apply</button>\n          <button class=\"btn btn-default\" type=\"button\">Cancel</button>\n        </div>\n      }\n      @if (showTodayBtn || showClearBtn) {\n        <div class=\"bs-datepicker-buttons\">\n          @if (showTodayBtn) {\n            <div class=\"btn-today-wrapper\"\n              [class.today-left]=\"todayPos === 'left'\"\n              [class.today-right]=\"todayPos === 'right'\"\n              [class.today-center]=\"todayPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"setToday()\">{{todayBtnLbl}}</button>\n            </div>\n          }\n          @if (showClearBtn) {\n            <div class=\"btn-clear-wrapper\"\n              [class.clear-left]=\"clearPos === 'left'\"\n              [class.clear-right]=\"clearPos === 'right'\"\n              [class.clear-center]=\"clearPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"clearDate()\">{{clearBtnLbl}}</button>\n            </div>\n          }\n        </div>\n      }\n    </div>\n    <!--custom dates or date ranges picker-->\n    @if (customRanges && customRanges.length > 0) {\n      <div class=\"bs-datepicker-custom-range\">\n        <bs-custom-date-view\n          [selectedRange]=\"chosenRange\"\n          [ranges]=\"customRanges\"\n          [customRangeLabel]=\"customRangeBtnLbl\"\n          (onSelect)=\"setRangeOnCalendar($event)\">\n        </bs-custom-date-view>\n      </div>\n    }\n  </div>\n}\n"
		}]
	}], () => [
		{ type: Renderer2 },
		{ type: BsDatepickerConfig },
		{ type: BsDatepickerStore },
		{ type: ElementRef },
		{ type: BsDatepickerActions },
		{ type: BsDatepickerEffects },
		{ type: PositioningService }
	], {
		disabledValue: [{
			type: HostBinding,
			args: ["attr.disabled"]
		}],
		readonlyValue: [{
			type: HostBinding,
			args: ["attr.readonly"]
		}]
	});
})();
var BsDatepickerInlineDirective = class BsDatepickerInlineDirective {
	constructor(_config, _elementRef, _renderer, _viewContainerRef, cis) {
		this._config = _config;
		this._elementRef = _elementRef;
		/**
		* Indicates whether datepicker is enabled or not
		*/
		this.isDisabled = false;
		/**
		* Emits when datepicker value has been changed
		*/
		this.bsValueChange = new EventEmitter();
		this._subs = [];
		Object.assign(this, this._config);
		this._datepicker = cis.createLoader(_elementRef, _viewContainerRef, _renderer);
	}
	/**
	* Initial value of datepicker
	*/
	set bsValue(value) {
		if (this._bsValue === value) return;
		if (!this._bsValue && value && !this._config.withTimepicker) copyTime(value, /* @__PURE__ */ new Date());
		if (value && this.bsConfig?.initCurrentTime) value = setCurrentTimeOnDateSelect(value);
		this._bsValue = value;
		this.bsValueChange.emit(value);
	}
	ngOnInit() {
		this.setConfig();
		this.initSubscribes();
	}
	initSubscribes() {
		this.unsubscribeSubscriptions();
		this._subs.push(this.bsValueChange.subscribe((value) => {
			if (this._datepickerRef) this._datepickerRef.instance.value = value;
		}));
		if (this._datepickerRef) this._subs.push(this._datepickerRef.instance.valueChange.subscribe((value) => {
			this.bsValue = value;
		}));
	}
	unsubscribeSubscriptions() {
		if (this._subs?.length) {
			this._subs.map((sub) => sub.unsubscribe());
			this._subs.length = 0;
		}
	}
	ngOnChanges(changes) {
		if (changes["bsConfig"]) {
			if (changes["bsConfig"].currentValue?.initCurrentTime && changes["bsConfig"].currentValue?.initCurrentTime !== changes["bsConfig"].previousValue?.initCurrentTime && this._bsValue) {
				this._bsValue = setCurrentTimeOnDateSelect(this._bsValue);
				this.bsValueChange.emit(this._bsValue);
			}
		}
		if (!this._datepickerRef || !this._datepickerRef.instance) return;
		if (changes["minDate"]) this._datepickerRef.instance.minDate = this.minDate;
		if (changes["maxDate"]) this._datepickerRef.instance.maxDate = this.maxDate;
		if (changes["datesDisabled"]) this._datepickerRef.instance.datesDisabled = this.datesDisabled;
		if (changes["datesEnabled"]) {
			this._datepickerRef.instance.datesEnabled = this.datesEnabled;
			this._datepickerRef.instance.value = this._bsValue;
		}
		if (changes["isDisabled"]) this._datepickerRef.instance.isDisabled = this.isDisabled;
		if (changes["dateCustomClasses"]) this._datepickerRef.instance.dateCustomClasses = this.dateCustomClasses;
		if (changes["dateTooltipTexts"]) this._datepickerRef.instance.dateTooltipTexts = this.dateTooltipTexts;
		this.setConfig();
	}
	/**
	* Set config for datepicker
	*/
	setConfig() {
		if (this._datepicker) this._datepicker.hide();
		this._config = Object.assign({}, this._config, this.bsConfig, {
			value: checkBsValue(this._bsValue, this.maxDate || this.bsConfig && this.bsConfig.maxDate),
			isDisabled: this.isDisabled,
			minDate: this.minDate || this.bsConfig && this.bsConfig.minDate,
			maxDate: this.maxDate || this.bsConfig && this.bsConfig.maxDate,
			dateCustomClasses: this.dateCustomClasses || this.bsConfig && this.bsConfig.dateCustomClasses,
			dateTooltipTexts: this.dateTooltipTexts || this.bsConfig && this.bsConfig.dateTooltipTexts,
			datesDisabled: this.datesDisabled || this.bsConfig && this.bsConfig.datesDisabled,
			datesEnabled: this.datesEnabled || this.bsConfig && this.bsConfig.datesEnabled,
			initCurrentTime: this.bsConfig?.initCurrentTime
		});
		this._datepickerRef = this._datepicker.provide({
			provide: BsDatepickerConfig,
			useValue: this._config
		}).attach(BsDatepickerInlineContainerComponent).to(this._elementRef).show();
		this.initSubscribes();
	}
	ngOnDestroy() {
		this._datepicker.dispose();
		this.unsubscribeSubscriptions();
	}
	static {
		this.ɵfac = function BsDatepickerInlineDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerInlineDirective)(ɵɵdirectiveInject(BsDatepickerInlineConfig), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentLoaderFactory));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDatepickerInlineDirective,
			selectors: [["bs-datepicker-inline"]],
			inputs: {
				bsConfig: "bsConfig",
				isDisabled: "isDisabled",
				minDate: "minDate",
				maxDate: "maxDate",
				dateCustomClasses: "dateCustomClasses",
				dateTooltipTexts: "dateTooltipTexts",
				datesEnabled: "datesEnabled",
				datesDisabled: "datesDisabled",
				bsValue: "bsValue"
			},
			outputs: { bsValueChange: "bsValueChange" },
			exportAs: ["bsDatepickerInline"],
			features: [ɵɵProvidersFeature([ComponentLoaderFactory, PositioningService]), ɵɵNgOnChangesFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerInlineDirective, [{
		type: Directive,
		args: [{
			selector: "bs-datepicker-inline",
			exportAs: "bsDatepickerInline",
			standalone: true,
			providers: [ComponentLoaderFactory, PositioningService]
		}]
	}], () => [
		{ type: BsDatepickerInlineConfig },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: ViewContainerRef },
		{ type: ComponentLoaderFactory }
	], {
		bsConfig: [{ type: Input }],
		isDisabled: [{ type: Input }],
		minDate: [{ type: Input }],
		maxDate: [{ type: Input }],
		dateCustomClasses: [{ type: Input }],
		dateTooltipTexts: [{ type: Input }],
		datesEnabled: [{ type: Input }],
		datesDisabled: [{ type: Input }],
		bsValueChange: [{ type: Output }],
		bsValue: [{ type: Input }]
	});
})();
var BsDaterangepickerInlineConfig = class BsDaterangepickerInlineConfig extends BsDatepickerConfig {
	constructor() {
		super(...arguments);
		this.displayMonths = 2;
		/** turn on/off animation */
		this.isAnimated = false;
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵBsDaterangepickerInlineConfig_BaseFactory;
			return function BsDaterangepickerInlineConfig_Factory(__ngFactoryType__) {
				return (ɵBsDaterangepickerInlineConfig_BaseFactory || (ɵBsDaterangepickerInlineConfig_BaseFactory = ɵɵgetInheritedFactory(BsDaterangepickerInlineConfig)))(__ngFactoryType__ || BsDaterangepickerInlineConfig);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDaterangepickerInlineConfig,
			factory: BsDaterangepickerInlineConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerInlineConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var BsDaterangepickerContainerComponent = class BsDaterangepickerContainerComponent extends BsDatepickerAbstractComponent {
	set value(value) {
		this._effects?.setRangeValue(value);
	}
	get isDatePickerDisabled() {
		return !!this._config.isDisabled;
	}
	get isDatepickerDisabled() {
		return this.isDatePickerDisabled ? "" : null;
	}
	get isDatepickerReadonly() {
		return this.isDatePickerDisabled ? "" : null;
	}
	constructor(_renderer, _config, _store, _element, _actions, _effects, _positionService) {
		super();
		this._renderer = _renderer;
		this._config = _config;
		this._store = _store;
		this._element = _element;
		this._actions = _actions;
		this._positionService = _positionService;
		this.valueChange = new EventEmitter();
		this._rangeStack = [];
		this.chosenRange = [];
		this._subs = [];
		this.isRangePicker = true;
		this._effects = _effects;
		this.customRanges = this._config.ranges || [];
		this.customRangeBtnLbl = this._config.customRangeButtonLabel;
		_renderer.setStyle(_element.nativeElement, "display", "block");
		_renderer.setStyle(_element.nativeElement, "position", "absolute");
	}
	ngOnInit() {
		this._positionService.setOptions({
			modifiers: {
				flip: { enabled: this._config.adaptivePosition },
				preventOverflow: { enabled: this._config.adaptivePosition }
			},
			allowedPositions: this._config.allowedPositions
		});
		this._positionService.event$?.pipe(take(1)).subscribe(() => {
			this._positionService.disable();
			if (this._config.isAnimated) {
				const containerEl = this._element.nativeElement.querySelector(".bs-datepicker-container");
				if (containerEl) this._animateExpand(containerEl, () => this.positionServiceEnable());
				else this.positionServiceEnable();
				return;
			}
			this.positionServiceEnable();
		});
		this.containerClass = this._config.containerClass;
		this.isOtherMonthsActive = this._config.selectFromOtherMonth;
		this.withTimepicker = this._config.withTimepicker;
		this._effects?.init(this._store).setOptions(this._config).setBindings(this).setEventHandlers(this).registerDatepickerSideEffects();
		let currentDate;
		this._subs.push(this._store.select((state) => state.selectedRange).subscribe((dateRange) => {
			currentDate = dateRange;
			this.valueChange.emit(dateRange);
			this.chosenRange = dateRange || [];
		}));
		this._subs.push(this._store.select((state) => state.selectedTime).subscribe((time) => {
			if (!time || !time[0] || !time[1] || !(time[0] instanceof Date) || !(time[1] instanceof Date) || currentDate && time[0] === currentDate[0] && time[1] === currentDate[1]) return;
			this.valueChange.emit(time);
			this.chosenRange = time || [];
		}));
	}
	ngAfterViewInit() {
		this.selectedTimeSub.add(this.selectedTime?.subscribe((val) => {
			if (Array.isArray(val) && val.length >= 2) {
				this.startTimepicker?.writeValue(val[0]);
				this.endTimepicker?.writeValue(val[1]);
			}
		}));
		this.startTimepicker?.registerOnChange((val) => {
			this.timeSelectHandler(val, 0);
		});
		this.endTimepicker?.registerOnChange((val) => {
			this.timeSelectHandler(val, 1);
		});
	}
	get isTopPosition() {
		return this._element.nativeElement.classList.contains("top");
	}
	positionServiceEnable() {
		this._positionService.enable();
	}
	timeSelectHandler(date, index) {
		this._store.dispatch(this._actions.selectTime(date, index));
	}
	daySelectHandler(day) {
		if (!day) return;
		if (this.isOtherMonthsActive ? day.isDisabled : day.isOtherMonth || day.isDisabled) return;
		this.rangesProcessing(day);
	}
	monthSelectHandler(day) {
		if (!day || day.isDisabled) return;
		day.isSelected = true;
		if (this._config.minMode !== "month") {
			if (day.isDisabled) return;
			this._store.dispatch(this._actions.navigateTo({
				unit: {
					month: getMonth(day.date),
					year: getFullYear(day.date)
				},
				viewMode: "day"
			}));
			return;
		}
		this.rangesProcessing(day);
	}
	yearSelectHandler(day) {
		if (!day || day.isDisabled) return;
		day.isSelected = true;
		if (this._config.minMode !== "year") {
			if (day.isDisabled) return;
			this._store.dispatch(this._actions.navigateTo({
				unit: { year: getFullYear(day.date) },
				viewMode: "month"
			}));
			return;
		}
		this.rangesProcessing(day);
	}
	rangesProcessing(day) {
		if (this._rangeStack.length === 1) this._rangeStack = day.date >= this._rangeStack[0] ? [this._rangeStack[0], day.date] : [day.date];
		if (this._config.maxDateRange) this.setMaxDateRangeOnCalendar(day.date);
		if (this._rangeStack.length === 0) {
			this._rangeStack = [day.date];
			if (this._config.maxDateRange) this.setMaxDateRangeOnCalendar(day.date);
		}
		this._store.dispatch(this._actions.selectRange(this._rangeStack));
		if (this._rangeStack.length === 2) this._rangeStack = [];
	}
	_animateExpand(el, onDone) {
		this._cancelExpandAnimation?.();
		this._cancelExpandAnimation = animateExpand(this._renderer, el, {
			timing: DATEPICKER_ANIMATION_TIMING,
			durationMs: DATEPICKER_ANIMATION_DURATION_MS,
			useRaf: true,
			manageDisplay: true,
			onDone
		});
	}
	ngOnDestroy() {
		this._cancelExpandAnimation?.();
		for (const sub of this._subs) sub.unsubscribe();
		this.selectedTimeSub.unsubscribe();
		this._effects?.destroy();
	}
	setRangeOnCalendar(dates) {
		if (dates) this._rangeStack = dates.value instanceof Date ? [dates.value] : dates.value;
		this._store.dispatch(this._actions.selectRange(this._rangeStack));
	}
	setMaxDateRangeOnCalendar(currentSelection) {
		let maxDateRange = new Date(currentSelection);
		if (this._config.maxDate) {
			const maxDateValueInMilliseconds = this._config.maxDate.getTime();
			const maxDateRangeInMilliseconds = currentSelection.getTime() + (this._config.maxDateRange || 0) * dayInMilliseconds;
			maxDateRange = maxDateRangeInMilliseconds > maxDateValueInMilliseconds ? new Date(this._config.maxDate) : new Date(maxDateRangeInMilliseconds);
		} else maxDateRange.setDate(currentSelection.getDate() + (this._config.maxDateRange || 0));
		this._effects?.setMaxDate(maxDateRange);
	}
	static {
		this.ɵfac = function BsDaterangepickerContainerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDaterangepickerContainerComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(BsDatepickerConfig), ɵɵdirectiveInject(BsDatepickerStore), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(BsDatepickerActions), ɵɵdirectiveInject(BsDatepickerEffects), ɵɵdirectiveInject(PositioningService));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDaterangepickerContainerComponent,
			selectors: [["bs-daterangepicker-container"]],
			viewQuery: function BsDaterangepickerContainerComponent_Query(rf, ctx) {
				if (rf & 1) ɵɵviewQuery(_c2, 5)(_c3, 5);
				if (rf & 2) {
					let _t;
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.startTimepicker = _t.first);
					ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.endTimepicker = _t.first);
				}
			},
			hostAttrs: [
				"role",
				"dialog",
				"aria-label",
				"calendar",
				1,
				"bottom"
			],
			hostVars: 2,
			hostBindings: function BsDaterangepickerContainerComponent_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("click", function BsDaterangepickerContainerComponent_click_HostBindingHandler($event) {
					return ctx._stopPropagation($event);
				});
				if (rf & 2) ɵɵattribute("disabled", ctx.isDatepickerDisabled)("readonly", ctx.isDatepickerReadonly);
			},
			features: [ɵɵProvidersFeature([
				BsDatepickerStore,
				BsDatepickerEffects,
				BsDatepickerActions
			]), ɵɵInheritDefinitionFeature],
			decls: 2,
			vars: 3,
			consts: [
				["startTP", ""],
				["endTP", ""],
				[
					1,
					"bs-datepicker",
					3,
					"ngClass"
				],
				[1, "bs-datepicker-container"],
				[
					"role",
					"application",
					1,
					"bs-calendar-container"
				],
				[1, "bs-media-container"],
				[1, "bs-datepicker-buttons"],
				[1, "bs-datepicker-custom-range"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar",
					"isDisabled",
					"options"
				],
				[1, "bs-timepicker-in-datepicker-container"],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onHoverWeek",
					"onSelect",
					"calendar",
					"isDisabled",
					"options"
				],
				[3, "disabled"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar"
				],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onSelect",
					"calendar"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-success"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-default"
				],
				[
					1,
					"btn-today-wrapper",
					3,
					"today-left",
					"today-right",
					"today-center"
				],
				[
					1,
					"btn-clear-wrapper",
					3,
					"clear-left",
					"clear-right",
					"clear-center"
				],
				[1, "btn-today-wrapper"],
				[
					1,
					"btn",
					"btn-success",
					3,
					"click"
				],
				[1, "btn-clear-wrapper"],
				[
					3,
					"onSelect",
					"selectedRange",
					"ranges",
					"customRangeLabel"
				]
			],
			template: function BsDaterangepickerContainerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵconditionalCreate(0, BsDaterangepickerContainerComponent_Conditional_0_Template, 10, 7, "div", 2);
					ɵɵpipe(1, "async");
				}
				if (rf & 2) ɵɵconditional(ɵɵpipeBind1(1, 1, ctx.viewMode) ? 0 : -1);
			},
			dependencies: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				TimepickerComponent,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerContainerComponent, [{
		type: Component,
		args: [{
			selector: "bs-daterangepicker-container",
			providers: [
				BsDatepickerStore,
				BsDatepickerEffects,
				BsDatepickerActions
			],
			host: {
				class: "bottom",
				"(click)": "_stopPropagation($event)",
				role: "dialog",
				"aria-label": "calendar"
			},
			standalone: true,
			imports: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			template: "<!-- days calendar view mode -->\n@if (viewMode | async) {\n  <div class=\"bs-datepicker\" [ngClass]=\"containerClass\">\n    <div class=\"bs-datepicker-container\">\n      <!--calendars-->\n      <div class=\"bs-calendar-container\" role=\"application\">\n        @switch (viewMode | async) {\n          <!--days calendar-->\n          @case ('day') {\n            <div class=\"bs-media-container\">\n              @for (calendar of daysCalendar$ | async; track calendar) {\n                <bs-days-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  [isDisabled]=\"isDatePickerDisabled\"\n                  [options]=\"options$ | async\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"dayHoverHandler($event)\"\n                  (onHoverWeek)=\"weekHoverHandler($event)\"\n                  (onSelect)=\"daySelectHandler($event)\">\n                </bs-days-calendar-view>\n              }\n            </div>\n            @if (withTimepicker) {\n              <div class=\"bs-timepicker-in-datepicker-container\">\n                <timepicker #startTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                @if (isRangePicker) {\n                  <timepicker #endTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                }\n              </div>\n            }\n          }\n          <!--months calendar-->\n          @case ('month') {\n            <div class=\"bs-media-container\">\n              @for (calendar of monthsCalendar | async; track calendar) {\n                <bs-month-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"monthHoverHandler($event)\"\n                  (onSelect)=\"monthSelectHandler($event)\">\n                </bs-month-calendar-view>\n              }\n            </div>\n          }\n          <!--years calendar-->\n          @case ('year') {\n            <div class=\"bs-media-container\">\n              @for (calendar of yearsCalendar | async; track calendar) {\n                <bs-years-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"yearHoverHandler($event)\"\n                  (onSelect)=\"yearSelectHandler($event)\">\n                </bs-years-calendar-view>\n              }\n            </div>\n          }\n        }\n      </div>\n      <!--applycancel buttons-->\n      @if (false) {\n        <div class=\"bs-datepicker-buttons\">\n          <button class=\"btn btn-success\" type=\"button\">Apply</button>\n          <button class=\"btn btn-default\" type=\"button\">Cancel</button>\n        </div>\n      }\n      @if (showTodayBtn || showClearBtn) {\n        <div class=\"bs-datepicker-buttons\">\n          @if (showTodayBtn) {\n            <div class=\"btn-today-wrapper\"\n              [class.today-left]=\"todayPos === 'left'\"\n              [class.today-right]=\"todayPos === 'right'\"\n              [class.today-center]=\"todayPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"setToday()\">{{todayBtnLbl}}</button>\n            </div>\n          }\n          @if (showClearBtn) {\n            <div class=\"btn-clear-wrapper\"\n              [class.clear-left]=\"clearPos === 'left'\"\n              [class.clear-right]=\"clearPos === 'right'\"\n              [class.clear-center]=\"clearPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"clearDate()\">{{clearBtnLbl}}</button>\n            </div>\n          }\n        </div>\n      }\n    </div>\n    <!--custom dates or date ranges picker-->\n    @if (customRanges && customRanges.length > 0) {\n      <div class=\"bs-datepicker-custom-range\">\n        <bs-custom-date-view\n          [selectedRange]=\"chosenRange\"\n          [ranges]=\"customRanges\"\n          [customRangeLabel]=\"customRangeBtnLbl\"\n          (onSelect)=\"setRangeOnCalendar($event)\">\n        </bs-custom-date-view>\n      </div>\n    }\n  </div>\n}\n"
		}]
	}], () => [
		{ type: Renderer2 },
		{ type: BsDatepickerConfig },
		{ type: BsDatepickerStore },
		{ type: ElementRef },
		{ type: BsDatepickerActions },
		{ type: BsDatepickerEffects },
		{ type: PositioningService }
	], {
		startTimepicker: [{
			type: ViewChild,
			args: ["startTP"]
		}],
		endTimepicker: [{
			type: ViewChild,
			args: ["endTP"]
		}],
		isDatepickerDisabled: [{
			type: HostBinding,
			args: ["attr.disabled"]
		}],
		isDatepickerReadonly: [{
			type: HostBinding,
			args: ["attr.readonly"]
		}]
	});
})();
var BsDaterangepickerInlineContainerComponent = class BsDaterangepickerInlineContainerComponent extends BsDaterangepickerContainerComponent {
	get disabledValue() {
		return this.isDatePickerDisabled ? "" : null;
	}
	get readonlyValue() {
		return this.isDatePickerDisabled ? "" : null;
	}
	constructor(_renderer, _config, _store, _element, _actions, _effects, _positioningService) {
		super(_renderer, _config, _store, _element, _actions, _effects, _positioningService);
		_renderer.setStyle(_element.nativeElement, "display", "inline-block");
		_renderer.setStyle(_element.nativeElement, "position", "static");
	}
	static {
		this.ɵfac = function BsDaterangepickerInlineContainerComponent_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDaterangepickerInlineContainerComponent)(ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(BsDatepickerConfig), ɵɵdirectiveInject(BsDatepickerStore), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(BsDatepickerActions), ɵɵdirectiveInject(BsDatepickerEffects), ɵɵdirectiveInject(PositioningService));
		};
	}
	static {
		this.ɵcmp = /* @__PURE__ */ ɵɵdefineComponent({
			type: BsDaterangepickerInlineContainerComponent,
			selectors: [["bs-daterangepicker-inline-container"]],
			hostVars: 2,
			hostBindings: function BsDaterangepickerInlineContainerComponent_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("click", function BsDaterangepickerInlineContainerComponent_click_HostBindingHandler($event) {
					return ctx._stopPropagation($event);
				});
				if (rf & 2) ɵɵattribute("disabled", ctx.disabledValue)("readonly", ctx.readonlyValue);
			},
			features: [ɵɵProvidersFeature([
				BsDatepickerStore,
				BsDatepickerEffects,
				BsDatepickerActions
			]), ɵɵInheritDefinitionFeature],
			decls: 2,
			vars: 3,
			consts: [
				["startTP", ""],
				["endTP", ""],
				[
					1,
					"bs-datepicker",
					3,
					"ngClass"
				],
				[1, "bs-datepicker-container"],
				[
					"role",
					"application",
					1,
					"bs-calendar-container"
				],
				[1, "bs-media-container"],
				[1, "bs-datepicker-buttons"],
				[1, "bs-datepicker-custom-range"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar",
					"isDisabled",
					"options"
				],
				[1, "bs-timepicker-in-datepicker-container"],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onHoverWeek",
					"onSelect",
					"calendar",
					"isDisabled",
					"options"
				],
				[3, "disabled"],
				[
					3,
					"bs-datepicker-multiple",
					"calendar"
				],
				[
					3,
					"onNavigate",
					"onViewMode",
					"onHover",
					"onSelect",
					"calendar"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-success"
				],
				[
					"type",
					"button",
					1,
					"btn",
					"btn-default"
				],
				[
					1,
					"btn-today-wrapper",
					3,
					"today-left",
					"today-right",
					"today-center"
				],
				[
					1,
					"btn-clear-wrapper",
					3,
					"clear-left",
					"clear-right",
					"clear-center"
				],
				[1, "btn-today-wrapper"],
				[
					1,
					"btn",
					"btn-success",
					3,
					"click"
				],
				[1, "btn-clear-wrapper"],
				[
					3,
					"onSelect",
					"selectedRange",
					"ranges",
					"customRangeLabel"
				]
			],
			template: function BsDaterangepickerInlineContainerComponent_Template(rf, ctx) {
				if (rf & 1) {
					ɵɵconditionalCreate(0, BsDaterangepickerInlineContainerComponent_Conditional_0_Template, 10, 7, "div", 2);
					ɵɵpipe(1, "async");
				}
				if (rf & 2) ɵɵconditional(ɵɵpipeBind1(1, 1, ctx.viewMode) ? 0 : -1);
			},
			dependencies: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				TimepickerComponent,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			encapsulation: 2,
			changeDetection: 1
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerInlineContainerComponent, [{
		type: Component,
		args: [{
			selector: "bs-daterangepicker-inline-container",
			providers: [
				BsDatepickerStore,
				BsDatepickerEffects,
				BsDatepickerActions
			],
			host: { "(click)": "_stopPropagation($event)" },
			standalone: true,
			imports: [
				NgClass,
				BsDaysCalendarViewComponent,
				TimepickerModule,
				BsMonthCalendarViewComponent,
				BsYearsCalendarViewComponent,
				BsCustomDatesViewComponent,
				AsyncPipe
			],
			template: "<!-- days calendar view mode -->\n@if (viewMode | async) {\n  <div class=\"bs-datepicker\" [ngClass]=\"containerClass\">\n    <div class=\"bs-datepicker-container\">\n      <!--calendars-->\n      <div class=\"bs-calendar-container\" role=\"application\">\n        @switch (viewMode | async) {\n          <!--days calendar-->\n          @case ('day') {\n            <div class=\"bs-media-container\">\n              @for (calendar of daysCalendar$ | async; track calendar) {\n                <bs-days-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  [isDisabled]=\"isDatePickerDisabled\"\n                  [options]=\"options$ | async\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"dayHoverHandler($event)\"\n                  (onHoverWeek)=\"weekHoverHandler($event)\"\n                  (onSelect)=\"daySelectHandler($event)\">\n                </bs-days-calendar-view>\n              }\n            </div>\n            @if (withTimepicker) {\n              <div class=\"bs-timepicker-in-datepicker-container\">\n                <timepicker #startTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                @if (isRangePicker) {\n                  <timepicker #endTP [disabled]=\"isDatePickerDisabled\"></timepicker>\n                }\n              </div>\n            }\n          }\n          <!--months calendar-->\n          @case ('month') {\n            <div class=\"bs-media-container\">\n              @for (calendar of monthsCalendar | async; track calendar) {\n                <bs-month-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"monthHoverHandler($event)\"\n                  (onSelect)=\"monthSelectHandler($event)\">\n                </bs-month-calendar-view>\n              }\n            </div>\n          }\n          <!--years calendar-->\n          @case ('year') {\n            <div class=\"bs-media-container\">\n              @for (calendar of yearsCalendar | async; track calendar) {\n                <bs-years-calendar-view\n                  [class.bs-datepicker-multiple]=\"multipleCalendars\"\n                  [calendar]=\"calendar\"\n                  (onNavigate)=\"navigateTo($event)\"\n                  (onViewMode)=\"setViewMode($event)\"\n                  (onHover)=\"yearHoverHandler($event)\"\n                  (onSelect)=\"yearSelectHandler($event)\">\n                </bs-years-calendar-view>\n              }\n            </div>\n          }\n        }\n      </div>\n      <!--applycancel buttons-->\n      @if (false) {\n        <div class=\"bs-datepicker-buttons\">\n          <button class=\"btn btn-success\" type=\"button\">Apply</button>\n          <button class=\"btn btn-default\" type=\"button\">Cancel</button>\n        </div>\n      }\n      @if (showTodayBtn || showClearBtn) {\n        <div class=\"bs-datepicker-buttons\">\n          @if (showTodayBtn) {\n            <div class=\"btn-today-wrapper\"\n              [class.today-left]=\"todayPos === 'left'\"\n              [class.today-right]=\"todayPos === 'right'\"\n              [class.today-center]=\"todayPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"setToday()\">{{todayBtnLbl}}</button>\n            </div>\n          }\n          @if (showClearBtn) {\n            <div class=\"btn-clear-wrapper\"\n              [class.clear-left]=\"clearPos === 'left'\"\n              [class.clear-right]=\"clearPos === 'right'\"\n              [class.clear-center]=\"clearPos === 'center'\"\n              >\n              <button class=\"btn btn-success\" (click)=\"clearDate()\">{{clearBtnLbl}}</button>\n            </div>\n          }\n        </div>\n      }\n    </div>\n    <!--custom dates or date ranges picker-->\n    @if (customRanges && customRanges.length > 0) {\n      <div class=\"bs-datepicker-custom-range\">\n        <bs-custom-date-view\n          [selectedRange]=\"chosenRange\"\n          [ranges]=\"customRanges\"\n          [customRangeLabel]=\"customRangeBtnLbl\"\n          (onSelect)=\"setRangeOnCalendar($event)\">\n        </bs-custom-date-view>\n      </div>\n    }\n  </div>\n}\n"
		}]
	}], () => [
		{ type: Renderer2 },
		{ type: BsDatepickerConfig },
		{ type: BsDatepickerStore },
		{ type: ElementRef },
		{ type: BsDatepickerActions },
		{ type: BsDatepickerEffects },
		{ type: PositioningService }
	], {
		disabledValue: [{
			type: HostBinding,
			args: ["attr.disabled"]
		}],
		readonlyValue: [{
			type: HostBinding,
			args: ["attr.readonly"]
		}]
	});
})();
var BsDaterangepickerInlineDirective = class BsDaterangepickerInlineDirective {
	/**
	* Initial value of datepicker
	*/
	set bsValue(value) {
		if (this._bsValue === value) return;
		if (value && this.bsConfig?.initCurrentTime) value = setDateRangesCurrentTimeOnDateSelect(value);
		this._bsValue = value;
		this.bsValueChange.emit(value);
	}
	constructor(_config, _elementRef, _renderer, _viewContainerRef, cis) {
		this._config = _config;
		this._elementRef = _elementRef;
		/**
		* Indicates whether datepicker is enabled or not
		*/
		this.isDisabled = false;
		/**
		* Emits when daterangepicker value has been changed
		*/
		this.bsValueChange = new EventEmitter();
		this._subs = [];
		Object.assign(this, this._config);
		this._datepicker = cis.createLoader(_elementRef, _viewContainerRef, _renderer);
	}
	ngOnInit() {
		this.setConfig();
		this.initSubscribes();
	}
	ngOnChanges(changes) {
		if (changes["bsConfig"]) {
			if (changes["bsConfig"].currentValue.initCurrentTime && changes["bsConfig"].currentValue.initCurrentTime !== changes["bsConfig"].previousValue.initCurrentTime && this._bsValue) {
				this._bsValue = setDateRangesCurrentTimeOnDateSelect(this._bsValue);
				this.bsValueChange.emit(this._bsValue);
			}
		}
		if (!this._datepickerRef || !this._datepickerRef.instance) return;
		if (changes["minDate"]) this._datepickerRef.instance.minDate = this.minDate;
		if (changes["maxDate"]) this._datepickerRef.instance.maxDate = this.maxDate;
		if (changes["datesEnabled"]) {
			this._datepickerRef.instance.datesEnabled = this.datesEnabled;
			this._datepickerRef.instance.value = this._bsValue;
		}
		if (changes["datesDisabled"]) this._datepickerRef.instance.datesDisabled = this.datesDisabled;
		if (changes["daysDisabled"]) this._datepickerRef.instance.daysDisabled = this.daysDisabled;
		if (changes["isDisabled"]) this._datepickerRef.instance.isDisabled = this.isDisabled;
		if (changes["dateCustomClasses"]) this._datepickerRef.instance.dateCustomClasses = this.dateCustomClasses;
		this.setConfig();
	}
	/**
	* Set config for datepicker
	*/
	setConfig() {
		if (this._datepicker) this._datepicker.hide();
		this._config = Object.assign({}, this._config, this.bsConfig, {
			value: checkBsValue(this._bsValue, this.maxDate || this.bsConfig && this.bsConfig.maxDate),
			isDisabled: this.isDisabled,
			minDate: this.minDate || this.bsConfig && this.bsConfig.minDate,
			maxDate: this.maxDate || this.bsConfig && this.bsConfig.maxDate,
			daysDisabled: this.daysDisabled || this.bsConfig && this.bsConfig.daysDisabled,
			dateCustomClasses: this.dateCustomClasses || this.bsConfig && this.bsConfig.dateCustomClasses,
			datesDisabled: this.datesDisabled || this.bsConfig && this.bsConfig.datesDisabled,
			datesEnabled: this.datesEnabled || this.bsConfig && this.bsConfig.datesEnabled,
			ranges: checkRangesWithMaxDate(this.bsConfig && this.bsConfig.ranges, this.maxDate || this.bsConfig && this.bsConfig.maxDate),
			maxDateRange: this.bsConfig && this.bsConfig.maxDateRange,
			initCurrentTime: this.bsConfig?.initCurrentTime
		});
		this._datepickerRef = this._datepicker.provide({
			provide: BsDatepickerConfig,
			useValue: this._config
		}).attach(BsDaterangepickerInlineContainerComponent).to(this._elementRef).show();
		this.initSubscribes();
	}
	initSubscribes() {
		this.unsubscribeSubscriptions();
		this._subs.push(this.bsValueChange.subscribe((value) => {
			if (this._datepickerRef) this._datepickerRef.instance.value = value;
		}));
		if (this._datepickerRef) this._subs.push(this._datepickerRef.instance.valueChange.pipe(filter((range) => range && range[0] && !!range[1])).subscribe((value) => {
			this.bsValue = value;
		}));
	}
	unsubscribeSubscriptions() {
		if (this._subs?.length) {
			this._subs.map((sub) => sub.unsubscribe());
			this._subs.length = 0;
		}
	}
	ngOnDestroy() {
		this._datepicker.dispose();
		this.unsubscribeSubscriptions();
	}
	static {
		this.ɵfac = function BsDaterangepickerInlineDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDaterangepickerInlineDirective)(ɵɵdirectiveInject(BsDaterangepickerInlineConfig), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentLoaderFactory));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDaterangepickerInlineDirective,
			selectors: [["bs-daterangepicker-inline"]],
			inputs: {
				bsValue: "bsValue",
				bsConfig: "bsConfig",
				isDisabled: "isDisabled",
				minDate: "minDate",
				maxDate: "maxDate",
				dateCustomClasses: "dateCustomClasses",
				daysDisabled: "daysDisabled",
				datesDisabled: "datesDisabled",
				datesEnabled: "datesEnabled"
			},
			outputs: { bsValueChange: "bsValueChange" },
			exportAs: ["bsDaterangepickerInline"],
			features: [ɵɵProvidersFeature([ComponentLoaderFactory, PositioningService]), ɵɵNgOnChangesFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerInlineDirective, [{
		type: Directive,
		args: [{
			selector: "bs-daterangepicker-inline",
			exportAs: "bsDaterangepickerInline",
			standalone: true,
			providers: [ComponentLoaderFactory, PositioningService]
		}]
	}], () => [
		{ type: BsDaterangepickerInlineConfig },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: ViewContainerRef },
		{ type: ComponentLoaderFactory }
	], {
		bsValue: [{ type: Input }],
		bsConfig: [{ type: Input }],
		isDisabled: [{ type: Input }],
		minDate: [{ type: Input }],
		maxDate: [{ type: Input }],
		dateCustomClasses: [{ type: Input }],
		daysDisabled: [{ type: Input }],
		datesDisabled: [{ type: Input }],
		datesEnabled: [{ type: Input }],
		bsValueChange: [{ type: Output }]
	});
})();
var BS_DATEPICKER_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => BsDatepickerInputDirective),
	multi: true
};
var BS_DATEPICKER_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: forwardRef(() => BsDatepickerInputDirective),
	multi: true
};
var BsDatepickerInputDirective = class BsDatepickerInputDirective {
	constructor(_picker, _localeService, _renderer, _elRef, changeDetection) {
		this._picker = _picker;
		this._localeService = _localeService;
		this._renderer = _renderer;
		this._elRef = _elRef;
		this.changeDetection = changeDetection;
		this._onChange = Function.prototype;
		this._onTouched = Function.prototype;
		this._validatorChange = Function.prototype;
		this._subs = new Subscription();
	}
	onChange(event) {
		this.writeValue(event.target.value);
		this._onChange(this._value);
		if (this._picker._config.returnFocusToInput) this._renderer.selectRootElement(this._elRef.nativeElement).focus();
		this._onTouched();
	}
	onBlur() {
		this._onTouched();
	}
	hide() {
		this._picker.hide();
		this._renderer.selectRootElement(this._elRef.nativeElement).blur();
		if (this._picker._config.returnFocusToInput) this._renderer.selectRootElement(this._elRef.nativeElement).focus();
	}
	ngOnInit() {
		const setBsValue = (value) => {
			this._setInputValue(value);
			if (this._value !== value) {
				this._value = value;
				this._onChange(value);
				this._onTouched();
			}
			this.changeDetection.markForCheck();
		};
		if (this._picker._bsValue) setBsValue(this._picker._bsValue);
		this._subs.add(this._picker.bsValueChange.subscribe(setBsValue));
		this._subs.add(this._localeService.localeChange.subscribe(() => {
			this._setInputValue(this._value);
		}));
		this._subs.add(this._picker.dateInputFormat$.pipe(distinctUntilChanged()).subscribe(() => {
			this._setInputValue(this._value);
		}));
	}
	ngOnDestroy() {
		this._subs.unsubscribe();
	}
	_setInputValue(value) {
		const initialDate = !value ? "" : formatDate(value, this._picker._config.dateInputFormat, this._localeService.currentLocale);
		this._renderer.setProperty(this._elRef.nativeElement, "value", initialDate);
	}
	validate(c) {
		const _value = c.value;
		if (_value === null || _value === void 0 || _value === "") return null;
		if (isDate(_value)) {
			if (!isDateValid(_value)) return { bsDate: { invalid: _value } };
			if (this._picker && this._picker.minDate && isBefore(_value, this._picker.minDate, "date")) {
				this.writeValue(this._picker.minDate);
				return this._picker.ignoreMinMaxErrors ? null : { bsDate: { minDate: this._picker.minDate } };
			}
			if (this._picker && this._picker.maxDate && isAfter(_value, this._picker.maxDate, "date")) {
				this.writeValue(this._picker.maxDate);
				return this._picker.ignoreMinMaxErrors ? null : { bsDate: { maxDate: this._picker.maxDate } };
			}
		}
		return null;
	}
	registerOnValidatorChange(fn) {
		this._validatorChange = fn;
	}
	writeValue(value) {
		if (!value) this._value = void 0;
		else {
			const _localeKey = this._localeService.currentLocale;
			if (!getLocale(_localeKey)) throw new Error(`Locale "${_localeKey}" is not defined, please add it with "defineLocale(...)"`);
			this._value = parseDate(value, this._picker._config.dateInputFormat, this._localeService.currentLocale);
			if (this._picker._config.useUtc) {
				const utcValue = utcAsLocal(this._value);
				this._value = utcValue === null ? void 0 : utcValue;
			}
		}
		this._picker.bsValue = this._value;
	}
	setDisabledState(isDisabled) {
		this._picker.isDisabled = isDisabled;
		if (isDisabled) {
			this._renderer.setAttribute(this._elRef.nativeElement, "disabled", "disabled");
			return;
		}
		this._renderer.removeAttribute(this._elRef.nativeElement, "disabled");
	}
	registerOnChange(fn) {
		this._onChange = fn;
	}
	registerOnTouched(fn) {
		this._onTouched = fn;
	}
	static {
		this.ɵfac = function BsDatepickerInputDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerInputDirective)(ɵɵdirectiveInject(BsDatepickerDirective, 1), ɵɵdirectiveInject(BsLocaleService), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDatepickerInputDirective,
			selectors: [[
				"input",
				"bsDatepicker",
				""
			]],
			hostBindings: function BsDatepickerInputDirective_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("change", function BsDatepickerInputDirective_change_HostBindingHandler($event) {
					return ctx.onChange($event);
				})("blur", function BsDatepickerInputDirective_blur_HostBindingHandler() {
					return ctx.onBlur();
				})("keyup.esc", function BsDatepickerInputDirective_keyup_esc_HostBindingHandler() {
					return ctx.hide();
				})("keydown.enter", function BsDatepickerInputDirective_keydown_enter_HostBindingHandler() {
					return ctx.hide();
				});
			},
			features: [ɵɵProvidersFeature([BS_DATEPICKER_VALUE_ACCESSOR, BS_DATEPICKER_VALIDATOR])]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerInputDirective, [{
		type: Directive,
		args: [{
			selector: `input[bsDatepicker]`,
			providers: [BS_DATEPICKER_VALUE_ACCESSOR, BS_DATEPICKER_VALIDATOR],
			standalone: true
		}]
	}], () => [
		{
			type: BsDatepickerDirective,
			decorators: [{ type: Host }]
		},
		{ type: BsLocaleService },
		{ type: Renderer2 },
		{ type: ElementRef },
		{ type: ChangeDetectorRef }
	], {
		onChange: [{
			type: HostListener,
			args: ["change", ["$event"]]
		}],
		onBlur: [{
			type: HostListener,
			args: ["blur"]
		}],
		hide: [{
			type: HostListener,
			args: ["keyup.esc"]
		}, {
			type: HostListener,
			args: ["keydown.enter"]
		}]
	});
})();
var BsDaterangepickerConfig = class BsDaterangepickerConfig extends BsDatepickerConfig {
	constructor() {
		super(...arguments);
		this.displayMonths = 2;
	}
	static {
		this.ɵfac = /* @__PURE__ */ (() => {
			let ɵBsDaterangepickerConfig_BaseFactory;
			return function BsDaterangepickerConfig_Factory(__ngFactoryType__) {
				return (ɵBsDaterangepickerConfig_BaseFactory || (ɵBsDaterangepickerConfig_BaseFactory = ɵɵgetInheritedFactory(BsDaterangepickerConfig)))(__ngFactoryType__ || BsDaterangepickerConfig);
			};
		})();
	}
	static {
		this.ɵprov = /* @__PURE__ */ ɵɵdefineInjectable({
			token: BsDaterangepickerConfig,
			factory: BsDaterangepickerConfig.ɵfac,
			providedIn: "root"
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerConfig, [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}], null, null);
})();
var previousDate;
var BsDaterangepickerDirective = class BsDaterangepickerDirective {
	/**
	* Returns whether or not the daterangepicker is currently being shown
	*/
	get isOpen() {
		return this._datepicker.isShown;
	}
	set isOpen(value) {
		this.isOpen$.next(value);
	}
	/**
	* Initial value of daterangepicker
	*/
	set bsValue(value) {
		if (this._bsValue === value) return;
		if (value && this.bsConfig?.initCurrentTime) value = setDateRangesCurrentTimeOnDateSelect(value);
		this.initPreviousValue();
		this._bsValue = value;
		this.bsValueChange.emit(value);
	}
	get isDatepickerReadonly() {
		return this.isDisabled ? "" : null;
	}
	get rangeInputFormat$() {
		return this._rangeInputFormat$;
	}
	constructor(_config, _elementRef, _renderer, _viewContainerRef, cis) {
		this._config = _config;
		this._elementRef = _elementRef;
		this._renderer = _renderer;
		/**
		* Placement of a daterangepicker. Accepts: "top", "bottom", "left", "right"
		*/
		this.placement = "bottom";
		/**
		* Specifies events that should trigger. Supports a space separated list of
		* event names.
		*/
		this.triggers = "click";
		/**
		* Close daterangepicker on outside click
		*/
		this.outsideClick = true;
		/**
		* A selector specifying the element the daterangepicker should be appended to.
		*/
		this.container = "body";
		this.outsideEsc = true;
		this.isDestroy$ = new Subject();
		/**
		* Indicates whether daterangepicker's content is enabled or not
		*/
		this.isDisabled = false;
		/**
		* Emits when daterangepicker value has been changed
		*/
		this.bsValueChange = new EventEmitter();
		this._subs = [];
		this._rangeInputFormat$ = new Subject();
		this._datepicker = cis.createLoader(_elementRef, _viewContainerRef, _renderer);
		Object.assign(this, _config);
		this.onShown = this._datepicker.onShown;
		this.onHidden = this._datepicker.onHidden;
		this.isOpen$ = new BehaviorSubject(this.isOpen);
	}
	ngOnInit() {
		this.isDestroy$ = new Subject();
		this._datepicker.listen({
			outsideClick: this.outsideClick,
			outsideEsc: this.outsideEsc,
			triggers: this.triggers,
			show: () => this.show()
		});
		this.initPreviousValue();
		this.setConfig();
	}
	ngOnChanges(changes) {
		if (changes["bsConfig"]) {
			if (changes["bsConfig"].currentValue?.initCurrentTime && changes["bsConfig"].currentValue?.initCurrentTime !== changes["bsConfig"].previousValue?.initCurrentTime && this._bsValue) {
				this.initPreviousValue();
				this._bsValue = setDateRangesCurrentTimeOnDateSelect(this._bsValue);
				this.bsValueChange.emit(this._bsValue);
			}
			this.setConfig();
			this._rangeInputFormat$.next(changes["bsConfig"].currentValue && changes["bsConfig"].currentValue.rangeInputFormat);
		}
		if (!this._datepickerRef || !this._datepickerRef.instance) return;
		if (changes["minDate"]) this._datepickerRef.instance.minDate = this.minDate;
		if (changes["maxDate"]) this._datepickerRef.instance.maxDate = this.maxDate;
		if (changes["datesDisabled"]) this._datepickerRef.instance.datesDisabled = this.datesDisabled;
		if (changes["datesEnabled"]) this._datepickerRef.instance.datesEnabled = this.datesEnabled;
		if (changes["daysDisabled"]) this._datepickerRef.instance.daysDisabled = this.daysDisabled;
		if (changes["isDisabled"]) this._datepickerRef.instance.isDisabled = this.isDisabled;
		if (changes["dateCustomClasses"]) this._datepickerRef.instance.dateCustomClasses = this.dateCustomClasses;
	}
	ngAfterViewInit() {
		this.isOpen$.pipe(filter((isOpen) => isOpen !== this.isOpen), takeUntil(this.isDestroy$)).subscribe(() => this.toggle());
	}
	/**
	* Opens an element’s datepicker. This is considered a “manual” triggering of
	* the datepicker.
	*/
	show() {
		if (this._datepicker.isShown) return;
		this.setConfig();
		this._datepickerRef = this._datepicker.provide({
			provide: BsDatepickerConfig,
			useValue: this._config
		}).attach(BsDaterangepickerContainerComponent).to(this.container).position({ attachment: this.placement }).show({ placement: this.placement });
		this.initSubscribes();
	}
	initSubscribes() {
		this._subs.push(this.bsValueChange.subscribe((value) => {
			if (this._datepickerRef) this._datepickerRef.instance.value = value;
		}));
		if (this._datepickerRef) this._subs.push(this._datepickerRef.instance.valueChange.pipe(filter((range) => range && range[0] && !!range[1])).subscribe((value) => {
			this.initPreviousValue();
			this.bsValue = value;
			if (this.keepDatepickerModalOpened()) return;
			this.hide();
		}));
	}
	initPreviousValue() {
		previousDate = this._bsValue;
	}
	keepDatepickerModalOpened() {
		if (!previousDate || !this.bsConfig?.keepDatepickerOpened || !this._config.withTimepicker) return false;
		return this.isDateSame();
	}
	isDateSame() {
		return this._bsValue?.[0]?.getDate() === previousDate?.[0]?.getDate() && this._bsValue?.[0]?.getMonth() === previousDate?.[0]?.getMonth() && this._bsValue?.[0]?.getFullYear() === previousDate?.[0]?.getFullYear() && this._bsValue?.[1]?.getDate() === previousDate?.[1]?.getDate() && this._bsValue?.[1]?.getMonth() === previousDate?.[1]?.getMonth() && this._bsValue?.[1]?.getFullYear() === previousDate?.[1]?.getFullYear();
	}
	/**
	* Set config for daterangepicker
	*/
	setConfig() {
		this._config = Object.assign({}, this._config, this.bsConfig, {
			value: this.bsConfig?.keepDatesOutOfRules ? this._bsValue : checkBsValue(this._bsValue, this.maxDate || this.bsConfig && this.bsConfig.maxDate),
			isDisabled: this.isDisabled,
			minDate: this.minDate || this.bsConfig && this.bsConfig.minDate,
			maxDate: this.maxDate || this.bsConfig && this.bsConfig.maxDate,
			daysDisabled: this.daysDisabled || this.bsConfig && this.bsConfig.daysDisabled,
			dateCustomClasses: this.dateCustomClasses || this.bsConfig && this.bsConfig.dateCustomClasses,
			datesDisabled: this.datesDisabled || this.bsConfig && this.bsConfig.datesDisabled,
			datesEnabled: this.datesEnabled || this.bsConfig && this.bsConfig.datesEnabled,
			ranges: checkRangesWithMaxDate(this.bsConfig && this.bsConfig.ranges, this.maxDate || this.bsConfig && this.bsConfig.maxDate),
			maxDateRange: this.bsConfig && this.bsConfig.maxDateRange,
			initCurrentTime: this.bsConfig?.initCurrentTime,
			keepDatepickerOpened: this.bsConfig?.keepDatepickerOpened,
			keepDatesOutOfRules: this.bsConfig?.keepDatesOutOfRules
		});
	}
	/**
	* Closes an element’s datepicker. This is considered a “manual” triggering of
	* the datepicker.
	*/
	hide() {
		if (this.isOpen) this._datepicker.hide();
		for (const sub of this._subs) sub.unsubscribe();
		if (this._config.returnFocusToInput) this._renderer.selectRootElement(this._elementRef.nativeElement).focus();
	}
	/**
	* Toggles an element’s datepicker. This is considered a “manual” triggering
	* of the datepicker.
	*/
	toggle() {
		if (this.isOpen) return this.hide();
		this.show();
	}
	unsubscribeSubscriptions() {
		if (this._subs?.length) {
			this._subs.map((sub) => sub.unsubscribe());
			this._subs.length = 0;
		}
	}
	ngOnDestroy() {
		this._datepicker.dispose();
		this.isOpen$.next(false);
		if (this.isDestroy$) {
			this.isDestroy$.next(null);
			this.isDestroy$.complete();
		}
		this.unsubscribeSubscriptions();
	}
	static {
		this.ɵfac = function BsDaterangepickerDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDaterangepickerDirective)(ɵɵdirectiveInject(BsDaterangepickerConfig), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ViewContainerRef), ɵɵdirectiveInject(ComponentLoaderFactory));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDaterangepickerDirective,
			selectors: [[
				"",
				"bsDaterangepicker",
				""
			]],
			hostVars: 1,
			hostBindings: function BsDaterangepickerDirective_HostBindings(rf, ctx) {
				if (rf & 2) ɵɵattribute("readonly", ctx.isDatepickerReadonly);
			},
			inputs: {
				placement: "placement",
				triggers: "triggers",
				outsideClick: "outsideClick",
				container: "container",
				outsideEsc: "outsideEsc",
				isOpen: "isOpen",
				bsValue: "bsValue",
				bsConfig: "bsConfig",
				isDisabled: "isDisabled",
				minDate: "minDate",
				maxDate: "maxDate",
				dateCustomClasses: "dateCustomClasses",
				daysDisabled: "daysDisabled",
				datesDisabled: "datesDisabled",
				datesEnabled: "datesEnabled"
			},
			outputs: {
				onShown: "onShown",
				onHidden: "onHidden",
				bsValueChange: "bsValueChange"
			},
			exportAs: ["bsDaterangepicker"],
			features: [ɵɵProvidersFeature([ComponentLoaderFactory, PositioningService]), ɵɵNgOnChangesFeature]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerDirective, [{
		type: Directive,
		args: [{
			selector: "[bsDaterangepicker]",
			exportAs: "bsDaterangepicker",
			standalone: true,
			providers: [ComponentLoaderFactory, PositioningService]
		}]
	}], () => [
		{ type: BsDaterangepickerConfig },
		{ type: ElementRef },
		{ type: Renderer2 },
		{ type: ViewContainerRef },
		{ type: ComponentLoaderFactory }
	], {
		placement: [{ type: Input }],
		triggers: [{ type: Input }],
		outsideClick: [{ type: Input }],
		container: [{ type: Input }],
		outsideEsc: [{ type: Input }],
		isOpen: [{ type: Input }],
		onShown: [{ type: Output }],
		onHidden: [{ type: Output }],
		bsValue: [{ type: Input }],
		bsConfig: [{ type: Input }],
		isDisabled: [{ type: Input }],
		minDate: [{ type: Input }],
		maxDate: [{ type: Input }],
		dateCustomClasses: [{ type: Input }],
		daysDisabled: [{ type: Input }],
		datesDisabled: [{ type: Input }],
		datesEnabled: [{ type: Input }],
		bsValueChange: [{ type: Output }],
		isDatepickerReadonly: [{
			type: HostBinding,
			args: ["attr.readonly"]
		}]
	});
})();
var BS_DATERANGEPICKER_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => BsDaterangepickerInputDirective),
	multi: true
};
var BS_DATERANGEPICKER_VALIDATOR = {
	provide: NG_VALIDATORS,
	useExisting: forwardRef(() => BsDaterangepickerInputDirective),
	multi: true
};
var BsDaterangepickerInputDirective = class BsDaterangepickerInputDirective {
	constructor(_picker, _localeService, _renderer, _elRef, changeDetection) {
		this._picker = _picker;
		this._localeService = _localeService;
		this._renderer = _renderer;
		this._elRef = _elRef;
		this.changeDetection = changeDetection;
		this._onChange = Function.prototype;
		this._onTouched = Function.prototype;
		this._validatorChange = Function.prototype;
		this._subs = new Subscription();
	}
	ngOnInit() {
		const setBsValue = (value) => {
			this._setInputValue(value);
			if (this._value !== value) {
				this._value = value;
				this._onChange(value);
				this._onTouched();
			}
			this.changeDetection.markForCheck();
		};
		if (this._picker._bsValue) setBsValue(this._picker._bsValue);
		this._subs.add(this._picker.bsValueChange.subscribe((value) => {
			this._setInputValue(value);
			if (this._value !== value) {
				this._value = value;
				this._onChange(value);
				this._onTouched();
			}
			this.changeDetection.markForCheck();
		}));
		this._subs.add(this._localeService.localeChange.subscribe(() => {
			this._setInputValue(this._value);
		}));
		this._subs.add(this._picker.rangeInputFormat$.pipe(distinctUntilChanged()).subscribe(() => {
			this._setInputValue(this._value);
		}));
	}
	ngOnDestroy() {
		this._subs.unsubscribe();
	}
	onKeydownEvent(event) {
		if (event.keyCode === 13 || event.code === "Enter") this.hide();
	}
	_setInputValue(date) {
		let range = "";
		if (date) {
			const start = !date[0] ? "" : formatDate(date[0], this._picker._config.rangeInputFormat, this._localeService.currentLocale);
			const end = !date[1] ? "" : formatDate(date[1], this._picker._config.rangeInputFormat, this._localeService.currentLocale);
			range = start && end ? start + this._picker._config.rangeSeparator + end : "";
		}
		this._renderer.setProperty(this._elRef.nativeElement, "value", range);
	}
	onChange(event) {
		this.writeValue(event.target.value);
		this._onChange(this._value);
		if (this._picker._config.returnFocusToInput) this._renderer.selectRootElement(this._elRef.nativeElement).focus();
		this._onTouched();
	}
	validate(c) {
		let _value = c.value;
		const errors = [];
		if (_value === null || _value === void 0 || !isArray(_value)) return null;
		_value = _value.slice().sort((a, b) => a.getTime() - b.getTime());
		const _isFirstDateValid = isDateValid(_value[0]);
		const _isSecondDateValid = isDateValid(_value[1]);
		if (!_isFirstDateValid) return { bsDate: { invalid: _value[0] } };
		if (!_isSecondDateValid) return { bsDate: { invalid: _value[1] } };
		if (this._picker && this._picker.minDate && isBefore(_value[0], this._picker.minDate, "date")) {
			_value[0] = this._picker.minDate;
			errors.push({ bsDate: { minDate: this._picker.minDate } });
		}
		if (this._picker && this._picker.maxDate && isAfter(_value[1], this._picker.maxDate, "date")) {
			_value[1] = this._picker.maxDate;
			errors.push({ bsDate: { maxDate: this._picker.maxDate } });
		}
		if (errors.length > 0) {
			this.writeValue(_value);
			return errors;
		}
		return null;
	}
	registerOnValidatorChange(fn) {
		this._validatorChange = fn;
	}
	writeValue(value) {
		if (!value) this._value = void 0;
		else {
			const _localeKey = this._localeService.currentLocale;
			if (!getLocale(_localeKey)) throw new Error(`Locale "${_localeKey}" is not defined, please add it with "defineLocale(...)"`);
			let _input = [];
			if (typeof value === "string") {
				const trimmedSeparator = this._picker._config.rangeSeparator.trim();
				if (value.replace(/[^-]/g, "").length > 1) _input = value.split(this._picker._config.rangeSeparator);
				else _input = value.split(trimmedSeparator.length > 0 ? trimmedSeparator : this._picker._config.rangeSeparator).map((_val) => _val.trim());
			}
			if (Array.isArray(value)) _input = value;
			this._value = _input.map((_val) => {
				if (this._picker._config.useUtc) return utcAsLocal(parseDate(_val, this._picker._config.rangeInputFormat, this._localeService.currentLocale));
				return parseDate(_val, this._picker._config.rangeInputFormat, this._localeService.currentLocale);
			}).map((date) => isNaN(date.valueOf()) ? void 0 : date);
		}
		this._picker.bsValue = this._value;
	}
	setDisabledState(isDisabled) {
		this._picker.isDisabled = isDisabled;
		if (isDisabled) {
			this._renderer.setAttribute(this._elRef.nativeElement, "disabled", "disabled");
			return;
		}
		this._renderer.removeAttribute(this._elRef.nativeElement, "disabled");
	}
	registerOnChange(fn) {
		this._onChange = fn;
	}
	registerOnTouched(fn) {
		this._onTouched = fn;
	}
	onBlur() {
		this._onTouched();
	}
	hide() {
		this._picker.hide();
		this._renderer.selectRootElement(this._elRef.nativeElement).blur();
		if (this._picker._config.returnFocusToInput) this._renderer.selectRootElement(this._elRef.nativeElement).focus();
	}
	static {
		this.ɵfac = function BsDaterangepickerInputDirective_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDaterangepickerInputDirective)(ɵɵdirectiveInject(BsDaterangepickerDirective, 1), ɵɵdirectiveInject(BsLocaleService), ɵɵdirectiveInject(Renderer2), ɵɵdirectiveInject(ElementRef), ɵɵdirectiveInject(ChangeDetectorRef));
		};
	}
	static {
		this.ɵdir = /* @__PURE__ */ ɵɵdefineDirective({
			type: BsDaterangepickerInputDirective,
			selectors: [[
				"input",
				"bsDaterangepicker",
				""
			]],
			hostBindings: function BsDaterangepickerInputDirective_HostBindings(rf, ctx) {
				if (rf & 1) ɵɵlistener("change", function BsDaterangepickerInputDirective_change_HostBindingHandler($event) {
					return ctx.onChange($event);
				})("keyup.esc", function BsDaterangepickerInputDirective_keyup_esc_HostBindingHandler() {
					return ctx.hide();
				})("keydown", function BsDaterangepickerInputDirective_keydown_HostBindingHandler($event) {
					return ctx.onKeydownEvent($event);
				})("blur", function BsDaterangepickerInputDirective_blur_HostBindingHandler() {
					return ctx.onBlur();
				});
			},
			features: [ɵɵProvidersFeature([BS_DATERANGEPICKER_VALUE_ACCESSOR, BS_DATERANGEPICKER_VALIDATOR])]
		});
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDaterangepickerInputDirective, [{
		type: Directive,
		args: [{
			selector: `input[bsDaterangepicker]`,
			host: {
				"(change)": "onChange($event)",
				"(keyup.esc)": "hide()",
				"(keydown)": "onKeydownEvent($event)",
				"(blur)": "onBlur()"
			},
			providers: [BS_DATERANGEPICKER_VALUE_ACCESSOR, BS_DATERANGEPICKER_VALIDATOR],
			standalone: true
		}]
	}], () => [
		{
			type: BsDaterangepickerDirective,
			decorators: [{ type: Host }]
		},
		{ type: BsLocaleService },
		{ type: Renderer2 },
		{ type: ElementRef },
		{ type: ChangeDetectorRef }
	], null);
})();
var BsDatepickerModule = class BsDatepickerModule {
	static {
		this.ɵfac = function BsDatepickerModule_Factory(__ngFactoryType__) {
			return new (__ngFactoryType__ || BsDatepickerModule)();
		};
	}
	static {
		this.ɵmod = /* @__PURE__ */ ɵɵdefineNgModule({
			type: BsDatepickerModule,
			imports: [
				CommonModule,
				TooltipModule,
				TimepickerModule,
				BsCalendarLayoutComponent,
				BsCurrentDateViewComponent,
				BsCustomDatesViewComponent,
				BsDatepickerDayDecoratorComponent,
				BsDatepickerNavigationViewComponent,
				BsDaysCalendarViewComponent,
				BsMonthCalendarViewComponent,
				BsTimepickerViewComponent,
				BsYearsCalendarViewComponent,
				BsDatepickerContainerComponent,
				BsDatepickerDirective,
				BsDatepickerInlineContainerComponent,
				BsDatepickerInlineDirective,
				BsDatepickerInputDirective,
				BsDaterangepickerContainerComponent,
				BsDaterangepickerDirective,
				BsDaterangepickerInlineContainerComponent,
				BsDaterangepickerInlineDirective,
				BsDaterangepickerInputDirective
			],
			exports: [
				BsDatepickerContainerComponent,
				BsDatepickerDirective,
				BsDatepickerInlineContainerComponent,
				BsDatepickerInlineDirective,
				BsDatepickerInputDirective,
				BsDaterangepickerContainerComponent,
				BsDaterangepickerDirective,
				BsDaterangepickerInlineContainerComponent,
				BsDaterangepickerInlineDirective,
				BsDaterangepickerInputDirective
			]
		});
	}
	static {
		this.ɵinj = /* @__PURE__ */ ɵɵdefineInjector({ imports: [
			CommonModule,
			TooltipModule,
			TimepickerModule,
			BsDaysCalendarViewComponent,
			BsDatepickerContainerComponent,
			BsDatepickerInlineContainerComponent,
			BsDaterangepickerContainerComponent,
			BsDaterangepickerInlineContainerComponent
		] });
	}
};
(() => {
	(typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BsDatepickerModule, [{
		type: NgModule,
		args: [{
			imports: [
				CommonModule,
				TooltipModule,
				TimepickerModule,
				BsCalendarLayoutComponent,
				BsCurrentDateViewComponent,
				BsCustomDatesViewComponent,
				BsDatepickerDayDecoratorComponent,
				BsDatepickerNavigationViewComponent,
				BsDaysCalendarViewComponent,
				BsMonthCalendarViewComponent,
				BsTimepickerViewComponent,
				BsYearsCalendarViewComponent,
				BsDatepickerContainerComponent,
				BsDatepickerDirective,
				BsDatepickerInlineContainerComponent,
				BsDatepickerInlineDirective,
				BsDatepickerInputDirective,
				BsDaterangepickerContainerComponent,
				BsDaterangepickerDirective,
				BsDaterangepickerInlineContainerComponent,
				BsDaterangepickerInlineDirective,
				BsDaterangepickerInputDirective
			],
			exports: [
				BsDatepickerContainerComponent,
				BsDatepickerDirective,
				BsDatepickerInlineContainerComponent,
				BsDatepickerInlineDirective,
				BsDatepickerInputDirective,
				BsDaterangepickerContainerComponent,
				BsDaterangepickerDirective,
				BsDaterangepickerInlineContainerComponent,
				BsDaterangepickerInlineDirective,
				BsDaterangepickerInputDirective
			]
		}]
	}], null, null);
})();
//#endregion
export { BsDatepickerConfig, BsDatepickerContainerComponent, BsDatepickerDirective, BsDatepickerInlineConfig, BsDatepickerInlineContainerComponent, BsDatepickerInlineDirective, BsDatepickerInputDirective, BsDatepickerModule, BsDaterangepickerConfig, BsDaterangepickerContainerComponent, BsDaterangepickerDirective, BsDaterangepickerInlineConfig, BsDaterangepickerInlineContainerComponent, BsDaterangepickerInlineDirective, BsDaterangepickerInputDirective, BsLocaleService };
