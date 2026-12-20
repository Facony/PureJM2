/*!
 * module 1587
 * deps: [55,69,2,1430,1455,1510,1502]
 */
export default function __module_1587__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Textarea = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
    }
    return t;
  },
  o = function () {
    function t(t, o) {
      for (var n = 0; n < o.length; n++) {
        var l = o[n];
        l.enumerable = l.enumerable || !1, l.configurable = !0, "value" in l && (l.writable = !0), Object.defineProperty(t, l.key, l);
      }
    }
    return function (o, n, l) {
      return n && t(o.prototype, n), l && t(o, l), o;
    };
  }(),
  n = r(d[0]),
  l = y(n),
  u = y(r(d[1])),
  p = r(d[2]),
  f = r(d[3]),
  c = y(r(d[4])),
  s = y(r(d[5])),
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
var T = function (u) {
  function f() {
    return h(this, f), v(this, (f.__proto__ || Object.getPrototypeOf(f)).apply(this, arguments));
  }
  return _(f, n.Component), o(f, [{
    key: 'getStyle',
    value: function () {
      return {
        textarea: {
          height: this.props.rowSpan ? 25 * this.props.rowSpan : 60
        }
      };
    }
  }, {
    key: 'prepareRootProps',
    value: function () {
      var t = {
        style: this.getStyle().textarea
      };
      return (0, s.default)(this.props, t);
    }
  }, {
    key: 'render',
    value: function () {
      var o = this;
      return l.default.createElement(p.TextInput, t({
        ref: function (t) {
          o._textInput = t, o._root = t;
        }
      }, this.prepareRootProps(), {
        multiline: !0,
        placeholderTextColor: this.props.placeholderTextColor ? this.props.placeholderTextColor : c.default.inputColorPlaceholder,
        underlineColorAndroid: 'rgba(0,0,0,0)',
        editable: !this.props.disabled,
        __source: {
          fileName: "src/basic/Textarea.js",
          lineNumber: 27
        }
      }));
    }
  }]), f;
}();
T.propTypes = t({}, p.TextInput.propTypes, {
  style: u.default.oneOfType([u.default.object, u.default.number, u.default.array]),
  rowSpan: u.default.number,
  bordered: u.default.bool,
  underline: u.default.bool
});
var x = (0, f.connectStyle)('NativeBase.Textarea', {}, b.default)(T);
e.Textarea = x;
}
