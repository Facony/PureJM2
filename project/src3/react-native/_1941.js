/*!
 * module 1941
 * deps: [1,155,156,157,159,162,58,456,55,69,2,1932,1922,1942,1945,1938,1946,1947,1948,1949,1950,1953,1955,1956]
 */
export default function __module_1941__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.ListItem = void 0;
var n = t(r(d[1])),
  l = t(r(d[2])),
  o = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  c = t(r(d[6])),
  f = t(r(d[7])),
  p = t(r(d[8])),
  h = t(r(d[9])),
  b = r(d[10]),
  v = r(d[11]),
  y = r(d[12]),
  w = t(r(d[13])),
  S = t(r(d[14])),
  T = t(r(d[15])),
  I = t(r(d[16])),
  P = t(r(d[17])),
  x = t(r(d[18])),
  L = t(r(d[19])),
  C = t(r(d[20])),
  E = t(r(d[21])),
  j = t(r(d[22])),
  k = t(r(d[23]));
function O() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var N = function (t) {
    return {
      name: 'check',
      size: 20,
      color: t.colors.primary
    };
  },
  B = function (t) {
    return (0, v.renderNode)(w.default, t, {
      size: 40,
      rounded: !0
    });
  },
  G = function (t, n) {
    return (0, v.renderNode)(T.default, t, {
      color: b.Platform.select(n.colors.platform).grey,
      size: 24
    });
  },
  V = function (t) {
    var n = t.title,
      l = t.titleStyle,
      o = t.titleProps,
      u = t.subtitle,
      s = t.subtitleStyle,
      h = t.subtitleProps,
      y = t.containerStyle,
      w = t.onPress,
      O = t.onLongPress,
      V = t.Component,
      _ = void 0 === V ? w || O ? b.TouchableHighlight : b.View : V,
      R = t.leftIcon,
      W = t.leftAvatar,
      z = t.leftElement,
      H = t.rightIcon,
      M = t.rightAvatar,
      q = t.rightElement,
      F = t.rightTitle,
      J = t.rightTitleStyle,
      K = t.rightTitleProps,
      Q = t.rightSubtitle,
      U = t.rightSubtitleStyle,
      X = t.rightSubtitleProps,
      Y = t.input,
      Z = t.buttonGroup,
      $ = t.switch,
      ee = t.checkBox,
      te = t.badge,
      ne = t.chevron,
      re = t.contentContainerStyle,
      le = t.rightContentContainerStyle,
      oe = t.checkmark,
      ae = t.disabled,
      ie = t.disabledStyle,
      de = t.bottomDivider,
      ue = t.topDivider,
      se = t.pad,
      ce = t.linearGradientProps,
      fe = t.ViewComponent,
      pe = void 0 === fe ? ce && g.Expo ? g.Expo.LinearGradient : b.View : fe,
      he = t.theme,
      be = t.children,
      me = (0, f.default)(t, ["title", "titleStyle", "titleProps", "subtitle", "subtitleStyle", "subtitleProps", "containerStyle", "onPress", "onLongPress", "Component", "leftIcon", "leftAvatar", "leftElement", "rightIcon", "rightAvatar", "rightElement", "rightTitle", "rightTitleStyle", "rightTitleProps", "rightSubtitle", "rightSubtitleStyle", "rightSubtitleProps", "input", "buttonGroup", "switch", "checkBox", "badge", "chevron", "contentContainerStyle", "rightContentContainerStyle", "checkmark", "disabled", "disabledStyle", "bottomDivider", "topDivider", "pad", "linearGradientProps", "ViewComponent", "theme", "children"]);
    return n && console.warn("'ListItem.title' prop has been deprecated and will be removed in the next version."), l && console.warn("'ListItem.titleStyle' prop has been deprecated and will be removed in the next version."), o && console.warn("'ListItem.titleProps' prop has been deprecated and will be removed in the next version."), u && console.warn("'ListItem.subtitle' prop has been deprecated and will be removed in the next version."), s && console.warn("'ListItem.subtitleStyle' prop has been deprecated and will be removed in the next version."), h && console.warn("'ListItem.subtitleProps' prop has been deprecated and will be removed in the next version."), R && console.warn("'ListItem.leftIcon' prop has been deprecated and will be removed in the next version."), W && console.warn("'ListItem.leftAvatar' prop has been deprecated and will be removed in the next version."), z && console.warn("'ListItem.leftElement' prop has been deprecated and will be removed in the next version."), F && console.warn("'ListItem.rightTitle' prop has been deprecated and will be removed in the next version."), J && console.warn("'ListItem.rightTitleStyle' prop has been deprecated and will be removed in the next version."), K && console.warn("'ListItem.rightTitleProps' prop has been deprecated and will be removed in the next version."), Q && console.warn("'ListItem.rightSubtitle' prop has been deprecated and will be removed in the next version."), U && console.warn("'ListItem.rightSubtitleStyle' prop has been deprecated and will be removed in the next version."), X && console.warn("'ListItem.rightSubtitleProps' prop has been deprecated and will be removed in the next version."), Y && console.warn("'ListItem.input' prop has been deprecated and will be removed in the next version."), Z && console.warn("'ListItem.buttonGroup' prop has been deprecated and will be removed in the next version."), $ && console.warn("'ListItem.switch' prop has been deprecated and will be removed in the next version."), ee && console.warn("'ListItem.checkBox' prop has been deprecated and will be removed in the next version."), te && console.warn("'ListItem.badge' prop has been deprecated and will be removed in the next version."), ne && console.warn("'ListItem.chevron' prop has been deprecated and will be removed in the next version."), re && console.warn("'ListItem.contentContainerStyle' prop has been deprecated and will be removed in the next version."), le && console.warn("'ListItem.rightContentContainerStyle' prop has been deprecated and will be removed in the next version."), oe && console.warn("'ListItem.checkmark' prop has been deprecated and will be removed in the next version."), p.default.createElement(_, (0, c.default)({}, me, {
      onPress: w,
      onLongPress: O,
      disabled: ae
    }), p.default.createElement(D, (0, c.default)({
      Component: pe
    }, ce, {
      style: b.StyleSheet.flatten([A.container(he), (Z || $) && {
        paddingVertical: 8
      }, ue && {
        borderTopWidth: b.StyleSheet.hairlineWidth
      }, de && {
        borderBottomWidth: b.StyleSheet.hairlineWidth
      }, y, ae && ie]),
      pad: se
    }), (0, v.renderNode)(I.default, z), G(R, he), B(W), (!!n || !!u) && p.default.createElement(P.default, {
      style: re
    }, n && (0, v.renderNode)(j.default, n, (0, c.default)({
      style: l
    }, o)), u && (0, v.renderNode)(k.default, u, (0, c.default)({
      style: s
    }, h))), (!!F || !!Q) && p.default.createElement(P.default, {
      right: !0,
      style: le
    }, F && (0, v.renderNode)(j.default, F, (0, c.default)({
      right: !0,
      style: J
    }, K)), Q && (0, v.renderNode)(k.default, Q, (0, c.default)({
      right: !0,
      style: U
    }, X))), Y && p.default.createElement(L.default, Y), $ && p.default.createElement(b.Switch, $), ee && p.default.createElement(C.default, ee), te && p.default.createElement(S.default, te), Z && p.default.createElement(E.default, Z), B(M), G(H, he), (0, v.renderNode)(I.default, q), (0, v.renderNode)(T.default, oe, N(he)), ne && p.default.createElement(x.default, null), be));
  };
