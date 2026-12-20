/*!
 * module 230
 * deps: [8,12,25,26,231,3,224,232,49,45,55]
 */
export default function __module_230__(g,r,i,a,m,e,d) {
'use strict';

var E = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var t = E(r(d[1])),
  n = E(r(d[2])),
  R = E(r(d[3])),
  _ = r(d[4]),
  o = E(r(d[5])),
  l = E(r(d[6])),
  u = r(d[7]),
  s = E(r(d[8])),
  S = E(r(d[9]));
!function (E, t) {
  if (!t && E && E.__esModule) return E;
  if (null === E || "object" != typeof E && "function" != typeof E) return {
    default: E
  };
  var n = T(t);
  if (n && n.has(E)) return n.get(E);
  var R = {},
    _ = Object.defineProperty && Object.getOwnPropertyDescriptor;
  for (var o in E) if ("default" !== o && Object.prototype.hasOwnProperty.call(E, o)) {
    var l = _ ? Object.getOwnPropertyDescriptor(E, o) : null;
    l && (l.get || l.set) ? Object.defineProperty(R, o, l) : R[o] = E[o];
  }
  R.default = E, n && n.set(E, R);
}(r(d[10]));
function T(E) {
  if ("function" != typeof WeakMap) return null;
  var t = new WeakMap(),
    n = new WeakMap();
  return (T = function (E) {
    return E ? n : t;
  })(E);
}
var P = Object.freeze({
    NOT_RESPONDER: {
      DELAY: 'ERROR',
      RESPONDER_GRANT: 'RESPONDER_INACTIVE_PRESS_IN',
      RESPONDER_RELEASE: 'ERROR',
      RESPONDER_TERMINATED: 'ERROR',
      ENTER_PRESS_RECT: 'ERROR',
      LEAVE_PRESS_RECT: 'ERROR',
      LONG_PRESS_DETECTED: 'ERROR'
    },
    RESPONDER_INACTIVE_PRESS_IN: {
      DELAY: 'RESPONDER_ACTIVE_PRESS_IN',
      RESPONDER_GRANT: 'ERROR',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'RESPONDER_INACTIVE_PRESS_IN',
      LEAVE_PRESS_RECT: 'RESPONDER_INACTIVE_PRESS_OUT',
      LONG_PRESS_DETECTED: 'ERROR'
    },
    RESPONDER_INACTIVE_PRESS_OUT: {
      DELAY: 'RESPONDER_ACTIVE_PRESS_OUT',
      RESPONDER_GRANT: 'ERROR',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'RESPONDER_INACTIVE_PRESS_IN',
      LEAVE_PRESS_RECT: 'RESPONDER_INACTIVE_PRESS_OUT',
      LONG_PRESS_DETECTED: 'ERROR'
    },
    RESPONDER_ACTIVE_PRESS_IN: {
      DELAY: 'ERROR',
      RESPONDER_GRANT: 'ERROR',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'RESPONDER_ACTIVE_PRESS_IN',
      LEAVE_PRESS_RECT: 'RESPONDER_ACTIVE_PRESS_OUT',
      LONG_PRESS_DETECTED: 'RESPONDER_ACTIVE_LONG_PRESS_IN'
    },
    RESPONDER_ACTIVE_PRESS_OUT: {
      DELAY: 'ERROR',
      RESPONDER_GRANT: 'ERROR',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'RESPONDER_ACTIVE_PRESS_IN',
      LEAVE_PRESS_RECT: 'RESPONDER_ACTIVE_PRESS_OUT',
      LONG_PRESS_DETECTED: 'ERROR'
    },
    RESPONDER_ACTIVE_LONG_PRESS_IN: {
      DELAY: 'ERROR',
      RESPONDER_GRANT: 'ERROR',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'RESPONDER_ACTIVE_LONG_PRESS_IN',
      LEAVE_PRESS_RECT: 'RESPONDER_ACTIVE_LONG_PRESS_OUT',
      LONG_PRESS_DETECTED: 'RESPONDER_ACTIVE_LONG_PRESS_IN'
    },
    RESPONDER_ACTIVE_LONG_PRESS_OUT: {
      DELAY: 'ERROR',
      RESPONDER_GRANT: 'ERROR',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'RESPONDER_ACTIVE_LONG_PRESS_IN',
      LEAVE_PRESS_RECT: 'RESPONDER_ACTIVE_LONG_PRESS_OUT',
      LONG_PRESS_DETECTED: 'ERROR'
    },
    ERROR: {
      DELAY: 'NOT_RESPONDER',
      RESPONDER_GRANT: 'RESPONDER_INACTIVE_PRESS_IN',
      RESPONDER_RELEASE: 'NOT_RESPONDER',
      RESPONDER_TERMINATED: 'NOT_RESPONDER',
      ENTER_PRESS_RECT: 'NOT_RESPONDER',
      LEAVE_PRESS_RECT: 'NOT_RESPONDER',
      LONG_PRESS_DETECTED: 'NOT_RESPONDER'
    }
  }),
  O = function (E) {
    return 'RESPONDER_ACTIVE_PRESS_IN' === E || 'RESPONDER_ACTIVE_LONG_PRESS_IN' === E;
  },
  c = function (E) {
    return 'RESPONDER_ACTIVE_PRESS_OUT' === E || 'RESPONDER_ACTIVE_PRESS_IN' === E;
  },
  N = function (E) {
    return 'RESPONDER_INACTIVE_PRESS_IN' === E || 'RESPONDER_ACTIVE_PRESS_IN' === E || 'RESPONDER_ACTIVE_LONG_PRESS_IN' === E;
  },
  D = function (E) {
    return 'RESPONDER_TERMINATED' === E || 'RESPONDER_RELEASE' === E;
  },
  h = 30,
  f = 20,
  v = 20,
  I = 20,
  A = function () {
    function E(t) {
      var R = this;
      (0, n.default)(this, E), this._eventHandlers = null, this._hoverInDelayTimeout = null, this._hoverOutDelayTimeout = null, this._isHovered = !1, this._longPressDelayTimeout = null, this._pressDelayTimeout = null, this._pressOutDelayTimeout = null, this._responderID = null, this._responderRegion = null, this._touchState = 'NOT_RESPONDER', this._measureCallback = function (E, t, n, _, o, l) {
        (E || t || n || _ || o || l) && (R._responderRegion = {
          bottom: l + _,
          left: o,
          right: o + n,
          top: l
        });
      }, this.configure(t);
    }
    return (0, R.default)(E, [{
      key: "configure",
      value: function (E) {
        this._config = E;
      }
    }, {
      key: "reset",
      value: function () {
        this._cancelHoverInDelayTimeout(), this._cancelHoverOutDelayTimeout(), this._cancelLongPressDelayTimeout(), this._cancelPressDelayTimeout(), this._cancelPressOutDelayTimeout();
      }
    }, {
      key: "getEventHandlers",
      value: function () {
        return null == this._eventHandlers && (this._eventHandlers = this._createEventHandlers()), this._eventHandlers;
      }
    }, {
      key: "_createEventHandlers",
      value: function () {
        var E = this,
          n = {
            onBlur: function (t) {
              var n = E._config.onBlur;
              null != n && n(t);
            },
            onFocus: function (t) {
              var n = E._config.onFocus;
              null != n && n(t);
            }
          },
          R = {
            onStartShouldSetResponder: function () {
              var t = E._config.disabled;
              if (null == t) {
                var n = E._config.onStartShouldSetResponder_DEPRECATED;
                return null == n || n();
              }
              return !t;
            },
            onResponderGrant: function (t) {
              t.persist(), E._cancelPressOutDelayTimeout(), E._responderID = t.currentTarget, E._touchState = 'NOT_RESPONDER', E._receiveSignal('RESPONDER_GRANT', t);
              var n = y(E._config.delayPressIn, 0, 130);
              n > 0 ? E._pressDelayTimeout = setTimeout(function () {
                E._receiveSignal('DELAY', t);
              }, n) : E._receiveSignal('DELAY', t);
              var R = y(E._config.delayLongPress, 10, 370);
              E._longPressDelayTimeout = setTimeout(function () {
                E._handleLongPress(t);
              }, R + n);
            },
            onResponderMove: function (t) {
              null != E._config.onPressMove && E._config.onPressMove(t);
              var n = E._responderRegion;
              if (null != n) {
                var R = p(t);
                if (null == R) return E._cancelLongPressDelayTimeout(), void E._receiveSignal('LEAVE_PRESS_RECT', t);
                if (null != E._touchActivatePosition) {
                  var _ = E._touchActivatePosition.pageX - R.pageX,
                    o = E._touchActivatePosition.pageY - R.pageY;
                  Math.hypot(_, o) > 10 && E._cancelLongPressDelayTimeout();
                }
                E._isTouchWithinResponderRegion(R, n) ? E._receiveSignal('ENTER_PRESS_RECT', t) : (E._cancelLongPressDelayTimeout(), E._receiveSignal('LEAVE_PRESS_RECT', t));
              }
            },
            onResponderRelease: function (t) {
              E._receiveSignal('RESPONDER_RELEASE', t);
            },
            onResponderTerminate: function (t) {
              E._receiveSignal('RESPONDER_TERMINATED', t);
            },
            onResponderTerminationRequest: function () {
              var t = E._config.cancelable;
              if (null == t) {
                var n = E._config.onResponderTerminationRequest_DEPRECATED;
                return null == n || n();
              }
              return t;
            },
            onClick: function (t) {
              var n = E._config.onPress;
              null != n && n(t);
            }
          },
          o = 'ios' === s.default.OS || 'android' === s.default.OS ? null : {
            onMouseEnter: function (t) {
              if ((0, _.isHoverEnabled)()) {
                E._isHovered = !0, E._cancelHoverOutDelayTimeout();
                var n = E._config.onHoverIn;
                if (null != n) {
                  var R = y(E._config.delayHoverIn);
                  R > 0 ? E._hoverInDelayTimeout = setTimeout(function () {
                    n(t);
                  }, R) : n(t);
                }
              }
            },
            onMouseLeave: function (t) {
              if (E._isHovered) {
                E._isHovered = !1, E._cancelHoverInDelayTimeout();
                var n = E._config.onHoverOut;
                if (null != n) {
                  var R = y(E._config.delayHoverOut);
                  R > 0 ? E._hoverInDelayTimeout = setTimeout(function () {
                    n(t);
                  }, R) : n(t);
                }
              }
            }
          };
        return (0, t.default)({}, n, R, o);
      }
    }, {
      key: "_receiveSignal",
      value: function (E, t) {
        var n,
          R = this._touchState,
          _ = null == (n = P[R]) ? void 0 : n[E];
        null == this._responderID && 'RESPONDER_RELEASE' === E || ((0, o.default)(null != _ && 'ERROR' !== _, 'Pressability: Invalid signal `%s` for state `%s` on responder: %s', E, R, 'number' == typeof this._responderID ? this._responderID : '<<host component>>'), R !== _ && (this._performTransitionSideEffects(R, _, E, t), this._touchState = _));
      }
    }, {
      key: "_performTransitionSideEffects",
      value: function (E, t, n, R) {
        D(n) && (this._touchActivatePosition = null, this._cancelLongPressDelayTimeout());
        var _ = 'NOT_RESPONDER' === E && 'RESPONDER_INACTIVE_PRESS_IN' === t,
          o = !c(E) && c(t);
        if ((_ || o) && this._measureResponderRegion(), N(E) && 'LONG_PRESS_DETECTED' === n) {
          var u = this._config.onLongPress;
          null != u && u(R);
        }
        var S = O(E),
          T = O(t);
        if (!S && T ? this._activate(R) : S && !T && this._deactivate(R), N(E) && 'RESPONDER_RELEASE' === n) {
          var P = this._config,
            h = P.onLongPress,
            f = P.onPress,
            v = P.android_disableSound;
          if (null != f) null != h && 'RESPONDER_ACTIVE_LONG_PRESS_IN' === E && this._shouldLongPressCancelPress() || (T || S || (this._activate(R), this._deactivate(R)), 'android' === s.default.OS && !0 !== v && l.default.playTouchSound(), f(R));
        }
        this._cancelPressDelayTimeout();
      }
    }, {
      key: "_activate",
      value: function (E) {
        var t = this._config.onPressIn,
          n = p(E);
        this._touchActivatePosition = {
          pageX: n.pageX,
          pageY: n.pageY
        }, this._touchActivateTime = Date.now(), null != t && t(E);
      }
    }, {
      key: "_deactivate",
      value: function (E) {
        var t = this._config.onPressOut;
        if (null != t) {
          var n,
            R = y(this._config.minPressDuration, 0, 130),
            _ = Date.now() - (null != (n = this._touchActivateTime) ? n : 0),
            o = Math.max(R - _, y(this._config.delayPressOut));
          o > 0 ? this._pressOutDelayTimeout = setTimeout(function () {
            t(E);
          }, o) : t(E);
        }
        this._touchActivateTime = null;
      }
    }, {
      key: "_measureResponderRegion",
      value: function () {
        null != this._responderID && ('number' == typeof this._responderID ? S.default.measure(this._responderID, this._measureCallback) : this._responderID.measure(this._measureCallback));
      }
    }, {
      key: "_isTouchWithinResponderRegion",
      value: function (E, t) {
        var n,
          R,
          _,
          o,
          l = (0, u.normalizeRect)(this._config.hitSlop),
          s = (0, u.normalizeRect)(this._config.pressRectOffset),
          S = t.bottom,
          T = t.left,
          P = t.right,
          O = t.top;
        return null != l && (null != l.bottom && (S += l.bottom), null != l.left && (T -= l.left), null != l.right && (P += l.right), null != l.top && (O -= l.top)), S += null != (n = null == s ? void 0 : s.bottom) ? n : h, T -= null != (R = null == s ? void 0 : s.left) ? R : f, P += null != (_ = null == s ? void 0 : s.right) ? _ : v, O -= null != (o = null == s ? void 0 : s.top) ? o : I, E.pageX > T && E.pageX < P && E.pageY > O && E.pageY < S;
      }
    }, {
      key: "_handleLongPress",
      value: function (E) {
        'RESPONDER_ACTIVE_PRESS_IN' !== this._touchState && 'RESPONDER_ACTIVE_LONG_PRESS_IN' !== this._touchState || this._receiveSignal('LONG_PRESS_DETECTED', E);
      }
    }, {
      key: "_shouldLongPressCancelPress",
      value: function () {
        return null == this._config.onLongPressShouldCancelPress_DEPRECATED || this._config.onLongPressShouldCancelPress_DEPRECATED();
      }
    }, {
      key: "_cancelHoverInDelayTimeout",
      value: function () {
        null != this._hoverInDelayTimeout && (clearTimeout(this._hoverInDelayTimeout), this._hoverInDelayTimeout = null);
      }
    }, {
      key: "_cancelHoverOutDelayTimeout",
      value: function () {
        null != this._hoverOutDelayTimeout && (clearTimeout(this._hoverOutDelayTimeout), this._hoverOutDelayTimeout = null);
      }
    }, {
      key: "_cancelLongPressDelayTimeout",
      value: function () {
        null != this._longPressDelayTimeout && (clearTimeout(this._longPressDelayTimeout), this._longPressDelayTimeout = null);
      }
    }, {
      key: "_cancelPressDelayTimeout",
      value: function () {
        null != this._pressDelayTimeout && (clearTimeout(this._pressDelayTimeout), this._pressDelayTimeout = null);
      }
    }, {
      key: "_cancelPressOutDelayTimeout",
      value: function () {
        null != this._pressOutDelayTimeout && (clearTimeout(this._pressOutDelayTimeout), this._pressOutDelayTimeout = null);
      }
    }]), E;
  }();
function y(E) {
  var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
  return Math.max(t, null != E ? E : n);
}
e.default = A;
var p = function (E) {
  var t = E.nativeEvent,
    n = t.changedTouches,
    R = t.touches;
  return null != R && R.length > 0 ? R[0] : null != n && n.length > 0 ? n[0] : E.nativeEvent;
};
}
