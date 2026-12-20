/*!
 * module 1574
 * deps: [55,69,2,1430,1502,1544]
 */
export default function __module_1574__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Footer = void 0;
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
  u = b(n),
  c = b(r(d[1])),
  f = r(d[2]),
  l = r(d[3]),
  s = b(r(d[4])),
  p = b(r(d[5]));
function b(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function y(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function _(t, o) {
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
var v = function (c) {
  function l() {
    return y(this, l), _(this, (l.__proto__ || Object.getPrototypeOf(l)).apply(this, arguments));
  }
  return h(l, n.Component), o(l, [{
    key: 'render',
    value: function () {
      var o = this,
        n = this.props.style;
      return u.default.createElement(f.SafeAreaView, {
        style: {
          backgroundColor: (0, p.default)(n).backgroundColor
        },
        __source: {
          fileName: "src/basic/Footer.js",
          lineNumber: 18
        }
      }, u.default.createElement(f.View, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.props, {
        __source: {
          fileName: "src/basic/Footer.js",
          lineNumber: 23
        }
      })));
    }
  }]), l;
}();
v.contextTypes = {
  theme: c.default.object
}, v.propTypes = t({}, f.ViewPropTypes, {
  style: c.default.oneOfType([c.default.object, c.default.number, c.default.array])
});
var j = (0, l.connectStyle)('NativeBase.Footer', {}, s.default)(v);
e.Footer = j;
}
