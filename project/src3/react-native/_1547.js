/*!
 * module 1547
 * deps: [55,69]
 */
export default function __module_1547__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t,
  o = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var u = o[n];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(t, u.key, u);
      }
    }
    return function (o, n, u) {
      return n && t(o.prototype, n), u && t(o, u), o;
    };
  }(),
  n = r(d[0]),
  u = r(d[1]),
  f = (t = u) && t.__esModule ? t : {
    default: t
  };
function c(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function l(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function p(t, o) {
  if ("function" != typeof o && null !== o) throw new TypeError("Super expression must either be null or a function, not " + typeof o);
  t.prototype = Object.create(o && o.prototype, {
    constructor: {
      value: t,
      enumerable: !1,
      writable: !0,
      configurable: !0
    }
  }), o && (Object.setPrototypeOf ? Object.setPrototypeOf(t, o) : t.__proto__ = o);
}
var s = function (t) {
  function u() {
    return c(this, u), l(this, (u.__proto__ || Object.getPrototypeOf(u)).apply(this, arguments));
  }
  return p(u, n.Component), o(u, [{
    key: 'getChildContext',
    value: function () {
      return {
        theme: this.props.theme ? this.props.theme : this.context.theme
      };
    }
  }, {
    key: 'getContextForegroundColor',
    value: function () {
      return this.context.foregroundColor;
    }
  }]), u;
}();
s.propTypes = {
  theme: f.default.object
}, s.contextTypes = {
  theme: f.default.object,
  foregroundColor: f.default.string
}, s.childContextTypes = {
  theme: f.default.object,
  foregroundColor: f.default.string
}, e.default = s;

}
