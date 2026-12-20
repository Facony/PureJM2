/*!
 * module 1546
 * deps: [55,69,2,1430,1502,1455,1547]
 */
export default function __module_1546__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Input = void 0;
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
  n = h(r(d[0])),
  u = h(r(d[1])),
  l = r(d[2]),
  p = r(d[3]),
  c = h(r(d[4])),
  f = h(r(d[5])),
  s = h(r(d[6]));
function h(t) {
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
var v = function (u) {
  function p() {
    return b(this, p), y(this, (p.__proto__ || Object.getPrototypeOf(p)).apply(this, arguments));
  }
  return _(p, s.default), o(p, [{
    key: 'render',
    value: function () {
      var o = this,
        u = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : f.default;
      return n.default.createElement(l.TextInput, t({
        ref: function (t) {
          o._textInput = t, o._root = t;
        },
        editable: !this.props.disabled,
        underlineColorAndroid: 'rgba(0,0,0,0)',
        placeholderTextColor: this.props.placeholderTextColor ? this.props.placeholderTextColor : u.inputColorPlaceholder
      }, this.props, {
        __source: {
          fileName: "src/basic/Input.js",
          lineNumber: 17
        }
      }));
    }
  }]), p;
}();
v.propTypes = t({}, l.TextInput.propTypes, {
  style: u.default.oneOfType([u.default.object, u.default.number, u.default.array])
});
var O = (0, p.connectStyle)('NativeBase.Input', {}, c.default)(v);
e.Input = O;
}
