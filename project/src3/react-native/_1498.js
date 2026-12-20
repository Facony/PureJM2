/*!
 * module 1498
 * deps: [1,481,58,155,156,161,157,159,162,55,69,2,1499]
 */
export default function __module_1498__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  s = t(r(d[3])),
  p = t(r(d[4])),
  l = t(r(d[5])),
  u = t(r(d[6])),
  f = t(r(d[7])),
  c = t(r(d[8])),
  h = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = y(n);
    if (o && o.has(t)) return o.get(t);
    var s = {},
      p = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var u = p ? Object.getOwnPropertyDescriptor(t, l) : null;
      u && (u.get || u.set) ? Object.defineProperty(s, l, u) : s[l] = t[l];
    }
    s.default = t, o && o.set(t, s);
    return s;
  }(r(d[9])),
  v = t(r(d[10])),
  w = r(d[11]),
  _ = t(r(d[12]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (y = function (t) {
    return t ? o : n;
  })(t);
}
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
var S = w.Dimensions.get('window'),
  D = 500,
  M = 250,
  C = ['closedDrawerOffset', 'openDrawerOffset', 'type', 'styles'],
  P = function (t) {
    (0, u.default)(P, t);
    var n,
      v,
      y = (n = P, v = O(), function () {
        var t,
          o = (0, c.default)(n);
        if (v) {
          var s = (0, c.default)(this).constructor;
          t = Reflect.construct(o, arguments, s);
        } else t = o.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function P() {
      var t;
      (0, s.default)(this, P);
      for (var n = arguments.length, p = new Array(n), u = 0; u < n; u++) p[u] = arguments[u];
      return (t = y.call.apply(y, [this].concat(p)))._length = 0, t._prevLength = 0, t._offsetOpen = 0, t._offsetClosed = 0, t._open = !1, t._panning = !1, t._tweenPending = !1, t._activeTween = null, t._lastPress = 0, t._panStartTime = 0, t._syncAfterUpdate = !1, t._interactionHandle = null, t.state = {
        viewport: S
      }, t.getChildContext = function () {
        return {
          drawer: (0, l.default)(t)
        };
      }, t.initialize = function (n) {
        var s = t.getDeviceLength();
        t._offsetClosed = t.getClosedOffset(n, t.state.viewport), t._offsetOpen = t.getOpenOffset(n, t.state.viewport), t._prevLength = t._length;
        var p = {
          container: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center'
          }
        };
        p.main = (0, o.default)({
          position: 'absolute',
          borderWidth: 0
        }, t.isLeftOrRightSide() ? {
          top: 0
        } : {
          left: 0
        }, t.props.styles.main), p.drawer = (0, o.default)({
          position: 'absolute',
          borderWidth: 0
        }, t.isLeftOrRightSide() ? {
          top: 0
        } : {
          left: 0
        }, t.props.styles.drawer), n.initializeOpen || n.open ? (t._open = !0, t._length = s - t._offsetOpen, p.main[t.props.side] = 0, p.drawer[t.props.side] = 0, 'static' === n.type && (p.main[t.props.side] = s - t._offsetOpen), 'displace' === n.type && (p.main[t.props.side] = s - t._offsetOpen)) : (t._open = !1, t._length = t._offsetClosed, p.main[t.props.side] = t._offsetClosed, 'static' === n.type && (p.drawer[t.props.side] = 0), 'overlay' === n.type && (p.drawer[t.props.side] = t._offsetClosed + t._offsetOpen - s), 'displace' === n.type && (p.drawer[t.props.side] = -s + t._offsetClosed + t._offsetOpen)), t.main ? (t.drawer.setNativeProps({
          style: {
            left: p.drawer.left
          }
        }), t.main.setNativeProps({
          style: {
            left: p.main.left
          }
        })) : (t.stylesheet = w.StyleSheet.create(p), t.responder = w.PanResponder.create({
          onStartShouldSetPanResponder: t.onStartShouldSetPanResponder,
          onStartShouldSetPanResponderCapture: t.onStartShouldSetPanResponderCapture,
          onMoveShouldSetPanResponder: t.onMoveShouldSetPanResponder,
          onMoveShouldSetPanResponderCapture: t.onMoveShouldSetPanResponderCapture,
          onPanResponderMove: t.onPanResponderMove,
          onPanResponderRelease: t.onPanResponderRelease,
          onPanResponderTerminate: t.onPanResponderTerminate
        })), t.resync(null, n);
      }, t.updatePosition = function () {
        var n = {},
          s = {},
          p = (t._length - t._offsetClosed) / (t.getOpenLength() - t._offsetClosed);
        switch (t.props.type) {
          case 'overlay':
            s[t.props.side] = -t.getDeviceLength() + t._offsetOpen + t._length, n[t.props.side] = t._offsetClosed;
            break;
          case 'static':
            n[t.props.side] = t._length, s[t.props.side] = 0;
            break;
          case 'displace':
            n[t.props.side] = t._length, s[t.props.side] = -t.getDeviceLength() + t._length + t._offsetOpen;
        }
        var l = null,
          u = null;
        if (t.props.tweenHandler) {
          var f = t.props.tweenHandler(p, t.props.side);
          n = (0, o.default)(n, f.main), s = (0, o.default)(s, f.drawer), l = f.mainOverlay, u = f.drawerOverlay;
        }
        t.main && t.drawer && t.mainOverlay && t.drawerOverlay && (t.drawer.setNativeProps({
          style: s
        }), t.main.setNativeProps({
          style: n
        }), l && t.mainOverlay.setNativeProps({
          style: l
        }), u && t.drawerOverlay.setNativeProps({
          style: u
        }));
      }, t.onPanResponderTerminate = function (n, o) {
        t._panning = !1, t.shouldOpenDrawer(t.getGestureDelta(o)) ? t.open() : t.close();
      }, t.onStartShouldSetPanResponderCapture = function (n, o) {
        return !!t.shouldCaptureGestures() && t.processShouldSet(n, o);
      }, t.onStartShouldSetPanResponder = function (n, o) {
        return !t.shouldCaptureGestures() && t.processShouldSet(n, o);
      }, t.onMoveShouldSetPanResponderCapture = function (n, o) {
        return !(!t.shouldCaptureGestures() || !t.props.negotiatePan) && t.processMoveShouldSet(n, o);
      }, t.onMoveShouldSetPanResponder = function (n, o) {
        return !(t.shouldCaptureGestures() || !t.props.negotiatePan) && t.processMoveShouldSet(n, o);
      }, t.onPanResponderMove = function (n, o) {
        var s = t.getGestureDelta(o);
        if (!t.props.acceptPan) return !1;
        if (t._open ^ s < 0 ^ t.isRightOrBottomSide()) return !1;
        s = t.isRightOrBottomSide() ? -1 * s : s;
        var p = t._prevLength + s;
        p = Math.min(p, t.getOpenLength()), p = Math.max(p, t.getClosedLength()), p = Math.round(2 * p) / 2, t._length = p, t.updatePosition(), t._panning || t.props.onDragStart && t.props.onDragStart(), t._panning = !0;
      }, t.onPanResponderRelease = function (n, o) {
        var s = t.getGestureDelta(o);
        t._panning = !1, Date.now() - t._panStartTime < M && t.processTapGestures(), Math.abs(s) < 50 && t._activeTween || (t.shouldOpenDrawer(s) ? t.open() : t.close(), t.updatePosition(), t._prevLength = t._length);
      }, t.processShouldSet = function (n, o) {
        var s = t.testPanResponderMask(n, o);
        return !!s && !(!t._open && Math.abs(o.dy) >= Math.abs(o.dx)) && (t._panStartTime = Date.now(), !(!s || !t.shouldCaptureGestures()) || !t.props.negotiatePan && !!t.props.acceptPan && (t.terminateActiveTween(), !0));
      }, t.processMoveShouldSet = function (n, o) {
        if (!(t.testPanResponderMask(n, o) || t.props.acceptPanOnDrawer && !1 !== t._open)) return !1;
        if (!t.props.acceptPan) return !1;
        if (!t.props.negotiatePan || t.props.disabled || !t.props.acceptPan || t._panning) return !1;
        var s = t.getGestureDelta(o),
          p = t.getGestureDeltaOppositeAxis(o),
          l = s < 0,
          u = s > 0,
          f = Math.abs(p) >= Math.abs(s),
          c = t.isLeftOrTopSide() ? l : u;
        return !(f || t._open && !c || !t._open && c) && (t.terminateActiveTween(), !0);
      }, t.processTapGestures = function () {
        if (t._activeTween) return !1;
        if (t.props.acceptTap || t.props.tapToClose && t._open) return t._open ? t.close() : t.open(), !0;
        if (t.props.acceptDoubleTap) {
          var n = new Date().getTime(),
            o = n - t._lastPress;
          if (t._lastPress = n, o < D) return t._open ? t.close() : t.open(), !0;
        }
        return !1;
      }, t.testPanResponderMask = function (n, o) {
        if (t.props.disabled) return !1;
        if (t.context.drawer && t.context.drawer._open) return !1;
        if (t._childDrawer && t._childDrawer._open) return !1;
        var s = t.isLeftOrRightSide() ? n.nativeEvent.pageX : n.nativeEvent.pageY,
          p = t.isLeftOrTopSide() ? t.getDeviceLength() - s : s,
          l = t.isLeftOrTopSide() ? s : t.getDeviceLength() - s;
        return !(t._open && p > t.getOpenMask()) && !(!t._open && l > t.getClosedMask());
      }, t.terminateActiveTween = function () {
        t._activeTween && (t._activeTween.terminate(), t._activeTween = null);
      }, t.open = function (n, o) {
        var s = t._length,
          p = t.getOpenLength();
        t._activeTween || 'force' !== n && s - p == 0 && !0 === t._open || (t.props.onOpenStart && t.props.onOpenStart(), t.setInteractionHandle(), t._activeTween = (0, _.default)({
          start: t._length,
          end: t.getOpenLength(),
          duration: t.props.tweenDuration,
          easingType: t.props.tweenEasing,
          onFrame: function (n) {
            t._length = Math.round(2 * n) / 2, t.updatePosition();
          },
          onEnd: function () {
            t._activeTween = null, t._open = !0, t._prevLength = t._length, t.adjustForCaptureGestures(), t.props.onOpen(), t.clearInteractionHandle(), 'function' == typeof n ? n() : o && o();
          }
        }));
      }, t.close = function (n, o) {
        var s = t._length,
          p = t.getClosedLength();
        t._activeTween || 'force' !== n && s - p == 0 && !1 === t._open || (t.props.onCloseStart && t.props.onCloseStart(), t.setInteractionHandle(), t._activeTween = (0, _.default)({
          start: s,
          end: p,
          easingType: t.props.tweenEasing,
          duration: t.props.tweenDuration,
          onFrame: function (n) {
            t._length = Math.round(2 * n) / 2, t.updatePosition();
          },
          onEnd: function () {
            t._activeTween = null, t._open = !1, t._prevLength = t._length, t.adjustForCaptureGestures(), t.props.onClose(), t.clearInteractionHandle(), 'function' == typeof n ? n() : o && o();
          }
        }));
      }, t.toggle = function () {
        t._open ? t.close() : t.open();
      }, t.handleSetViewport = function (n) {
        var o = n.nativeEvent.layout,
          s = t.state.viewport;
        if (o.width !== s.width || o.height !== s.height) {
          var p = o.width !== s.width;
          t.resync(o, null, p);
        }
      }, t.resync = function (n, o, s) {
        s && (t._syncAfterUpdate = !0), n = n || t.state.viewport, o = o || t.props, t._offsetClosed = t.getClosedOffset(o, n), t._offsetOpen = t.getOpenOffset(o, n), t.setState({
          viewport: n
        });
      }, t.requiresResync = function (n) {
        for (var o = 0; o < C.length; o++) {
          var s = C[o];
          if (t.props[s] !== n[s]) return !0;
        }
      }, t.getDeviceLength = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.state.viewport;
        return t.isLeftOrRightSide() ? n.width : n.height;
      }, t.getOpenLength = function () {
        return t.getDeviceLength() - t._offsetOpen;
      }, t.getClosedLength = function () {
        return t._offsetClosed;
      }, t.getMainWidth = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.state.viewport;
        return t.isLeftOrRightSide() ? n.width - t._offsetClosed : n.width;
      }, t.getMainHeight = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.state.viewport;
        return t.isTopOrBottomSide() ? n.height - t._offsetClosed : n.height;
      }, t.getDrawerWidth = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.state.viewport;
        return t.isLeftOrRightSide() ? n.width - t._offsetOpen : n.width;
      }, t.getDrawerHeight = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.state.viewport;
        return t.isTopOrBottomSide() ? n.height - t._offsetOpen : n.height;
      }, t.getOpenMask = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : t.state.viewport;
        return t.props.panCloseMask && t.props.panCloseMask % 1 == 0 ? t.props.panCloseMask : t.props.panCloseMask ? t.getDeviceLength(n) * t.props.panCloseMask : Math.max(.05, t._offsetOpen);
      }, t.getClosedMask = function () {
        return t.props.panOpenMask && t.props.panOpenMask % 1 == 0 ? t.props.panOpenMask : t.props.panOpenMask ? t.getDeviceLength() * t.props.panOpenMask : Math.max(.05, t._offsetClosed);
      }, t.getOpenOffset = function (n, o) {
        return 'function' == typeof n.openDrawerOffset ? n.openDrawerOffset(o) : n.openDrawerOffset > 1 || n.openDrawerOffset < 0 ? n.openDrawerOffset : n.openDrawerOffset * t.getDeviceLength(o);
      }, t.getClosedOffset = function (n, o) {
        return 'function' == typeof n.closedDrawerOffset ? n.closedDrawerOffset(o) : n.closedDrawerOffset > 1 || n.closedDrawerOffset < 0 ? n.closedDrawerOffset : n.closedDrawerOffset * t.getDeviceLength(o);
      }, t.getGestureDelta = function (n) {
        return t.isLeftOrRightSide() ? n.dx : n.dy;
      }, t.getGestureDeltaOppositeAxis = function (n) {
        return t.isLeftOrRightSide() ? n.dy : n.dx;
      }, t.isLeftOrRightSide = function () {
        return w.I18nManager.isRTL ? ["right", "left"].includes(t.props.side) : ["left", "right"].includes(t.props.side);
      }, t.isTopOrBottomSide = function () {
        return ["top", "bottom"].includes(t.props.side);
      }, t.isLeftOrTopSide = function () {
        var n = "left";
        return w.I18nManager.isRTL && (n = "right"), [n, "top"].includes(t.props.side);
      }, t.isRightOrBottomSide = function () {
        var n = "right";
        return w.I18nManager.isRTL && (n = "left"), [n, "bottom"].includes(t.props.side);
      }, t;
    }
    return (0, p.default)(P, [{
      key: "_registerChildDrawer",
      value: function (t) {
        this._childDrawer = t;
      }
    }, {
      key: "componentWillMount",
      value: function () {
        this.context.drawer && this.context.drawer._registerChildDrawer(this), this.props.openDrawerThreshold, this.props.panStartCompensation, this.props.relativeDrag, this.initialize(this.props);
      }
    }, {
      key: "componentWillReceiveProps",
      value: function (t) {
        this.requiresResync(t) && this.resync(null, t), null !== t.open && this._open !== t.open && (this._syncAfterUpdate = !0, this._open = t.open);
      }
    }, {
      key: "componentDidUpdate",
      value: function () {
        this._syncAfterUpdate && (this._syncAfterUpdate = !1, this._open ? this.open('force') : this.close('force'));
      }
    }, {
      key: "shouldOpenDrawer",
      value: function (t) {
        return this._open ^ t > 0 ^ this.isRightOrBottomSide() ? this._open ^ Math.abs(t) > this.getDeviceLength() * this.props.panThreshold : this._open;
      }
    }, {
      key: "shouldCaptureGestures",
      value: function () {
        return !0 === this.props.captureGestures || 'closed' === this.props.captureGestures && !1 === this._open || 'open' === this.props.captureGestures && !0 === this._open;
      }
    }, {
      key: "adjustForCaptureGestures",
      value: function () {
        if (this.props.captureGestures) {
          var t = this.shouldCaptureGestures();
          this.mainOverlay && this.drawerOverlay && (this.mainOverlay.setNativeProps({
            pointerEvents: t && this._open ? 'auto' : 'none'
          }), this.drawerOverlay.setNativeProps({
            pointerEvents: t && !this._open ? 'auto' : 'none'
          }));
        }
      }
    }, {
      key: "setInteractionHandle",
      value: function () {
        this._interactionHandle && w.InteractionManager.clearInteractionHandle(this._interactionHandle), this.props.useInteractionManager && (this._interactionHandle = w.InteractionManager.createInteractionHandle());
      }
    }, {
      key: "clearInteractionHandle",
      value: function () {
        this._interactionHandle && w.InteractionManager.clearInteractionHandle(this._interactionHandle);
      }
    }, {
      key: "render",
      value: function () {
        var t = 'overlay' === this.props.type ? this.renderMain() : this.renderDrawer(),
          n = 'overlay' === this.props.type ? this.renderDrawer() : this.renderMain();
        return h.default.createElement(w.View, {
          key: "drawerContainer",
          onLayout: this.handleSetViewport,
          style: this.stylesheet.container
        }, t, n);
      }
    }, {
      key: "renderMain",
      value: function () {
        var t = this;
        return h.default.createElement(w.View, (0, o.default)({}, this.responder.panHandlers, {
          key: "main",
          ref: function (n) {
            return t.main = n;
          },
          style: [this.stylesheet.main, {
            height: this.getMainHeight(),
            width: this.getMainWidth()
          }]
        }), this.props.children, h.default.createElement(w.View, {
          pointerEvents: this._open && this.shouldCaptureGestures() ? 'auto' : 'none',
          ref: function (n) {
            return t.mainOverlay = n;
          },
          style: [T.overlay, this.props.styles && this.props.styles.mainOverlay]
        }));
      }
    }, {
      key: "renderDrawer",
      value: function () {
        var t = this;
        return h.default.createElement(w.View, (0, o.default)({}, this.responder.panHandlers, {
          key: "drawer",
          ref: function (n) {
            return t.drawer = n;
          },
          elevation: this.props.elevation,
          style: [this.stylesheet.drawer, {
            height: this.getDrawerHeight(),
            width: this.getDrawerWidth()
          }]
        }), this.props.content, h.default.createElement(w.View, {
          pointerEvents: !this._open && this.shouldCaptureGestures() ? 'auto' : 'none',
          ref: function (n) {
            return t.drawerOverlay = n;
          },
          style: [T.overlay, this.props.styles && this.props.styles.drawerOverlay]
        }));
      }
    }]), P;
  }(h.Component);
