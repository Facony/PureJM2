/*!
 * module 1506
 * deps: [55,69,2,1430,1502,1455]
 */
export default function __module_1506__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ListItem = void 0;
var t = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
    }
    return t;
  },
  o = 'src/basic/ListItem.js',
  n = function () {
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
  l = r(d[0]),
  s = b(l),
  u = b(r(d[1])),
  f = r(d[2]),
  c = r(d[3]),
  p = b(r(d[4])),
  h = b(r(d[5]));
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
function v(t, o) {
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
var O = function (u) {
  function c() {
    return y(this, c), _(this, (c.__proto__ || Object.getPrototypeOf(c)).apply(this, arguments));
  }
  return v(c, l.Component), n(c, [{
    key: 'render',
    value: function () {
      var n = this,
        l = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : h.default;
      return 'ios' === f.Platform.OS || 'web' === f.Platform.OS || !1 === l.androidRipple || !this.props.onPress && !this.props.onLongPress || f.Platform.Version <= 21 ? s.default.createElement(f.TouchableHighlight, t({
        onPress: this.props.onPress,
        onLongPress: this.props.onLongPress,
        ref: function (t) {
          return n._root = t;
        },
        underlayColor: l.listBtnUnderlayColor
      }, this.props, {
        style: this.props.touchableHighlightStyle,
        __source: {
          fileName: o,
          lineNumber: 31
        }
      }), s.default.createElement(f.View, t({}, this.props, {
        testID: void 0,
        __source: {
          fileName: o,
          lineNumber: 39
        }
      }), this.props.children)) : s.default.createElement(f.TouchableNativeFeedback, t({
        ref: function (t) {
          return n._root = t;
        },
        useForeground: !0
      }, this.props, {
        __source: {
          fileName: o,
          lineNumber: 46
        }
      }), s.default.createElement(f.View, {
        style: {
          marginLeft: -17,
          paddingLeft: 17
        },
        __source: {
          fileName: o,
          lineNumber: 51
        }
      }, s.default.createElement(f.View, t({}, this.props, {
        testID: void 0,
        __source: {
          fileName: o,
          lineNumber: 52
        }
      }), this.props.children)));
    }
  }]), c;
}();
O.contextTypes = {
  theme: u.default.object
}, O.propTypes = t({}, f.TouchableHighlight.propTypes, {
  style: u.default.oneOfType([u.default.object, u.default.number, u.default.array]),
  touchableHighlightStyle: u.default.oneOfType([u.default.object, u.default.array]),
  itemDivider: u.default.bool,
  button: u.default.bool
});
var P = (0, c.connectStyle)('NativeBase.ListItem', {}, p.default)(O);
e.ListItem = P;
}
