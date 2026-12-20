/*!
 * module 1559
 * deps: [55,69,2,1430,1455,1502]
 */
export default function __module_1559__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Spinner = void 0;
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
  c = h(o),
  s = h(r(d[1])),
  u = r(d[2]),
  p = r(d[3]),
  l = h(r(d[4])),
  f = h(r(d[5]));
function h(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function y(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function b(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function v(t, n) {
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
var _ = function (s) {
  function p() {
    return y(this, p), b(this, (p.__proto__ || Object.getPrototypeOf(p)).apply(this, arguments));
  }
  return v(p, o.Component), n(p, [{
    key: 'render',
    value: function () {
      var n = this,
        o = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : l.default;
      return c.default.createElement(u.ActivityIndicator, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        color: this.props.color ? this.props.color : this.props.inverse ? o.inverseSpinnerColor : o.defaultSpinnerColor,
        size: this.props.size ? this.props.size : 'large',
        __source: {
          fileName: "src/basic/Spinner.js",
          lineNumber: 18
        }
      }));
    }
  }]), p;
}();
_.contextTypes = {
  theme: s.default.object
}, _.propTypes = t({}, u.ActivityIndicator.propTypes, {
  color: s.default.string,
  inverse: s.default.bool
});
var O = (0, p.connectStyle)('NativeBase.Spinner', {}, f.default)(_);
e.Spinner = O;
}
