/*!
 * module 1545
 * deps: [55,69,2,1430,1455,1510,1502]
 */
export default function __module_1545__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.InputGroup = void 0;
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
  u = y(n),
  p = y(r(d[1])),
  l = r(d[2]),
  f = r(d[3]),
  s = y(r(d[4])),
  c = y(r(d[5])),
  b = y(r(d[6]));
function y(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function h(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function v(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function _(t, o) {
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
var O = function (p) {
  function f() {
    return h(this, f), v(this, (f.__proto__ || Object.getPrototypeOf(f)).apply(this, arguments));
  }
  return _(f, n.Component), o(f, [{
    key: 'getInitialStyle',
    value: function () {
      return {
        roundedInputGroup: {
          borderWidth: this.props.rounded ? 1 : void 0,
          borderRadius: this.props.rounded ? s.default.inputGroupRoundedBorderRadius : void 0
        }
      };
    }
  }, {
    key: 'prepareRootProps',
    value: function () {
      var t = {
        style: this.getInitialStyle().roundedInputGroup
      };
      return (0, c.default)(this.props, t);
    }
  }, {
    key: 'render',
    value: function () {
      var o = this;
      return u.default.createElement(l.View, t({
        ref: function (t) {
          return o._root = t;
        }
      }, this.prepareRootProps(), {
        __source: {
          fileName: "src/basic/InputGroup.js",
          lineNumber: 31
        }
      }), this.props.children);
    }
  }]), f;
}();
O.propTypes = t({}, l.ViewPropTypes, {
  regular: p.default.bool,
  underline: p.default.bool,
  rounded: p.default.bool,
  success: p.default.bool,
  error: p.default.bool,
  disabled: p.default.bool
});
var w = (0, f.connectStyle)('NativeBase.InputGroup', {}, b.default)(O);
e.InputGroup = w;
}
