/*!
 * module 87
 * deps: [12,88,180,55,203]
 */
export default function __module_87__(e,t,n,r,i,l,a) {
"use strict";

var o = t(a[0]);
t(a[1]);
var u = t(a[2]),
  s = t(a[3]),
  c = t(a[4]);
function f(e) {
  do {
    e = e.return;
  } while (e && 5 !== e.tag);
  return e || null;
}
function d(e, t, n) {
  for (var r = []; e;) r.push(e), e = f(e);
  for (e = r.length; 0 < e--;) t(r[e], "captured", n);
  for (e = 0; e < r.length; e++) t(r[e], "bubbled", n);
}
function p(e, t, n, r, i, l, a, o, u) {
  var s = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, s);
  } catch (e) {
    this.onError(e);
  }
}
var h = !1,
  m = null,
  g = !1,
  v = null,
  y = {
    onError: function (e) {
      h = !0, m = e;
    }
  };
function b(e, t, n, r, i, l, a, o, u) {
  h = !1, m = null, p.apply(y, arguments);
}
function T(e, t, n, r, i, l, a, o, u) {
  if (b.apply(this, arguments), h) {
    if (!h) throw Error("clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.");
    var s = m;
    h = !1, m = null, g || (g = !0, v = s);
  }
}
var x = null,
  E = null,
  S = null;
function w(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = S(n), T(r, t, void 0, e), e.currentTarget = null;
}
function k(e) {
  var t = e._dispatchListeners,
    n = e._dispatchInstances;
  if (Array.isArray(t)) throw Error("executeDirectDispatch(...): Invalid `event`.");
  return e.currentTarget = t ? S(n) : null, t = t ? t(e) : null, e.currentTarget = null, e._dispatchListeners = null, e._dispatchInstances = null, t;
}
function P(e, t) {
  var n = e.stateNode;
  if (!n) return null;
  var r = x(n);
  if (!r) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (r = !("button" === (e = e.type) || "input" === e || "select" === e || "textarea" === e)), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && "function" != typeof n) throw Error("Expected `" + t + "` listener to be a function, instead got a value of `" + typeof n + "` type.");
  return n;
}
function R(e, t) {
  if (null == t) throw Error("accumulateInto(...): Accumulated items must not be null or undefined.");
  return null == e ? t : Array.isArray(e) ? Array.isArray(t) ? (e.push.apply(e, t), e) : (e.push(t), e) : Array.isArray(t) ? [e].concat(t) : [e, t];
}
function _(e, t, n) {
  Array.isArray(e) ? e.forEach(t, n) : e && t.call(n, e);
}
function C(e, t, n) {
  (t = P(e, n.dispatchConfig.phasedRegistrationNames[t])) && (n._dispatchListeners = R(n._dispatchListeners, t), n._dispatchInstances = R(n._dispatchInstances, e));
}
function N(e) {
  e && e.dispatchConfig.phasedRegistrationNames && d(e._targetInst, C, e);
}
function z(e) {
  if (e && e.dispatchConfig.phasedRegistrationNames) {
    var t = e._targetInst;
    d(t = t ? f(t) : null, C, e);
  }
}
function I(e) {
  if (e && e.dispatchConfig.registrationName) {
    var t = e._targetInst;
    if (t && e && e.dispatchConfig.registrationName) {
      var n = P(t, e.dispatchConfig.registrationName);
      n && (e._dispatchListeners = R(e._dispatchListeners, n), e._dispatchInstances = R(e._dispatchInstances, t));
    }
  }
}
function M() {
  return !0;
}
function A() {
  return !1;
}
function U(e, t, n, r) {
  for (var i in this.dispatchConfig = e, this._targetInst = t, this.nativeEvent = n, e = this.constructor.Interface) e.hasOwnProperty(i) && ((t = e[i]) ? this[i] = t(n) : "target" === i ? this.target = r : this[i] = n[i]);
  return this.isDefaultPrevented = (null != n.defaultPrevented ? n.defaultPrevented : !1 === n.returnValue) ? M : A, this.isPropagationStopped = A, this;
}
function D(e, t, n, r) {
  if (this.eventPool.length) {
    var i = this.eventPool.pop();
    return this.call(i, e, t, n, r), i;
  }
  return new this(e, t, n, r);
}
function F(e) {
  if (!(e instanceof this)) throw Error("Trying to release an event instance into a pool of a different type.");
  e.destructor(), 10 > this.eventPool.length && this.eventPool.push(e);
}
function Q(e) {
  e.eventPool = [], e.getPooled = D, e.release = F;
}
o(U.prototype, {
  preventDefault: function () {
    this.defaultPrevented = !0;
    var e = this.nativeEvent;
    e && (e.preventDefault ? e.preventDefault() : "unknown" != typeof e.returnValue && (e.returnValue = !1), this.isDefaultPrevented = M);
  },
  stopPropagation: function () {
    var e = this.nativeEvent;
    e && (e.stopPropagation ? e.stopPropagation() : "unknown" != typeof e.cancelBubble && (e.cancelBubble = !0), this.isPropagationStopped = M);
  },
  persist: function () {
    this.isPersistent = M;
  },
  isPersistent: A,
  destructor: function () {
    var e,
      t = this.constructor.Interface;
    for (e in t) this[e] = null;
    this.nativeEvent = this._targetInst = this.dispatchConfig = null, this.isPropagationStopped = this.isDefaultPrevented = A, this._dispatchInstances = this._dispatchListeners = null;
  }
}), U.Interface = {
  type: null,
  target: null,
  currentTarget: function () {
    return null;
  },
  eventPhase: null,
  bubbles: null,
  cancelable: null,
  timeStamp: function (e) {
    return e.timeStamp || Date.now();
  },
  defaultPrevented: null,
  isTrusted: null
}, U.extend = function (e) {
  function t() {}
  function n() {
    return r.apply(this, arguments);
  }
  var r = this;
  t.prototype = r.prototype;
  var i = new t();
  return o(i, n.prototype), n.prototype = i, n.prototype.constructor = n, n.Interface = o({}, r.Interface, e), n.extend = r.extend, Q(n), n;
}, Q(U);
var O = U.extend({
  touchHistory: function () {
    return null;
  }
});
function j(e) {
  return "topTouchStart" === e;
}
function H(e) {
  return "topTouchMove" === e;
}
var W = ["topTouchStart"],
  L = ["topTouchMove"],
  B = ["topTouchCancel", "topTouchEnd"],
  V = [],
  Y = {
    touchBank: V,
    numberActiveTouches: 0,
    indexOfSingleActiveTouch: -1,
    mostRecentTimeStamp: 0
  };
function q(e) {
  return e.timeStamp || e.timestamp;
}
function X(e) {
  if (null == (e = e.identifier)) throw Error("Touch object is missing identifier.");
  return e;
}
function $(e) {
  var t = X(e),
    n = V[t];
  n ? (n.touchActive = !0, n.startPageX = e.pageX, n.startPageY = e.pageY, n.startTimeStamp = q(e), n.currentPageX = e.pageX, n.currentPageY = e.pageY, n.currentTimeStamp = q(e), n.previousPageX = e.pageX, n.previousPageY = e.pageY, n.previousTimeStamp = q(e)) : (n = {
    touchActive: !0,
    startPageX: e.pageX,
    startPageY: e.pageY,
    startTimeStamp: q(e),
    currentPageX: e.pageX,
    currentPageY: e.pageY,
    currentTimeStamp: q(e),
    previousPageX: e.pageX,
    previousPageY: e.pageY,
    previousTimeStamp: q(e)
  }, V[t] = n), Y.mostRecentTimeStamp = q(e);
}
function K(e) {
  var t = V[X(e)];
  t && (t.touchActive = !0, t.previousPageX = t.currentPageX, t.previousPageY = t.currentPageY, t.previousTimeStamp = t.currentTimeStamp, t.currentPageX = e.pageX, t.currentPageY = e.pageY, t.currentTimeStamp = q(e), Y.mostRecentTimeStamp = q(e));
}
function G(e) {
  var t = V[X(e)];
  t && (t.touchActive = !1, t.previousPageX = t.currentPageX, t.previousPageY = t.currentPageY, t.previousTimeStamp = t.currentTimeStamp, t.currentPageX = e.pageX, t.currentPageY = e.pageY, t.currentTimeStamp = q(e), Y.mostRecentTimeStamp = q(e));
}
var J = {
  recordTouchTrack: function (e, t) {
    if (H(e)) t.changedTouches.forEach(K);else if (j(e)) t.changedTouches.forEach($), Y.numberActiveTouches = t.touches.length, 1 === Y.numberActiveTouches && (Y.indexOfSingleActiveTouch = t.touches[0].identifier);else if (("topTouchEnd" === e || "topTouchCancel" === e) && (t.changedTouches.forEach(G), Y.numberActiveTouches = t.touches.length, 1 === Y.numberActiveTouches)) for (e = 0; e < V.length; e++) if (null != (t = V[e]) && t.touchActive) {
      Y.indexOfSingleActiveTouch = e;
      break;
    }
  },
  touchHistory: Y
};
function Z(e, t) {
  if (null == t) throw Error("accumulate(...): Accumulated items must not be null or undefined.");
  return null == e ? t : Array.isArray(e) ? e.concat(t) : Array.isArray(t) ? [e].concat(t) : [e, t];
}
var ee = null,
  te = 0;
function ne(e, t) {
  var n = ee;
  ee = e, null !== ie.GlobalResponderHandler && ie.GlobalResponderHandler.onChange(n, e, t);
}
var re = {
    startShouldSetResponder: {
      phasedRegistrationNames: {
        bubbled: "onStartShouldSetResponder",
        captured: "onStartShouldSetResponderCapture"
      },
      dependencies: W
    },
    scrollShouldSetResponder: {
      phasedRegistrationNames: {
        bubbled: "onScrollShouldSetResponder",
        captured: "onScrollShouldSetResponderCapture"
      },
      dependencies: ["topScroll"]
    },
    selectionChangeShouldSetResponder: {
      phasedRegistrationNames: {
        bubbled: "onSelectionChangeShouldSetResponder",
        captured: "onSelectionChangeShouldSetResponderCapture"
      },
      dependencies: ["topSelectionChange"]
    },
    moveShouldSetResponder: {
      phasedRegistrationNames: {
        bubbled: "onMoveShouldSetResponder",
        captured: "onMoveShouldSetResponderCapture"
      },
      dependencies: L
    },
    responderStart: {
      registrationName: "onResponderStart",
      dependencies: W
    },
    responderMove: {
      registrationName: "onResponderMove",
      dependencies: L
    },
    responderEnd: {
      registrationName: "onResponderEnd",
      dependencies: B
    },
    responderRelease: {
      registrationName: "onResponderRelease",
      dependencies: B
    },
    responderTerminationRequest: {
      registrationName: "onResponderTerminationRequest",
      dependencies: []
    },
    responderGrant: {
      registrationName: "onResponderGrant",
      dependencies: []
    },
    responderReject: {
      registrationName: "onResponderReject",
      dependencies: []
    },
    responderTerminate: {
      registrationName: "onResponderTerminate",
      dependencies: []
    }
  },
  ie = {
    _getResponder: function () {
      return ee;
    },
    eventTypes: re,
    extractEvents: function (e, t, n, r) {
      if (j(e)) te += 1;else if ("topTouchEnd" === e || "topTouchCancel" === e) {
        if (!(0 <= te)) return null;
        --te;
      }
      if (J.recordTouchTrack(e, n), t && ("topScroll" === e && !n.responderIgnoreScroll || 0 < te && "topSelectionChange" === e || j(e) || H(e))) {
        var i = j(e) ? re.startShouldSetResponder : H(e) ? re.moveShouldSetResponder : "topSelectionChange" === e ? re.selectionChangeShouldSetResponder : re.scrollShouldSetResponder;
        if (ee) e: {
          for (var l = ee, a = 0, o = l; o; o = f(o)) a++;
          o = 0;
          for (var u = t; u; u = f(u)) o++;
          for (; 0 < a - o;) l = f(l), a--;
          for (; 0 < o - a;) t = f(t), o--;
          for (; a--;) {
            if (l === t || l === t.alternate) break e;
            l = f(l), t = f(t);
          }
          l = null;
        } else l = t;
        t = l === ee, (l = O.getPooled(i, l, n, r)).touchHistory = J.touchHistory, _(l, t ? z : N);
        e: {
          if (i = l._dispatchListeners, t = l._dispatchInstances, Array.isArray(i)) {
            for (a = 0; a < i.length && !l.isPropagationStopped(); a++) if (i[a](l, t[a])) {
              i = t[a];
              break e;
            }
          } else if (i && i(l, t)) {
            i = t;
            break e;
          }
          i = null;
        }
        if (l._dispatchInstances = null, l._dispatchListeners = null, l.isPersistent() || l.constructor.release(l), i && i !== ee) {
          if ((l = O.getPooled(re.responderGrant, i, n, r)).touchHistory = J.touchHistory, _(l, I), t = !0 === k(l), ee) {
            if ((a = O.getPooled(re.responderTerminationRequest, ee, n, r)).touchHistory = J.touchHistory, _(a, I), o = !a._dispatchListeners || k(a), a.isPersistent() || a.constructor.release(a), o) {
              (a = O.getPooled(re.responderTerminate, ee, n, r)).touchHistory = J.touchHistory, _(a, I);
              var s = Z(s, [l, a]);
              ne(i, t);
            } else (i = O.getPooled(re.responderReject, i, n, r)).touchHistory = J.touchHistory, _(i, I), s = Z(s, i);
          } else s = Z(s, l), ne(i, t);
        } else s = null;
      } else s = null;
      if (i = ee && j(e), l = ee && H(e), t = ee && ("topTouchEnd" === e || "topTouchCancel" === e), (i = i ? re.responderStart : l ? re.responderMove : t ? re.responderEnd : null) && ((i = O.getPooled(i, ee, n, r)).touchHistory = J.touchHistory, _(i, I), s = Z(s, i)), i = ee && "topTouchCancel" === e, e = ee && !i && ("topTouchEnd" === e || "topTouchCancel" === e)) e: {
        if ((e = n.touches) && 0 !== e.length) for (l = 0; l < e.length; l++) if (null !== (t = e[l].target) && void 0 !== t && 0 !== t) {
          a = E(t);
          t: {
            for (t = ee; a;) {
              if (t === a || t === a.alternate) {
                t = !0;
                break t;
              }
              a = f(a);
            }
            t = !1;
          }
          if (t) {
            e = !1;
            break e;
          }
        }
        e = !0;
      }
      return (e = i ? re.responderTerminate : e ? re.responderRelease : null) && ((n = O.getPooled(e, ee, n, r)).touchHistory = J.touchHistory, _(n, I), s = Z(s, n), ne(null)), s;
    },
    GlobalResponderHandler: null,
    injection: {
      injectGlobalResponderHandler: function (e) {
        ie.GlobalResponderHandler = e;
      }
    }
  },
  le = null,
  ae = {};
function oe() {
  if (le) for (var e in ae) {
    var t = ae[e],
      n = le.indexOf(e);
    if (!(-1 < n)) throw Error("EventPluginRegistry: Cannot inject event plugins that do not exist in the plugin ordering, `" + e + "`.");
    if (!se[n]) {
      if (!t.extractEvents) throw Error("EventPluginRegistry: Event plugins must implement an `extractEvents` method, but `" + e + "` does not.");
      for (var r in se[n] = t, n = t.eventTypes) {
        var i = void 0,
          l = n[r],
          a = t,
          o = r;
        if (ce.hasOwnProperty(o)) throw Error("EventPluginRegistry: More than one plugin attempted to publish the same event name, `" + o + "`.");
        ce[o] = l;
        var u = l.phasedRegistrationNames;
        if (u) {
          for (i in u) u.hasOwnProperty(i) && ue(u[i], a);
          i = !0;
        } else l.registrationName ? (ue(l.registrationName, a), i = !0) : i = !1;
        if (!i) throw Error("EventPluginRegistry: Failed to publish event `" + r + "` for plugin `" + e + "`.");
      }
    }
  }
}
function ue(e, t) {
  if (fe[e]) throw Error("EventPluginRegistry: More than one plugin attempted to publish the same registration name, `" + e + "`.");
  fe[e] = t;
}
var se = [],
  ce = {},
  fe = {},
  de = u.ReactNativeViewConfigRegistry.customBubblingEventTypes,
  pe = u.ReactNativeViewConfigRegistry.customDirectEventTypes;
