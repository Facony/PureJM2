/*!
 * module 94
 * deps: [8,12,25,36,38,35,95,99,115,111,30]
 */
export default function __module_94__(g,r,i,a,m,e,d) {
'use strict';

var n = r(d[0]),
  t = n(r(d[1])),
  o = n(r(d[2])),
  c = n(r(d[3])),
  l = n(r(d[4])),
  s = n(r(d[5])),
  u = n(r(d[6])),
  f = function (n, t) {
    if (!t && n && n.__esModule) return n;
    if (null === n || "object" != typeof n && "function" != typeof n) return {
      default: n
    };
    var o = p(t);
    if (o && o.has(n)) return o.get(n);
    var c = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in n) if ("default" !== s && Object.prototype.hasOwnProperty.call(n, s)) {
      var u = l ? Object.getOwnPropertyDescriptor(n, s) : null;
      u && (u.get || u.set) ? Object.defineProperty(c, s, u) : c[s] = n[s];
    }
    c.default = n, o && o.set(n, c);
    return c;
  }(r(d[7]));
function p(n) {
  if ("function" != typeof WeakMap) return null;
  var t = new WeakMap(),
    o = new WeakMap();
  return (p = function (n) {
    return n ? o : t;
  })(n);
}
function y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (n) {
    return !1;
  }
}
var v,
  E = function (n) {
    (0, c.default)(p, n);
    var t,
      u,
      f = (t = p, u = y(), function () {
        var n,
          o = (0, s.default)(t);
        if (u) {
          var c = (0, s.default)(this).constructor;
          n = Reflect.construct(o, arguments, c);
        } else n = o.apply(this, arguments);
        return (0, l.default)(this, n);
      });
    function p() {
      var n;
      (0, o.default)(this, p);
      for (var t = arguments.length, c = new Array(t), l = 0; l < t; l++) c[l] = arguments[l];
      return (n = f.call.apply(f, [this].concat(c))).name = '', n;
    }
    return p;
  }((0, u.default)(Error)),
  h = !1;
function j(n) {
  if (v && !h) {
    h = !0;
    try {
      return v(n);
    } catch (n) {} finally {
      h = !1;
    }
  }
  return n;
}
var k = 0;
function x(n, o, c) {
  var l = r(d[8]).default;
  if (l) {
    var s = r(d[9])(n),
      u = ++k,
      p = n.message || '',
      y = p;
    null != n.componentStack && (y += "\n\nThis error is located at:" + n.componentStack);
    var v = null == n.name || '' === n.name ? '' : n.name + ": ";
    y.startsWith(v) || (y = v + y), y = null == n.jsEngine ? y : y + ", js engine: " + n.jsEngine;
    var E = !0 !== n.forceRedbox,
      h = j({
        message: y,
        originalMessage: y === p ? null : p,
        name: null == n.name || '' === n.name ? null : n.name,
        componentStack: 'string' == typeof n.componentStack ? n.componentStack : null,
        stack: s,
        id: u,
        isFatal: o,
        extraData: {
          jsEngine: n.jsEngine,
          rawStack: n.stack,
          suppressRedBox: E
        }
      });
    c && console.error(h.message), E && f.addException((0, t.default)({}, h, {
      isComponentError: !!n.isComponentError
    })), l.reportException(h);
  } else c && console.error(n);
}
var O = !1;
function b() {
  if (console._errorOriginal.apply(console, arguments), console.reportErrorsAsExceptions && !O) if (arguments[0] && arguments[0].stack) x(arguments[0], !1, !1);else {
    var n = r(d[10]).default,
      t = Array.prototype.map.call(arguments, function (t) {
        return 'string' == typeof t ? t : n(t);
      }).join(' ');
    if ('Warning: ' === t.slice(0, 9)) return;
    var o = new E(t);
    o.name = 'console.error', x(o, !1, !1);
  }
}
m.exports = {
  handleException: function (n, t) {
    var o;
    o = n instanceof Error ? n : new E(n);
    try {
      O = !0, x(o, t, !0);
    } finally {
      O = !1;
    }
  },
  installConsoleErrorReporter: function () {
    console._errorOriginal || (console._errorOriginal = console.error.bind(console), console.error = b, void 0 === console.reportErrorsAsExceptions && (console.reportErrorsAsExceptions = !0));
  },
  SyntheticError: E,
  unstable_setExceptionDecorator: function (n) {
    v = n;
  }
};
}
