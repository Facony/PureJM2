/*!
 * module 1591
 * deps: [55]
 */
export default function __module_1591__(g,r,i,a,m,e,d) {
var t = function () {
  function t(t, n) {
    for (var o = 0; o < n.length; o++) {
      var u = n[o];
      u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(t, u.key, u);
    }
  }
  return function (n, o, u) {
    return o && t(n.prototype, o), u && t(n, u), n;
  };
}();
function n(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function o(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function u(t, n) {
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
var c = r(d[0]),
  l = function (l) {
    function f() {
      return n(this, f), o(this, (f.__proto__ || Object.getPrototypeOf(f)).apply(this, arguments));
    }
    return u(f, c.Component), t(f, [{
      key: 'shouldComponentUpdate',
      value: function (t) {
        return !!t.shouldUpdate;
      }
    }, {
      key: 'render',
      value: function () {
        var t = this.props.children;
        return null === t || !1 === t ? null : c.Children.only(t);
      }
    }]), f;
  }();
m.exports = l;

}