if (le) throw Error("EventPluginRegistry: Cannot inject event plugin ordering more than once. You are likely trying to load more than one copy of React.");
le = Array.prototype.slice.call(["ResponderEventPlugin", "ReactNativeBridgeEventPlugin"]), oe();
var he,
  me = {
    ResponderEventPlugin: ie,
    ReactNativeBridgeEventPlugin: {
      eventTypes: {},
      extractEvents: function (e, t, n, r) {
        if (null == t) return null;
        var i = de[e],
          l = pe[e];
        if (!i && !l) throw Error('Unsupported top level event type "' + e + '" dispatched');
        if (e = U.getPooled(i || l, t, n, r), i) _(e, N);else {
          if (!l) return null;
          _(e, I);
        }
        return e;
      }
    }
  },
  ge = !1;
for (he in me) if (me.hasOwnProperty(he)) {
  var ve = me[he];
  if (!ae.hasOwnProperty(he) || ae[he] !== ve) {
    if (ae[he]) throw Error("EventPluginRegistry: Cannot inject two different event plugins using the same name, `" + he + "`.");
    ae[he] = ve, ge = !0;
  }
}
ge && oe();
var ye = new Map(),
  be = new Map();
function Te(e) {
  return ye.get(e) || null;
}
function xe(e, t) {
  return e(t);
}
var Ee = !1;
function Se(e, t) {
  if (Ee) return e(t);
  Ee = !0;
  try {
    return xe(e, t);
  } finally {
    Ee = !1;
  }
}
var we = null;
function ke(e) {
  if (e) {
    var t = e._dispatchListeners,
      n = e._dispatchInstances;
    if (Array.isArray(t)) for (var r = 0; r < t.length && !e.isPropagationStopped(); r++) w(e, t[r], n[r]);else t && w(e, t, n);
    e._dispatchListeners = null, e._dispatchInstances = null, e.isPersistent() || e.constructor.release(e);
  }
}
var Pe = {};
function Re(e, t, n) {
  var r = n || Pe,
    i = Te(e),
    l = null;
  null != i && (l = i.stateNode), Se(function () {
    for (var e = l, n = null, a = 0; a < se.length; a++) {
      var o = se[a];
      o && (o = o.extractEvents(t, i, r, e, 1)) && (n = R(n, o));
    }
    if (null !== (e = n) && (we = R(we, e)), e = we, we = null, e) {
      if (_(e, ke), we) throw Error("processEventQueue(): Additional events were enqueued while processing an event queue. Support for this has not yet been implemented.");
      if (g) throw e = v, g = !1, v = null, e;
    }
  });
}
u.RCTEventEmitter.register({
  receiveEvent: function (e, t, n) {
    Re(e, t, n);
  },
  receiveTouches: function (e, t, n) {
    if ("topTouchEnd" === e || "topTouchCancel" === e) {
      for (var r = [], i = 0; i < n.length; i++) {
        var l = n[i];
        r.push(t[l]), t[l] = null;
      }
      for (i = n = 0; i < t.length; i++) null !== (l = t[i]) && (t[n++] = l);
      t.length = n;
    } else for (r = [], i = 0; i < n.length; i++) r.push(t[n[i]]);
    for (n = 0; n < r.length; n++) {
      (i = r[n]).changedTouches = r, i.touches = t, l = null;
      var a = i.target;
      null === a || void 0 === a || 1 > a || (l = a), Re(l, e, i);
    }
  }
}), x = function (e) {
  return be.get(e._nativeTag) || null;
}, E = Te, S = function (e) {
  var t = (e = e.stateNode)._nativeTag;
  if (void 0 === t && (t = (e = e.canonical)._nativeTag), !t) throw Error("All native instances should have a tag.");
  return e;
}, ie.injection.injectGlobalResponderHandler({
  onChange: function (e, t, n) {
    null !== t ? u.UIManager.setJSResponder(t.stateNode._nativeTag, n) : u.UIManager.clearJSResponder();
  }
});
var _e = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
_e.hasOwnProperty("ReactCurrentDispatcher") || (_e.ReactCurrentDispatcher = {
  current: null
}), _e.hasOwnProperty("ReactCurrentBatchConfig") || (_e.ReactCurrentBatchConfig = {
  suspense: null
});
var Ce = "function" == typeof Symbol && Symbol.for,
  Ne = Ce ? Symbol.for("react.element") : 60103,
  ze = Ce ? Symbol.for("react.portal") : 60106,
  Ie = Ce ? Symbol.for("react.fragment") : 60107,
  Me = Ce ? Symbol.for("react.strict_mode") : 60108,
  Ae = Ce ? Symbol.for("react.profiler") : 60114,
  Ue = Ce ? Symbol.for("react.provider") : 60109,
  De = Ce ? Symbol.for("react.context") : 60110,
  Fe = Ce ? Symbol.for("react.concurrent_mode") : 60111,
  Qe = Ce ? Symbol.for("react.forward_ref") : 60112,
  Oe = Ce ? Symbol.for("react.suspense") : 60113,
  je = Ce ? Symbol.for("react.suspense_list") : 60120,
  He = Ce ? Symbol.for("react.memo") : 60115,
  We = Ce ? Symbol.for("react.lazy") : 60116,
  Le = Ce ? Symbol.for("react.block") : 60121,
  Be = "function" == typeof Symbol && Symbol.iterator;
