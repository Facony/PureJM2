/*!
 * module 1560
 * deps: [55,2,1430,1502]
 */
export default function __module_1560__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Switch = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var c in o) Object.prototype.hasOwnProperty.call(o, c) && (t[c] = o[c]);
    }
    return t;
  },
  n = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var c = n[o];
        c.enumerable = c.enumerable || !1, c.configurable = !0, "value" in c && (c.writable = !0), Object.defineProperty(t, c.key, c);
      }
    }
    return function (n, o, c) {
      return o && t(n.prototype, o), c && t(n, c), n;
    };
  }(),
  o = r(d[0]),
  c = l(o),
  u = r(d[1]),
  f = r(d[2]),
  p = l(r(d[3]));
function l(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function s(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function y(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function b(t, n) {
  if ("function" != typeof n && null !== n) throw new TypeError("Super expression must either be null or a function, not " + typeof n);
  t.prototype = Object.create(n && n.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), n && (Object.setPrototypeOf ? Object.setPrototypeOf(t, n) : t.__proto__ = n);
}
var h = function (f) {
  function p() {
    return s(this, p), y(this, (p.__proto__ || Object.getPrototypeOf(p)).apply(this, arguments));
  }
  return b(p, o.Component), n(p, [{
    key: 'render',
    value: function () {
      var n = this;
      return c.default.createElement(u.Switch, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/Switch.js",
          lineNumber: 9
        }
      }));
    }
  }]), p;
}();
h.propTypes = t({}, h.propTypes);
var _ = (0, f.connectStyle)('NativeBase.Switch', {}, p.default)(h);
e.Switch = _;
}