e.ListItem = V;
var A = {
  container: function (t) {
    return (0, c.default)({}, b.Platform.select({
      ios: {
        padding: 14
      },
      default: {
        padding: 16
      }
    }), {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: t.colors.white,
      borderColor: t.colors.divider
    });
  }
};
V.propTypes = {
  containerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  contentContainerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  rightContentContainerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  Component: h.default.elementType,
  onPress: h.default.func,
  onLongPress: h.default.func,
  title: h.default.oneOfType([h.default.string, h.default.element]),
  titleStyle: h.default.oneOfType([h.default.object, h.default.array]),
  titleProps: h.default.object,
  subtitle: h.default.oneOfType([h.default.string, h.default.element]),
  subtitleStyle: h.default.oneOfType([h.default.object, h.default.array]),
  subtitleProps: h.default.object,
  leftIcon: v.nodeType,
  leftAvatar: v.nodeType,
  leftElement: v.nodeType,
  rightIcon: v.nodeType,
  rightAvatar: v.nodeType,
  rightElement: v.nodeType,
  rightTitle: h.default.oneOfType([h.default.string, h.default.element]),
  rightTitleStyle: h.default.oneOfType([h.default.object, h.default.array]),
  rightTitleProps: h.default.object,
  rightSubtitle: h.default.oneOfType([h.default.string, h.default.element]),
  rightSubtitleStyle: h.default.oneOfType([h.default.object, h.default.array]),
  rightSubtitleProps: h.default.object,
  input: h.default.object,
  buttonGroup: h.default.object,
  switch: h.default.object,
  checkBox: h.default.object,
  badge: h.default.object,
  chevron: v.nodeType,
  checkmark: v.nodeType,
  disabled: h.default.bool,
  disabledStyle: h.default.oneOfType([h.default.object, h.default.array]),
  topDivider: h.default.bool,
  bottomDivider: h.default.bool,
  pad: h.default.number,
  linearGradientProps: h.default.object,
  ViewComponent: h.default.elementType,
  theme: h.default.object
}, V.defaultProps = {
  pad: 16,
  title: ''
};
var D = function (t) {
  (0, o.default)(w, t);
  var h,
    v,
    y = (h = w, v = O(), function () {
      var t,
        n = (0, s.default)(h);
      if (v) {
        var l = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, l);
      } else t = n.apply(this, arguments);
      return (0, u.default)(this, t);
    });
  function w(t) {
    var l;
    return (0, n.default)(this, w), (l = y.call(this, t)).setNativeProps = function (t) {
      l._root.current.setNativeProps(t);
    }, l._root = p.default.createRef(), l;
  }
  return (0, l.default)(w, [{
    key: "render",
    value: function () {
      var t = this.props,
        n = t.children,
        l = t.pad,
        o = t.Component,
        u = (0, f.default)(t, ["children", "pad", "Component"]),
        s = p.default.Children.toArray(n),
        h = s.length,
        v = o || b.View;
      return p.default.createElement(v, (0, c.default)({}, u, {
        ref: this._root,
        testID: "padView"
      }), p.default.Children.map(s, function (t, n) {
        return t && [t, n !== h - 1 && p.default.createElement(b.View, {
          style: {
            paddingLeft: l
          }
        })];
      }));
    }
  }]), w;
}(p.default.Component);
D.propTypes = {
  children: h.default.node,
  pad: h.default.number,
  Component: h.default.elementType
};
var _ = (0, y.withTheme)(V, 'ListItem');
_.Chevron = x.default, _.Content = P.default, _.Input = L.default, _.Title = j.default, _.Subtitle = k.default, _.CheckBox = C.default, _.ButtonGroup = E.default;
var R = _;
e.default = R;
}