function Ve(e) {
  return null === e || "object" != typeof e ? null : "function" == typeof (e = Be && e[Be] || e["@@iterator"]) ? e : null;
}
function Ye(e) {
  if (-1 === e._status) {
    var t = e._result;
    t || (t = e._ctor), t = t(), e._status = 0, e._result = t, t.then(function (t) {
      0 === e._status && (t = t.default, e._status = 1, e._result = t);
    }, function (t) {
      0 === e._status && (e._status = 2, e._result = t);
    });
  }
}
function qe(e) {
  if (null == e) return null;
  if ("function" == typeof e) return e.displayName || e.name || null;
  if ("string" == typeof e) return e;
  switch (e) {
    case Ie:
      return "Fragment";
    case ze:
      return "Portal";
    case Ae:
      return "Profiler";
    case Me:
      return "StrictMode";
    case Oe:
      return "Suspense";
    case je:
      return "SuspenseList";
  }
  if ("object" == typeof e) switch (e.$$typeof) {
    case De:
      return (e.displayName || "Context") + ".Consumer";
    case Ue:
      return (e._context.displayName || "Context") + ".Provider";
    case Qe:
      var t = e.render;
      return t = t.displayName || t.name || "", e.displayName || ("" !== t ? "ForwardRef(" + t + ")" : "ForwardRef");
    case He:
      return qe(e.type);
    case Le:
      return qe(e.render);
    case We:
      if (e = 1 === e._status ? e._result : null) return qe(e);
  }
  return null;
}
function Xe(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return;) t = t.return;else {
    e = t;
    do {
      0 != (1026 & (t = e).effectTag) && (n = t.return), e = t.return;
    } while (e);
  }
  return 3 === t.tag ? n : null;
}
function $e(e) {
  if (Xe(e) !== e) throw Error("Unable to find node on an unmounted component.");
}
function Ke(e) {
  var t = e.alternate;
  if (!t) {
    if (null === (t = Xe(e))) throw Error("Unable to find node on an unmounted component.");
    return t !== e ? null : e;
  }
  for (var n = e, r = t;;) {
    var i = n.return;
    if (null === i) break;
    var l = i.alternate;
    if (null === l) {
      if (null !== (r = i.return)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === l.child) {
      for (l = i.child; l;) {
        if (l === n) return $e(i), e;
        if (l === r) return $e(i), t;
        l = l.sibling;
      }
      throw Error("Unable to find node on an unmounted component.");
    }
    if (n.return !== r.return) n = i, r = l;else {
      for (var a = !1, o = i.child; o;) {
        if (o === n) {
          a = !0, n = i, r = l;
          break;
        }
        if (o === r) {
          a = !0, r = i, n = l;
          break;
        }
        o = o.sibling;
      }
      if (!a) {
        for (o = l.child; o;) {
          if (o === n) {
            a = !0, n = l, r = i;
            break;
          }
          if (o === r) {
            a = !0, r = l, n = i;
            break;
          }
          o = o.sibling;
        }
        if (!a) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
      }
    }
    if (n.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
  }
  if (3 !== n.tag) throw Error("Unable to find node on an unmounted component.");
  return n.stateNode.current === n ? e : t;
}
function Ge(e) {
  if (!(e = Ke(e))) return null;
  for (var t = e;;) {
    if (5 === t.tag || 6 === t.tag) return t;
    if (t.child) t.child.return = t, t = t.child;else {
      if (t === e) break;
      for (; !t.sibling;) {
        if (!t.return || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return null;
}
var Je = {},
  Ze = null,
  et = 0,
  tt = {
    unsafelyIgnoreFunctions: !0
  };
function nt(e, t) {
  return "object" != typeof t || null === t || u.deepDiffer(e, t, tt);
}
function rt(e, t, n) {
  if (Array.isArray(t)) for (var r = t.length; r-- && 0 < et;) rt(e, t[r], n);else if (t && 0 < et) for (r in Ze) if (Ze[r]) {
    var i = t[r];
    if (void 0 !== i) {
      var l = n[r];
      l && ("function" == typeof i && (i = !0), void 0 === i && (i = null), "object" != typeof l ? e[r] = i : "function" != typeof l.diff && "function" != typeof l.process || (i = "function" == typeof l.process ? l.process(i) : i, e[r] = i), Ze[r] = !1, et--);
    }
  }
}
function it(e, t, n, r) {
  if (!e && t === n) return e;
  if (!t || !n) return n ? lt(e, n, r) : t ? at(e, t, r) : e;
  if (!Array.isArray(t) && !Array.isArray(n)) return ot(e, t, n, r);
  if (Array.isArray(t) && Array.isArray(n)) {
    var i,
      l = t.length < n.length ? t.length : n.length;
    for (i = 0; i < l; i++) e = it(e, t[i], n[i], r);
    for (; i < t.length; i++) e = at(e, t[i], r);
    for (; i < n.length; i++) e = lt(e, n[i], r);
    return e;
  }
  return Array.isArray(t) ? ot(e, u.flattenStyle(t), n, r) : ot(e, t, u.flattenStyle(n), r);
}
function lt(e, t, n) {
  if (!t) return e;
  if (!Array.isArray(t)) return ot(e, Je, t, n);
  for (var r = 0; r < t.length; r++) e = lt(e, t[r], n);
  return e;
}
function at(e, t, n) {
  if (!t) return e;
  if (!Array.isArray(t)) return ot(e, t, Je, n);
  for (var r = 0; r < t.length; r++) e = at(e, t[r], n);
  return e;
}
function ot(e, t, n, r) {
  var i, l;
  for (l in n) if (i = r[l]) {
    var a = t[l],
      o = n[l];
    "function" == typeof o && (o = !0, "function" == typeof a && (a = !0)), void 0 === o && (o = null, void 0 === a && (a = null)), Ze && (Ze[l] = !1), e && void 0 !== e[l] ? "object" != typeof i ? e[l] = o : "function" != typeof i.diff && "function" != typeof i.process || (i = "function" == typeof i.process ? i.process(o) : o, e[l] = i) : a !== o && ("object" != typeof i ? nt(a, o) && ((e || (e = {}))[l] = o) : "function" == typeof i.diff || "function" == typeof i.process ? (void 0 === a || ("function" == typeof i.diff ? i.diff(a, o) : nt(a, o))) && (i = "function" == typeof i.process ? i.process(o) : o, (e || (e = {}))[l] = i) : (Ze = null, et = 0, e = it(e, a, o, i), 0 < et && e && (rt(e, o, i), Ze = null)));
  }
  for (var u in t) void 0 === n[u] && (!(i = r[u]) || e && void 0 !== e[u] || void 0 !== (a = t[u]) && ("object" != typeof i || "function" == typeof i.diff || "function" == typeof i.process ? ((e || (e = {}))[u] = null, Ze || (Ze = {}), Ze[u] || (Ze[u] = !0, et++)) : e = at(e, a, i)));
  return e;
}
function ut(e, t) {
  return function () {
    if (t && ("boolean" != typeof e.__isMounted || e.__isMounted)) return t.apply(e, arguments);
  };
}
var st = function () {
  function e(e, t) {
    this._nativeTag = e, this._children = [], this.viewConfig = t;
  }
  var t = e.prototype;
  return t.blur = function () {
    u.TextInputState.blurTextInput(this);
  }, t.focus = function () {
    u.TextInputState.focusTextInput(this);
  }, t.measure = function (e) {
    u.UIManager.measure(this._nativeTag, ut(this, e));
  }, t.measureInWindow = function (e) {
    u.UIManager.measureInWindow(this._nativeTag, ut(this, e));
  }, t.measureLayout = function (e, t, n) {
    if ("number" == typeof e) var r = e;else e._nativeTag && (r = e._nativeTag);
    null != r && u.UIManager.measureLayout(this._nativeTag, r, ut(this, n), ut(this, t));
  }, t.setNativeProps = function (e) {
    null != (e = ot(null, Je, e, this.viewConfig.validAttributes)) && u.UIManager.updateView(this._nativeTag, this.viewConfig.uiViewClassName, e);
  }, e;
}();
function ct() {
  throw Error("The current renderer does not support hydration. This error is likely caused by a bug in React. Please file an issue.");
}
var ft = u.ReactNativeViewConfigRegistry.get,
  dt = {},
  pt = 3;
function ht() {
  var e = pt;
  return 1 == e % 10 && (e += 2), pt = e + 2, e;
}
function mt(e) {
  if ("number" == typeof e) ye.delete(e), be.delete(e);else {
    var t = e._nativeTag;
    ye.delete(t), be.delete(t), e._children.forEach(mt);
  }
}
function gt(e) {
  if (0 === e._children.length) return !1;
  var t = e._children.map(function (e) {
    return "number" == typeof e ? e : e._nativeTag;
  });
  return u.UIManager.setChildren(e._nativeTag, t), !1;
}
var vt = setTimeout,
  yt = clearTimeout,
  bt = [],
  Tt = -1;
function xt(e) {
  0 > Tt || (e.current = bt[Tt], bt[Tt] = null, Tt--);
}
function Et(e, t) {
  bt[++Tt] = e.current, e.current = t;
}
var St = {},
  wt = {
    current: St
  },
  kt = {
    current: !1
  },
  Pt = St;
function Rt(e, t) {
  var n = e.type.contextTypes;
  if (!n) return St;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i,
    l = {};
  for (i in n) l[i] = t[i];
  return r && ((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function _t(e) {
  return null !== (e = e.childContextTypes) && void 0 !== e;
}
function Ct() {
  xt(kt), xt(wt);
}
function Nt(e, t, n) {
  if (wt.current !== St) throw Error("Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue.");
  Et(wt, t), Et(kt, n);
}
function zt(e, t, n) {
  var r = e.stateNode;
  if (e = t.childContextTypes, "function" != typeof r.getChildContext) return n;
  for (var i in r = r.getChildContext()) if (!(i in e)) throw Error((qe(t) || "Unknown") + '.getChildContext(): key "' + i + '" is not defined in childContextTypes.');
  return o({}, n, {}, r);
}
function It(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || St, Pt = wt.current, Et(wt, e), Et(kt, kt.current), !0;
}
function Mt(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error("Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue.");
  n ? (e = zt(e, t, Pt), r.__reactInternalMemoizedMergedChildContext = e, xt(kt), xt(wt), Et(wt, e)) : xt(kt), Et(kt, n);
}
var At = c.unstable_runWithPriority,
  Ut = c.unstable_scheduleCallback,
  Dt = c.unstable_cancelCallback,
  Ft = c.unstable_requestPaint,
  Qt = c.unstable_now,
  Ot = c.unstable_getCurrentPriorityLevel,
  jt = c.unstable_ImmediatePriority,
  Ht = c.unstable_UserBlockingPriority,
  Wt = c.unstable_NormalPriority,
  Lt = c.unstable_LowPriority,
  Bt = c.unstable_IdlePriority,
  Vt = {},
  Yt = c.unstable_shouldYield,
  qt = void 0 !== Ft ? Ft : function () {},
  Xt = null,
  $t = null,
  Kt = !1,
  Gt = Qt(),
  Jt = 1e4 > Gt ? Qt : function () {
    return Qt() - Gt;
  };
function Zt() {
  switch (Ot()) {
    case jt:
      return 99;
    case Ht:
      return 98;
    case Wt:
      return 97;
    case Lt:
      return 96;
    case Bt:
      return 95;
    default:
      throw Error("Unknown priority level.");
  }
}
function en(e) {
  switch (e) {
    case 99:
      return jt;
    case 98:
      return Ht;
    case 97:
      return Wt;
    case 96:
      return Lt;
    case 95:
      return Bt;
    default:
      throw Error("Unknown priority level.");
  }
}
function tn(e, t) {
  return e = en(e), At(e, t);
}
function nn(e, t, n) {
  return e = en(e), Ut(e, t, n);
}
function rn(e) {
  return null === Xt ? (Xt = [e], $t = Ut(jt, an)) : Xt.push(e), Vt;
}
function ln() {
  if (null !== $t) {
    var e = $t;
    $t = null, Dt(e);
  }
  an();
}
function an() {
  if (!Kt && null !== Xt) {
    Kt = !0;
    var e = 0;
    try {
      var t = Xt;
      tn(99, function () {
        for (; e < t.length; e++) {
          var n = t[e];
          do {
            n = n(!0);
          } while (null !== n);
        }
      }), Xt = null;
    } catch (t) {
      throw null !== Xt && (Xt = Xt.slice(e + 1)), Ut(jt, ln), t;
    } finally {
      Kt = !1;
    }
  }
}
var on = "function" == typeof Object.is ? Object.is : function (e, t) {
    return e === t && (0 !== e || 1 / e == 1 / t) || e != e && t != t;
  },
  un = Object.prototype.hasOwnProperty;
function sn(e, t) {
  if (on(e, t)) return !0;
  if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) if (!un.call(t, n[r]) || !on(e[n[r]], t[n[r]])) return !1;
  return !0;
}
var cn = /^(.*)[\\\/]/;
function fn(e) {
  var t = "";
  do {
    e: switch (e.tag) {
      case 3:
      case 4:
      case 6:
      case 7:
      case 10:
      case 9:
        var n = "";
        break e;
      default:
        var r = e._debugOwner,
          i = e._debugSource,
          l = qe(e.type);
        n = null, r && (n = qe(r.type)), r = l, l = "", i ? l = " (at " + i.fileName.replace(cn, "") + ":" + i.lineNumber + ")" : n && (l = " (created by " + n + ")"), n = "\n    in " + (r || "Unknown") + l;
    }
    t += n, e = e.return;
  } while (e);
  return t;
}
function dn(e, t) {
  if (e && e.defaultProps) for (var n in t = o({}, t), e = e.defaultProps) void 0 === t[n] && (t[n] = e[n]);
  return t;
}
var pn = {
    current: null
  },
  hn = null,
  mn = null,
  gn = null;
function vn() {
  gn = mn = hn = null;
}
function yn(e) {
  var t = pn.current;
  xt(pn), e.type._context._currentValue = t;
}
function bn(e, t) {
  for (; null !== e;) {
    var n = e.alternate;
    if (e.childExpirationTime < t) e.childExpirationTime = t, null !== n && n.childExpirationTime < t && (n.childExpirationTime = t);else {
      if (!(null !== n && n.childExpirationTime < t)) break;
      n.childExpirationTime = t;
    }
    e = e.return;
  }
}
function Tn(e, t) {
  hn = e, gn = mn = null, null !== (e = e.dependencies) && null !== e.firstContext && (e.expirationTime >= t && (Or = !0), e.firstContext = null);
}
function xn(e, t) {
  if (gn !== e && !1 !== t && 0 !== t) if ("number" == typeof t && 1073741823 !== t || (gn = e, t = 1073741823), t = {
    context: e,
    observedBits: t,
    next: null
  }, null === mn) {
    if (null === hn) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
    mn = t, hn.dependencies = {
      expirationTime: 0,
      firstContext: t,
      responders: null
    };
  } else mn = mn.next = t;
  return e._currentValue;
}
var En = !1;
function Sn(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    baseQueue: null,
    shared: {
      pending: null
    },
    effects: null
  };
}
function wn(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
    baseState: e.baseState,
    baseQueue: e.baseQueue,
    shared: e.shared,
    effects: e.effects
  });
}
function kn(e, t) {
  return (e = {
    expirationTime: e,
    suspenseConfig: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  }).next = e;
}
function Pn(e, t) {
  if (null !== (e = e.updateQueue)) {
    var n = (e = e.shared).pending;
    null === n ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
}
function Rn(e, t) {
  var n = e.alternate;
  null !== n && wn(n, e), null === (n = (e = e.updateQueue).baseQueue) ? (e.baseQueue = t.next = t, t.next = t) : (t.next = n.next, n.next = t);
}
function _n(e, t, n, r) {
  var i = e.updateQueue;
  En = !1;
  var l = i.baseQueue,
    a = i.shared.pending;
  if (null !== a) {
    if (null !== l) {
      var u = l.next;
      l.next = a.next, a.next = u;
    }
    l = a, i.shared.pending = null, null !== (u = e.alternate) && null !== (u = u.updateQueue) && (u.baseQueue = a);
  }
  if (null !== l) {
    u = l.next;
    var s = i.baseState,
      c = 0,
      f = null,
      d = null,
      p = null;
    if (null !== u) for (var h = u;;) {
      if ((a = h.expirationTime) < r) {
        var m = {
          expirationTime: h.expirationTime,
          suspenseConfig: h.suspenseConfig,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        };
        null === p ? (d = p = m, f = s) : p = p.next = m, a > c && (c = a);
      } else {
        null !== p && (p = p.next = {
          expirationTime: 1073741823,
          suspenseConfig: h.suspenseConfig,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        }), wl(a, h.suspenseConfig);
        e: {
          var g = e,
            v = h;
          switch (a = t, m = n, v.tag) {
            case 1:
              if ("function" == typeof (g = v.payload)) {
                s = g.call(m, s, a);
                break e;
              }
              s = g;
              break e;
            case 3:
              g.effectTag = -4097 & g.effectTag | 64;
            case 0:
              if (null === (a = "function" == typeof (g = v.payload) ? g.call(m, s, a) : g) || void 0 === a) break e;
              s = o({}, s, a);
              break e;
            case 2:
              En = !0;
          }
        }
        null !== h.callback && (e.effectTag |= 32, null === (a = i.effects) ? i.effects = [h] : a.push(h));
      }
      if (null === (h = h.next) || h === u) {
        if (null === (a = i.shared.pending)) break;
        h = l.next = a.next, a.next = u, i.baseQueue = l = a, i.shared.pending = null;
      }
    }
    null === p ? f = s : p.next = d, i.baseState = f, i.baseQueue = p, kl(c), e.expirationTime = c, e.memoizedState = s;
  }
}
function Cn(e, t, n) {
  if (e = t.effects, t.effects = null, null !== e) for (t = 0; t < e.length; t++) {
    var r = e[t],
      i = r.callback;
    if (null !== i) {
      if (r.callback = null, "function" != typeof i) throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + i);
      i.call(n);
    }
  }
}
var Nn = _e.ReactCurrentBatchConfig,
  zn = new s.Component().refs;
function In(e, t, n, r) {
  n = null === (n = n(r, t = e.memoizedState)) || void 0 === n ? t : o({}, t, n), e.memoizedState = n, 0 === e.expirationTime && (e.updateQueue.baseState = n);
}
var Mn = {
  isMounted: function (e) {
    return !!(e = e._reactInternalFiber) && Xe(e) === e;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternalFiber;
    var r = pl(),
      i = Nn.suspense;
    (i = kn(r = hl(r, e, i), i)).payload = t, void 0 !== n && null !== n && (i.callback = n), Pn(e, i), ml(e, r);
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternalFiber;
    var r = pl(),
      i = Nn.suspense;
    (i = kn(r = hl(r, e, i), i)).tag = 1, i.payload = t, void 0 !== n && null !== n && (i.callback = n), Pn(e, i), ml(e, r);
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternalFiber;
    var n = pl(),
      r = Nn.suspense;
    (r = kn(n = hl(n, e, r), r)).tag = 2, void 0 !== t && null !== t && (r.callback = t), Pn(e, r), ml(e, n);
  }
};
function An(e, t, n, r, i, l, a) {
  return "function" == typeof (e = e.stateNode).shouldComponentUpdate ? e.shouldComponentUpdate(r, l, a) : !t.prototype || !t.prototype.isPureReactComponent || !sn(n, r) || !sn(i, l);
}
function Un(e, t, n) {
  var r = !1,
    i = St,
    l = t.contextType;
  return "object" == typeof l && null !== l ? l = xn(l) : (i = _t(t) ? Pt : wt.current, l = (r = null !== (r = t.contextTypes) && void 0 !== r) ? Rt(e, i) : St), t = new t(n, l), e.memoizedState = null !== t.state && void 0 !== t.state ? t.state : null, t.updater = Mn, e.stateNode = t, t._reactInternalFiber = e, r && ((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = l), t;
}
function Dn(e, t, n, r) {
  e = t.state, "function" == typeof t.componentWillReceiveProps && t.componentWillReceiveProps(n, r), "function" == typeof t.UNSAFE_componentWillReceiveProps && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Mn.enqueueReplaceState(t, t.state, null);
}
function Fn(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = zn, Sn(e);
  var l = t.contextType;
  "object" == typeof l && null !== l ? i.context = xn(l) : (l = _t(t) ? Pt : wt.current, i.context = Rt(e, l)), _n(e, n, i, r), i.state = e.memoizedState, "function" == typeof (l = t.getDerivedStateFromProps) && (In(e, t, l, n), i.state = e.memoizedState), "function" == typeof t.getDerivedStateFromProps || "function" == typeof i.getSnapshotBeforeUpdate || "function" != typeof i.UNSAFE_componentWillMount && "function" != typeof i.componentWillMount || (t = i.state, "function" == typeof i.componentWillMount && i.componentWillMount(), "function" == typeof i.UNSAFE_componentWillMount && i.UNSAFE_componentWillMount(), t !== i.state && Mn.enqueueReplaceState(i, i.state, null), _n(e, n, i, r), i.state = e.memoizedState), "function" == typeof i.componentDidMount && (e.effectTag |= 4);
}
var Qn = Array.isArray;
function On(e, t, n) {
  if (null !== (e = n.ref) && "function" != typeof e && "object" != typeof e) {
    if (n._owner) {
      if (n = n._owner) {
        if (1 !== n.tag) throw Error("Function components cannot have string refs. We recommend using useRef() instead. Learn more about using refs safely here: https://fb.me/react-strict-mode-string-ref");
        var r = n.stateNode;
      }
      if (!r) throw Error("Missing owner for string ref " + e + ". This error is likely caused by a bug in React. Please file an issue.");
      var i = "" + e;
      return null !== t && null !== t.ref && "function" == typeof t.ref && t.ref._stringRef === i ? t.ref : ((t = function (e) {
        var t = r.refs;
        t === zn && (t = r.refs = {}), null === e ? delete t[i] : t[i] = e;
      })._stringRef = i, t);
    }
    if ("string" != typeof e) throw Error("Expected ref to be a function, a string, an object returned by React.createRef(), or null.");
    if (!n._owner) throw Error("Element ref was specified as a string (" + e + ") but no owner was set. This could happen for one of the following reasons:\n1. You may be adding a ref to a function component\n2. You may be adding a ref to a component that was not created inside a component's render method\n3. You have multiple copies of React loaded\nSee https://fb.me/react-refs-must-have-owner for more information.");
  }
  return e;
}
function jn(e, t) {
  if ("textarea" !== e.type) throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === Object.prototype.toString.call(t) ? "object with keys {" + Object.keys(t).join(", ") + "}" : t) + ").");
}
function Hn(e) {
  function t(t, n) {
    if (e) {
      var r = t.lastEffect;
      null !== r ? (r.nextEffect = n, t.lastEffect = n) : t.firstEffect = t.lastEffect = n, n.nextEffect = null, n.effectTag = 8;
    }
  }
  function n(n, r) {
    if (!e) return null;
    for (; null !== r;) t(n, r), r = r.sibling;
    return null;
  }
  function r(e, t) {
    for (e = new Map(); null !== t;) null !== t.key ? e.set(t.key, t) : e.set(t.index, t), t = t.sibling;
    return e;
  }
  function i(e, t) {
    return (e = ql(e, t)).index = 0, e.sibling = null, e;
  }
  function l(t, n, r) {
    return t.index = r, e ? null !== (r = t.alternate) ? (r = r.index) < n ? (t.effectTag = 2, n) : r : (t.effectTag = 2, n) : n;
  }
  function a(t) {
    return e && null === t.alternate && (t.effectTag = 2), t;
  }
  function o(e, t, n, r) {
    return null === t || 6 !== t.tag ? ((t = Kl(n, e.mode, r)).return = e, t) : ((t = i(t, n)).return = e, t);
  }
  function u(e, t, n, r) {
    return null !== t && t.elementType === n.type ? ((r = i(t, n.props)).ref = On(e, t, n), r.return = e, r) : ((r = Xl(n.type, n.key, n.props, null, e.mode, r)).ref = On(e, t, n), r.return = e, r);
  }
  function s(e, t, n, r) {
    return null === t || 4 !== t.tag || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ((t = Gl(n, e.mode, r)).return = e, t) : ((t = i(t, n.children || [])).return = e, t);
  }
  function c(e, t, n, r, l) {
    return null === t || 7 !== t.tag ? ((t = $l(n, e.mode, r, l)).return = e, t) : ((t = i(t, n)).return = e, t);
  }
  function f(e, t, n) {
    if ("string" == typeof t || "number" == typeof t) return (t = Kl("" + t, e.mode, n)).return = e, t;
    if ("object" == typeof t && null !== t) {
      switch (t.$$typeof) {
        case Ne:
          return (n = Xl(t.type, t.key, t.props, null, e.mode, n)).ref = On(e, null, t), n.return = e, n;
        case ze:
          return (t = Gl(t, e.mode, n)).return = e, t;
      }
      if (Qn(t) || Ve(t)) return (t = $l(t, e.mode, n, null)).return = e, t;
      jn(e, t);
    }
    return null;
  }
  function d(e, t, n, r) {
    var i = null !== t ? t.key : null;
    if ("string" == typeof n || "number" == typeof n) return null !== i ? null : o(e, t, "" + n, r);
    if ("object" == typeof n && null !== n) {
      switch (n.$$typeof) {
        case Ne:
          return n.key === i ? n.type === Ie ? c(e, t, n.props.children, r, i) : u(e, t, n, r) : null;
        case ze:
          return n.key === i ? s(e, t, n, r) : null;
      }
      if (Qn(n) || Ve(n)) return null !== i ? null : c(e, t, n, r, null);
      jn(e, n);
    }
    return null;
  }
  function p(e, t, n, r, i) {
    if ("string" == typeof r || "number" == typeof r) return o(t, e = e.get(n) || null, "" + r, i);
    if ("object" == typeof r && null !== r) {
      switch (r.$$typeof) {
        case Ne:
          return e = e.get(null === r.key ? n : r.key) || null, r.type === Ie ? c(t, e, r.props.children, i, r.key) : u(t, e, r, i);
        case ze:
          return s(t, e = e.get(null === r.key ? n : r.key) || null, r, i);
      }
      if (Qn(r) || Ve(r)) return c(t, e = e.get(n) || null, r, i, null);
      jn(t, r);
    }
    return null;
  }
  function h(i, a, o, u) {
    for (var s = null, c = null, h = a, m = a = 0, g = null; null !== h && m < o.length; m++) {
      h.index > m ? (g = h, h = null) : g = h.sibling;
      var v = d(i, h, o[m], u);
      if (null === v) {
        null === h && (h = g);
        break;
      }
      e && h && null === v.alternate && t(i, h), a = l(v, a, m), null === c ? s = v : c.sibling = v, c = v, h = g;
    }
    if (m === o.length) return n(i, h), s;
    if (null === h) {
      for (; m < o.length; m++) null !== (h = f(i, o[m], u)) && (a = l(h, a, m), null === c ? s = h : c.sibling = h, c = h);
      return s;
    }
    for (h = r(i, h); m < o.length; m++) null !== (g = p(h, i, m, o[m], u)) && (e && null !== g.alternate && h.delete(null === g.key ? m : g.key), a = l(g, a, m), null === c ? s = g : c.sibling = g, c = g);
    return e && h.forEach(function (e) {
      return t(i, e);
    }), s;
  }
  function m(i, a, o, u) {
    var s = Ve(o);
    if ("function" != typeof s) throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
    if (null == (o = s.call(o))) throw Error("An iterable object provided no iterator.");
    for (var c = s = null, h = a, m = a = 0, g = null, v = o.next(); null !== h && !v.done; m++, v = o.next()) {
      h.index > m ? (g = h, h = null) : g = h.sibling;
      var y = d(i, h, v.value, u);
      if (null === y) {
        null === h && (h = g);
        break;
      }
      e && h && null === y.alternate && t(i, h), a = l(y, a, m), null === c ? s = y : c.sibling = y, c = y, h = g;
    }
    if (v.done) return n(i, h), s;
    if (null === h) {
      for (; !v.done; m++, v = o.next()) null !== (v = f(i, v.value, u)) && (a = l(v, a, m), null === c ? s = v : c.sibling = v, c = v);
      return s;
    }
    for (h = r(i, h); !v.done; m++, v = o.next()) null !== (v = p(h, i, m, v.value, u)) && (e && null !== v.alternate && h.delete(null === v.key ? m : v.key), a = l(v, a, m), null === c ? s = v : c.sibling = v, c = v);
    return e && h.forEach(function (e) {
      return t(i, e);
    }), s;
  }
  return function (e, r, l, o) {
    var u = "object" == typeof l && null !== l && l.type === Ie && null === l.key;
    u && (l = l.props.children);
    var s = "object" == typeof l && null !== l;
    if (s) switch (l.$$typeof) {
      case Ne:
        e: {
          for (s = l.key, u = r; null !== u;) {
            if (u.key === s) {
              switch (u.tag) {
                case 7:
                  if (l.type === Ie) {
                    n(e, u.sibling), (r = i(u, l.props.children)).return = e, e = r;
                    break e;
                  }
                  break;
                default:
                  if (u.elementType === l.type) {
                    n(e, u.sibling), (r = i(u, l.props)).ref = On(e, u, l), r.return = e, e = r;
                    break e;
                  }
              }
              n(e, u);
              break;
            }
            t(e, u), u = u.sibling;
          }
          l.type === Ie ? ((r = $l(l.props.children, e.mode, o, l.key)).return = e, e = r) : ((o = Xl(l.type, l.key, l.props, null, e.mode, o)).ref = On(e, r, l), o.return = e, e = o);
        }
        return a(e);
      case ze:
        e: {
          for (u = l.key; null !== r;) {
            if (r.key === u) {
              if (4 === r.tag && r.stateNode.containerInfo === l.containerInfo && r.stateNode.implementation === l.implementation) {
                n(e, r.sibling), (r = i(r, l.children || [])).return = e, e = r;
                break e;
              }
              n(e, r);
              break;
            }
            t(e, r), r = r.sibling;
          }
          (r = Gl(l, e.mode, o)).return = e, e = r;
        }
        return a(e);
    }
    if ("string" == typeof l || "number" == typeof l) return l = "" + l, null !== r && 6 === r.tag ? (n(e, r.sibling), (r = i(r, l)).return = e, e = r) : (n(e, r), (r = Kl(l, e.mode, o)).return = e, e = r), a(e);
    if (Qn(l)) return h(e, r, l, o);
    if (Ve(l)) return m(e, r, l, o);
    if (s && jn(e, l), void 0 === l && !u) switch (e.tag) {
      case 1:
      case 0:
        throw e = e.type, Error((e.displayName || e.name || "Component") + "(...): Nothing was returned from render. This usually means a return statement is missing. Or, to render nothing, return null.");
    }
    return n(e, r);
  };
}
var Wn = Hn(!0),
  Ln = Hn(!1),
  Bn = {},
  Vn = {
    current: Bn
  },
  Yn = {
    current: Bn
  },
  qn = {
    current: Bn
  };
function Xn(e) {
  if (e === Bn) throw Error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
  return e;
}
function $n(e, t) {
  Et(qn, t), Et(Yn, e), Et(Vn, Bn), xt(Vn), Et(Vn, {
    isInAParentText: !1
  });
}
function Kn() {
  xt(Vn), xt(Yn), xt(qn);
}
function Gn(e) {
  Xn(qn.current);
  var t = Xn(Vn.current),
    n = e.type;
  n = "AndroidTextInput" === n || "RCTMultilineTextInputView" === n || "RCTSinglelineTextInputView" === n || "RCTText" === n || "RCTVirtualText" === n, t !== (n = t.isInAParentText !== n ? {
    isInAParentText: n
  } : t) && (Et(Yn, e), Et(Vn, n));
}
function Jn(e) {
  Yn.current === e && (xt(Vn), xt(Yn));
}
var Zn = {
  current: 0
};
function er(e) {
  for (var t = e; null !== t;) {
    if (13 === t.tag) {
      var n = t.memoizedState;
      if (null !== n && (null === n.dehydrated || ct() || ct())) return t;
    } else if (19 === t.tag && void 0 !== t.memoizedProps.revealOrder) {
      if (0 != (64 & t.effectTag)) return t;
    } else if (null !== t.child) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; null === t.sibling;) {
      if (null === t.return || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
function tr(e, t) {
  return {
    responder: e,
    props: t
  };
}
var nr = _e.ReactCurrentDispatcher,
  rr = _e.ReactCurrentBatchConfig,
  ir = 0,
  lr = null,
  ar = null,
  or = null,
  ur = !1;
function sr() {
  throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://fb.me/react-invalid-hook-call for tips about how to debug and fix this problem.");
}
function cr(e, t) {
  if (null === t) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!on(e[n], t[n])) return !1;
  return !0;
}
function fr(e, t, n, r, i, l) {
  if (ir = l, lr = t, t.memoizedState = null, t.updateQueue = null, t.expirationTime = 0, nr.current = null === e || null === e.memoizedState ? Ur : Dr, e = n(r, i), t.expirationTime === ir) {
    l = 0;
    do {
      if (t.expirationTime = 0, !(25 > l)) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
      l += 1, or = ar = null, t.updateQueue = null, nr.current = Fr, e = n(r, i);
    } while (t.expirationTime === ir);
  }
  if (nr.current = Ar, t = null !== ar && null !== ar.next, ir = 0, or = ar = lr = null, ur = !1, t) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
  return e;
}
function dr() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return null === or ? lr.memoizedState = or = e : or = or.next = e, or;
}
function pr() {
  if (null === ar) {
    var e = lr.alternate;
    e = null !== e ? e.memoizedState : null;
  } else e = ar.next;
  var t = null === or ? lr.memoizedState : or.next;
  if (null !== t) or = t, ar = e;else {
    if (null === e) throw Error("Rendered more hooks than during the previous render.");
    e = {
      memoizedState: (ar = e).memoizedState,
      baseState: ar.baseState,
      baseQueue: ar.baseQueue,
      queue: ar.queue,
      next: null
    }, null === or ? lr.memoizedState = or = e : or = or.next = e;
  }
  return or;
}
function hr(e, t) {
  return "function" == typeof t ? t(e) : t;
}
function mr(e) {
  var t = pr(),
    n = t.queue;
  if (null === n) throw Error("Should have a queue. This is likely a bug in React. Please file an issue.");
  n.lastRenderedReducer = e;
  var r = ar,
    i = r.baseQueue,
    l = n.pending;
  if (null !== l) {
    if (null !== i) {
      var a = i.next;
      i.next = l.next, l.next = a;
    }
    r.baseQueue = i = l, n.pending = null;
  }
  if (null !== i) {
    i = i.next, r = r.baseState;
    var o = a = l = null,
      u = i;
    do {
      var s = u.expirationTime;
      if (s < ir) {
        var c = {
          expirationTime: u.expirationTime,
          suspenseConfig: u.suspenseConfig,
          action: u.action,
          eagerReducer: u.eagerReducer,
          eagerState: u.eagerState,
          next: null
        };
        null === o ? (a = o = c, l = r) : o = o.next = c, s > lr.expirationTime && (lr.expirationTime = s, kl(s));
      } else null !== o && (o = o.next = {
        expirationTime: 1073741823,
        suspenseConfig: u.suspenseConfig,
        action: u.action,
        eagerReducer: u.eagerReducer,
        eagerState: u.eagerState,
        next: null
      }), wl(s, u.suspenseConfig), r = u.eagerReducer === e ? u.eagerState : e(r, u.action);
      u = u.next;
    } while (null !== u && u !== i);
    null === o ? l = r : o.next = a, on(r, t.memoizedState) || (Or = !0), t.memoizedState = r, t.baseState = l, t.baseQueue = o, n.lastRenderedState = r;
  }
  return [t.memoizedState, n.dispatch];
}
function gr(e) {
  var t = pr(),
    n = t.queue;
  if (null === n) throw Error("Should have a queue. This is likely a bug in React. Please file an issue.");
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    l = t.memoizedState;
  if (null !== i) {
    n.pending = null;
    var a = i = i.next;
    do {
      l = e(l, a.action), a = a.next;
    } while (a !== i);
    on(l, t.memoizedState) || (Or = !0), t.memoizedState = l, null === t.baseQueue && (t.baseState = l), n.lastRenderedState = l;
  }
  return [l, r];
}
function vr(e) {
  var t = dr();
  return "function" == typeof e && (e = e()), t.memoizedState = t.baseState = e, e = (e = t.queue = {
    pending: null,
    dispatch: null,
    lastRenderedReducer: hr,
    lastRenderedState: e
  }).dispatch = Ir.bind(null, lr, e), [t.memoizedState, e];
}
function yr(e, t, n, r) {
  return e = {
    tag: e,
    create: t,
    destroy: n,
    deps: r,
    next: null
  }, null === (t = lr.updateQueue) ? (t = {
    lastEffect: null
  }, lr.updateQueue = t, t.lastEffect = e.next = e) : null === (n = t.lastEffect) ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
}
function br() {
  return pr().memoizedState;
}
function Tr(e, t, n, r) {
  var i = dr();
  lr.effectTag |= e, i.memoizedState = yr(1 | t, n, void 0, void 0 === r ? null : r);
}
function xr(e, t, n, r) {
  var i = pr();
  r = void 0 === r ? null : r;
  var l = void 0;
  if (null !== ar) {
    var a = ar.memoizedState;
    if (l = a.destroy, null !== r && cr(r, a.deps)) return void yr(t, n, l, r);
  }
  lr.effectTag |= e, i.memoizedState = yr(1 | t, n, l, r);
}
function Er(e, t) {
  return Tr(516, 4, e, t);
}
function Sr(e, t) {
  return xr(516, 4, e, t);
}
function wr(e, t) {
  return xr(4, 2, e, t);
}
function kr(e, t) {
  return "function" == typeof t ? (e = e(), t(e), function () {
    t(null);
  }) : null !== t && void 0 !== t ? (e = e(), t.current = e, function () {
    t.current = null;
  }) : void 0;
}
function Pr(e, t, n) {
  return n = null !== n && void 0 !== n ? n.concat([e]) : null, xr(4, 2, kr.bind(null, t, e), n);
}
function Rr() {}
function _r(e, t) {
  return dr().memoizedState = [e, void 0 === t ? null : t], e;
}
function Cr(e, t) {
  var n = pr();
  t = void 0 === t ? null : t;
  var r = n.memoizedState;
  return null !== r && null !== t && cr(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Nr(e, t) {
  var n = pr();
  t = void 0 === t ? null : t;
  var r = n.memoizedState;
  return null !== r && null !== t && cr(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function zr(e, t, n) {
  var r = Zt();
  tn(98 > r ? 98 : r, function () {
    e(!0);
  }), tn(97 < r ? 97 : r, function () {
    var r = rr.suspense;
    rr.suspense = void 0 === t ? null : t;
    try {
      e(!1), n();
    } finally {
      rr.suspense = r;
    }
  });
}
function Ir(e, t, n) {
  var r = pl(),
    i = Nn.suspense;
  i = {
    expirationTime: r = hl(r, e, i),
    suspenseConfig: i,
    action: n,
    eagerReducer: null,
    eagerState: null,
    next: null
  };
  var l = t.pending;
  if (null === l ? i.next = i : (i.next = l.next, l.next = i), t.pending = i, l = e.alternate, e === lr || null !== l && l === lr) ur = !0, i.expirationTime = ir, lr.expirationTime = ir;else {
    if (0 === e.expirationTime && (null === l || 0 === l.expirationTime) && null !== (l = t.lastRenderedReducer)) try {
      var a = t.lastRenderedState,
        o = l(a, n);
      if (i.eagerReducer = l, i.eagerState = o, on(o, a)) return;
    } catch (e) {}
    ml(e, r);
  }
}
function Mr() {}
var Ar = {
    readContext: xn,
    useCallback: sr,
    useContext: sr,
    useEffect: sr,
    useImperativeHandle: sr,
    useLayoutEffect: sr,
    useMemo: sr,
    useReducer: sr,
    useRef: sr,
    useState: sr,
    useDebugValue: sr,
    useResponder: sr,
    useDeferredValue: sr,
    useTransition: sr,
    useEvent: sr
  },
  Ur = {
    readContext: xn,
    useCallback: _r,
    useContext: xn,
    useEffect: Er,
    useImperativeHandle: function (e, t, n) {
      return n = null !== n && void 0 !== n ? n.concat([e]) : null, Tr(4, 2, kr.bind(null, t, e), n);
    },
    useLayoutEffect: function (e, t) {
      return Tr(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = dr();
      return t = void 0 === t ? null : t, e = e(), n.memoizedState = [e, t], e;
    },
    useReducer: function (e, t, n) {
      var r = dr();
      return t = void 0 !== n ? n(t) : t, r.memoizedState = r.baseState = t, e = (e = r.queue = {
        pending: null,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: t
      }).dispatch = Ir.bind(null, lr, e), [r.memoizedState, e];
    },
    useRef: function (e) {
      return e = {
        current: e
      }, dr().memoizedState = e;
    },
    useState: vr,
    useDebugValue: Rr,
    useResponder: tr,
    useDeferredValue: function (e, t) {
      var n = vr(e),
        r = n[0],
        i = n[1];
      return Er(function () {
        var n = rr.suspense;
        rr.suspense = void 0 === t ? null : t;
        try {
          i(e);
        } finally {
          rr.suspense = n;
        }
      }, [e, t]), r;
    },
    useTransition: function (e) {
      var t = vr(!1),
        n = t[0];
      return t = t[1], [_r(zr.bind(null, t, e), [t, e]), n];
    },
    useEvent: function () {}
  },
  Dr = {
    readContext: xn,
    useCallback: Cr,
    useContext: xn,
    useEffect: Sr,
    useImperativeHandle: Pr,
    useLayoutEffect: wr,
    useMemo: Nr,
    useReducer: mr,
    useRef: br,
    useState: function () {
      return mr(hr);
    },
    useDebugValue: Rr,
    useResponder: tr,
    useDeferredValue: function (e, t) {
      var n = mr(hr),
        r = n[0],
        i = n[1];
      return Sr(function () {
        var n = rr.suspense;
        rr.suspense = void 0 === t ? null : t;
        try {
          i(e);
        } finally {
          rr.suspense = n;
        }
      }, [e, t]), r;
    },
    useTransition: function (e) {
      var t = mr(hr),
        n = t[0];
      return t = t[1], [Cr(zr.bind(null, t, e), [t, e]), n];
    },
    useEvent: Mr
  },
  Fr = {
    readContext: xn,
    useCallback: Cr,
    useContext: xn,
    useEffect: Sr,
    useImperativeHandle: Pr,
    useLayoutEffect: wr,
    useMemo: Nr,
    useReducer: gr,
    useRef: br,
    useState: function () {
      return gr(hr);
    },
    useDebugValue: Rr,
    useResponder: tr,
    useDeferredValue: function (e, t) {
      var n = gr(hr),
        r = n[0],
        i = n[1];
      return Sr(function () {
        var n = rr.suspense;
        rr.suspense = void 0 === t ? null : t;
        try {
          i(e);
        } finally {
          rr.suspense = n;
        }
      }, [e, t]), r;
    },
    useTransition: function (e) {
      var t = gr(hr),
        n = t[0];
      return t = t[1], [Cr(zr.bind(null, t, e), [t, e]), n];
    },
    useEvent: Mr
  },
  Qr = _e.ReactCurrentOwner,
  Or = !1;
function jr(e, t, n, r) {
  t.child = null === e ? Ln(t, null, n, r) : Wn(t, e.child, n, r);
}
function Hr(e, t, n, r, i) {
  n = n.render;
  var l = t.ref;
  return Tn(t, i), r = fr(e, t, n, r, l, i), null === e || Or ? (t.effectTag |= 1, jr(e, t, r, i), t.child) : (t.updateQueue = e.updateQueue, t.effectTag &= -517, e.expirationTime <= i && (e.expirationTime = 0), ii(e, t, i));
}
function Wr(e, t, n, r, i, l) {
  if (null === e) {
    var a = n.type;
    return "function" != typeof a || Vl(a) || void 0 !== a.defaultProps || null !== n.compare || void 0 !== n.defaultProps ? ((e = Xl(n.type, null, r, null, t.mode, l)).ref = t.ref, e.return = t, t.child = e) : (t.tag = 15, t.type = a, Lr(e, t, a, r, i, l));
  }
  return a = e.child, i < l && (i = a.memoizedProps, (n = null !== (n = n.compare) ? n : sn)(i, r) && e.ref === t.ref) ? ii(e, t, l) : (t.effectTag |= 1, (e = ql(a, r)).ref = t.ref, e.return = t, t.child = e);
}
function Lr(e, t, n, r, i, l) {
  return null !== e && sn(e.memoizedProps, r) && e.ref === t.ref && (Or = !1, i < l) ? (t.expirationTime = e.expirationTime, ii(e, t, l)) : Vr(e, t, n, r, l);
}
function Br(e, t) {
  var n = t.ref;
  (null === e && null !== n || null !== e && e.ref !== n) && (t.effectTag |= 128);
}
function Vr(e, t, n, r, i) {
  var l = _t(n) ? Pt : wt.current;
  return l = Rt(t, l), Tn(t, i), n = fr(e, t, n, r, l, i), null === e || Or ? (t.effectTag |= 1, jr(e, t, n, i), t.child) : (t.updateQueue = e.updateQueue, t.effectTag &= -517, e.expirationTime <= i && (e.expirationTime = 0), ii(e, t, i));
}
function Yr(e, t, n, r, i) {
  if (_t(n)) {
    var l = !0;
    It(t);
  } else l = !1;
  if (Tn(t, i), null === t.stateNode) null !== e && (e.alternate = null, t.alternate = null, t.effectTag |= 2), Un(t, n, r), Fn(t, n, r, i), r = !0;else if (null === e) {
    var a = t.stateNode,
      o = t.memoizedProps;
    a.props = o;
    var u = a.context,
      s = n.contextType;
    "object" == typeof s && null !== s ? s = xn(s) : s = Rt(t, s = _t(n) ? Pt : wt.current);
    var c = n.getDerivedStateFromProps,
      f = "function" == typeof c || "function" == typeof a.getSnapshotBeforeUpdate;
    f || "function" != typeof a.UNSAFE_componentWillReceiveProps && "function" != typeof a.componentWillReceiveProps || (o !== r || u !== s) && Dn(t, a, r, s), En = !1;
    var d = t.memoizedState;
    a.state = d, _n(t, r, a, i), u = t.memoizedState, o !== r || d !== u || kt.current || En ? ("function" == typeof c && (In(t, n, c, r), u = t.memoizedState), (o = En || An(t, n, o, r, d, u, s)) ? (f || "function" != typeof a.UNSAFE_componentWillMount && "function" != typeof a.componentWillMount || ("function" == typeof a.componentWillMount && a.componentWillMount(), "function" == typeof a.UNSAFE_componentWillMount && a.UNSAFE_componentWillMount()), "function" == typeof a.componentDidMount && (t.effectTag |= 4)) : ("function" == typeof a.componentDidMount && (t.effectTag |= 4), t.memoizedProps = r, t.memoizedState = u), a.props = r, a.state = u, a.context = s, r = o) : ("function" == typeof a.componentDidMount && (t.effectTag |= 4), r = !1);
  } else a = t.stateNode, wn(e, t), o = t.memoizedProps, a.props = t.type === t.elementType ? o : dn(t.type, o), u = a.context, "object" == typeof (s = n.contextType) && null !== s ? s = xn(s) : s = Rt(t, s = _t(n) ? Pt : wt.current), (f = "function" == typeof (c = n.getDerivedStateFromProps) || "function" == typeof a.getSnapshotBeforeUpdate) || "function" != typeof a.UNSAFE_componentWillReceiveProps && "function" != typeof a.componentWillReceiveProps || (o !== r || u !== s) && Dn(t, a, r, s), En = !1, u = t.memoizedState, a.state = u, _n(t, r, a, i), d = t.memoizedState, o !== r || u !== d || kt.current || En ? ("function" == typeof c && (In(t, n, c, r), d = t.memoizedState), (c = En || An(t, n, o, r, u, d, s)) ? (f || "function" != typeof a.UNSAFE_componentWillUpdate && "function" != typeof a.componentWillUpdate || ("function" == typeof a.componentWillUpdate && a.componentWillUpdate(r, d, s), "function" == typeof a.UNSAFE_componentWillUpdate && a.UNSAFE_componentWillUpdate(r, d, s)), "function" == typeof a.componentDidUpdate && (t.effectTag |= 4), "function" == typeof a.getSnapshotBeforeUpdate && (t.effectTag |= 256)) : ("function" != typeof a.componentDidUpdate || o === e.memoizedProps && u === e.memoizedState || (t.effectTag |= 4), "function" != typeof a.getSnapshotBeforeUpdate || o === e.memoizedProps && u === e.memoizedState || (t.effectTag |= 256), t.memoizedProps = r, t.memoizedState = d), a.props = r, a.state = d, a.context = s, r = c) : ("function" != typeof a.componentDidUpdate || o === e.memoizedProps && u === e.memoizedState || (t.effectTag |= 4), "function" != typeof a.getSnapshotBeforeUpdate || o === e.memoizedProps && u === e.memoizedState || (t.effectTag |= 256), r = !1);
  return qr(e, t, n, r, l, i);
}
function qr(e, t, n, r, i, l) {
  Br(e, t);
  var a = 0 != (64 & t.effectTag);
  if (!r && !a) return i && Mt(t, n, !1), ii(e, t, l);
  r = t.stateNode, Qr.current = t;
  var o = a && "function" != typeof n.getDerivedStateFromError ? null : r.render();
  return t.effectTag |= 1, null !== e && a ? (t.child = Wn(t, e.child, null, l), t.child = Wn(t, null, o, l)) : jr(e, t, o, l), t.memoizedState = r.state, i && Mt(t, n, !0), t.child;
}
function Xr(e) {
  var t = e.stateNode;
  t.pendingContext ? Nt(0, t.pendingContext, t.pendingContext !== t.context) : t.context && Nt(0, t.context, !1), $n(e, t.containerInfo);
}
var $r,
  Kr,
  Gr,
  Jr,
  Zr = {
    dehydrated: null,
    retryTime: 0
  };
function ei(e, t, n) {
  var r,
    i = t.mode,
    l = t.pendingProps,
    a = Zn.current,
    o = !1;
  if ((r = 0 != (64 & t.effectTag)) || (r = 0 != (2 & a) && (null === e || null !== e.memoizedState)), r ? (o = !0, t.effectTag &= -65) : null !== e && null === e.memoizedState || void 0 === l.fallback || !0 === l.unstable_avoidThisFallback || (a |= 1), Et(Zn, 1 & a), null === e) {
    if (o) {
      if (o = l.fallback, (l = $l(null, i, 0, null)).return = t, 0 == (2 & t.mode)) for (e = null !== t.memoizedState ? t.child.child : t.child, l.child = e; null !== e;) e.return = l, e = e.sibling;
      return (n = $l(o, i, n, null)).return = t, l.sibling = n, t.memoizedState = Zr, t.child = l, n;
    }
    return i = l.children, t.memoizedState = null, t.child = Ln(t, null, i, n);
  }
  if (null !== e.memoizedState) {
    if (i = (e = e.child).sibling, o) {
      if (l = l.fallback, (n = ql(e, e.pendingProps)).return = t, 0 == (2 & t.mode) && (o = null !== t.memoizedState ? t.child.child : t.child) !== e.child) for (n.child = o; null !== o;) o.return = n, o = o.sibling;
      return (i = ql(i, l)).return = t, n.sibling = i, n.childExpirationTime = 0, t.memoizedState = Zr, t.child = n, i;
    }
    return n = Wn(t, e.child, l.children, n), t.memoizedState = null, t.child = n;
  }
  if (e = e.child, o) {
    if (o = l.fallback, (l = $l(null, i, 0, null)).return = t, l.child = e, null !== e && (e.return = l), 0 == (2 & t.mode)) for (e = null !== t.memoizedState ? t.child.child : t.child, l.child = e; null !== e;) e.return = l, e = e.sibling;
    return (n = $l(o, i, n, null)).return = t, l.sibling = n, n.effectTag |= 2, l.childExpirationTime = 0, t.memoizedState = Zr, t.child = l, n;
  }
  return t.memoizedState = null, t.child = Wn(t, e, l.children, n);
}
function ti(e, t) {
  e.expirationTime < t && (e.expirationTime = t);
  var n = e.alternate;
  null !== n && n.expirationTime < t && (n.expirationTime = t), bn(e.return, t);
}
function ni(e, t, n, r, i, l) {
  var a = e.memoizedState;
  null === a ? e.memoizedState = {
    isBackwards: t,
    rendering: null,
    renderingStartTime: 0,
    last: r,
    tail: n,
    tailExpiration: 0,
    tailMode: i,
    lastEffect: l
  } : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailExpiration = 0, a.tailMode = i, a.lastEffect = l);
}
function ri(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    l = r.tail;
  if (jr(e, t, r.children, n), 0 != (2 & (r = Zn.current))) r = 1 & r | 2, t.effectTag |= 64;else {
    if (null !== e && 0 != (64 & e.effectTag)) e: for (e = t.child; null !== e;) {
      if (13 === e.tag) null !== e.memoizedState && ti(e, n);else if (19 === e.tag) ti(e, n);else if (null !== e.child) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; null === e.sibling;) {
        if (null === e.return || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (Et(Zn, r), 0 == (2 & t.mode)) t.memoizedState = null;else switch (i) {
    case "forwards":
      for (n = t.child, i = null; null !== n;) null !== (e = n.alternate) && null === er(e) && (i = n), n = n.sibling;
      null === (n = i) ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ni(t, !1, i, n, l, t.lastEffect);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; null !== i;) {
        if (null !== (e = i.alternate) && null === er(e)) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      ni(t, !0, n, null, l, t.lastEffect);
      break;
    case "together":
      ni(t, !1, null, null, void 0, t.lastEffect);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function ii(e, t, n) {
  null !== e && (t.dependencies = e.dependencies);
  var r = t.expirationTime;
  if (0 !== r && kl(r), t.childExpirationTime < n) return null;
  if (null !== e && t.child !== e.child) throw Error("Resuming work not yet implemented.");
  if (null !== t.child) {
    for (n = ql(e = t.child, e.pendingProps), t.child = n, n.return = t; null !== e.sibling;) e = e.sibling, (n = n.sibling = ql(e, e.pendingProps)).return = t;
    n.sibling = null;
  }
  return t.child;
}
function li(e, t) {
  switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; null !== t;) null !== t.alternate && (n = t), t = t.sibling;
      null === n ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; null !== n;) null !== n.alternate && (r = n), n = n.sibling;
      null === r ? t || null === e.tail ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function ai(e, t, n) {
  var r = t.pendingProps;
  switch (t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return null;
    case 1:
      return _t(t.type) && Ct(), null;
    case 3:
      return Kn(), xt(kt), xt(wt), (e = t.stateNode).pendingContext && (e.context = e.pendingContext, e.pendingContext = null), Kr(t), null;
    case 5:
      Jn(t);
      var i = Xn(qn.current);
      if (n = t.type, null !== e && null != t.stateNode) Gr(e, t, n, r, i), e.ref !== t.ref && (t.effectTag |= 128);else {
        if (!r) {
          if (null === t.stateNode) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
          return null;
        }
        Xn(Vn.current), e = ht(), n = ft(n);
        var l = ot(null, Je, r, n.validAttributes);
        u.UIManager.createView(e, n.uiViewClassName, i, l), i = new st(e, n, t), ye.set(e, t), be.set(e, r), $r(i, t, !1, !1), t.stateNode = i, gt(i) && (t.effectTag |= 4), null !== t.ref && (t.effectTag |= 128);
      }
      return null;
    case 6:
      if (e && null != t.stateNode) Jr(e, t, e.memoizedProps, r);else {
        if ("string" != typeof r && null === t.stateNode) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
        if (e = Xn(qn.current), !Xn(Vn.current).isInAParentText) throw Error("Text strings must be rendered within a <Text> component.");
        i = ht(), u.UIManager.createView(i, "RCTRawText", e, {
          text: r
        }), ye.set(i, t), t.stateNode = i;
      }
      return null;
    case 13:
      return xt(Zn), r = t.memoizedState, 0 != (64 & t.effectTag) ? (t.expirationTime = n, t) : (r = null !== r, i = !1, null !== e && (i = null !== (n = e.memoizedState), r || null === n || null !== (n = e.child.sibling) && (null !== (l = t.firstEffect) ? (t.firstEffect = n, n.nextEffect = l) : (t.firstEffect = t.lastEffect = n, n.nextEffect = null), n.effectTag = 8)), r && !i && 0 != (2 & t.mode) && (null === e && !0 !== t.memoizedProps.unstable_avoidThisFallback || 0 != (1 & Zn.current) ? qi === Fi && (qi = ji) : (qi !== Fi && qi !== ji || (qi = Hi), 0 !== Ji && null !== Bi && (ea(Bi, Yi), ta(Bi, Ji)))), (r || i) && (t.effectTag |= 4), null);
    case 4:
      return Kn(), Kr(t), null;
    case 10:
      return yn(t), null;
    case 17:
      return _t(t.type) && Ct(), null;
    case 19:
      if (xt(Zn), null === (r = t.memoizedState)) return null;
      if (i = 0 != (64 & t.effectTag), null === (l = r.rendering)) {
        if (i) li(r, !1);else if (qi !== Fi || null !== e && 0 != (64 & e.effectTag)) for (e = t.child; null !== e;) {
          if (null !== (l = er(e))) {
            for (t.effectTag |= 64, li(r, !1), null !== (e = l.updateQueue) && (t.updateQueue = e, t.effectTag |= 4), null === r.lastEffect && (t.firstEffect = null), t.lastEffect = r.lastEffect, e = n, r = t.child; null !== r;) n = e, (i = r).effectTag &= 2, i.nextEffect = null, i.firstEffect = null, i.lastEffect = null, null === (l = i.alternate) ? (i.childExpirationTime = 0, i.expirationTime = n, i.child = null, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null) : (i.childExpirationTime = l.childExpirationTime, i.expirationTime = l.expirationTime, i.child = l.child, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, n = l.dependencies, i.dependencies = null === n ? null : {
              expirationTime: n.expirationTime,
              firstContext: n.firstContext,
              responders: n.responders
            }), r = r.sibling;
            return Et(Zn, 1 & Zn.current | 2), t.child;
          }
          e = e.sibling;
        }
      } else {
        if (!i) if (null !== (e = er(l))) {
          if (t.effectTag |= 64, i = !0, null !== (e = e.updateQueue) && (t.updateQueue = e, t.effectTag |= 4), li(r, !0), null === r.tail && "hidden" === r.tailMode && !l.alternate) return null !== (t = t.lastEffect = r.lastEffect) && (t.nextEffect = null), null;
        } else 2 * Jt() - r.renderingStartTime > r.tailExpiration && 1 < n && (t.effectTag |= 64, i = !0, li(r, !1), t.expirationTime = t.childExpirationTime = n - 1);
        r.isBackwards ? (l.sibling = t.child, t.child = l) : (null !== (e = r.last) ? e.sibling = l : t.child = l, r.last = l);
      }
      return null !== r.tail ? (0 === r.tailExpiration && (r.tailExpiration = Jt() + 500), e = r.tail, r.rendering = e, r.tail = e.sibling, r.lastEffect = t.lastEffect, r.renderingStartTime = Jt(), e.sibling = null, t = Zn.current, Et(Zn, i ? 1 & t | 2 : 1 & t), e) : null;
  }
  throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
}
function oi(e) {
  switch (e.tag) {
    case 1:
      _t(e.type) && Ct();
      var t = e.effectTag;
      return 4096 & t ? (e.effectTag = -4097 & t | 64, e) : null;
    case 3:
      if (Kn(), xt(kt), xt(wt), 0 != (64 & (t = e.effectTag))) throw Error("The root failed to unmount after an error. This is likely a bug in React. Please file an issue.");
      return e.effectTag = -4097 & t | 64, e;
    case 5:
      return Jn(e), null;
    case 13:
      return xt(Zn), 4096 & (t = e.effectTag) ? (e.effectTag = -4097 & t | 64, e) : null;
    case 19:
      return xt(Zn), null;
    case 4:
      return Kn(), null;
    case 10:
      return yn(e), null;
    default:
      return null;
  }
}
function ui(e, t) {
  return {
    value: e,
    source: t,
    stack: fn(t)
  };
}
if ($r = function (e, t) {
  for (var n = t.child; null !== n;) {
    if (5 === n.tag || 6 === n.tag) e._children.push(n.stateNode);else if (4 !== n.tag && null !== n.child) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; null === n.sibling;) {
      if (null === n.return || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
}, Kr = function () {}, Gr = function (e, t, n, r) {
  e.memoizedProps !== r && (Xn(Vn.current), t.updateQueue = dt) && (t.effectTag |= 4);
}, Jr = function (e, t, n, r) {
  n !== r && (t.effectTag |= 4);
}, "function" != typeof u.ReactFiberErrorDialog.showErrorDialog) throw Error("Expected ReactFiberErrorDialog.showErrorDialog to be a function.");
var si = "function" == typeof WeakSet ? WeakSet : Set;
function ci(e, t) {
  var n,
    r = t.source,
    i = t.stack;
  null === i && null !== r && (i = fn(r)), t = {
    componentName: null !== r ? qe(r.type) : null,
    componentStack: null !== i ? i : "",
    error: t.value,
    errorBoundary: null,
    errorBoundaryName: null,
    errorBoundaryFound: !1,
    willRetry: !1
  }, null !== e && 1 === e.tag && (t.errorBoundary = e.stateNode, t.errorBoundaryName = qe(e.type), t.errorBoundaryFound = !0, t.willRetry = !0);
  try {
    n = t, !1 !== u.ReactFiberErrorDialog.showErrorDialog(n) && console.error(n.error);
  } catch (e) {
    setTimeout(function () {
      throw e;
    });
  }
}
function fi(e, t) {
  try {
    t.props = e.memoizedProps, t.state = e.memoizedState, t.componentWillUnmount();
  } catch (t) {
    Ql(e, t);
  }
}
function di(e) {
  var t = e.ref;
  if (null !== t) if ("function" == typeof t) try {
    t(null);
  } catch (t) {
    Ql(e, t);
  } else t.current = null;
}
function pi(e, t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
    case 22:
      return;
    case 1:
      if (256 & t.effectTag && null !== e) {
        var n = e.memoizedProps,
          r = e.memoizedState;
        t = (e = t.stateNode).getSnapshotBeforeUpdate(t.elementType === t.type ? n : dn(t.type, n), r), e.__reactInternalSnapshotBeforeUpdate = t;
      }
      return;
    case 3:
    case 5:
    case 6:
    case 4:
    case 17:
      return;
  }
  throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
}
function hi(e, t) {
  if (null !== (t = null !== (t = t.updateQueue) ? t.lastEffect : null)) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.destroy;
        n.destroy = void 0, void 0 !== r && r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function mi(e, t) {
  if (null !== (t = null !== (t = t.updateQueue) ? t.lastEffect : null)) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function gi(e, t, n) {
  switch (n.tag) {
    case 0:
    case 11:
    case 15:
    case 22:
      return void mi(3, n);
    case 1:
      if (e = n.stateNode, 4 & n.effectTag) if (null === t) e.componentDidMount();else {
        var r = n.elementType === n.type ? t.memoizedProps : dn(n.type, t.memoizedProps);
        e.componentDidUpdate(r, t.memoizedState, e.__reactInternalSnapshotBeforeUpdate);
      }
      return void (null !== (t = n.updateQueue) && Cn(n, t, e));
    case 3:
      if (null !== (t = n.updateQueue)) {
        if (e = null, null !== n.child) switch (n.child.tag) {
          case 5:
            e = n.child.stateNode;
            break;
          case 1:
            e = n.child.stateNode;
        }
        Cn(n, t, e);
      }
      return;
    case 5:
    case 6:
    case 4:
    case 12:
    case 13:
      return;
    case 19:
    case 17:
    case 20:
    case 21:
      return;
  }
  throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
}
function vi(e, t, n) {
  switch ("function" == typeof Wl && Wl(t), t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
    case 22:
      if (null !== (e = t.updateQueue) && null !== (e = e.lastEffect)) {
        var r = e.next;
        tn(97 < n ? 97 : n, function () {
          var e = r;
          do {
            var n = e.destroy;
            if (void 0 !== n) {
              var i = t;
              try {
                n();
              } catch (e) {
                Ql(i, e);
              }
            }
            e = e.next;
          } while (e !== r);
        });
      }
      break;
    case 1:
      di(t), "function" == typeof (n = t.stateNode).componentWillUnmount && fi(t, n);
      break;
    case 5:
      di(t);
      break;
    case 4:
      Si(e, t, n);
  }
}
function yi(e) {
  var t = e.alternate;
  e.return = null, e.child = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.alternate = null, e.firstEffect = null, e.lastEffect = null, e.pendingProps = null, e.memoizedProps = null, e.stateNode = null, null !== t && yi(t);
}
function bi(e) {
  return 5 === e.tag || 3 === e.tag || 4 === e.tag;
}
function Ti(e) {
  e: {
    for (var t = e.return; null !== t;) {
      if (bi(t)) {
        var n = t;
        break e;
      }
      t = t.return;
    }
    throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
  }
  switch (t = n.stateNode, n.tag) {
    case 5:
      var r = !1;
      break;
    case 3:
    case 4:
      t = t.containerInfo, r = !0;
      break;
    default:
      throw Error("Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue.");
  }
  16 & n.effectTag && (n.effectTag &= -17);
  e: t: for (n = e;;) {
    for (; null === n.sibling;) {
      if (null === n.return || bi(n.return)) {
        n = null;
        break e;
      }
      n = n.return;
    }
    for (n.sibling.return = n.return, n = n.sibling; 5 !== n.tag && 6 !== n.tag && 18 !== n.tag;) {
      if (2 & n.effectTag) continue t;
      if (null === n.child || 4 === n.tag) continue t;
      n.child.return = n, n = n.child;
    }
    if (!(2 & n.effectTag)) {
      n = n.stateNode;
      break e;
    }
  }
  r ? xi(e, n, t) : Ei(e, n, t);
}
function xi(e, t, n) {
  var r = e.tag,
    i = 5 === r || 6 === r;
  if (i) {
    if (e = i ? e.stateNode : e.stateNode.instance, t) {
      if ("number" == typeof n) throw Error("Container does not support insertBefore operation");
    } else u.UIManager.setChildren(n, ["number" == typeof e ? e : e._nativeTag]);
  } else if (4 !== r && null !== (e = e.child)) for (xi(e, t, n), e = e.sibling; null !== e;) xi(e, t, n), e = e.sibling;
}
function Ei(e, t, n) {
  var r = e.tag,
    i = 5 === r || 6 === r;
  if (i) e = i ? e.stateNode : e.stateNode.instance, t ? 0 <= (i = (r = n._children).indexOf(e)) ? (r.splice(i, 1), t = r.indexOf(t), r.splice(t, 0, e), u.UIManager.manageChildren(n._nativeTag, [i], [t], [], [], [])) : (t = r.indexOf(t), r.splice(t, 0, e), u.UIManager.manageChildren(n._nativeTag, [], [], ["number" == typeof e ? e : e._nativeTag], [t], [])) : (t = "number" == typeof e ? e : e._nativeTag, 0 <= (i = (r = n._children).indexOf(e)) ? (r.splice(i, 1), r.push(e), u.UIManager.manageChildren(n._nativeTag, [i], [r.length - 1], [], [], [])) : (r.push(e), u.UIManager.manageChildren(n._nativeTag, [], [], [t], [r.length - 1], [])));else if (4 !== r && null !== (e = e.child)) for (Ei(e, t, n), e = e.sibling; null !== e;) Ei(e, t, n), e = e.sibling;
}
function Si(e, t, n) {
  for (var r, i, l = t, a = !1;;) {
    if (!a) {
      a = l.return;
      e: for (;;) {
        if (null === a) throw Error("Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue.");
        switch (r = a.stateNode, a.tag) {
          case 5:
            i = !1;
            break e;
          case 3:
          case 4:
            r = r.containerInfo, i = !0;
            break e;
        }
        a = a.return;
      }
      a = !0;
    }
    if (5 === l.tag || 6 === l.tag) {
      e: for (var o = e, s = l, c = n, f = s;;) if (vi(o, f, c), null !== f.child && 4 !== f.tag) f.child.return = f, f = f.child;else {
        if (f === s) break e;
        for (; null === f.sibling;) {
          if (null === f.return || f.return === s) break e;
          f = f.return;
        }
        f.sibling.return = f.return, f = f.sibling;
      }
      i ? (o = r, mt(l.stateNode), u.UIManager.manageChildren(o, [], [], [], [], [0])) : (o = r, mt(c = l.stateNode), c = (s = o._children).indexOf(c), s.splice(c, 1), u.UIManager.manageChildren(o._nativeTag, [], [], [], [], [c]));
    } else if (4 === l.tag) {
      if (null !== l.child) {
        r = l.stateNode.containerInfo, i = !0, l.child.return = l, l = l.child;
        continue;
      }
    } else if (vi(e, l, n), null !== l.child) {
      l.child.return = l, l = l.child;
      continue;
    }
    if (l === t) break;
    for (; null === l.sibling;) {
      if (null === l.return || l.return === t) return;
      4 === (l = l.return).tag && (a = !1);
    }
    l.sibling.return = l.return, l = l.sibling;
  }
}
function wi(e, t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
    case 22:
      return void hi(3, t);
    case 1:
      return;
    case 5:
      var n = t.stateNode;
      if (null != n) {
        var r = t.memoizedProps;
        e = null !== e ? e.memoizedProps : r;
        var i = t.updateQueue;
        t.updateQueue = null, null !== i && (t = n.viewConfig, be.set(n._nativeTag, r), null != (r = ot(null, e, r, t.validAttributes)) && u.UIManager.updateView(n._nativeTag, t.uiViewClassName, r));
      }
      return;
    case 6:
      if (null === t.stateNode) throw Error("This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue.");
      return void u.UIManager.updateView(t.stateNode, "RCTRawText", {
        text: t.memoizedProps
      });
    case 3:
    case 12:
      return;
    case 13:
      if (n = t, null === t.memoizedState ? r = !1 : (r = !0, n = t.child, el = Jt()), null !== n) e: for (e = n;;) {
        if (5 === e.tag) {
          if (i = e.stateNode, r) {
            var l = i.viewConfig,
              a = ot(null, Je, {
                style: {
                  display: "none"
                }
              }, l.validAttributes);
            u.UIManager.updateView(i._nativeTag, l.uiViewClassName, a);
          } else {
            i = e.stateNode, a = e.memoizedProps, l = i.viewConfig, a = ot(null, o({}, a, {
              style: [a.style, {
                display: "none"
              }]
            }), a, l.validAttributes), u.UIManager.updateView(i._nativeTag, l.uiViewClassName, a);
          }
        } else {
          if (6 === e.tag) throw Error("Not yet implemented.");
          if (13 === e.tag && null !== e.memoizedState && null === e.memoizedState.dehydrated) {
            (i = e.child.sibling).return = e, e = i;
            continue;
          }
          if (null !== e.child) {
            e.child.return = e, e = e.child;
            continue;
          }
        }
        if (e === n) break;
        for (; null === e.sibling;) {
          if (null === e.return || e.return === n) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      return void ki(t);
    case 19:
      return void ki(t);
    case 17:
      return;
  }
  throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
}
function ki(e) {
  var t = e.updateQueue;
  if (null !== t) {
    e.updateQueue = null;
    var n = e.stateNode;
    null === n && (n = e.stateNode = new si()), t.forEach(function (t) {
      var r = jl.bind(null, e, t);
      n.has(t) || (n.add(t), t.then(r, r));
    });
  }
}
var Pi = "function" == typeof WeakMap ? WeakMap : Map;
function Ri(e, t, n) {
  (n = kn(n, null)).tag = 3, n.payload = {
    element: null
  };
  var r = t.value;
  return n.callback = function () {
    rl || (rl = !0, il = r), ci(e, t);
  }, n;
}
function _i(e, t, n) {
  (n = kn(n, null)).tag = 3;
  var r = e.type.getDerivedStateFromError;
  if ("function" == typeof r) {
    var i = t.value;
    n.payload = function () {
      return ci(e, t), r(i);
    };
  }
  var l = e.stateNode;
  return null !== l && "function" == typeof l.componentDidCatch && (n.callback = function () {
    "function" != typeof r && (null === ll ? ll = new Set([this]) : ll.add(this), ci(e, t));
    var n = t.stack;
    this.componentDidCatch(t.value, {
      componentStack: null !== n ? n : ""
    });
  }), n;
}
var Ci,
  Ni = Math.ceil,
  zi = _e.ReactCurrentDispatcher,
  Ii = _e.ReactCurrentOwner,
  Mi = 0,
  Ai = 8,
  Ui = 16,
  Di = 32,
  Fi = 0,
  Qi = 1,
  Oi = 2,
  ji = 3,
  Hi = 4,
  Wi = 5,
  Li = Mi,
  Bi = null,
  Vi = null,
  Yi = 0,
  qi = Fi,
  Xi = null,
  $i = 1073741823,
  Ki = 1073741823,
  Gi = null,
  Ji = 0,
  Zi = !1,
  el = 0,
  tl = 500,
  nl = null,
  rl = !1,
  il = null,
  ll = null,
  al = !1,
  ol = null,
  ul = 90,
  sl = null,
  cl = 0,
  fl = null,
  dl = 0;
function pl() {
  return (48 & Li) !== Mi ? 1073741821 - (Jt() / 10 | 0) : 0 !== dl ? dl : dl = 1073741821 - (Jt() / 10 | 0);
}
function hl(e, t, n) {
  if (0 == (2 & (t = t.mode))) return 1073741823;
  var r = Zt();
  if (0 == (4 & t)) return 99 === r ? 1073741823 : 1073741822;
  if ((Li & Ui) !== Mi) return Yi;
  if (null !== n) e = 1073741821 - 25 * (1 + ((1073741821 - e + (0 | n.timeoutMs || 5e3) / 10) / 25 | 0));else switch (r) {
    case 99:
      e = 1073741823;
      break;
    case 98:
      e = 1073741821 - 10 * (1 + ((1073741821 - e + 15) / 10 | 0));
      break;
    case 97:
    case 96:
      e = 1073741821 - 25 * (1 + ((1073741821 - e + 500) / 25 | 0));
      break;
    case 95:
      e = 2;
      break;
    default:
      throw Error("Expected a valid priority level");
  }
  return null !== Bi && e === Yi && --e, e;
}
function ml(e, t) {
  if (50 < cl) throw cl = 0, fl = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
  if (null !== (e = gl(e, t))) {
    var n = Zt();
    1073741823 === t ? (Li & Ai) !== Mi && (48 & Li) === Mi ? Tl(e) : (yl(e), Li === Mi && ln()) : yl(e), (4 & Li) === Mi || 98 !== n && 99 !== n || (null === sl ? sl = new Map([[e, t]]) : (void 0 === (n = sl.get(e)) || n > t) && sl.set(e, t));
  }
}
function gl(e, t) {
  e.expirationTime < t && (e.expirationTime = t);
  var n = e.alternate;
  null !== n && n.expirationTime < t && (n.expirationTime = t);
  var r = e.return,
    i = null;
  if (null === r && 3 === e.tag) i = e.stateNode;else for (; null !== r;) {
    if (n = r.alternate, r.childExpirationTime < t && (r.childExpirationTime = t), null !== n && n.childExpirationTime < t && (n.childExpirationTime = t), null === r.return && 3 === r.tag) {
      i = r.stateNode;
      break;
    }
    r = r.return;
  }
  return null !== i && (Bi === i && (kl(t), qi === Hi && ea(i, Yi)), ta(i, t)), i;
}
function vl(e) {
  var t = e.lastExpiredTime;
  if (0 !== t) return t;
  if (!Zl(e, t = e.firstPendingTime)) return t;
  var n = e.lastPingedTime;
  return 2 >= (e = n > (e = e.nextKnownPendingLevel) ? n : e) && t !== e ? 0 : e;
}
function yl(e) {
  if (0 !== e.lastExpiredTime) e.callbackExpirationTime = 1073741823, e.callbackPriority = 99, e.callbackNode = rn(Tl.bind(null, e));else {
    var t = vl(e),
      n = e.callbackNode;
    if (0 === t) null !== n && (e.callbackNode = null, e.callbackExpirationTime = 0, e.callbackPriority = 90);else {
      var r = pl();
      if (1073741823 === t ? r = 99 : 1 === t || 2 === t ? r = 95 : r = 0 >= (r = 10 * (1073741821 - t) - 10 * (1073741821 - r)) ? 99 : 250 >= r ? 98 : 5250 >= r ? 97 : 95, null !== n) {
        var i = e.callbackPriority;
        if (e.callbackExpirationTime === t && i >= r) return;
        n !== Vt && Dt(n);
      }
      e.callbackExpirationTime = t, e.callbackPriority = r, t = 1073741823 === t ? rn(Tl.bind(null, e)) : nn(r, bl.bind(null, e), {
        timeout: 10 * (1073741821 - t) - Jt()
      }), e.callbackNode = t;
    }
  }
}
function bl(e, t) {
  if (dl = 0, t) {
    t = pl();
    var n = e.lastExpiredTime;
    return (0 === n || n > t) && (e.lastExpiredTime = t), yl(e), null;
  }
  if (0 === (n = vl(e))) return null;
  if (t = e.callbackNode, (48 & Li) !== Mi) throw Error("Should not already be working.");
  Ul();
  var r = n,
    i = Li;
  Li |= Ui;
  var l = Sl();
  for (e === Bi && r === Yi || xl(e, r);;) try {
    _l();
    break;
  } catch (t) {
    El(e, t);
  }
  if (vn(), zi.current = l, Li = i, null !== Vi ? i = Fi : (Bi = null, i = qi), i !== Fi) {
    if (i === Oi && (i = Pl(e, n = 2 < n ? 2 : n)), i === Qi) throw t = Xi, xl(e, n), ea(e, n), yl(e), t;
    switch (r = e.finishedWork = e.current.alternate, e.finishedExpirationTime = n, i) {
      case Fi:
      case Qi:
        throw Error("Root did not complete. This is a bug in React.");
      case Oi:
        Il(e);
        break;
      case ji:
        if (ea(e, n), n === (i = e.lastSuspendedTime) && (e.nextKnownPendingLevel = zl(r)), 1073741823 === $i && 10 < (r = el + tl - Jt())) {
          if (Zi && (0 === (l = e.lastPingedTime) || l >= n)) {
            e.lastPingedTime = n, xl(e, n);
            break;
          }
          if (0 !== (l = vl(e)) && l !== n) break;
          if (0 !== i && i !== n) {
            e.lastPingedTime = i;
            break;
          }
          e.timeoutHandle = vt(Il.bind(null, e), r);
          break;
        }
        Il(e);
        break;
      case Hi:
        if (ea(e, n), n === (i = e.lastSuspendedTime) && (e.nextKnownPendingLevel = zl(r)), Zi && (0 === (r = e.lastPingedTime) || r >= n)) {
          e.lastPingedTime = n, xl(e, n);
          break;
        }
        if (0 !== (r = vl(e)) && r !== n) break;
        if (0 !== i && i !== n) {
          e.lastPingedTime = i;
          break;
        }
        if (1073741823 !== Ki ? r = 10 * (1073741821 - Ki) - Jt() : 1073741823 === $i ? r = 0 : (r = 10 * (1073741821 - $i) - 5e3, n = 10 * (1073741821 - n) - (i = Jt()), 0 > (r = i - r) && (r = 0), n < (r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ni(r / 1960)) - r) && (r = n)), 10 < r) {
          e.timeoutHandle = vt(Il.bind(null, e), r);
          break;
        }
        Il(e);
        break;
      case Wi:
        if (1073741823 !== $i && null !== Gi) {
          l = $i;
          var a = Gi;
          if (0 >= (r = 0 | a.busyMinDurationMs) ? r = 0 : (i = 0 | a.busyDelayMs, r = (l = Jt() - (10 * (1073741821 - l) - (0 | a.timeoutMs || 5e3))) <= i ? 0 : i + r - l), 10 < r) {
            ea(e, n), e.timeoutHandle = vt(Il.bind(null, e), r);
            break;
          }
        }
        Il(e);
        break;
      default:
        throw Error("Unknown root exit status.");
    }
  }
  return yl(e), e.callbackNode === t ? bl.bind(null, e) : null;
}
function Tl(e) {
  if ((48 & Li) !== Mi) throw Error("Should not already be working.");
  Ul();
  var t = e.lastExpiredTime,
    n = Pl(e, t = 0 !== t ? e === Bi && Yi >= t ? Yi : t : 1073741823);
  if (0 !== e.tag && n === Oi && (n = Pl(e, t = 2 < t ? 2 : t)), n === Qi) throw n = Xi, xl(e, t), ea(e, t), yl(e), n;
  return e.finishedWork = e.current.alternate, e.finishedExpirationTime = t, Il(e), yl(e), null;
}
function xl(e, t) {
  e.finishedWork = null, e.finishedExpirationTime = 0;
  var n = e.timeoutHandle;
  if (-1 !== n && (e.timeoutHandle = -1, yt(n)), null !== Vi) for (n = Vi.return; null !== n;) {
    var r = n;
    switch (r.tag) {
      case 1:
        null !== (r = r.type.childContextTypes) && void 0 !== r && Ct();
        break;
      case 3:
        Kn(), xt(kt), xt(wt);
        break;
      case 5:
        Jn(r);
        break;
      case 4:
        Kn();
        break;
      case 13:
      case 19:
        xt(Zn);
        break;
      case 10:
        yn(r);
    }
    n = n.return;
  }
  Bi = e, Vi = ql(e.current, null), Yi = t, qi = Fi, Xi = null, Ki = $i = 1073741823, Gi = null, Ji = 0, Zi = !1;
}
function El(e, t) {
  for (;;) {
    try {
      if (vn(), nr.current = Ar, ur) for (var n = lr.memoizedState; null !== n;) {
        var r = n.queue;
        null !== r && (r.pending = null), n = n.next;
      }
      if (ir = 0, or = ar = lr = null, ur = !1, null === Vi || null === Vi.return) return qi = Qi, Xi = t, Vi = null;
      e: {
        var i = e,
          l = Vi.return,
          a = Vi,
          o = t;
        if (t = Yi, a.effectTag |= 2048, a.firstEffect = a.lastEffect = null, null !== o && "object" == typeof o && "function" == typeof o.then) {
          var u = o;
          if (0 == (2 & a.mode)) {
            var s = a.alternate;
            s ? (a.updateQueue = s.updateQueue, a.memoizedState = s.memoizedState, a.expirationTime = s.expirationTime) : (a.updateQueue = null, a.memoizedState = null);
          }
          var c = 0 != (1 & Zn.current),
            f = l;
          do {
            var d;
            if (d = 13 === f.tag) {
              var p = f.memoizedState;
              if (null !== p) d = null !== p.dehydrated;else {
                var h = f.memoizedProps;
                d = void 0 !== h.fallback && (!0 !== h.unstable_avoidThisFallback || !c);
              }
            }
            if (d) {
              var m = f.updateQueue;
              if (null === m) {
                var g = new Set();
                g.add(u), f.updateQueue = g;
              } else m.add(u);
              if (0 == (2 & f.mode)) {
                if (f.effectTag |= 64, a.effectTag &= -2981, 1 === a.tag) if (null === a.alternate) a.tag = 17;else {
                  var v = kn(1073741823, null);
                  v.tag = 2, Pn(a, v);
                }
                a.expirationTime = 1073741823;
                break e;
              }
              o = void 0, a = t;
              var y = i.pingCache;
              if (null === y ? (y = i.pingCache = new Pi(), o = new Set(), y.set(u, o)) : void 0 === (o = y.get(u)) && (o = new Set(), y.set(u, o)), !o.has(a)) {
                o.add(a);
                var b = Ol.bind(null, i, u, a);
                u.then(b, b);
              }
              f.effectTag |= 4096, f.expirationTime = t;
              break e;
            }
            f = f.return;
          } while (null !== f);
          o = Error((qe(a.type) || "A React component") + " suspended while rendering, but no fallback UI was specified.\n\nAdd a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display." + fn(a));
        }
        qi !== Wi && (qi = Oi), o = ui(o, a), f = l;
        do {
          switch (f.tag) {
            case 3:
              u = o, f.effectTag |= 4096, f.expirationTime = t, Rn(f, Ri(f, u, t));
              break e;
            case 1:
              u = o;
              var T = f.type,
                x = f.stateNode;
              if (0 == (64 & f.effectTag) && ("function" == typeof T.getDerivedStateFromError || null !== x && "function" == typeof x.componentDidCatch && (null === ll || !ll.has(x)))) {
                f.effectTag |= 4096, f.expirationTime = t, Rn(f, _i(f, u, t));
                break e;
              }
          }
          f = f.return;
        } while (null !== f);
      }
      Vi = Nl(Vi);
    } catch (e) {
      t = e;
      continue;
    }
    break;
  }
}
function Sl() {
  var e = zi.current;
  return zi.current = Ar, null === e ? Ar : e;
}
function wl(e, t) {
  e < $i && 2 < e && ($i = e), null !== t && e < Ki && 2 < e && (Ki = e, Gi = t);
}
function kl(e) {
  e > Ji && (Ji = e);
}
function Pl(e, t) {
  var n = Li;
  Li |= Ui;
  var r = Sl();
  for (e === Bi && t === Yi || xl(e, t);;) try {
    Rl();
    break;
  } catch (t) {
    El(e, t);
  }
  if (vn(), Li = n, zi.current = r, null !== Vi) throw Error("Cannot commit an incomplete root. This error is likely caused by a bug in React. Please file an issue.");
  return Bi = null, qi;
}
function Rl() {
  for (; null !== Vi;) Vi = Cl(Vi);
}
function _l() {
  for (; null !== Vi && !Yt();) Vi = Cl(Vi);
}
function Cl(e) {
  var t = Ci(e.alternate, e, Yi);
  return e.memoizedProps = e.pendingProps, null === t && (t = Nl(e)), Ii.current = null, t;
}
function Nl(e) {
  Vi = e;
  do {
    var t = Vi.alternate;
    if (e = Vi.return, 0 == (2048 & Vi.effectTag)) {
      if (t = ai(t, Vi, Yi), 1 === Yi || 1 !== Vi.childExpirationTime) {
        for (var n = 0, r = Vi.child; null !== r;) {
          var i = r.expirationTime,
            l = r.childExpirationTime;
          i > n && (n = i), l > n && (n = l), r = r.sibling;
        }
        Vi.childExpirationTime = n;
      }
      if (null !== t) return t;
      null !== e && 0 == (2048 & e.effectTag) && (null === e.firstEffect && (e.firstEffect = Vi.firstEffect), null !== Vi.lastEffect && (null !== e.lastEffect && (e.lastEffect.nextEffect = Vi.firstEffect), e.lastEffect = Vi.lastEffect), 1 < Vi.effectTag && (null !== e.lastEffect ? e.lastEffect.nextEffect = Vi : e.firstEffect = Vi, e.lastEffect = Vi));
    } else {
      if (null !== (t = oi(Vi))) return t.effectTag &= 2047, t;
      null !== e && (e.firstEffect = e.lastEffect = null, e.effectTag |= 2048);
    }
    if (null !== (t = Vi.sibling)) return t;
    Vi = e;
  } while (null !== Vi);
  return qi === Fi && (qi = Wi), null;
}
function zl(e) {
  var t = e.expirationTime;
  return t > (e = e.childExpirationTime) ? t : e;
}
function Il(e) {
  var t = Zt();
  return tn(99, Ml.bind(null, e, t)), null;
}
function Ml(e, t) {
  do {
    Ul();
  } while (null !== ol);
  if ((48 & Li) !== Mi) throw Error("Should not already be working.");
  var n = e.finishedWork,
    r = e.finishedExpirationTime;
  if (null === n) return null;
  if (e.finishedWork = null, e.finishedExpirationTime = 0, n === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
  e.callbackNode = null, e.callbackExpirationTime = 0, e.callbackPriority = 90, e.nextKnownPendingLevel = 0;
  var i = zl(n);
  if (e.firstPendingTime = i, r <= e.lastSuspendedTime ? e.firstSuspendedTime = e.lastSuspendedTime = e.nextKnownPendingLevel = 0 : r <= e.firstSuspendedTime && (e.firstSuspendedTime = r - 1), r <= e.lastPingedTime && (e.lastPingedTime = 0), r <= e.lastExpiredTime && (e.lastExpiredTime = 0), e === Bi && (Vi = Bi = null, Yi = 0), 1 < n.effectTag ? null !== n.lastEffect ? (n.lastEffect.nextEffect = n, i = n.firstEffect) : i = n : i = n.firstEffect, null !== i) {
    var l = Li;
    Li |= Di, Ii.current = null, nl = i;
    do {
      try {
        Al();
      } catch (e) {
        if (null === nl) throw Error("Should be working on an effect.");
        Ql(nl, e), nl = nl.nextEffect;
      }
    } while (null !== nl);
    nl = i;
    do {
      try {
        for (var a = e, o = t; null !== nl;) {
          var u = nl.effectTag;
          if (128 & u) {
            var s = nl.alternate;
            if (null !== s) {
              var c = s.ref;
              null !== c && ("function" == typeof c ? c(null) : c.current = null);
            }
          }
          switch (1038 & u) {
            case 2:
              Ti(nl), nl.effectTag &= -3;
              break;
            case 6:
              Ti(nl), nl.effectTag &= -3, wi(nl.alternate, nl);
              break;
            case 1024:
              nl.effectTag &= -1025;
              break;
            case 1028:
              nl.effectTag &= -1025, wi(nl.alternate, nl);
              break;
            case 4:
              wi(nl.alternate, nl);
              break;
            case 8:
              var f = nl;
              Si(a, f, o), yi(f);
          }
          nl = nl.nextEffect;
        }
      } catch (e) {
        if (null === nl) throw Error("Should be working on an effect.");
        Ql(nl, e), nl = nl.nextEffect;
      }
    } while (null !== nl);
    e.current = n, nl = i;
    do {
      try {
        for (u = e; null !== nl;) {
          var d = nl.effectTag;
          if (36 & d && gi(u, nl.alternate, nl), 128 & d) {
            s = void 0;
            var p = nl.ref;
            if (null !== p) {
              var h = nl.stateNode;
              switch (nl.tag) {
                case 5:
                  s = h;
                  break;
                default:
                  s = h;
              }
              "function" == typeof p ? p(s) : p.current = s;
            }
          }
          nl = nl.nextEffect;
        }
      } catch (e) {
        if (null === nl) throw Error("Should be working on an effect.");
        Ql(nl, e), nl = nl.nextEffect;
      }
    } while (null !== nl);
    nl = null, qt(), Li = l;
  } else e.current = n;
  if (al) al = !1, ol = e, ul = t;else for (nl = i; null !== nl;) t = nl.nextEffect, nl.nextEffect = null, nl = t;
  if (0 === (t = e.firstPendingTime) && (ll = null), 1073741823 === t ? e === fl ? cl++ : (cl = 0, fl = e) : cl = 0, "function" == typeof Hl && Hl(n.stateNode, r), yl(e), rl) throw rl = !1, e = il, il = null, e;
  return (Li & Ai) !== Mi ? null : (ln(), null);
}
function Al() {
  for (; null !== nl;) {
    var e = nl.effectTag;
    0 != (256 & e) && pi(nl.alternate, nl), 0 == (512 & e) || al || (al = !0, nn(97, function () {
      return Ul(), null;
    })), nl = nl.nextEffect;
  }
}
function Ul() {
  if (90 !== ul) {
    var e = 97 < ul ? 97 : ul;
    return ul = 90, tn(e, Dl);
  }
}
function Dl() {
  if (null === ol) return !1;
  var e = ol;
  if (ol = null, (48 & Li) !== Mi) throw Error("Cannot flush passive effects while already rendering.");
  var t = Li;
  for (Li |= Di, e = e.current.firstEffect; null !== e;) {
    try {
      var n = e;
      if (0 != (512 & n.effectTag)) switch (n.tag) {
        case 0:
        case 11:
        case 15:
        case 22:
          hi(5, n), mi(5, n);
      }
    } catch (t) {
      if (null === e) throw Error("Should be working on an effect.");
      Ql(e, t);
    }
    n = e.nextEffect, e.nextEffect = null, e = n;
  }
  return Li = t, ln(), !0;
}
function Fl(e, t, n) {
  Pn(e, t = Ri(e, t = ui(n, t), 1073741823)), null !== (e = gl(e, 1073741823)) && yl(e);
}
function Ql(e, t) {
  if (3 === e.tag) Fl(e, e, t);else for (var n = e.return; null !== n;) {
    if (3 === n.tag) {
      Fl(n, e, t);
      break;
    }
    if (1 === n.tag) {
      var r = n.stateNode;
      if ("function" == typeof n.type.getDerivedStateFromError || "function" == typeof r.componentDidCatch && (null === ll || !ll.has(r))) {
        Pn(n, e = _i(n, e = ui(t, e), 1073741823)), null !== (n = gl(n, 1073741823)) && yl(n);
        break;
      }
    }
    n = n.return;
  }
}
function Ol(e, t, n) {
  var r = e.pingCache;
  null !== r && r.delete(t), Bi === e && Yi === n ? qi === Hi || qi === ji && 1073741823 === $i && Jt() - el < tl ? xl(e, Yi) : Zi = !0 : Zl(e, n) && (0 !== (t = e.lastPingedTime) && t < n || (e.lastPingedTime = n, yl(e)));
}
function jl(e, t) {
  var n = e.stateNode;
  null !== n && n.delete(t), 0 === (t = 0) && (t = hl(t = pl(), e, null)), null !== (e = gl(e, t)) && yl(e);
}
Ci = function (e, t, n) {
  var r = t.expirationTime;
  if (null !== e) {
    if (e.memoizedProps !== t.pendingProps || kt.current) Or = !0;else {
      if (r < n) {
        switch (Or = !1, t.tag) {
          case 3:
            Xr(t);
            break;
          case 5:
            Gn(t);
            break;
          case 1:
            _t(t.type) && It(t);
            break;
          case 4:
            $n(t, t.stateNode.containerInfo);
            break;
          case 10:
            r = t.memoizedProps.value;
            var i = t.type._context;
            Et(pn, i._currentValue), i._currentValue = r;
            break;
          case 13:
            if (null !== t.memoizedState) return 0 !== (r = t.child.childExpirationTime) && r >= n ? ei(e, t, n) : (Et(Zn, 1 & Zn.current), null !== (t = ii(e, t, n)) ? t.sibling : null);
            Et(Zn, 1 & Zn.current);
            break;
          case 19:
            if (r = t.childExpirationTime >= n, 0 != (64 & e.effectTag)) {
              if (r) return ri(e, t, n);
              t.effectTag |= 64;
            }
            if (null !== (i = t.memoizedState) && (i.rendering = null, i.tail = null), Et(Zn, Zn.current), !r) return null;
        }
        return ii(e, t, n);
      }
      Or = !1;
    }
  } else Or = !1;
  switch (t.expirationTime = 0, t.tag) {
    case 2:
      if (r = t.type, null !== e && (e.alternate = null, t.alternate = null, t.effectTag |= 2), e = t.pendingProps, i = Rt(t, wt.current), Tn(t, n), i = fr(null, t, r, e, i, n), t.effectTag |= 1, "object" == typeof i && null !== i && "function" == typeof i.render && void 0 === i.$$typeof) {
        if (t.tag = 1, t.memoizedState = null, t.updateQueue = null, _t(r)) {
          var l = !0;
          It(t);
        } else l = !1;
        t.memoizedState = null !== i.state && void 0 !== i.state ? i.state : null, Sn(t);
        var a = r.getDerivedStateFromProps;
        "function" == typeof a && In(t, r, a, e), i.updater = Mn, t.stateNode = i, i._reactInternalFiber = t, Fn(t, r, e, n), t = qr(null, t, r, !0, l, n);
      } else t.tag = 0, jr(null, t, i, n), t = t.child;
      return t;
    case 16:
      e: {
        if (i = t.elementType, null !== e && (e.alternate = null, t.alternate = null, t.effectTag |= 2), e = t.pendingProps, Ye(i), 1 !== i._status) throw i._result;
        switch (i = i._result, t.type = i, l = t.tag = Yl(i), e = dn(i, e), l) {
          case 0:
            t = Vr(null, t, i, e, n);
            break e;
          case 1:
            t = Yr(null, t, i, e, n);
            break e;
          case 11:
            t = Hr(null, t, i, e, n);
            break e;
          case 14:
            t = Wr(null, t, i, dn(i.type, e), r, n);
            break e;
        }
        throw Error("Element type is invalid. Received a promise that resolves to: " + i + ". Lazy element type must resolve to a class or function.");
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, Vr(e, t, r, i = t.elementType === r ? i : dn(r, i), n);
    case 1:
      return r = t.type, i = t.pendingProps, Yr(e, t, r, i = t.elementType === r ? i : dn(r, i), n);
    case 3:
      if (Xr(t), r = t.updateQueue, null === e || null === r) throw Error("If the root does not have an updateQueue, we should have already bailed out. This error is likely caused by a bug in React. Please file an issue.");
      return r = t.pendingProps, i = null !== (i = t.memoizedState) ? i.element : null, wn(e, t), _n(t, r, null, n), (r = t.memoizedState.element) === i ? t = ii(e, t, n) : (jr(e, t, r, n), t = t.child), t;
    case 5:
      return Gn(t), r = t.pendingProps.children, Br(e, t), jr(e, t, r, n), t = t.child;
    case 6:
      return null;
    case 13:
      return ei(e, t, n);
    case 4:
      return $n(t, t.stateNode.containerInfo), r = t.pendingProps, null === e ? t.child = Wn(t, null, r, n) : jr(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, Hr(e, t, r, i = t.elementType === r ? i : dn(r, i), n);
    case 7:
      return jr(e, t, t.pendingProps, n), t.child;
    case 8:
    case 12:
      return jr(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        r = t.type._context, i = t.pendingProps, a = t.memoizedProps, l = i.value;
        var o = t.type._context;
        if (Et(pn, o._currentValue), o._currentValue = l, null !== a) if (o = a.value, 0 === (l = on(o, l) ? 0 : 0 | ("function" == typeof r._calculateChangedBits ? r._calculateChangedBits(o, l) : 1073741823))) {
          if (a.children === i.children && !kt.current) {
            t = ii(e, t, n);
            break e;
          }
        } else for (null !== (o = t.child) && (o.return = t); null !== o;) {
          var u = o.dependencies;
          if (null !== u) {
            a = o.child;
            for (var s = u.firstContext; null !== s;) {
              if (s.context === r && 0 != (s.observedBits & l)) {
                1 === o.tag && ((s = kn(n, null)).tag = 2, Pn(o, s)), o.expirationTime < n && (o.expirationTime = n), null !== (s = o.alternate) && s.expirationTime < n && (s.expirationTime = n), bn(o.return, n), u.expirationTime < n && (u.expirationTime = n);
                break;
              }
              s = s.next;
            }
          } else a = 10 === o.tag && o.type === t.type ? null : o.child;
          if (null !== a) a.return = o;else for (a = o; null !== a;) {
            if (a === t) {
              a = null;
              break;
            }
            if (null !== (o = a.sibling)) {
              o.return = a.return, a = o;
              break;
            }
            a = a.return;
          }
          o = a;
        }
        jr(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = (l = t.pendingProps).children, Tn(t, n), r = r(i = xn(i, l.unstable_observedBits)), t.effectTag |= 1, jr(e, t, r, n), t.child;
    case 14:
      return l = dn(i = t.type, t.pendingProps), Wr(e, t, i, l = dn(i.type, l), r, n);
    case 15:
      return Lr(e, t, t.type, t.pendingProps, r, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : dn(r, i), null !== e && (e.alternate = null, t.alternate = null, t.effectTag |= 2), t.tag = 1, _t(r) ? (e = !0, It(t)) : e = !1, Tn(t, n), Un(t, r, i), Fn(t, r, i, n), qr(null, t, r, !0, e, n);
    case 19:
      return ri(e, t, n);
  }
  throw Error("Unknown unit of work tag (" + t.tag + "). This error is likely caused by a bug in React. Please file an issue.");
};
var Hl = null,
  Wl = null;
function Ll(e) {
  if ("undefined" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) return !1;
  var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (t.isDisabled || !t.supportsFiber) return !0;
  try {
    var n = t.inject(e);
    Hl = function (e) {
      try {
        t.onCommitFiberRoot(n, e, void 0, 64 == (64 & e.current.effectTag));
      } catch (e) {}
    }, Wl = function (e) {
      try {
        t.onCommitFiberUnmount(n, e);
      } catch (e) {}
    };
  } catch (e) {}
  return !0;
}
function Bl(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.effectTag = 0, this.lastEffect = this.firstEffect = this.nextEffect = null, this.childExpirationTime = this.expirationTime = 0, this.alternate = null;
}
function Vl(e) {
  return !(!(e = e.prototype) || !e.isReactComponent);
}
function Yl(e) {
  if ("function" == typeof e) return Vl(e) ? 1 : 0;
  if (void 0 !== e && null !== e) {
    if ((e = e.$$typeof) === Qe) return 11;
    if (e === He) return 14;
  }
  return 2;
}
function ql(e, t) {
  var n = e.alternate;
  return null === n ? ((n = new Bl(e.tag, t, e.key, e.mode)).elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.effectTag = 0, n.nextEffect = null, n.firstEffect = null, n.lastEffect = null), n.childExpirationTime = e.childExpirationTime, n.expirationTime = e.expirationTime, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = null === t ? null : {
    expirationTime: t.expirationTime,
    firstContext: t.firstContext,
    responders: t.responders
  }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Xl(e, t, n, r, i, l) {
  var a = 2;
  if (r = e, "function" == typeof e) Vl(e) && (a = 1);else if ("string" == typeof e) a = 5;else e: switch (e) {
    case Ie:
      return $l(n.children, i, l, t);
    case Fe:
      a = 8, i |= 7;
      break;
    case Me:
      a = 8, i |= 1;
      break;
    case Ae:
      return (e = new Bl(12, n, t, 8 | i)).elementType = Ae, e.type = Ae, e.expirationTime = l, e;
    case Oe:
      return (e = new Bl(13, n, t, i)).type = Oe, e.elementType = Oe, e.expirationTime = l, e;
    case je:
      return (e = new Bl(19, n, t, i)).elementType = je, e.expirationTime = l, e;
    default:
      if ("object" == typeof e && null !== e) switch (e.$$typeof) {
        case Ue:
          a = 10;
          break e;
        case De:
          a = 9;
          break e;
        case Qe:
          a = 11;
          break e;
        case He:
          a = 14;
          break e;
        case We:
          a = 16, r = null;
          break e;
        case Le:
          a = 22;
          break e;
      }
      throw Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (null == e ? e : typeof e) + ".");
  }
  return (t = new Bl(a, n, t, i)).elementType = e, t.type = r, t.expirationTime = l, t;
}
function $l(e, t, n, r) {
  return (e = new Bl(7, e, r, t)).expirationTime = n, e;
}
function Kl(e, t, n) {
  return (e = new Bl(6, e, null, t)).expirationTime = n, e;
}
function Gl(e, t, n) {
  return (t = new Bl(4, null !== e.children ? e.children : [], e.key, t)).expirationTime = n, t.stateNode = {
    containerInfo: e.containerInfo,
    pendingChildren: null,
    implementation: e.implementation
  }, t;
}
function Jl(e, t, n) {
  this.tag = t, this.current = null, this.containerInfo = e, this.pingCache = this.pendingChildren = null, this.finishedExpirationTime = 0, this.finishedWork = null, this.timeoutHandle = -1, this.pendingContext = this.context = null, this.hydrate = n, this.callbackNode = null, this.callbackPriority = 90, this.lastExpiredTime = this.lastPingedTime = this.nextKnownPendingLevel = this.lastSuspendedTime = this.firstSuspendedTime = this.firstPendingTime = 0;
}
function Zl(e, t) {
  var n = e.firstSuspendedTime;
  return e = e.lastSuspendedTime, 0 !== n && n >= t && e <= t;
}
function ea(e, t) {
  var n = e.firstSuspendedTime,
    r = e.lastSuspendedTime;
  n < t && (e.firstSuspendedTime = t), (r > t || 0 === n) && (e.lastSuspendedTime = t), t <= e.lastPingedTime && (e.lastPingedTime = 0), t <= e.lastExpiredTime && (e.lastExpiredTime = 0);
}
function ta(e, t) {
  t > e.firstPendingTime && (e.firstPendingTime = t);
  var n = e.firstSuspendedTime;
  0 !== n && (t >= n ? e.firstSuspendedTime = e.lastSuspendedTime = e.nextKnownPendingLevel = 0 : t >= e.lastSuspendedTime && (e.lastSuspendedTime = t + 1), t > e.nextKnownPendingLevel && (e.nextKnownPendingLevel = t));
}
function na(e) {
  var t = e._reactInternalFiber;
  if (void 0 === t) {
    if ("function" == typeof e.render) throw Error("Unable to find node on an unmounted component.");
    throw Error("Argument appears to not be a ReactComponent. Keys: " + Object.keys(e));
  }
  return null === (e = Ge(t)) ? null : e.stateNode;
}
function ra(e, t, n, r) {
  var i = t.current,
    l = pl(),
    a = Nn.suspense;
  l = hl(l, i, a);
  e: if (n) {
    n = n._reactInternalFiber;
    t: {
      if (Xe(n) !== n || 1 !== n.tag) throw Error("Expected subtree parent to be a mounted class component. This error is likely caused by a bug in React. Please file an issue.");
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break t;
          case 1:
            if (_t(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break t;
            }
        }
        o = o.return;
      } while (null !== o);
      throw Error("Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue.");
    }
    if (1 === n.tag) {
      var u = n.type;
      if (_t(u)) {
        n = zt(n, u, o);
        break e;
      }
    }
    n = o;
  } else n = St;
  return null === t.context ? t.context = n : t.pendingContext = n, (t = kn(l, a)).payload = {
    element: e
  }, null !== (r = void 0 === r ? null : r) && (t.callback = r), Pn(i, t), ml(i, l), l;
}
function ia(e, t, n) {
  var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return {
    $$typeof: ze,
    key: null == r ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n
  };
}
function la(e) {
  return null == e ? null : "number" == typeof e ? e : e._nativeTag ? e._nativeTag : e.canonical && e.canonical._nativeTag ? e.canonical._nativeTag : null == (e = na(e)) ? e : e.canonical ? e.canonical._nativeTag : e._nativeTag;
}
function aa(e) {
  var t = sa.get(e);
  t && ra(null, t, null, function () {
    sa.delete(e);
  });
}
xe = function (e, t) {
  var n = Li;
  Li |= 1;
  try {
    return e(t);
  } finally {
    (Li = n) === Mi && ln();
  }
};
var oa,
  ua,
  sa = new Map();
oa = {
  findFiberByHostInstance: Te,
  bundleType: 0,
  version: "16.13.0",
  rendererPackageName: "react-native-renderer",
  rendererConfig: {
    getInspectorDataForViewTag: function () {
      throw Error("getInspectorDataForViewTag() is not available in production");
    },
    getInspectorDataForViewAtPoint: function () {
      throw Error("getInspectorDataForViewAtPoint() is not available in production.");
    }.bind(null, la)
  }
}, ua = oa.findFiberByHostInstance, Ll({
  bundleType: oa.bundleType,
  version: oa.version,
  rendererPackageName: oa.rendererPackageName,
  rendererConfig: oa.rendererConfig,
  overrideHookState: null,
  overrideProps: null,
  setSuspenseHandler: null,
  scheduleUpdate: null,
  currentDispatcherRef: _e.ReactCurrentDispatcher,
  findHostInstanceByFiber: function (e) {
    return null === (e = Ge(e)) ? null : e.stateNode;
  },
  findFiberByHostInstance: function (e) {
    return ua ? ua(e) : null;
  },
  findHostInstancesForRefresh: null,
  scheduleRefresh: null,
  scheduleRoot: null,
  setRefreshHandler: null,
  getCurrentFiber: null
}), l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = {
  computeComponentStackForErrorReporting: function (e) {
    return (e = Te(e)) ? fn(e) : "";
  }
}, l.createPortal = function (e, t) {
  return ia(e, t, null, 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null);
}, l.dispatchCommand = function (e, t, n) {
  null != e._nativeTag && (e._internalInstanceHandle ? nativeFabricUIManager.dispatchCommand(e._internalInstanceHandle.stateNode.node, t, n) : u.UIManager.dispatchViewManagerCommand(e._nativeTag, t, n));
}, l.findHostInstance_DEPRECATED = function (e) {
  return null == e ? null : e._nativeTag ? e : e.canonical && e.canonical._nativeTag ? e.canonical : null == (e = na(e)) ? e : e.canonical ? e.canonical : e;
}, l.findNodeHandle = la, l.render = function (e, t, n) {
  var r = sa.get(t);
  if (!r) {
    r = new Jl(t, 0, !1);
    var i = new Bl(3, null, null, 0);
    r.current = i, i.stateNode = r, Sn(i), sa.set(t, r);
  }
  ra(e, r, null, n);
  e: if (e = r.current, e.child) switch (e.child.tag) {
    case 5:
      e = e.child.stateNode;
      break e;
    default:
      e = e.child.stateNode;
  } else e = null;
  return e;
}, l.unmountComponentAtNode = aa, l.unmountComponentAtNodeAndRemoveContainer = function (e) {
  aa(e), u.UIManager.removeRootView(e);
}, l.unstable_batchedUpdates = Se;
}
