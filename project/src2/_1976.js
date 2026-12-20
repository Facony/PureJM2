/*!
 * module 1976
 * deps: [1,58,481,155,156,157,159,162,55,69,2,1922,1932,1977,1978]
 */
export default function __module_1976__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = e.Tooltip = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  f = t(r(d[6])),
  c = t(r(d[7])),
  p = w(r(d[8])),
  h = t(r(d[9])),
  y = r(d[10]),
  O = r(d[11]),
  v = r(d[12]),
  b = t(r(d[13])),
  C = w(r(d[14]));
function P(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (P = function (t) {
    return t ? o : n;
  })(t);
}
function w(t, n) {
  if (!n && t && t.__esModule) return t;
  if (null === t || "object" != typeof t && "function" != typeof t) return {
    default: t
  };
  var o = P(n);
  if (o && o.has(t)) return o.get(t);
  var l = {},
    u = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
    var f = u ? Object.getOwnPropertyDescriptor(t, s) : null;
    f && (f.get || f.set) ? Object.defineProperty(l, s, f) : l[s] = t[s];
  }
  return l.default = t, o && o.set(t, l), l;
}
function T() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var B = function (t) {
  (0, s.default)(w, t);
  var h,
    O,
    P = (h = w, O = T(), function () {
      var t,
        n = (0, c.default)(h);
      if (O) {
        var o = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, o);
      } else t = n.apply(this, arguments);
      return (0, f.default)(this, t);
    });
  function w() {
    var t;
    (0, l.default)(this, w);
    for (var u = arguments.length, s = new Array(u), f = 0; f < u; f++) s[f] = arguments[f];
    return (t = P.call.apply(P, [this].concat(s))).state = {
      isVisible: !1,
      yOffset: 0,
      xOffset: 0,
      elementWidth: 0,
      elementHeight: 0
    }, t.toggleTooltip = function () {
      var n = t.props.onClose;
      t.getElementPosition(), t.setState(function (t) {
        return t.isVisible && n && n(), {
          isVisible: !t.isVisible
        };
      });
    }, t.wrapWithPress = function (l, u, s) {
      return l ? p.default.createElement(y.TouchableOpacity, (0, n.default)({}, (0, o.default)({}, u, t.toggleTooltip), {
        delayLongPress: 250,
        activeOpacity: 1
      }), s) : s;
    }, t.getTooltipStyle = function () {
      var l,
        u = t.state,
        s = u.yOffset,
        f = u.xOffset,
        c = u.elementHeight,
        p = u.elementWidth,
        h = t.props,
        O = h.height,
        b = h.backgroundColor,
        P = h.width,
        w = h.withPointer,
        T = h.containerStyle,
        B = (0, C.default)(f, s, p, c, v.ScreenWidth, v.ScreenHeight, P, O, w),
        S = B.x,
        k = B.y;
      return (0, n.default)((l = {
        position: 'absolute'
      }, (0, o.default)(l, y.I18nManager.isRTL ? 'right' : 'left', S), (0, o.default)(l, "top", k), (0, o.default)(l, "width", P), (0, o.default)(l, "height", O), (0, o.default)(l, "backgroundColor", b), (0, o.default)(l, "display", 'flex'), (0, o.default)(l, "alignItems", 'center'), (0, o.default)(l, "justifyContent", 'center'), (0, o.default)(l, "flex", 1), (0, o.default)(l, "borderRadius", 10), (0, o.default)(l, "padding", 10), l), T);
    }, t.renderPointer = function (n) {
      var l = t.state,
        u = l.yOffset,
        s = l.xOffset,
        f = l.elementHeight,
        c = l.elementWidth,
        h = t.props,
        O = h.backgroundColor,
        P = h.pointerColor,
        w = u > n;
      return p.default.createElement(y.View, {
        style: (0, o.default)({
          position: 'absolute',
          top: w ? u - 13 : u + f - 2
        }, y.I18nManager.isRTL ? 'right' : 'left', s + (0, C.getElementVisibleWidth)(c, s, v.ScreenWidth) / 2 - 7.5)
      }, p.default.createElement(b.default, {
        style: {
          borderBottomColor: P || O
        },
        isDown: w
      }));
    }, t.getTooltipHighlightedButtonStyle = function () {
      var n,
        l = t.props.highlightColor,
        u = t.state,
        s = u.yOffset,
        f = u.xOffset,
        c = u.elementWidth,
        p = u.elementHeight;
      return n = {
        position: 'absolute',
        top: s
      }, (0, o.default)(n, y.I18nManager.isRTL ? 'right' : 'left', f), (0, o.default)(n, "backgroundColor", l), (0, o.default)(n, "overflow", 'visible'), (0, o.default)(n, "width", c), (0, o.default)(n, "height", p), n;
    }, t.renderTouchableHighlightedButton = function () {
      var n = t.getTooltipHighlightedButtonStyle();
      return p.default.createElement(y.TouchableOpacity, {
        testID: "tooltipTouchableHighlightedButton",
        onPress: function () {
          return t.toggleTooltip();
        },
        style: n
      }, t.props.children);
    }, t.renderStaticHighlightedButton = function () {
      var n = t.getTooltipHighlightedButtonStyle();
      return p.default.createElement(y.View, {
        style: n
      }, t.props.children);
    }, t.renderHighlightedButton = function () {
      return t.props.closeOnlyOnBackdropPress ? t.renderTouchableHighlightedButton() : t.renderStaticHighlightedButton();
    }, t.renderContent = function (n) {
      var o = t.props,
        l = o.popover,
        u = o.withPointer,
        s = o.toggleOnPress,
        f = o.toggleAction;
      if (!n) return t.wrapWithPress(s, f, t.props.children);
      var c = t.getTooltipStyle();
      return p.default.createElement(y.View, null, t.renderHighlightedButton(), u && t.renderPointer(c.top), p.default.createElement(y.View, {
        style: c,
        testID: "tooltipPopoverContainer"
      }, l));
    }, t.getElementPosition = function () {
      var n = t.props.skipAndroidStatusBar;
      t.renderedElement && t.renderedElement.measure(function (o, l, u, s, f, c) {
        t.setState({
          xOffset: f,
          yOffset: v.isIOS || n ? c : c - y.StatusBar.currentHeight,
          elementWidth: u,
          elementHeight: s
        });
      });
    }, t.renderStaticModalContent = function () {
      var n = t.props,
        o = n.withOverlay,
        l = n.overlayColor;
      return p.default.createElement(p.Fragment, null, p.default.createElement(y.TouchableOpacity, {
        style: S.container(o, l),
        onPress: t.toggleTooltip,
        activeOpacity: 1
      }), p.default.createElement(y.View, {
        style: S.closeOnlyOnBackdropPressViewWrapper
      }, t.renderContent(!0)));
    }, t.renderTogglingModalContent = function () {
      var n = t.props,
        o = n.withOverlay,
        l = n.overlayColor;
      return p.default.createElement(y.TouchableOpacity, {
        style: S.container(o, l),
        onPress: t.toggleTooltip,
        activeOpacity: 1
      }, t.renderContent(!0));
    }, t.renderModalContent = function () {
      return t.props.closeOnlyOnBackdropPress ? t.renderStaticModalContent() : t.renderTogglingModalContent();
    }, t;
  }
  return (0, u.default)(w, [{
    key: "componentDidMount",
    value: function () {
      requestAnimationFrame(this.getElementPosition);
    }
  }, {
    key: "render",
    value: function () {
      var t = this,
        n = this.state.isVisible,
        o = this.props,
        l = o.onClose,
        u = o.onOpen,
        s = o.ModalComponent;
      return p.default.createElement(y.View, {
        collapsable: !1,
        ref: function (n) {
          t.renderedElement = n;
        }
      }, this.renderContent(!1), p.default.createElement(s, {
        animationType: "fade",
        visible: n,
        transparent: !0,
        onDismiss: l,
        onShow: u,
        onRequestClose: l
      }, this.renderModalContent()));
    }
  }]), w;
}(p.default.PureComponent);
e.Tooltip = B, B.propTypes = {
  children: h.default.element,
  withPointer: h.default.bool,
  popover: h.default.element,
  toggleOnPress: h.default.bool,
  toggleAction: h.default.oneOf(['onPress', 'onLongPress']),
  height: h.default.number,
  width: h.default.oneOfType([h.default.number, h.default.string]),
  containerStyle: h.default.oneOfType([h.default.object, h.default.array]),
  pointerColor: h.default.string,
  onClose: h.default.func,
  onOpen: h.default.func,
  overlayColor: h.default.string,
  withOverlay: h.default.bool,
  backgroundColor: h.default.string,
  highlightColor: h.default.string,
  skipAndroidStatusBar: h.default.bool,
  ModalComponent: h.default.elementType,
  closeOnlyOnBackdropPress: h.default.bool
}, B.defaultProps = {
  withOverlay: !0,
  overlayColor: 'rgba(250, 250, 250, 0.70)',
  highlightColor: 'transparent',
  withPointer: !0,
  toggleOnPress: !0,
  toggleAction: 'onPress',
  height: 40,
  width: 150,
  containerStyle: {},
  backgroundColor: '#617080',
  onClose: function () {},
  onOpen: function () {},
  skipAndroidStatusBar: !1,
  ModalComponent: y.Modal,
  closeOnlyOnBackdropPress: !1
};
var S = {
    container: function (t, n) {
      return {
        backgroundColor: t ? n : 'transparent',
        flex: 1
      };
    },
    closeOnlyOnBackdropPressViewWrapper: {
      position: 'absolute'
    }
  },
  k = (0, O.withTheme)(B, 'Tooltip');
e.default = k;
}
