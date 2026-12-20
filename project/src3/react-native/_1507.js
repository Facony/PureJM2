/*!
 * module 1507
 * deps: [55,69,2,1433,1430,1502]
 */
export default function __module_1507__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Text = void 0;
var t = Object.assign || function (t) {
    for (var n = 1; n < arguments.length; n++) {
      var o = arguments[n];
      for (var u in o) Object.prototype.hasOwnProperty.call(o, u) && (t[u] = o[u]);
    }
    return t;
  },
  n = function () {
    function t(t, n) {
      for (var o = 0; o < n.length; o++) {
        var u = n[o];
        u.enumerable = u.enumerable || !1, u.configurable = !0, "value" in u && (u.writable = !0), Object.defineProperty(t, u.key, u);
      }
    }
    return function (n, o, u) {
      return o && t(n.prototype, o), u && t(n, u), n;
    };
  }(),
  o = r(d[0]),
  u = y(o),
  f = y(r(d[1])),
  c = r(d[2]),
  p = y(r(d[3])),
  l = r(d[4]),
  s = y(r(d[5]));
function y(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function b(t, n) {
  var o = {};
  for (var u in t) n.indexOf(u) >= 0 || Object.prototype.hasOwnProperty.call(t, u) && (o[u] = t[u]);
  return o;
}
function h(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function v(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function _(t, n) {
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
var O = function (f) {
  function l() {
    return h(this, l), v(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
  }
  return _(l, o.Component), n(l, [{
    key: 'render',
    value: function () {
      var n = this,
        o = this.props,
        f = o.uppercase,
        l = o.children,
        s = b(o, ['uppercase', 'children']),
        y = void 0;
      return y = f ? u.default.Children.map(l, function (t) {
        return p.default.isString(t) ? p.default.toUpper(t) : t;
      }) : l, u.default.createElement(c.Text, t({
        ref: function (t) {
          return n._root = t;
        }
      }, s, {
        __source: {
          fileName: "src/basic/Text.js",
          lineNumber: 26
        }
      }), y);
    }
  }]), l;
}();
O.propTypes = t({}, c.Text.propTypes, {
  uppercase: f.default.bool,
  style: f.default.oneOfType([f.default.object, f.default.number, f.default.array])
}), O.defaultProps = {
  uppercase: !1
};
var j = (0, l.connectStyle)('NativeBase.Text', {}, s.default)(O);
e.Text = j;
}
