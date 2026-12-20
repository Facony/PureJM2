/*!
 * module 587
 * deps: [1,58,155,156,157,159,162,55,588,591]
 */
export default function __module_587__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.RotationGestureHandler = e.PinchGestureHandler = e.PanGestureHandler = e.LongPressGestureHandler = e.ForceTouchGestureHandler = e.FlingGestureHandler = e.TapGestureHandler = e.baseProps = void 0;
var f = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  s = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  u = function (t, f) {
    if (!f && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var n = X(f);
    if (n && n.has(t)) return n.get(t);
    var l = {},
      s = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var o in t) if ("default" !== o && Object.prototype.hasOwnProperty.call(t, o)) {
      var c = s ? Object.getOwnPropertyDescriptor(t, o) : null;
      c && (c.get || c.set) ? Object.defineProperty(l, o, c) : l[o] = t[o];
    }
    l.default = t, n && n.set(t, l);
    return l;
  }(r(d[7])),
  O = t(r(d[8])),
  v = t(r(d[9]));
function X(t) {
  if ("function" != typeof WeakMap) return null;
  var f = new WeakMap(),
    n = new WeakMap();
  return (X = function (t) {
    return t ? n : f;
  })(t);
}
function Y() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = ['id', 'enabled', 'minPointers', 'waitFor', 'simultaneousHandlers', 'shouldCancelWhenOutside', 'hitSlop', 'onBegan', 'onFailed', 'onCancelled', 'onActivated', 'onEnded', 'onGestureEvent', 'onHandlerStateChange'];
e.baseProps = p;
var h = (0, O.default)({
  name: 'TapGestureHandler',
  allowedProps: [].concat(p, ['maxDurationMs', 'maxDelayMs', 'numberOfTaps', 'maxDeltaX', 'maxDeltaY', 'maxDist', 'minPointers']),
  config: {}
});
e.TapGestureHandler = h;
var y = (0, O.default)({
  name: 'FlingGestureHandler',
  allowedProps: [].concat(p, ['numberOfPointers', 'direction']),
  config: {}
});
e.FlingGestureHandler = y;
var P = function (t) {
  (0, s.default)(v, t);
  var f,
    u,
    O = (f = v, u = Y(), function () {
      var t,
        n = (0, c.default)(f);
      if (u) {
        var l = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, l);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function v() {
    return (0, n.default)(this, v), O.apply(this, arguments);
  }
  return (0, l.default)(v, [{
    key: "componentDidMount",
    value: function () {
      console.warn('ForceTouchGestureHandler is not available on this platform. Please use ForceTouchGestureHandler.forceTouchAvailable to conditionally render other components that would provide a fallback behavior specific to your usecase');
    }
  }, {
    key: "render",
    value: function () {
      return this.props.children;
    }
  }]), v;
}(u.Component);
P.forceTouchAvailable = !1;
var D = null != v.default && v.default.forceTouchAvailable ? (0, O.default)({
  name: 'ForceTouchGestureHandler',
  allowedProps: [].concat(p, ['minForce', 'maxForce', 'feedbackOnActivation']),
  config: {}
}) : P;
e.ForceTouchGestureHandler = D, D.forceTouchAvailable = (null == v.default ? void 0 : v.default.forceTouchAvailable) || !1;
var G = (0, O.default)({
  name: 'LongPressGestureHandler',
  allowedProps: [].concat(p, ['minDurationMs', 'maxDist']),
  config: {}
});
function H(t) {
  var n = (0, f.default)({}, t);
  return void 0 !== t.minDeltaX && (delete n.minDeltaX, n.activeOffsetXStart = -t.minDeltaX, n.activeOffsetXEnd = t.minDeltaX), void 0 !== t.maxDeltaX && (delete n.maxDeltaX, n.failOffsetXStart = -t.maxDeltaX, n.failOffsetXEnd = t.maxDeltaX), void 0 !== t.minOffsetX && (delete n.minOffsetX, t.minOffsetX < 0 ? n.activeOffsetXStart = t.minOffsetX : n.activeOffsetXEnd = t.minOffsetX), void 0 !== t.minDeltaY && (delete n.minDeltaY, n.activeOffsetYStart = -t.minDeltaY, n.activeOffsetYEnd = t.minDeltaY), void 0 !== t.maxDeltaY && (delete n.maxDeltaY, n.failOffsetYStart = -t.maxDeltaY, n.failOffsetYEnd = t.maxDeltaY), void 0 !== t.minOffsetY && (delete n.minOffsetY, t.minOffsetY < 0 ? n.activeOffsetYStart = t.minOffsetY : n.activeOffsetYEnd = t.minOffsetY), void 0 !== t.activeOffsetX && (delete n.activeOffsetX, Array.isArray(t.activeOffsetX) ? (n.activeOffsetXStart = t.activeOffsetX[0], n.activeOffsetXEnd = t.activeOffsetX[1]) : t.activeOffsetX < 0 ? n.activeOffsetXStart = t.activeOffsetX : n.activeOffsetXEnd = t.activeOffsetX), void 0 !== t.activeOffsetY && (delete n.activeOffsetY, Array.isArray(t.activeOffsetY) ? (n.activeOffsetYStart = t.activeOffsetY[0], n.activeOffsetYEnd = t.activeOffsetY[1]) : t.activeOffsetY < 0 ? n.activeOffsetYStart = t.activeOffsetY : n.activeOffsetYEnd = t.activeOffsetY), void 0 !== t.failOffsetX && (delete n.failOffsetX, Array.isArray(t.failOffsetX) ? (n.failOffsetXStart = t.failOffsetX[0], n.failOffsetXEnd = t.failOffsetX[1]) : t.failOffsetX < 0 ? n.failOffsetXStart = t.failOffsetX : n.failOffsetXEnd = t.failOffsetX), void 0 !== t.failOffsetY && (delete n.failOffsetY, Array.isArray(t.failOffsetY) ? (n.failOffsetYStart = t.failOffsetY[0], n.failOffsetYEnd = t.failOffsetY[1]) : t.failOffsetY < 0 ? n.failOffsetYStart = t.failOffsetY : n.failOffsetYEnd = t.failOffsetY), n;
}
e.LongPressGestureHandler = G;
var b = (0, O.default)({
  name: 'PanGestureHandler',
  allowedProps: [].concat(p, ['activeOffsetY', 'activeOffsetX', 'failOffsetY', 'failOffsetX', 'minDist', 'minVelocity', 'minVelocityX', 'minVelocityY', 'minPointers', 'maxPointers', 'avgTouches', 'enableTrackpadTwoFingerGesture']),
  config: {},
  transformProps: function (t) {
    return H(t);
  },
  customNativeProps: ['activeOffsetYStart', 'activeOffsetYEnd', 'activeOffsetXStart', 'activeOffsetXEnd', 'failOffsetYStart', 'failOffsetYEnd', 'failOffsetXStart', 'failOffsetXEnd']
});
e.PanGestureHandler = b;
var E = (0, O.default)({
  name: 'PinchGestureHandler',
  allowedProps: p,
  config: {}
});
e.PinchGestureHandler = E;
var S = (0, O.default)({
  name: 'RotationGestureHandler',
  allowedProps: p,
  config: {}
});
e.RotationGestureHandler = S;
}
