/*!
 * module 1509
 * deps: [55,69,2,1430,1455,1458,1510,1502,1507]
 */
export default function __module_1509__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.Button = void 0;
var t = 'src/basic/Button.js',
  o = Object.assign || function (t) {
    for (var o = 1; o < arguments.length; o++) {
      var n = arguments[o];
      for (var l in n) Object.prototype.hasOwnProperty.call(n, l) && (t[l] = n[l]);
    }
    return t;
  },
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
  u = _(l),
  p = _(r(d[1])),
  s = r(d[2]),
  c = r(d[3]),
  f = _(r(d[4])),
  b = r(d[5]),
  h = _(r(d[6])),
  y = _(r(d[7])),
  v = r(d[8]);
function _(t) {
  return t && t.__esModule ? t : {
    default: t
  };
}
function O(t, o) {
  if (!(t instanceof o)) throw new TypeError("Cannot call a class as a function");
}
function T(t, o) {
  if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return !o || "object" != typeof o && "function" != typeof o ? t : o;
}
function P(t, o) {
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
var R = function (p) {
  function c() {
    return O(this, c), T(this, (c.__proto__ || Object.getPrototypeOf(c)).apply(this, arguments));
  }
  return P(c, l.Component), n(c, [{
    key: 'getInitialStyle',
    value: function () {
      return {
        borderedBtn: {
          borderWidth: this.props.bordered ? f.default.buttonDefaultBorderWidth : void 0,
          borderRadius: this.props.rounded && this.props.bordered ? f.default.borderRadiusLarge : f.default.buttonDefaultBorderRadius
        }
      };
    }
  }, {
    key: 'prepareRootProps',
    value: function () {
      var t = {
        style: this.getInitialStyle().borderedBtn
      };
      if (Array.isArray(this.props.style)) {
        var n = this.props.style.reduce(function (t, o) {
          return t.concat(o);
        }, []);
        return (0, h.default)(o({}, this.props, {
          style: n
        }), t);
      }
      return (0, h.default)(this.props, t);
    }
  }, {
    key: 'render',
    value: function () {
      var n = this,
        l = this.context.theme ? this.context.theme['@@shoutem.theme/themeStyle'].variables : f.default,
        p = s.Platform.OS === b.PLATFORM.IOS ? this.props.children : u.default.Children.map(this.props.children, function (t) {
          return t && t.type === v.Text ? u.default.cloneElement(t, o({
            uppercase: !1 !== n.props.buttonUppercaseAndroidText && l.buttonUppercaseAndroidText
          }, t.props)) : t;
        });
      if (s.Platform.OS === b.PLATFORM.IOS || s.Platform.OS === b.PLATFORM.WEB || !1 === l.androidRipple || s.Platform.Version < 21) return u.default.createElement(s.TouchableOpacity, o({}, this.prepareRootProps(), {
        ref: function (t) {
          return n._root = t;
        },
        activeOpacity: this.props.activeOpacity > 0 ? this.props.activeOpacity : f.default.buttonDefaultActiveOpacity,
        __source: {
          fileName: t,
          lineNumber: 80
        }
      }), p);
      if (this.props.rounded) {
        var c = o({}, this.prepareRootProps().style),
          h = this.props.full || this.props.block ? f.default.buttonDefaultFlex : c.flex;
        return u.default.createElement(s.View, {
          style: [{
            maxHeight: c.height
          }, c, {
            paddingTop: void 0,
            paddingBottom: void 0
          }],
          __source: {
            fileName: t,
            lineNumber: 100
          }
        }, u.default.createElement(s.TouchableNativeFeedback, o({
          ref: function (t) {
            return n._root = t;
          },
          background: s.TouchableNativeFeedback.Ripple(this.props.androidRippleColor || l.androidRippleColor, !0)
        }, this.prepareRootProps(), {
          __source: {
            fileName: t,
            lineNumber: 107
          }
        }), u.default.createElement(s.View, {
          style: [N.childContainer, {
            paddingTop: c.paddingTop,
            paddingBottom: c.paddingBottom,
            height: c.height,
            flexGrow: h
          }],
          __source: {
            fileName: t,
            lineNumber: 115
          }
        }, p)));
      }
      return u.default.createElement(s.TouchableNativeFeedback, o({
        ref: function (t) {
          return n._root = t;
        },
        onPress: this.props.onPress,
        background: this.props.transparent ? s.TouchableNativeFeedback.Ripple('transparent') : s.TouchableNativeFeedback.Ripple(l.androidRippleColor, !1)
      }, this.prepareRootProps(), {
        __source: {
          fileName: t,
          lineNumber: 134
        }
      }), u.default.createElement(s.View, o({}, this.prepareRootProps(), {
        __source: {
          fileName: t,
          lineNumber: 147
        }
      }), p));
    }
  }]), c;
}();
R.contextTypes = {
  theme: p.default.object
}, R.propTypes = o({}, s.TouchableOpacity.propTypes, {
  style: p.default.oneOfType([p.default.object, p.default.number, p.default.array]),
  block: p.default.bool,
  primary: p.default.bool,
  transparent: p.default.bool,
  success: p.default.bool,
  danger: p.default.bool,
  warning: p.default.bool,
  info: p.default.bool,
  bordered: p.default.bool,
  disabled: p.default.bool,
  rounded: p.default.bool,
  large: p.default.bool,
  small: p.default.bool,
  active: p.default.bool
});
var N = s.StyleSheet.create({
    childContainer: {
      flexShrink: 1,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center'
    }
  }),
  w = (0, c.connectStyle)('NativeBase.Button', {}, y.default)(R);
e.Button = w;
}
