/*!
 * module 1667
 * deps: [1,58,2]
 */
export default function __module_1667__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  o = {
    top: 20,
    left: 20,
    right: 20,
    bottom: 30
  },
  s = r(d[2]).Touchable.Mixin,
  l = s.touchableHandleStartShouldSetResponder,
  u = s.touchableHandleResponderTerminationRequest,
  p = s.touchableHandleResponderGrant,
  c = s.touchableHandleResponderMove,
  h = s.touchableHandleResponderRelease,
  f = s.touchableHandleResponderTerminate,
  b = s.touchableGetInitialState,
  R = (0, n.default)({}, s, {
    touchableHandleStartShouldSetResponder: function (t) {
      var n = this.props.onStartShouldSetResponder;
      return n ? n(t) : l.call(this, t);
    },
    touchableHandleResponderTerminationRequest: function (t) {
      var n = this.props.onResponderTerminationRequest;
      return n ? n(t) : u.call(this, t);
    },
    touchableHandleResponderGrant: function (t) {
      var n = this.props.onResponderGrant;
      return n ? n(t) : p.call(this, t);
    },
    touchableHandleResponderMove: function (t) {
      var n = this.props.onResponderMove;
      return n ? n(t) : c.call(this, t);
    },
    touchableHandleResponderRelease: function (t) {
      var n = this.props.onResponderRelease;
      return n ? n(t) : h.call(this, t);
    },
    touchableHandleResponderTerminate: function (t) {
      var n = this.props.onResponderTerminate;
      return n ? n(t) : f.call(this, t);
    },
    touchableHandlePress: function (t) {
      var n = this.props.onPress;
      n && n(t);
    },
    touchableHandleActivePressIn: function (t) {
      var n = this.props.onPressIn;
      n && n(t);
    },
    touchableHandleActivePressOut: function (t) {
      var n = this.props.onPressOut;
      n && n(t);
    },
    touchableHandleLongPress: function (t) {
      var n = this.props.onLongPress;
      n && n(t);
    },
    touchableGetPressRectOffset: function () {
      return this.props.pressRetentionOffset || o;
    },
    touchableGetHitSlop: function () {
      return this.props.hitSlop;
    },
    touchableGetHighlightDelayMS: function () {
      return this.props.delayPressIn || 0;
    },
    touchableGetLongPressDelayMS: function () {
      var t = this.props.delayLongPress;
      return 0 === t ? 0 : t || 500;
    },
    touchableGetPressOutDelayMS: function () {
      return this.props.delayPressOut || 0;
    }
  }),
  v = Object.keys(R),
  H = v.map(function (t) {
    return R[t];
  }),
  P = v.length;
e.default = function (t) {
  for (var n = 0; n < P; n++) {
    var o = v[n],
      s = H[n];
    t[o] = 'function' == typeof s ? s.bind(t) : s;
  }
  t.state = b();
};
}
