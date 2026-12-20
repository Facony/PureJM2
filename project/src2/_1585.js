/*!
 * module 1585
 * deps: [55,69,2,1430,1502]
 */
export default function __module_1585__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Label = void 0;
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
  u = s(o),
  f = s(r(d[1])),
  l = r(d[2]),
  c = r(d[3]),
  p = s(r(d[4]));
function s(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function b(t, n) {
  if (!(t instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function y(t, n) {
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
var h = function (f) {
  function c() {
    return b(this, c), y(this, (c.__proto__ || Object.getPrototypeOf(c)).apply(this, arguments));
  }
  return _(c, o.Component), n(c, [{
    key: 'render',
    value: function () {
      var n = this;
      return u.default.createElement(l.Text, t({
        ref: function (t) {
          return n._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/Label.js",
          lineNumber: 10
        }
      }));
    }
  }]), c;
}();
h.propTypes = t({}, l.Text.propTypes, {
  style: f.default.oneOfType([f.default.object, f.default.number, f.default.array]),
  floatBack: f.default.number
});
var v = (0, c.connectStyle)('NativeBase.Label', {}, p.default)(h);
e.Label = v;
}
