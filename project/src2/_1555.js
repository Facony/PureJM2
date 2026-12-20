/*!
 * module 1555
 * deps: [55,69,2,1430,1502]
 */
export default function __module_1555__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.CardItem = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var u in n) Object.prototype.hasOwnProperty.call(n, u) && (t[u] = n[u]);
    }
    return t;
  },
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
  u = s(n),
  c = s(r(d[1])),
  l = r(d[2]),
  f = r(d[3]),
  p = s(r(d[4]));
function s(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function b(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function y(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function h(t, o) {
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
var _ = function (c) {
  function f() {
    return b(this, f), y(this, (f.__proto__ || Object.getPrototypeOf(f)).apply(this, arguments));
  }
  return h(f, n.Component), o(f, [{
    key: 'render',
    value: function () {
      var o = this;
      return this.props.button ? u.default.createElement(l.TouchableOpacity, t({
        ref: function (t) {
          return o._root = t;
        },
        activeOpacity: .2
      }, this.props, {
        __source: {
          fileName: "src/basic/CardItem.js",
          lineNumber: 12
        }
      }), this.props.children) : u.default.createElement(l.View, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/CardItem.js",
          lineNumber: 22
        }
      }), this.props.children);
    }
  }]), f;
}();
_.propTypes = t({}, l.TouchableOpacity.propTypes, {
  style: c.default.oneOfType([c.default.object, c.default.number, c.default.array]),
  header: c.default.bool,
  cardBody: c.default.bool,
  footer: c.default.bool,
  button: c.default.bool
});
var v = (0, f.connectStyle)('NativeBase.CardItem', {}, p.default)(_);
e.CardItem = v;
}
