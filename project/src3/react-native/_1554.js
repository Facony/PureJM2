/*!
 * module 1554
 * deps: [55,69,2,1430,1502]
 */
export default function __module_1554__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Card = void 0;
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
  u = p(o),
  c = p(r(d[1])),
  f = r(d[2]),
  s = r(d[3]),
  l = p(r(d[4]));
function p(t) {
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
function h(t, n) {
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
var _ = function (c) {
  function s() {
    return y(this, s), b(this, (s.__proto__ || Object.getPrototypeOf(s)).apply(this, arguments));
  }
  return h(s, o.Component), n(s, [{
    key: 'render',
    value: function () {
      var n = this;
      return this.props.dataArray && this.props.renderRow ? u.default.createElement(f.FlatList, t({}, this.props, {
        data: this.props.dataArray,
        renderItem: this.props.renderRow,
        keyExtractor: function (t, n) {
          return n.toString();
        },
        __source: {
          fileName: "src/basic/Card.js",
          lineNumber: 12
        }
      })) : u.default.createElement(f.View, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/Card.js",
          lineNumber: 21
        }
      }), this.props.children);
    }
  }]), s;
}();
_.propTypes = t({}, f.ViewPropTypes, {
  style: c.default.oneOfType([c.default.object, c.default.number, c.default.array]),
  dataArray: c.default.array,
  renderRow: c.default.func
});
var v = (0, s.connectStyle)('NativeBase.Card', {}, l.default)(_);
e.Card = v;
}