e.default = P, P.tweenPresets = {
  parallax: function (t) {
    var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 'left';
    return {
      drawer: (0, n.default)({}, o, -150 * (1 - t))
    };
  }
}, P.propTypes = {
  acceptDoubleTap: v.default.bool,
  acceptPan: v.default.bool,
  acceptTap: v.default.bool,
  acceptPanOnDrawer: v.default.bool,
  captureGestures: v.default.oneOf([!0, !1, 'open', 'closed']),
  children: v.default.node,
  closedDrawerOffset: v.default.oneOfType([v.default.number, v.default.func]),
  content: v.default.node,
  disabled: v.default.bool,
  elevation: v.default.number,
  initializeOpen: v.default.bool,
  open: v.default.bool,
  negotiatePan: v.default.bool,
  onClose: v.default.func,
  onCloseStart: v.default.func,
  onOpen: v.default.func,
  onOpenStart: v.default.func,
  onDragStart: v.default.func,
  openDrawerOffset: v.default.oneOfType([v.default.number, v.default.func]),
  panThreshold: v.default.number,
  panCloseMask: v.default.number,
  panOpenMask: v.default.number,
  side: v.default.oneOf(['left', 'right', 'top', 'bottom']),
  styles: v.default.object,
  tapToClose: v.default.bool,
  tweenDuration: v.default.number,
  tweenEasing: v.default.string,
  tweenHandler: v.default.func,
  type: v.default.oneOf(['overlay', 'static', 'displace']),
  useInteractionManager: v.default.bool,
  panStartCompensation: v.default.bool,
  openDrawerThreshold: v.default.any
}, P.defaultProps = {
  open: null,
  initializeOpen: !1,
  type: 'displace',
  closedDrawerOffset: 0,
  openDrawerOffset: 0,
  panThreshold: .25,
  panOpenMask: null,
  panCloseMask: null,
  tweenHandler: null,
  tweenDuration: 250,
  tweenEasing: 'linear',
  disabled: !1,
  negotiatePan: !1,
  captureGestures: 'open',
  acceptDoubleTap: !1,
  acceptTap: !1,
  acceptPan: !0,
  acceptPanOnDrawer: !0,
  tapToClose: !1,
  styles: {},
  elevation: 0,
  onOpen: function () {},
  onClose: function () {},
  side: 'left',
  useInteractionManager: !1
}, P.contextTypes = {
  drawer: v.default.object
}, P.childContextTypes = {
  drawer: v.default.object
};
var T = w.StyleSheet.create({
  overlay: {
    right: 0,
    left: 0,
    top: 0,
    bottom: 0,
    position: 'absolute',
    backgroundColor: 'transparent'
  }
});
}
