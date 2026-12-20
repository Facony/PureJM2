/*!
 * module 540
 * deps: [1,459,2]
 */
export default function __module_540__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.objectKeyValuesAreStrings = function (n) {
  if (!f(n)) return !1;
  for (var o = Object.entries(n), u = 0; u < o.length; u++) {
    var s = (0, t.default)(o[u], 2),
      l = s[0],
      p = s[1];
    if (!c(l) || !c(p)) return !1;
  }
  return !0;
}, e.isNull = s, e.isObject = f, e.isDate = function (n) {
  return n && '[object Date]' === Object.prototype.toString.call(n) && !isNaN(n);
}, e.isFunction = function (n) {
  return !!n && 'function' == typeof n;
}, e.isString = c, e.isNumber = function (n) {
  return 'number' == typeof n;
}, e.isFinite = function (n) {
  return Number.isFinite(n);
}, e.isInteger = function (n) {
  return Number.isInteger(n);
}, e.isBoolean = function (n) {
  return 'boolean' == typeof n;
}, e.isArray = l, e.isUndefined = function (n) {
  return void 0 === n;
}, e.isAlphaNumericUnderscore = function (n) {
  return u.test(n);
}, e.isValidUrl = function (n) {
  return p.test(n);
}, e.isOneOf = function (n) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
  if (!l(t)) return !1;
  return t.includes(n);
}, e.noop = function () {}, e.validateOptionalNativeDependencyExists = function (n, t, u) {
  if (u) return;
  var s = "You attempted to use an optional API that's not enabled natively. \n\n To enable ";
  s += t, s += " please set the 'react-native' -> '" + n + "' key to true in your firebase.json file", 'android' === o.Platform.OS ? s += ' and rebuild your Android app.' : s += ", re-run pod install and rebuild your iOS app. If you're not using Pods then make sure you've have downloaded the necessary Firebase iOS SDK dependencies for this API.";
  throw new Error(s);
};
var t = n(r(d[1])),
  o = r(d[2]),
  u = /^[a-zA-Z0-9_]+$/;
function s(n) {
  return null === n;
}
function f(n) {
  return !!n && 'object' == typeof n && !Array.isArray(n) && !s(n);
}
function c(n) {
  return 'string' == typeof n;
}
function l(n) {
  return Array.isArray(n);
}
var p = /^(http|https):\/\/[^ "]+$/;
}
