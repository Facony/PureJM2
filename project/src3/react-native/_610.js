/*!
 * module 610
 * deps: [1,58,459,55,2,441,611,615,616,617]
 */
export default function __module_610__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = t.disabled,
    b = t.allowFontScaling,
    p = t.backImage,
    v = t.label,
    h = t.labelStyle,
    w = t.labelVisible,
    k = void 0 === w ? 'ios' === c.Platform.OS : w,
    M = t.onLabelLayout,
    L = t.onPress,
    P = t.pressColorAndroid,
    O = t.screenLayout,
    S = t.tintColor,
    E = t.titleLayout,
    C = t.truncatedLabel,
    I = void 0 === C ? 'Back' : C,
    x = t.accessibilityLabel,
    j = void 0 === x ? v && 'Back' !== v ? v + ", back" : 'Go back' : x,
    R = t.style,
    W = (0, s.useTheme)(),
    D = W.dark,
    T = W.colors,
    V = o.useState(void 0),
    F = (0, l.default)(V, 2),
    _ = F[0],
    z = F[1],
    B = void 0 !== S ? S : c.Platform.select({
      ios: T.primary,
      default: T.text
    }),
    A = void 0 !== P ? P : D ? 'rgba(255, 255, 255, .32)' : 'rgba(0, 0, 0, .32)',
    X = function (t) {
      null == M || M(t), z(t.nativeEvent.layout.x + t.nativeEvent.layout.width);
    },
    q = function () {
      return !v || _ && E && O && (O.width - E.width) / 2 < _ + 26;
    };
  return o.createElement(f.default, {
    disabled: n,
    accessible: !0,
    accessibilityRole: "button",
    accessibilityComponentType: "button",
    accessibilityLabel: j,
    accessibilityTraits: "button",
    testID: "header-back",
    delayPressIn: 0,
    onPress: n ? void 0 : function () {
      return L && requestAnimationFrame(L);
    },
    pressColor: A,
    style: [y.container, n && y.disabled, R],
    hitSlop: c.Platform.select({
      ios: void 0,
      default: {
        top: 16,
        right: 16,
        bottom: 16,
        left: 16
      }
    }),
    borderless: !0
  }, o.createElement(o.Fragment, null, p ? p({
    tintColor: B
  }) : o.createElement(c.Image, {
    style: [y.icon, Boolean(k) && y.iconWithLabel, Boolean(B) && {
      tintColor: B
    }],
    source: r(d[8]),
    fadeDuration: 0
  }), function () {
    var t = q() ? I : v;
    if (!k || void 0 === t) return null;
    var n = o.createElement(c.View, {
      style: O ? [y.labelWrapper, {
        minWidth: O.width / 2 - 27
      }] : null
    }, o.createElement(c.Animated.Text, {
      accessible: !1,
      onLayout: t === v ? X : void 0,
      style: [y.label, B ? {
        color: B
      } : null, h],
      numberOfLines: 1,
      allowFontScaling: !!b
    }, t));
    if (p || 'ios' !== c.Platform.OS) return n;
    return o.createElement(u.default, {
      maskElement: o.createElement(c.View, {
        style: y.iconMaskContainer
      }, o.createElement(c.Image, {
        source: r(d[9]),
        style: y.iconMask
      }), o.createElement(c.View, {
        style: y.iconMaskFillerRect
      }))
    }, n);
  }()));
};
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var l = b(n);
    if (l && l.has(t)) return l.get(t);
    var o = {},
      c = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var u = c ? Object.getOwnPropertyDescriptor(t, s) : null;
      u && (u.get || u.set) ? Object.defineProperty(o, s, u) : o[s] = t[s];
    }
    o.default = t, l && l.set(t, o);
    return o;
  }(r(d[3])),
  c = r(d[4]),
  s = r(d[5]),
  u = t(r(d[6])),
  f = t(r(d[7]));
function b(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    l = new WeakMap();
  return (b = function (t) {
    return t ? l : n;
  })(t);
}
var y = c.StyleSheet.create({
  container: (0, n.default)({
    alignItems: 'center',
    flexDirection: 'row'
  }, c.Platform.select({
    ios: null,
    default: {
      marginVertical: 3,
      marginHorizontal: 11
    }
  })),
  disabled: {
    opacity: .5
  },
  label: {
    fontSize: 17,
    letterSpacing: .35
  },
  labelWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  icon: c.Platform.select({
    ios: {
      height: 21,
      width: 13,
      marginLeft: 8,
      marginRight: 22,
      marginVertical: 12,
      resizeMode: 'contain',
      transform: [{
        scaleX: c.I18nManager.isRTL ? -1 : 1
      }]
    },
    default: {
      height: 24,
      width: 24,
      margin: 3,
      resizeMode: 'contain',
      transform: [{
        scaleX: c.I18nManager.isRTL ? -1 : 1
      }]
    }
  }),
  iconWithLabel: 'ios' === c.Platform.OS ? {
    marginRight: 6
  } : {},
  iconMaskContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center'
  },
  iconMaskFillerRect: {
    flex: 1,
    backgroundColor: '#000'
  },
  iconMask: {
    height: 21,
    width: 13,
    marginLeft: -14.5,
    marginVertical: 12,
    alignSelf: 'center',
    resizeMode: 'contain',
    transform: [{
      scaleX: c.I18nManager.isRTL ? -1 : 1
    }]
  }
});
}
