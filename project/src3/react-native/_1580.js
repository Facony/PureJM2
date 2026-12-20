/*!
 * module 1580
 * deps: [1430,55,2,1502]
 */
export default function __module_1580__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.List = void 0;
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
  u = r(d[1]),
  c = l(u),
  s = r(d[2]),
  f = l(r(d[3]));
function l(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function p(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function b(t, n) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !n || "object" != typeof n && "function" != typeof n ? t : n;
}
function y(t, n) {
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
var _ = function (o) {
    function f() {
      return p(this, f), b(this, (f.__proto__ || Object.getPrototypeOf(f)).apply(this, arguments));
    }
    return y(f, u.Component), n(f, [{
      key: 'render',
      value: function () {
        var n = this,
          o = this.props.dataArray;
        return o ? c.default.createElement(s.FlatList, t({
          ref: function (t) {
            return n._root = t;
          },
          data: o,
          renderItem: function (t) {
            var o = t.item,
              u = t.index;
            return n.props.renderItem ? n.props.renderItem({
              item: o,
              index: u
            }) : n.props.renderRow(o, 0, u);
          }
        }, this.props, {
          __source: {
            fileName: "src/basic/List.js",
            lineNumber: 13
          }
        })) : c.default.createElement(s.View, t({
          ref: function (t) {
            return n._root = t;
          }
        }, this.props, {
          __source: {
            fileName: "src/basic/List.js",
            lineNumber: 25
          }
        }));
      }
    }]), f;
  }(),
  h = (0, o.connectStyle)('NativeBase.List', {}, f.default)(_);
e.List = h;
}
