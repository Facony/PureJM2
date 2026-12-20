/*!
 * module 218
 * deps: [53,12,219,49,221,55,86,59,222,45,83,224,226,66]
 */
export default function __module_218__(g,r,i,a,m,e,d) {
'use strict';

var E = r(d[0]),
  t = r(d[1]),
  R = r(d[2]),
  _ = r(d[3]),
  s = r(d[4]),
  o = (r(d[5]), r(d[6])),
  S = r(d[7]),
  n = r(d[8]),
  l = r(d[9]),
  h = (r(d[10]), r(d[11])),
  N = r(d[12]),
  u = (r(d[13]), function (E) {
    var t = E.touches,
      R = E.changedTouches,
      _ = t && t.length > 0,
      s = R && R.length > 0;
    return !_ && s ? R[0] : _ ? t[0] : E;
  }),
  T = N({
    NOT_RESPONDER: null,
    RESPONDER_INACTIVE_PRESS_IN: null,
    RESPONDER_INACTIVE_PRESS_OUT: null,
    RESPONDER_ACTIVE_PRESS_IN: null,
    RESPONDER_ACTIVE_PRESS_OUT: null,
    RESPONDER_ACTIVE_LONG_PRESS_IN: null,
    RESPONDER_ACTIVE_LONG_PRESS_OUT: null,
    ERROR: null
  }),
  P = {
    NOT_RESPONDER: !1,
    RESPONDER_INACTIVE_PRESS_IN: !1,
    RESPONDER_INACTIVE_PRESS_OUT: !1,
    RESPONDER_ACTIVE_PRESS_IN: !1,
    RESPONDER_ACTIVE_PRESS_OUT: !1,
    RESPONDER_ACTIVE_LONG_PRESS_IN: !1,
    RESPONDER_ACTIVE_LONG_PRESS_OUT: !1,
    ERROR: !1
  },
  O = t({}, P, {
    RESPONDER_ACTIVE_PRESS_OUT: !0,
    RESPONDER_ACTIVE_PRESS_IN: !0
  }),
  D = t({}, P, {
    RESPONDER_INACTIVE_PRESS_IN: !0,
    RESPONDER_ACTIVE_PRESS_IN: !0,
    RESPONDER_ACTIVE_LONG_PRESS_IN: !0
  }),
  c = t({}, P, {
    RESPONDER_ACTIVE_LONG_PRESS_IN: !0
  }),
  I = N({
    DELAY: null,
    RESPONDER_GRANT: null,
    RESPONDER_RELEASE: null,
    RESPONDER_TERMINATED: null,
    ENTER_PRESS_RECT: null,
    LEAVE_PRESS_RECT: null,
    LONG_PRESS_DETECTED: null
  }),
  A = {
    NOT_RESPONDER: {
      DELAY: T.ERROR,
      RESPONDER_GRANT: T.RESPONDER_INACTIVE_PRESS_IN,
      RESPONDER_RELEASE: T.ERROR,
      RESPONDER_TERMINATED: T.ERROR,
      ENTER_PRESS_RECT: T.ERROR,
      LEAVE_PRESS_RECT: T.ERROR,
      LONG_PRESS_DETECTED: T.ERROR
    },
    RESPONDER_INACTIVE_PRESS_IN: {
      DELAY: T.RESPONDER_ACTIVE_PRESS_IN,
      RESPONDER_GRANT: T.ERROR,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.RESPONDER_INACTIVE_PRESS_IN,
      LEAVE_PRESS_RECT: T.RESPONDER_INACTIVE_PRESS_OUT,
      LONG_PRESS_DETECTED: T.ERROR
    },
    RESPONDER_INACTIVE_PRESS_OUT: {
      DELAY: T.RESPONDER_ACTIVE_PRESS_OUT,
      RESPONDER_GRANT: T.ERROR,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.RESPONDER_INACTIVE_PRESS_IN,
      LEAVE_PRESS_RECT: T.RESPONDER_INACTIVE_PRESS_OUT,
      LONG_PRESS_DETECTED: T.ERROR
    },
    RESPONDER_ACTIVE_PRESS_IN: {
      DELAY: T.ERROR,
      RESPONDER_GRANT: T.ERROR,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.RESPONDER_ACTIVE_PRESS_IN,
      LEAVE_PRESS_RECT: T.RESPONDER_ACTIVE_PRESS_OUT,
      LONG_PRESS_DETECTED: T.RESPONDER_ACTIVE_LONG_PRESS_IN
    },
    RESPONDER_ACTIVE_PRESS_OUT: {
      DELAY: T.ERROR,
      RESPONDER_GRANT: T.ERROR,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.RESPONDER_ACTIVE_PRESS_IN,
      LEAVE_PRESS_RECT: T.RESPONDER_ACTIVE_PRESS_OUT,
      LONG_PRESS_DETECTED: T.ERROR
    },
    RESPONDER_ACTIVE_LONG_PRESS_IN: {
      DELAY: T.ERROR,
      RESPONDER_GRANT: T.ERROR,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.RESPONDER_ACTIVE_LONG_PRESS_IN,
      LEAVE_PRESS_RECT: T.RESPONDER_ACTIVE_LONG_PRESS_OUT,
      LONG_PRESS_DETECTED: T.RESPONDER_ACTIVE_LONG_PRESS_IN
    },
    RESPONDER_ACTIVE_LONG_PRESS_OUT: {
      DELAY: T.ERROR,
      RESPONDER_GRANT: T.ERROR,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.RESPONDER_ACTIVE_LONG_PRESS_IN,
      LEAVE_PRESS_RECT: T.RESPONDER_ACTIVE_LONG_PRESS_OUT,
      LONG_PRESS_DETECTED: T.ERROR
    },
    error: {
      DELAY: T.NOT_RESPONDER,
      RESPONDER_GRANT: T.RESPONDER_INACTIVE_PRESS_IN,
      RESPONDER_RELEASE: T.NOT_RESPONDER,
      RESPONDER_TERMINATED: T.NOT_RESPONDER,
      ENTER_PRESS_RECT: T.NOT_RESPONDER,
      LEAVE_PRESS_RECT: T.NOT_RESPONDER,
      LONG_PRESS_DETECTED: T.NOT_RESPONDER
    }
  },
  b = {
    componentDidMount: function () {
      _.isTV && (this._tvEventHandler = new n(), this._tvEventHandler.enable(this, function (E, t) {
        var R = o.findNodeHandle(E);
        t.dispatchConfig = {}, R === t.tag && ('focus' === t.eventType ? E.touchableHandleFocus(t) : 'blur' === t.eventType ? E.touchableHandleBlur(t) : t.eventType);
      }));
    },
    componentWillUnmount: function () {
      this._tvEventHandler && (this._tvEventHandler.disable(), delete this._tvEventHandler), this.touchableDelayTimeout && clearTimeout(this.touchableDelayTimeout), this.longPressDelayTimeout && clearTimeout(this.longPressDelayTimeout), this.pressOutDelayTimeout && clearTimeout(this.pressOutDelayTimeout);
    },
    touchableGetInitialState: function () {
      return {
        touchable: {
          touchState: void 0,
          responderID: null
        }
      };
    },
    touchableHandleResponderTerminationRequest: function () {
      return !this.props.rejectResponderTermination;
    },
    touchableHandleStartShouldSetResponder: function () {
      return !this.props.disabled;
    },
    touchableLongPressCancelsPress: function () {
      return !0;
    },
    touchableHandleResponderGrant: function (E) {
      var t = E.currentTarget;
      E.persist(), this.pressOutDelayTimeout && clearTimeout(this.pressOutDelayTimeout), this.pressOutDelayTimeout = null, this.state.touchable.touchState = T.NOT_RESPONDER, this.state.touchable.responderID = t, this._receiveSignal(I.RESPONDER_GRANT, E);
      var R = void 0 !== this.touchableGetHighlightDelayMS ? Math.max(this.touchableGetHighlightDelayMS(), 0) : 130;
      0 !== (R = isNaN(R) ? 130 : R) ? this.touchableDelayTimeout = setTimeout(this._handleDelay.bind(this, E), R) : this._handleDelay(E);
      var _ = void 0 !== this.touchableGetLongPressDelayMS ? Math.max(this.touchableGetLongPressDelayMS(), 10) : 370;
      _ = isNaN(_) ? 370 : _, this.longPressDelayTimeout = setTimeout(this._handleLongDelay.bind(this, E), _ + R);
    },
    touchableHandleResponderRelease: function (E) {
      this.pressInLocation = null, this._receiveSignal(I.RESPONDER_RELEASE, E);
    },
    touchableHandleResponderTerminate: function (E) {
      this.pressInLocation = null, this._receiveSignal(I.RESPONDER_TERMINATED, E);
    },
    touchableHandleResponderMove: function (E) {
      if (this.state.touchable.positionOnActivate) {
        var t = this.state.touchable.positionOnActivate,
          R = this.state.touchable.dimensionsOnActivate,
          _ = this.touchableGetPressRectOffset ? this.touchableGetPressRectOffset() : {
            left: 20,
            right: 20,
            top: 20,
            bottom: 20
          },
          s = _.left,
          o = _.top,
          S = _.right,
          n = _.bottom,
          l = this.touchableGetHitSlop ? this.touchableGetHitSlop() : null;
        l && (s += l.left || 0, o += l.top || 0, S += l.right || 0, n += l.bottom || 0);
        var h = u(E.nativeEvent),
          N = h && h.pageX,
          P = h && h.pageY;
        if (this.pressInLocation) this._getDistanceBetweenPoints(N, P, this.pressInLocation.pageX, this.pressInLocation.pageY) > 10 && this._cancelLongPressDelayTimeout();
        if (N > t.left - s && P > t.top - o && N < t.left + R.width + S && P < t.top + R.height + n) {
          var O = this.state.touchable.touchState;
          this._receiveSignal(I.ENTER_PRESS_RECT, E), this.state.touchable.touchState === T.RESPONDER_INACTIVE_PRESS_IN && O !== T.RESPONDER_INACTIVE_PRESS_IN && this._cancelLongPressDelayTimeout();
        } else this._cancelLongPressDelayTimeout(), this._receiveSignal(I.LEAVE_PRESS_RECT, E);
      }
    },
    touchableHandleFocus: function (E) {
      this.props.onFocus && this.props.onFocus(E);
    },
    touchableHandleBlur: function (E) {
      this.props.onBlur && this.props.onBlur(E);
    },
    _remeasureMetricsOnActivation: function () {
      var E = this.state.touchable.responderID;
      null != E && ('number' == typeof E ? l.measure(E, this._handleQueryLayout) : E.measure(this._handleQueryLayout));
    },
    _handleQueryLayout: function (E, t, _, o, S, n) {
      (E || t || _ || o || S || n) && (this.state.touchable.positionOnActivate && s.release(this.state.touchable.positionOnActivate), this.state.touchable.dimensionsOnActivate && R.release(this.state.touchable.dimensionsOnActivate), this.state.touchable.positionOnActivate = s.getPooled(S, n), this.state.touchable.dimensionsOnActivate = R.getPooled(_, o));
    },
    _handleDelay: function (E) {
      this.touchableDelayTimeout = null, this._receiveSignal(I.DELAY, E);
    },
    _handleLongDelay: function (E) {
      this.longPressDelayTimeout = null;
      var t = this.state.touchable.touchState;
      t !== T.RESPONDER_ACTIVE_PRESS_IN && t !== T.RESPONDER_ACTIVE_LONG_PRESS_IN || this._receiveSignal(I.LONG_PRESS_DETECTED, E);
    },
    _receiveSignal: function (E, t) {
      var R = this.state.touchable.responderID,
        _ = this.state.touchable.touchState,
        s = A[_] && A[_][E];
      if (R || E !== I.RESPONDER_RELEASE) {
        if (!s) throw new Error('Unrecognized signal `' + E + '` or state `' + _ + '` for Touchable responder `' + typeof this.state.touchable.responderID == 'number' ? this.state.touchable.responderID : "host component`");
        if (s === T.ERROR) throw new Error('Touchable cannot transition from `' + _ + '` to `' + E + '` for responder `' + typeof this.state.touchable.responderID == 'number' ? this.state.touchable.responderID : "<<host component>>`");
        _ !== s && (this._performSideEffectsForTransition(_, s, E, t), this.state.touchable.touchState = s);
      }
    },
    _cancelLongPressDelayTimeout: function () {
      this.longPressDelayTimeout && clearTimeout(this.longPressDelayTimeout), this.longPressDelayTimeout = null;
    },
    _isHighlight: function (E) {
      return E === T.RESPONDER_ACTIVE_PRESS_IN || E === T.RESPONDER_ACTIVE_LONG_PRESS_IN;
    },
    _savePressInLocation: function (E) {
      var t = u(E.nativeEvent),
        R = t && t.pageX,
        _ = t && t.pageY,
        s = t && t.locationX,
        o = t && t.locationY;
      this.pressInLocation = {
        pageX: R,
        pageY: _,
        locationX: s,
        locationY: o
      };
    },
    _getDistanceBetweenPoints: function (E, t, R, _) {
      var s = E - R,
        o = t - _;
      return Math.sqrt(s * s + o * o);
    },
    _performSideEffectsForTransition: function (E, t, R, _) {
      var s = this._isHighlight(E),
        o = this._isHighlight(t);
      (R === I.RESPONDER_TERMINATED || R === I.RESPONDER_RELEASE) && this._cancelLongPressDelayTimeout();
      var S = E === T.NOT_RESPONDER && t === T.RESPONDER_INACTIVE_PRESS_IN,
        n = !O[E] && O[t];
      if ((S || n) && this._remeasureMetricsOnActivation(), D[E] && R === I.LONG_PRESS_DETECTED && this.touchableHandleLongPress && this.touchableHandleLongPress(_), o && !s ? this._startHighlight(_) : !o && s && this._endHighlight(_), D[E] && R === I.RESPONDER_RELEASE) {
        var l = !!this.props.onLongPress,
          N = c[E] && (!l || !this.touchableLongPressCancelsPress());
        (!c[E] || N) && this.touchableHandlePress && (o || s || (this._startHighlight(_), this._endHighlight(_)), this.props.touchSoundDisabled || h.playTouchSound(), this.touchableHandlePress(_));
      }
      this.touchableDelayTimeout && clearTimeout(this.touchableDelayTimeout), this.touchableDelayTimeout = null;
    },
    _startHighlight: function (E) {
      this._savePressInLocation(E), this.touchableHandleActivePressIn && this.touchableHandleActivePressIn(E);
    },
    _endHighlight: function (E) {
      var t = this;
      this.touchableHandleActivePressOut && (this.touchableGetPressOutDelayMS && this.touchableGetPressOutDelayMS() ? this.pressOutDelayTimeout = setTimeout(function () {
        t.touchableHandleActivePressOut(E);
      }, this.touchableGetPressOutDelayMS()) : this.touchableHandleActivePressOut(E));
    },
    withoutDefaultFocusAndBlur: {}
  },
  C = (b.touchableHandleFocus, b.touchableHandleBlur, E(b, ["touchableHandleFocus", "touchableHandleBlur"]));
b.withoutDefaultFocusAndBlur = C;
var L = {
  Mixin: b,
  TOUCH_TARGET_DEBUG: !1,
  renderDebugView: function (E) {
    E.color, E.hitSlop;
    if (!L.TOUCH_TARGET_DEBUG) return null;
    throw Error('Touchable.TOUCH_TARGET_DEBUG should not be enabled in prod!');
  }
};
S.create({
  debug: {
    position: 'absolute',
    borderWidth: 1,
    borderStyle: 'dashed'
  }
});
m.exports = L;
}
