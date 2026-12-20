/*!
 * module 369
 * deps: [12,88,180,55,203]
 */
export default function __module_369__(e,n,t,r,i,l,a) {
"use strict";

var o = n(a[0]);
n(a[1]);
var u = n(a[2]),
  s = n(a[3]),
  c = n(a[4]);
function f(e) {
  do {
    e = e.return;
  } while (e && 5 !== e.tag);
  return e || null;
}
function d(e, n, t) {
  for (var r = []; e;) r.push(e), e = f(e);
  for (e = r.length; 0 < e--;) n(r[e], "captured", t);
  for (e = 0; e < r.length; e++) n(r[e], "bubbled", t);
}
function p(e, n, t, r, i, l, a, o, u) {
  var s = Array.prototype.slice.call(arguments, 3);
  try {
    n.apply(t, s);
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
function b(e, n, t, r, i, l, a, o, u) {
  h = !1, m = null, p.apply(y, arguments);
}
function T(e, n, t, r, i, l, a, o, u) {
  if (b.apply(this, arguments), h) {
    if (!h) throw Error("clearCaughtError was called but no error was captured. This error is likely caused by a bug in React. Please file an issue.");
    var s = m;
    h = !1, m = null, g || (g = !0, v = s);
  }
}
var x = null,
  S = null,
  E = null;
function k(e, n, t) {
  var r = e.type || "unknown-event";
  e.currentTarget = E(t), T(r, n, void 0, e), e.currentTarget = null;
}
function w(e) {
  var n = e._dispatchListeners,
    t = e._dispatchInstances;
  if (Array.isArray(n)) throw Error("executeDirectDispatch(...): Invalid `event`.");
  return e.currentTarget = n ? E(t) : null, n = n ? n(e) : null, e.currentTarget = null, e._dispatchListeners = null, e._dispatchInstances = null, n;
}
function P(e, n) {
  var t = e.stateNode;
  if (!t) return null;
  var r = x(t);
  if (!r) return null;
  t = r[n];
  e: switch (n) {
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
  if (t && "function" != typeof t) throw Error("Expected `" + n + "` listener to be a function, instead got a value of `" + typeof t + "` type.");
  return t;
}
function R(e, n) {
  if (null == n) throw Error("accumulateInto(...): Accumulated items must not be null or undefined.");
  return null == e ? n : Array.isArray(e) ? Array.isArray(n) ? (e.push.apply(e, n), e) : (e.push(n), e) : Array.isArray(n) ? [e].concat(n) : [e, n];
}
function C(e, n, t) {
  Array.isArray(e) ? e.forEach(n, t) : e && n.call(t, e);
}
function _(e, n, t) {
  (n = P(e, t.dispatchConfig.phasedRegistrationNames[n])) && (t._dispatchListeners = R(t._dispatchListeners, n), t._dispatchInstances = R(t._dispatchInstances, e));
}
function N(e) {
  e && e.dispatchConfig.phasedRegistrationNames && d(e._targetInst, _, e);
}
function z(e) {
  if (e && e.dispatchConfig.phasedRegistrationNames) {
    var n = e._targetInst;
    d(n = n ? f(n) : null, _, e);
  }
}
function I(e) {
  if (e && e.dispatchConfig.registrationName) {
    var n = e._targetInst;
    if (n && e && e.dispatchConfig.registrationName) {
      var t = P(n, e.dispatchConfig.registrationName);
      t && (e._dispatchListeners = R(e._dispatchListeners, t), e._dispatchInstances = R(e._dispatchInstances, n));
    }
  }
}
function A() {
  return !0;
}
function M() {
  return !1;
}
function D(e, n, t, r) {
  for (var i in this.dispatchConfig = e, this._targetInst = n, this.nativeEvent = t, e = this.constructor.Interface) e.hasOwnProperty(i) && ((n = e[i]) ? this[i] = n(t) : "target" === i ? this.target = r : this[i] = t[i]);
  return this.isDefaultPrevented = (null != t.defaultPrevented ? t.defaultPrevented : !1 === t.returnValue) ? A : M, this.isPropagationStopped = M, this;
}
function U(e, n, t, r) {
  if (this.eventPool.length) {
    var i = this.eventPool.pop();
    return this.call(i, e, n, t, r), i;
  }
  return new this(e, n, t, r);
}
function F(e) {
  if (!(e instanceof this)) throw Error("Trying to release an event instance into a pool of a different type.");
  e.destructor(), 10 > this.eventPool.length && this.eventPool.push(e);
}
function Q(e) {
  e.eventPool = [], e.getPooled = U, e.release = F;
}
o(D.prototype, {
  preventDefault: function () {
    this.defaultPrevented = !0;
    var e = this.nativeEvent;
    e && (e.preventDefault ? e.preventDefault() : "unknown" != typeof e.returnValue && (e.returnValue = !1), this.isDefaultPrevented = A);
  },
  stopPropagation: function () {
    var e = this.nativeEvent;
    e && (e.stopPropagation ? e.stopPropagation() : "unknown" != typeof e.cancelBubble && (e.cancelBubble = !0), this.isPropagationStopped = A);
  },
  persist: function () {
    this.isPersistent = A;
  },
  isPersistent: M,
  destructor: function () {
    var e,
      n = this.constructor.Interface;
    for (e in n) this[e] = null;
    this.nativeEvent = this._targetInst = this.dispatchConfig = null, this.isPropagationStopped = this.isDefaultPrevented = M, this._dispatchInstances = this._dispatchListeners = null;
  }
}), D.Interface = {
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
}, D.extend = function (e) {
  function n() {}
  function t() {
    return r.apply(this, arguments);
  }
  var r = this;
  n.prototype = r.prototype;
  var i = new n();
  return o(i, t.prototype), t.prototype = i, t.prototype.constructor = t, t.Interface = o({}, r.Interface, e), t.extend = r.extend, Q(t), t;
}, Q(D);
var H = D.extend({
  touchHistory: function () {
    return null;
  }
});
function j(e) {
  return "topTouchStart" === e;
}
function W(e) {
  return "topTouchMove" === e;
}
var O = ["topTouchStart"],
  B = ["topTouchMove"],
  L = ["topTouchCancel", "topTouchEnd"],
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
  var n = X(e),
    t = V[n];
  t ? (t.touchActive = !0, t.startPageX = e.pageX, t.startPageY = e.pageY, t.startTimeStamp = q(e), t.currentPageX = e.pageX, t.currentPageY = e.pageY, t.currentTimeStamp = q(e), t.previousPageX = e.pageX, t.previousPageY = e.pageY, t.previousTimeStamp = q(e)) : (t = {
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
  }, V[n] = t), Y.mostRecentTimeStamp = q(e);
}
function K(e) {
  var n = V[X(e)];
  n && (n.touchActive = !0, n.previousPageX = n.currentPageX, n.previousPageY = n.currentPageY, n.previousTimeStamp = n.currentTimeStamp, n.currentPageX = e.pageX, n.currentPageY = e.pageY, n.currentTimeStamp = q(e), Y.mostRecentTimeStamp = q(e));
}
function G(e) {
  var n = V[X(e)];
  n && (n.touchActive = !1, n.previousPageX = n.currentPageX, n.previousPageY = n.currentPageY, n.previousTimeStamp = n.currentTimeStamp, n.currentPageX = e.pageX, n.currentPageY = e.pageY, n.currentTimeStamp = q(e), Y.mostRecentTimeStamp = q(e));
}
var J = {
  recordTouchTrack: function (e, n) {
    if (W(e)) n.changedTouches.forEach(K);else if (j(e)) n.changedTouches.forEach($), Y.numberActiveTouches = n.touches.length, 1 === Y.numberActiveTouches && (Y.indexOfSingleActiveTouch = n.touches[0].identifier);else if (("topTouchEnd" === e || "topTouchCancel" === e) && (n.changedTouches.forEach(G), Y.numberActiveTouches = n.touches.length, 1 === Y.numberActiveTouches)) for (e = 0; e < V.length; e++) if (null != (n = V[e]) && n.touchActive) {
      Y.indexOfSingleActiveTouch = e;
      break;
    }
  },
  touchHistory: Y
};
function Z(e, n) {
  if (null == n) throw Error("accumulate(...): Accumulated items must not be null or undefined.");
  return null == e ? n : Array.isArray(e) ? e.concat(n) : Array.isArray(n) ? [e].concat(n) : [e, n];
}
var ee = null,
  ne = 0;
function te(e, n) {
  var t = ee;
  ee = e, null !== ie.GlobalResponderHandler && ie.GlobalResponderHandler.onChange(t, e, n);
}
var re = {
    startShouldSetResponder: {
      phasedRegistrationNames: {
        bubbled: "onStartShouldSetResponder",
        captured: "onStartShouldSetResponderCapture"
      },
      dependencies: O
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
      dependencies: B
    },
    responderStart: {
      registrationName: "onResponderStart",
      dependencies: O
    },
    responderMove: {
      registrationName: "onResponderMove",
      dependencies: B
    },
    responderEnd: {
      registrationName: "onResponderEnd",
      dependencies: L
    },
    responderRelease: {
      registrationName: "onResponderRelease",
      dependencies: L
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
    extractEvents: function (e, n, t, r) {
      if (j(e)) ne += 1;else if ("topTouchEnd" === e || "topTouchCancel" === e) {
        if (!(0 <= ne)) return null;
        --ne;
      }
      if (J.recordTouchTrack(e, t), n && ("topScroll" === e && !t.responderIgnoreScroll || 0 < ne && "topSelectionChange" === e || j(e) || W(e))) {
        var i = j(e) ? re.startShouldSetResponder : W(e) ? re.moveShouldSetResponder : "topSelectionChange" === e ? re.selectionChangeShouldSetResponder : re.scrollShouldSetResponder;
        if (ee) e: {
          for (var l = ee, a = 0, o = l; o; o = f(o)) a++;
          o = 0;
          for (var u = n; u; u = f(u)) o++;
          for (; 0 < a - o;) l = f(l), a--;
          for (; 0 < o - a;) n = f(n), o--;
          for (; a--;) {
            if (l === n || l === n.alternate) break e;
            l = f(l), n = f(n);
          }
          l = null;
        } else l = n;
        n = l === ee, (l = H.getPooled(i, l, t, r)).touchHistory = J.touchHistory, C(l, n ? z : N);
        e: {
          if (i = l._dispatchListeners, n = l._dispatchInstances, Array.isArray(i)) {
            for (a = 0; a < i.length && !l.isPropagationStopped(); a++) if (i[a](l, n[a])) {
              i = n[a];
              break e;
            }
          } else if (i && i(l, n)) {
            i = n;
            break e;
          }
          i = null;
        }
        if (l._dispatchInstances = null, l._dispatchListeners = null, l.isPersistent() || l.constructor.release(l), i && i !== ee) {
          if ((l = H.getPooled(re.responderGrant, i, t, r)).touchHistory = J.touchHistory, C(l, I), n = !0 === w(l), ee) {
            if ((a = H.getPooled(re.responderTerminationRequest, ee, t, r)).touchHistory = J.touchHistory, C(a, I), o = !a._dispatchListeners || w(a), a.isPersistent() || a.constructor.release(a), o) {
              (a = H.getPooled(re.responderTerminate, ee, t, r)).touchHistory = J.touchHistory, C(a, I);
              var s = Z(s, [l, a]);
              te(i, n);
            } else (i = H.getPooled(re.responderReject, i, t, r)).touchHistory = J.touchHistory, C(i, I), s = Z(s, i);
          } else s = Z(s, l), te(i, n);
        } else s = null;
      } else s = null;
      if (i = ee && j(e), l = ee && W(e), n = ee && ("topTouchEnd" === e || "topTouchCancel" === e), (i = i ? re.responderStart : l ? re.responderMove : n ? re.responderEnd : null) && ((i = H.getPooled(i, ee, t, r)).touchHistory = J.touchHistory, C(i, I), s = Z(s, i)), i = ee && "topTouchCancel" === e, e = ee && !i && ("topTouchEnd" === e || "topTouchCancel" === e)) e: {
        if ((e = t.touches) && 0 !== e.length) for (l = 0; l < e.length; l++) if (null !== (n = e[l].target) && void 0 !== n && 0 !== n) {
          a = S(n);
          n: {
            for (n = ee; a;) {
              if (n === a || n === a.alternate) {
                n = !0;
                break n;
              }
              a = f(a);
            }
            n = !1;
          }
          if (n) {
            e = !1;
            break e;
          }
        }
        e = !0;
      }
      return (e = i ? re.responderTerminate : e ? re.responderRelease : null) && ((t = H.getPooled(e, ee, t, r)).touchHistory = J.touchHistory, C(t, I), s = Z(s, t), te(null)), s;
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
    var n = ae[e],
      t = le.indexOf(e);
    if (!(-1 < t)) throw Error("EventPluginRegistry: Cannot inject event plugins that do not exist in the plugin ordering, `" + e + "`.");
    if (!se[t]) {
      if (!n.extractEvents) throw Error("EventPluginRegistry: Event plugins must implement an `extractEvents` method, but `" + e + "` does not.");
      for (var r in se[t] = n, t = n.eventTypes) {
        var i = void 0,
          l = t[r],
          a = n,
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
function ue(e, n) {
  if (fe[e]) throw Error("EventPluginRegistry: More than one plugin attempted to publish the same registration name, `" + e + "`.");
  fe[e] = n;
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
      extractEvents: function (e, n, t, r) {
        if (null == n) return null;
        var i = de[e],
          l = pe[e];
        if (!i && !l) throw Error('Unsupported top level event type "' + e + '" dispatched');
        if (e = D.getPooled(i || l, n, t, r), i) C(e, N);else {
          if (!l) return null;
          C(e, I);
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
function ye(e) {
  return e;
}
ge && oe(), x = function (e) {
  return e.canonical.currentProps;
}, S = ye, E = function (e) {
  if (!(e = e.stateNode.canonical)._nativeTag) throw Error("All native instances should have a tag.");
  return e;
}, ie.injection.injectGlobalResponderHandler({
  onChange: function (e, n, t) {
    null !== n ? u.UIManager.setJSResponder(n.stateNode.canonical._nativeTag, t) : u.UIManager.clearJSResponder();
  }
});
var be = s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
be.hasOwnProperty("ReactCurrentDispatcher") || (be.ReactCurrentDispatcher = {
  current: null
}), be.hasOwnProperty("ReactCurrentBatchConfig") || (be.ReactCurrentBatchConfig = {
  suspense: null
});
var Te = "function" == typeof Symbol && Symbol.for,
  xe = Te ? Symbol.for("react.element") : 60103,
  Se = Te ? Symbol.for("react.portal") : 60106,
  Ee = Te ? Symbol.for("react.fragment") : 60107,
  ke = Te ? Symbol.for("react.strict_mode") : 60108,
  we = Te ? Symbol.for("react.profiler") : 60114,
  Pe = Te ? Symbol.for("react.provider") : 60109,
  Re = Te ? Symbol.for("react.context") : 60110,
  Ce = Te ? Symbol.for("react.concurrent_mode") : 60111,
  _e = Te ? Symbol.for("react.forward_ref") : 60112,
  Ne = Te ? Symbol.for("react.suspense") : 60113,
  ze = Te ? Symbol.for("react.suspense_list") : 60120,
  Ie = Te ? Symbol.for("react.memo") : 60115,
  Ae = Te ? Symbol.for("react.lazy") : 60116,
  Me = Te ? Symbol.for("react.block") : 60121,
  De = "function" == typeof Symbol && Symbol.iterator;
function Ue(e) {
  return null === e || "object" != typeof e ? null : "function" == typeof (e = De && e[De] || e["@@iterator"]) ? e : null;
}
function Fe(e) {
  if (-1 === e._status) {
    var n = e._result;
    n || (n = e._ctor), n = n(), e._status = 0, e._result = n, n.then(function (n) {
      0 === e._status && (n = n.default, e._status = 1, e._result = n);
    }, function (n) {
      0 === e._status && (e._status = 2, e._result = n);
    });
  }
}
function Qe(e) {
  if (null == e) return null;
  if ("function" == typeof e) return e.displayName || e.name || null;
  if ("string" == typeof e) return e;
  switch (e) {
    case Ee:
      return "Fragment";
    case Se:
      return "Portal";
    case we:
      return "Profiler";
    case ke:
      return "StrictMode";
    case Ne:
      return "Suspense";
    case ze:
      return "SuspenseList";
  }
  if ("object" == typeof e) switch (e.$$typeof) {
    case Re:
      return (e.displayName || "Context") + ".Consumer";
    case Pe:
      return (e._context.displayName || "Context") + ".Provider";
    case _e:
      var n = e.render;
      return n = n.displayName || n.name || "", e.displayName || ("" !== n ? "ForwardRef(" + n + ")" : "ForwardRef");
    case Ie:
      return Qe(e.type);
    case Me:
      return Qe(e.render);
    case Ae:
      if (e = 1 === e._status ? e._result : null) return Qe(e);
  }
  return null;
}
function He(e) {
  var n = e,
    t = e;
  if (e.alternate) for (; n.return;) n = n.return;else {
    e = n;
    do {
      0 != (1026 & (n = e).effectTag) && (t = n.return), e = n.return;
    } while (e);
  }
  return 3 === n.tag ? t : null;
}
function je(e) {
  if (He(e) !== e) throw Error("Unable to find node on an unmounted component.");
}
function We(e) {
  var n = e.alternate;
  if (!n) {
    if (null === (n = He(e))) throw Error("Unable to find node on an unmounted component.");
    return n !== e ? null : e;
  }
  for (var t = e, r = n;;) {
    var i = t.return;
    if (null === i) break;
    var l = i.alternate;
    if (null === l) {
      if (null !== (r = i.return)) {
        t = r;
        continue;
      }
      break;
    }
    if (i.child === l.child) {
      for (l = i.child; l;) {
        if (l === t) return je(i), e;
        if (l === r) return je(i), n;
        l = l.sibling;
      }
      throw Error("Unable to find node on an unmounted component.");
    }
    if (t.return !== r.return) t = i, r = l;else {
      for (var a = !1, o = i.child; o;) {
        if (o === t) {
          a = !0, t = i, r = l;
          break;
        }
        if (o === r) {
          a = !0, r = i, t = l;
          break;
        }
        o = o.sibling;
      }
      if (!a) {
        for (o = l.child; o;) {
          if (o === t) {
            a = !0, t = l, r = i;
            break;
          }
          if (o === r) {
            a = !0, r = l, t = i;
            break;
          }
          o = o.sibling;
        }
        if (!a) throw Error("Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue.");
      }
    }
    if (t.alternate !== r) throw Error("Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue.");
  }
  if (3 !== t.tag) throw Error("Unable to find node on an unmounted component.");
  return t.stateNode.current === t ? e : n;
}
function Oe(e) {
  if (!(e = We(e))) return null;
  for (var n = e;;) {
    if (5 === n.tag || 6 === n.tag) return n;
    if (n.child) n.child.return = n, n = n.child;else {
      if (n === e) break;
      for (; !n.sibling;) {
        if (!n.return || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }
  return null;
}
function Be(e, n) {
  return function () {
    if (n && ("boolean" != typeof e.__isMounted || e.__isMounted)) return n.apply(e, arguments);
  };
}
var Le = {},
  Ve = null,
  Ye = 0,
  qe = {
    unsafelyIgnoreFunctions: !0
  };
function Xe(e, n) {
  return "object" != typeof n || null === n || u.deepDiffer(e, n, qe);
}
function $e(e, n, t) {
  if (Array.isArray(n)) for (var r = n.length; r-- && 0 < Ye;) $e(e, n[r], t);else if (n && 0 < Ye) for (r in Ve) if (Ve[r]) {
    var i = n[r];
    if (void 0 !== i) {
      var l = t[r];
      l && ("function" == typeof i && (i = !0), void 0 === i && (i = null), "object" != typeof l ? e[r] = i : "function" != typeof l.diff && "function" != typeof l.process || (i = "function" == typeof l.process ? l.process(i) : i, e[r] = i), Ve[r] = !1, Ye--);
    }
  }
}
function Ke(e, n, t, r) {
  if (!e && n === t) return e;
  if (!n || !t) return t ? Ge(e, t, r) : n ? Je(e, n, r) : e;
  if (!Array.isArray(n) && !Array.isArray(t)) return Ze(e, n, t, r);
  if (Array.isArray(n) && Array.isArray(t)) {
    var i,
      l = n.length < t.length ? n.length : t.length;
    for (i = 0; i < l; i++) e = Ke(e, n[i], t[i], r);
    for (; i < n.length; i++) e = Je(e, n[i], r);
    for (; i < t.length; i++) e = Ge(e, t[i], r);
    return e;
  }
  return Array.isArray(n) ? Ze(e, u.flattenStyle(n), t, r) : Ze(e, n, u.flattenStyle(t), r);
}
function Ge(e, n, t) {
  if (!n) return e;
  if (!Array.isArray(n)) return Ze(e, Le, n, t);
  for (var r = 0; r < n.length; r++) e = Ge(e, n[r], t);
  return e;
}
function Je(e, n, t) {
  if (!n) return e;
  if (!Array.isArray(n)) return Ze(e, n, Le, t);
  for (var r = 0; r < n.length; r++) e = Je(e, n[r], t);
  return e;
}
function Ze(e, n, t, r) {
  var i, l;
  for (l in t) if (i = r[l]) {
    var a = n[l],
      o = t[l];
    "function" == typeof o && (o = !0, "function" == typeof a && (a = !0)), void 0 === o && (o = null, void 0 === a && (a = null)), Ve && (Ve[l] = !1), e && void 0 !== e[l] ? "object" != typeof i ? e[l] = o : "function" != typeof i.diff && "function" != typeof i.process || (i = "function" == typeof i.process ? i.process(o) : o, e[l] = i) : a !== o && ("object" != typeof i ? Xe(a, o) && ((e || (e = {}))[l] = o) : "function" == typeof i.diff || "function" == typeof i.process ? (void 0 === a || ("function" == typeof i.diff ? i.diff(a, o) : Xe(a, o))) && (i = "function" == typeof i.process ? i.process(o) : o, (e || (e = {}))[l] = i) : (Ve = null, Ye = 0, e = Ke(e, a, o, i), 0 < Ye && e && ($e(e, o, i), Ve = null)));
  }
  for (var u in n) void 0 === t[u] && (!(i = r[u]) || e && void 0 !== e[u] || void 0 !== (a = n[u]) && ("object" != typeof i || "function" == typeof i.diff || "function" == typeof i.process ? ((e || (e = {}))[u] = null, Ve || (Ve = {}), Ve[u] || (Ve[u] = !0, Ye++)) : e = Je(e, a, i)));
  return e;
}
function en(e, n) {
  return e(n);
}
var nn = !1;
function tn(e, n) {
  if (nn) return e(n);
  nn = !0;
  try {
    return en(e, n);
  } finally {
    nn = !1;
  }
}
var rn = null;
function ln(e) {
  if (e) {
    var n = e._dispatchListeners,
      t = e._dispatchInstances;
    if (Array.isArray(n)) for (var r = 0; r < n.length && !e.isPropagationStopped(); r++) k(e, n[r], t[r]);else n && k(e, n, t);
    e._dispatchListeners = null, e._dispatchInstances = null, e.isPersistent() || e.constructor.release(e);
  }
}
function an() {
  throw Error("The current renderer does not support hydration. This error is likely caused by a bug in React. Please file an issue.");
}
var on = nativeFabricUIManager,
  un = on.createNode,
  sn = on.cloneNode,
  cn = on.cloneNodeWithNewChildren,
  fn = on.cloneNodeWithNewChildrenAndProps,
  dn = on.cloneNodeWithNewProps,
  pn = on.createChildSet,
  hn = on.appendChild,
  mn = on.appendChildToSet,
  gn = on.completeRoot,
  vn = on.registerEventHandler,
  yn = on.measure,
  bn = on.measureInWindow,
  Tn = on.measureLayout,
  xn = u.ReactNativeViewConfigRegistry.get,
  Sn = 2;
vn && vn(function (e, n, t) {
  var r = null;
  if (null != e) {
    var i = e.stateNode;
    null != i && (r = i.canonical);
  }
  tn(function () {
    for (var i = r, l = null, a = 0; a < se.length; a++) {
      var o = se[a];
      o && (o = o.extractEvents(n, e, t, i, 1)) && (l = R(l, o));
    }
    if (null !== (i = l) && (rn = R(rn, i)), i = rn, rn = null, i) {
      if (C(i, ln), rn) throw Error("processEventQueue(): Additional events were enqueued while processing an event queue. Support for this has not yet been implemented.");
      if (g) throw i = v, g = !1, v = null, i;
    }
  });
});
var En = function () {
  function e(e, n, t, r) {
    this._nativeTag = e, this.viewConfig = n, this.currentProps = t, this._internalInstanceHandle = r;
  }
  var n = e.prototype;
  return n.blur = function () {
    u.TextInputState.blurTextInput(this);
  }, n.focus = function () {
    u.TextInputState.focusTextInput(this);
  }, n.measure = function (e) {
    yn(this._internalInstanceHandle.stateNode.node, Be(this, e));
  }, n.measureInWindow = function (e) {
    bn(this._internalInstanceHandle.stateNode.node, Be(this, e));
  }, n.measureLayout = function (n, t, r) {
    "number" != typeof n && n instanceof e && Tn(this._internalInstanceHandle.stateNode.node, n._internalInstanceHandle.stateNode.node, Be(this, r), Be(this, t));
  }, n.setNativeProps = function () {}, e;
}();
function kn(e, n, t, r) {
  if (!t.isInAParentText) throw Error("Text strings must be rendered within a <Text> component.");
  return t = Sn, Sn += 2, {
    node: un(t, "RCTRawText", n, {
      text: e
    }, r)
  };
}
var wn = setTimeout,
  Pn = clearTimeout;
function Rn(e) {
  var n = e.node,
    t = Ze(null, Le, {
      style: {
        display: "none"
      }
    }, e.canonical.viewConfig.validAttributes);
  return {
    node: dn(n, t),
    canonical: e.canonical
  };
}
var Cn = [],
  _n = -1;
function Nn(e) {
  0 > _n || (e.current = Cn[_n], Cn[_n] = null, _n--);
}
function zn(e, n) {
  Cn[++_n] = e.current, e.current = n;
}
var In = {},
  An = {
    current: In
  },
  Mn = {
    current: !1
  },
  Dn = In;
function Un(e, n) {
  var t = e.type.contextTypes;
  if (!t) return In;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === n) return r.__reactInternalMemoizedMaskedChildContext;
  var i,
    l = {};
  for (i in t) l[i] = n[i];
  return r && ((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext = n, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Fn(e) {
  return null !== (e = e.childContextTypes) && void 0 !== e;
}
function Qn() {
  Nn(Mn), Nn(An);
}
function Hn(e, n, t) {
  if (An.current !== In) throw Error("Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue.");
  zn(An, n), zn(Mn, t);
}
function jn(e, n, t) {
  var r = e.stateNode;
  if (e = n.childContextTypes, "function" != typeof r.getChildContext) return t;
  for (var i in r = r.getChildContext()) if (!(i in e)) throw Error((Qe(n) || "Unknown") + '.getChildContext(): key "' + i + '" is not defined in childContextTypes.');
  return o({}, t, {}, r);
}
function Wn(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || In, Dn = An.current, zn(An, e), zn(Mn, Mn.current), !0;
}
function On(e, n, t) {
  var r = e.stateNode;
  if (!r) throw Error("Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue.");
  t ? (e = jn(e, n, Dn), r.__reactInternalMemoizedMergedChildContext = e, Nn(Mn), Nn(An), zn(An, e)) : Nn(Mn), zn(Mn, t);
}
var Bn = c.unstable_runWithPriority,
  Ln = c.unstable_scheduleCallback,
  Vn = c.unstable_cancelCallback,
  Yn = c.unstable_requestPaint,
  qn = c.unstable_now,
  Xn = c.unstable_getCurrentPriorityLevel,
  $n = c.unstable_ImmediatePriority,
  Kn = c.unstable_UserBlockingPriority,
  Gn = c.unstable_NormalPriority,
  Jn = c.unstable_LowPriority,
  Zn = c.unstable_IdlePriority,
  et = {},
  nt = c.unstable_shouldYield,
  tt = void 0 !== Yn ? Yn : function () {},
  rt = null,
  it = null,
  lt = !1,
  at = qn(),
  ot = 1e4 > at ? qn : function () {
    return qn() - at;
  };
function ut() {
  switch (Xn()) {
    case $n:
      return 99;
    case Kn:
      return 98;
    case Gn:
      return 97;
    case Jn:
      return 96;
    case Zn:
      return 95;
    default:
      throw Error("Unknown priority level.");
  }
}
function st(e) {
  switch (e) {
    case 99:
      return $n;
    case 98:
      return Kn;
    case 97:
      return Gn;
    case 96:
      return Jn;
    case 95:
      return Zn;
    default:
      throw Error("Unknown priority level.");
  }
}
function ct(e, n) {
  return e = st(e), Bn(e, n);
}
function ft(e, n, t) {
  return e = st(e), Ln(e, n, t);
}
function dt(e) {
  return null === rt ? (rt = [e], it = Ln($n, ht)) : rt.push(e), et;
}
function pt() {
  if (null !== it) {
    var e = it;
    it = null, Vn(e);
  }
  ht();
}
function ht() {
  if (!lt && null !== rt) {
    lt = !0;
    var e = 0;
    try {
      var n = rt;
      ct(99, function () {
        for (; e < n.length; e++) {
          var t = n[e];
          do {
            t = t(!0);
          } while (null !== t);
        }
      }), rt = null;
    } catch (n) {
      throw null !== rt && (rt = rt.slice(e + 1)), Ln($n, pt), n;
    } finally {
      lt = !1;
    }
  }
}
var mt = "function" == typeof Object.is ? Object.is : function (e, n) {
    return e === n && (0 !== e || 1 / e == 1 / n) || e != e && n != n;
  },
  gt = Object.prototype.hasOwnProperty;
function vt(e, n) {
  if (mt(e, n)) return !0;
  if ("object" != typeof e || null === e || "object" != typeof n || null === n) return !1;
  var t = Object.keys(e),
    r = Object.keys(n);
  if (t.length !== r.length) return !1;
  for (r = 0; r < t.length; r++) if (!gt.call(n, t[r]) || !mt(e[t[r]], n[t[r]])) return !1;
  return !0;
}
var yt = /^(.*)[\\\/]/;
function bt(e) {
  var n = "";
  do {
    e: switch (e.tag) {
      case 3:
      case 4:
      case 6:
      case 7:
      case 10:
      case 9:
        var t = "";
        break e;
      default:
        var r = e._debugOwner,
          i = e._debugSource,
          l = Qe(e.type);
        t = null, r && (t = Qe(r.type)), r = l, l = "", i ? l = " (at " + i.fileName.replace(yt, "") + ":" + i.lineNumber + ")" : t && (l = " (created by " + t + ")"), t = "\n    in " + (r || "Unknown") + l;
    }
    n += t, e = e.return;
  } while (e);
  return n;
}
function Tt(e, n) {
  if (e && e.defaultProps) for (var t in n = o({}, n), e = e.defaultProps) void 0 === n[t] && (n[t] = e[t]);
  return n;
}
var xt = {
    current: null
  },
  St = null,
  Et = null,
  kt = null;
function wt() {
  kt = Et = St = null;
}
function Pt(e) {
  var n = xt.current;
  Nn(xt), e.type._context._currentValue2 = n;
}
function Rt(e, n) {
  for (; null !== e;) {
    var t = e.alternate;
    if (e.childExpirationTime < n) e.childExpirationTime = n, null !== t && t.childExpirationTime < n && (t.childExpirationTime = n);else {
      if (!(null !== t && t.childExpirationTime < n)) break;
      t.childExpirationTime = n;
    }
    e = e.return;
  }
}
function Ct(e, n) {
  St = e, kt = Et = null, null !== (e = e.dependencies) && null !== e.firstContext && (e.expirationTime >= n && (qr = !0), e.firstContext = null);
}
function _t(e, n) {
  if (kt !== e && !1 !== n && 0 !== n) if ("number" == typeof n && 1073741823 !== n || (kt = e, n = 1073741823), n = {
    context: e,
    observedBits: n,
    next: null
  }, null === Et) {
    if (null === St) throw Error("Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo().");
    Et = n, St.dependencies = {
      expirationTime: 0,
      firstContext: n,
      responders: null
    };
  } else Et = Et.next = n;
  return e._currentValue2;
}
var Nt = !1;
function zt(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    baseQueue: null,
    shared: {
      pending: null
    },
    effects: null
  };
}
function It(e, n) {
  e = e.updateQueue, n.updateQueue === e && (n.updateQueue = {
    baseState: e.baseState,
    baseQueue: e.baseQueue,
    shared: e.shared,
    effects: e.effects
  });
}
function At(e, n) {
  return (e = {
    expirationTime: e,
    suspenseConfig: n,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  }).next = e;
}
function Mt(e, n) {
  if (null !== (e = e.updateQueue)) {
    var t = (e = e.shared).pending;
    null === t ? n.next = n : (n.next = t.next, t.next = n), e.pending = n;
  }
}
function Dt(e, n) {
  var t = e.alternate;
  null !== t && It(t, e), null === (t = (e = e.updateQueue).baseQueue) ? (e.baseQueue = n.next = n, n.next = n) : (n.next = t.next, t.next = n);
}
function Ut(e, n, t, r) {
  var i = e.updateQueue;
  Nt = !1;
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
        }), Cl(a, h.suspenseConfig);
        e: {
          var g = e,
            v = h;
          switch (a = n, m = t, v.tag) {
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
              Nt = !0;
          }
        }
        null !== h.callback && (e.effectTag |= 32, null === (a = i.effects) ? i.effects = [h] : a.push(h));
      }
      if (null === (h = h.next) || h === u) {
        if (null === (a = i.shared.pending)) break;
        h = l.next = a.next, a.next = u, i.baseQueue = l = a, i.shared.pending = null;
      }
    }
    null === p ? f = s : p.next = d, i.baseState = f, i.baseQueue = p, _l(c), e.expirationTime = c, e.memoizedState = s;
  }
}
function Ft(e, n, t) {
  if (e = n.effects, n.effects = null, null !== e) for (n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.callback;
    if (null !== i) {
      if (r.callback = null, "function" != typeof i) throw Error("Invalid argument passed as callback. Expected a function. Instead received: " + i);
      i.call(t);
    }
  }
}
var Qt = be.ReactCurrentBatchConfig,
  Ht = new s.Component().refs;
function jt(e, n, t, r) {
  t = null === (t = t(r, n = e.memoizedState)) || void 0 === t ? n : o({}, n, t), e.memoizedState = t, 0 === e.expirationTime && (e.updateQueue.baseState = t);
}
var Wt = {
  isMounted: function (e) {
    return !!(e = e._reactInternalFiber) && He(e) === e;
  },
  enqueueSetState: function (e, n, t) {
    e = e._reactInternalFiber;
    var r = vl(),
      i = Qt.suspense;
    (i = At(r = yl(r, e, i), i)).payload = n, void 0 !== t && null !== t && (i.callback = t), Mt(e, i), bl(e, r);
  },
  enqueueReplaceState: function (e, n, t) {
    e = e._reactInternalFiber;
    var r = vl(),
      i = Qt.suspense;
    (i = At(r = yl(r, e, i), i)).tag = 1, i.payload = n, void 0 !== t && null !== t && (i.callback = t), Mt(e, i), bl(e, r);
  },
  enqueueForceUpdate: function (e, n) {
    e = e._reactInternalFiber;
    var t = vl(),
      r = Qt.suspense;
    (r = At(t = yl(t, e, r), r)).tag = 2, void 0 !== n && null !== n && (r.callback = n), Mt(e, r), bl(e, t);
  }
};
function Ot(e, n, t, r, i, l, a) {
  return "function" == typeof (e = e.stateNode).shouldComponentUpdate ? e.shouldComponentUpdate(r, l, a) : !n.prototype || !n.prototype.isPureReactComponent || !vt(t, r) || !vt(i, l);
}
function Bt(e, n, t) {
  var r = !1,
    i = In,
    l = n.contextType;
  return "object" == typeof l && null !== l ? l = _t(l) : (i = Fn(n) ? Dn : An.current, l = (r = null !== (r = n.contextTypes) && void 0 !== r) ? Un(e, i) : In), n = new n(t, l), e.memoizedState = null !== n.state && void 0 !== n.state ? n.state : null, n.updater = Wt, e.stateNode = n, n._reactInternalFiber = e, r && ((e = e.stateNode).__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = l), n;
}
function Lt(e, n, t, r) {
  e = n.state, "function" == typeof n.componentWillReceiveProps && n.componentWillReceiveProps(t, r), "function" == typeof n.UNSAFE_componentWillReceiveProps && n.UNSAFE_componentWillReceiveProps(t, r), n.state !== e && Wt.enqueueReplaceState(n, n.state, null);
}
function Vt(e, n, t, r) {
  var i = e.stateNode;
  i.props = t, i.state = e.memoizedState, i.refs = Ht, zt(e);
  var l = n.contextType;
  "object" == typeof l && null !== l ? i.context = _t(l) : (l = Fn(n) ? Dn : An.current, i.context = Un(e, l)), Ut(e, t, i, r), i.state = e.memoizedState, "function" == typeof (l = n.getDerivedStateFromProps) && (jt(e, n, l, t), i.state = e.memoizedState), "function" == typeof n.getDerivedStateFromProps || "function" == typeof i.getSnapshotBeforeUpdate || "function" != typeof i.UNSAFE_componentWillMount && "function" != typeof i.componentWillMount || (n = i.state, "function" == typeof i.componentWillMount && i.componentWillMount(), "function" == typeof i.UNSAFE_componentWillMount && i.UNSAFE_componentWillMount(), n !== i.state && Wt.enqueueReplaceState(i, i.state, null), Ut(e, t, i, r), i.state = e.memoizedState), "function" == typeof i.componentDidMount && (e.effectTag |= 4);
}
var Yt = Array.isArray;
function qt(e, n, t) {
  if (null !== (e = t.ref) && "function" != typeof e && "object" != typeof e) {
    if (t._owner) {
      if (t = t._owner) {
        if (1 !== t.tag) throw Error("Function components cannot have string refs. We recommend using useRef() instead. Learn more about using refs safely here: https://fb.me/react-strict-mode-string-ref");
        var r = t.stateNode;
      }
      if (!r) throw Error("Missing owner for string ref " + e + ". This error is likely caused by a bug in React. Please file an issue.");
      var i = "" + e;
      return null !== n && null !== n.ref && "function" == typeof n.ref && n.ref._stringRef === i ? n.ref : ((n = function (e) {
        var n = r.refs;
        n === Ht && (n = r.refs = {}), null === e ? delete n[i] : n[i] = e;
      })._stringRef = i, n);
    }
    if ("string" != typeof e) throw Error("Expected ref to be a function, a string, an object returned by React.createRef(), or null.");
    if (!t._owner) throw Error("Element ref was specified as a string (" + e + ") but no owner was set. This could happen for one of the following reasons:\n1. You may be adding a ref to a function component\n2. You may be adding a ref to a component that was not created inside a component's render method\n3. You have multiple copies of React loaded\nSee https://fb.me/react-refs-must-have-owner for more information.");
  }
  return e;
}
function Xt(e, n) {
  if ("textarea" !== e.type) throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === Object.prototype.toString.call(n) ? "object with keys {" + Object.keys(n).join(", ") + "}" : n) + ").");
}
function $t(e) {
  function n(n, t) {
    if (e) {
      var r = n.lastEffect;
      null !== r ? (r.nextEffect = t, n.lastEffect = t) : n.firstEffect = n.lastEffect = t, t.nextEffect = null, t.effectTag = 8;
    }
  }
  function t(t, r) {
    if (!e) return null;
    for (; null !== r;) n(t, r), r = r.sibling;
    return null;
  }
  function r(e, n) {
    for (e = new Map(); null !== n;) null !== n.key ? e.set(n.key, n) : e.set(n.index, n), n = n.sibling;
    return e;
  }
  function i(e, n) {
    return (e = Gl(e, n)).index = 0, e.sibling = null, e;
  }
  function l(n, t, r) {
    return n.index = r, e ? null !== (r = n.alternate) ? (r = r.index) < t ? (n.effectTag = 2, t) : r : (n.effectTag = 2, t) : t;
  }
  function a(n) {
    return e && null === n.alternate && (n.effectTag = 2), n;
  }
  function o(e, n, t, r) {
    return null === n || 6 !== n.tag ? ((n = ea(t, e.mode, r)).return = e, n) : ((n = i(n, t)).return = e, n);
  }
  function u(e, n, t, r) {
    return null !== n && n.elementType === t.type ? ((r = i(n, t.props)).ref = qt(e, n, t), r.return = e, r) : ((r = Jl(t.type, t.key, t.props, null, e.mode, r)).ref = qt(e, n, t), r.return = e, r);
  }
  function s(e, n, t, r) {
    return null === n || 4 !== n.tag || n.stateNode.containerInfo !== t.containerInfo || n.stateNode.implementation !== t.implementation ? ((n = na(t, e.mode, r)).return = e, n) : ((n = i(n, t.children || [])).return = e, n);
  }
  function c(e, n, t, r, l) {
    return null === n || 7 !== n.tag ? ((n = Zl(t, e.mode, r, l)).return = e, n) : ((n = i(n, t)).return = e, n);
  }
  function f(e, n, t) {
    if ("string" == typeof n || "number" == typeof n) return (n = ea("" + n, e.mode, t)).return = e, n;
    if ("object" == typeof n && null !== n) {
      switch (n.$$typeof) {
        case xe:
          return (t = Jl(n.type, n.key, n.props, null, e.mode, t)).ref = qt(e, null, n), t.return = e, t;
        case Se:
          return (n = na(n, e.mode, t)).return = e, n;
      }
      if (Yt(n) || Ue(n)) return (n = Zl(n, e.mode, t, null)).return = e, n;
      Xt(e, n);
    }
    return null;
  }
  function d(e, n, t, r) {
    var i = null !== n ? n.key : null;
    if ("string" == typeof t || "number" == typeof t) return null !== i ? null : o(e, n, "" + t, r);
    if ("object" == typeof t && null !== t) {
      switch (t.$$typeof) {
        case xe:
          return t.key === i ? t.type === Ee ? c(e, n, t.props.children, r, i) : u(e, n, t, r) : null;
        case Se:
          return t.key === i ? s(e, n, t, r) : null;
      }
      if (Yt(t) || Ue(t)) return null !== i ? null : c(e, n, t, r, null);
      Xt(e, t);
    }
    return null;
  }
  function p(e, n, t, r, i) {
    if ("string" == typeof r || "number" == typeof r) return o(n, e = e.get(t) || null, "" + r, i);
    if ("object" == typeof r && null !== r) {
      switch (r.$$typeof) {
        case xe:
          return e = e.get(null === r.key ? t : r.key) || null, r.type === Ee ? c(n, e, r.props.children, i, r.key) : u(n, e, r, i);
        case Se:
          return s(n, e = e.get(null === r.key ? t : r.key) || null, r, i);
      }
      if (Yt(r) || Ue(r)) return c(n, e = e.get(t) || null, r, i, null);
      Xt(n, r);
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
      e && h && null === v.alternate && n(i, h), a = l(v, a, m), null === c ? s = v : c.sibling = v, c = v, h = g;
    }
    if (m === o.length) return t(i, h), s;
    if (null === h) {
      for (; m < o.length; m++) null !== (h = f(i, o[m], u)) && (a = l(h, a, m), null === c ? s = h : c.sibling = h, c = h);
      return s;
    }
    for (h = r(i, h); m < o.length; m++) null !== (g = p(h, i, m, o[m], u)) && (e && null !== g.alternate && h.delete(null === g.key ? m : g.key), a = l(g, a, m), null === c ? s = g : c.sibling = g, c = g);
    return e && h.forEach(function (e) {
      return n(i, e);
    }), s;
  }
  function m(i, a, o, u) {
    var s = Ue(o);
    if ("function" != typeof s) throw Error("An object is not an iterable. This error is likely caused by a bug in React. Please file an issue.");
    if (null == (o = s.call(o))) throw Error("An iterable object provided no iterator.");
    for (var c = s = null, h = a, m = a = 0, g = null, v = o.next(); null !== h && !v.done; m++, v = o.next()) {
      h.index > m ? (g = h, h = null) : g = h.sibling;
      var y = d(i, h, v.value, u);
      if (null === y) {
        null === h && (h = g);
        break;
      }
      e && h && null === y.alternate && n(i, h), a = l(y, a, m), null === c ? s = y : c.sibling = y, c = y, h = g;
    }
    if (v.done) return t(i, h), s;
    if (null === h) {
      for (; !v.done; m++, v = o.next()) null !== (v = f(i, v.value, u)) && (a = l(v, a, m), null === c ? s = v : c.sibling = v, c = v);
      return s;
    }
    for (h = r(i, h); !v.done; m++, v = o.next()) null !== (v = p(h, i, m, v.value, u)) && (e && null !== v.alternate && h.delete(null === v.key ? m : v.key), a = l(v, a, m), null === c ? s = v : c.sibling = v, c = v);
    return e && h.forEach(function (e) {
      return n(i, e);
    }), s;
  }
  return function (e, r, l, o) {
    var u = "object" == typeof l && null !== l && l.type === Ee && null === l.key;
    u && (l = l.props.children);
    var s = "object" == typeof l && null !== l;
    if (s) switch (l.$$typeof) {
      case xe:
        e: {
          for (s = l.key, u = r; null !== u;) {
            if (u.key === s) {
              switch (u.tag) {
                case 7:
                  if (l.type === Ee) {
                    t(e, u.sibling), (r = i(u, l.props.children)).return = e, e = r;
                    break e;
                  }
                  break;
                default:
                  if (u.elementType === l.type) {
                    t(e, u.sibling), (r = i(u, l.props)).ref = qt(e, u, l), r.return = e, e = r;
                    break e;
                  }
              }
              t(e, u);
              break;
            }
            n(e, u), u = u.sibling;
          }
          l.type === Ee ? ((r = Zl(l.props.children, e.mode, o, l.key)).return = e, e = r) : ((o = Jl(l.type, l.key, l.props, null, e.mode, o)).ref = qt(e, r, l), o.return = e, e = o);
        }
        return a(e);
      case Se:
        e: {
          for (u = l.key; null !== r;) {
            if (r.key === u) {
              if (4 === r.tag && r.stateNode.containerInfo === l.containerInfo && r.stateNode.implementation === l.implementation) {
                t(e, r.sibling), (r = i(r, l.children || [])).return = e, e = r;
                break e;
              }
              t(e, r);
              break;
            }
            n(e, r), r = r.sibling;
          }
          (r = na(l, e.mode, o)).return = e, e = r;
        }
        return a(e);
    }
    if ("string" == typeof l || "number" == typeof l) return l = "" + l, null !== r && 6 === r.tag ? (t(e, r.sibling), (r = i(r, l)).return = e, e = r) : (t(e, r), (r = ea(l, e.mode, o)).return = e, e = r), a(e);
    if (Yt(l)) return h(e, r, l, o);
    if (Ue(l)) return m(e, r, l, o);
    if (s && Xt(e, l), void 0 === l && !u) switch (e.tag) {
      case 1:
      case 0:
        throw e = e.type, Error((e.displayName || e.name || "Component") + "(...): Nothing was returned from render. This usually means a return statement is missing. Or, to render nothing, return null.");
    }
    return t(e, r);
  };
}
var Kt = $t(!0),
  Gt = $t(!1),
  Jt = {},
  Zt = {
    current: Jt
  },
  er = {
    current: Jt
  },
  nr = {
    current: Jt
  };
function tr(e) {
  if (e === Jt) throw Error("Expected host context to exist. This error is likely caused by a bug in React. Please file an issue.");
  return e;
}
function rr(e, n) {
  zn(nr, n), zn(er, e), zn(Zt, Jt), Nn(Zt), zn(Zt, {
    isInAParentText: !1
  });
}
function ir() {
  Nn(Zt), Nn(er), Nn(nr);
}
function lr(e) {
  tr(nr.current);
  var n = tr(Zt.current),
    t = e.type;
  t = "AndroidTextInput" === t || "RCTMultilineTextInputView" === t || "RCTSinglelineTextInputView" === t || "RCTText" === t || "RCTVirtualText" === t, n !== (t = n.isInAParentText !== t ? {
    isInAParentText: t
  } : n) && (zn(er, e), zn(Zt, t));
}
function ar(e) {
  er.current === e && (Nn(Zt), Nn(er));
}
var or = {
  current: 0
};
function ur(e) {
  for (var n = e; null !== n;) {
    if (13 === n.tag) {
      var t = n.memoizedState;
      if (null !== t && (null === t.dehydrated || an() || an())) return n;
    } else if (19 === n.tag && void 0 !== n.memoizedProps.revealOrder) {
      if (0 != (64 & n.effectTag)) return n;
    } else if (null !== n.child) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === e) break;
    for (; null === n.sibling;) {
      if (null === n.return || n.return === e) return null;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
  return null;
}
function sr(e, n) {
  return {
    responder: e,
    props: n
  };
}
var cr = be.ReactCurrentDispatcher,
  fr = be.ReactCurrentBatchConfig,
  dr = 0,
  pr = null,
  hr = null,
  mr = null,
  gr = !1;
function vr() {
  throw Error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://fb.me/react-invalid-hook-call for tips about how to debug and fix this problem.");
}
function yr(e, n) {
  if (null === n) return !1;
  for (var t = 0; t < n.length && t < e.length; t++) if (!mt(e[t], n[t])) return !1;
  return !0;
}
function br(e, n, t, r, i, l) {
  if (dr = l, pr = n, n.memoizedState = null, n.updateQueue = null, n.expirationTime = 0, cr.current = null === e || null === e.memoizedState ? Br : Lr, e = t(r, i), n.expirationTime === dr) {
    l = 0;
    do {
      if (n.expirationTime = 0, !(25 > l)) throw Error("Too many re-renders. React limits the number of renders to prevent an infinite loop.");
      l += 1, mr = hr = null, n.updateQueue = null, cr.current = Vr, e = t(r, i);
    } while (n.expirationTime === dr);
  }
  if (cr.current = Or, n = null !== hr && null !== hr.next, dr = 0, mr = hr = pr = null, gr = !1, n) throw Error("Rendered fewer hooks than expected. This may be caused by an accidental early return statement.");
  return e;
}
function Tr() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return null === mr ? pr.memoizedState = mr = e : mr = mr.next = e, mr;
}
function xr() {
  if (null === hr) {
    var e = pr.alternate;
    e = null !== e ? e.memoizedState : null;
  } else e = hr.next;
  var n = null === mr ? pr.memoizedState : mr.next;
  if (null !== n) mr = n, hr = e;else {
    if (null === e) throw Error("Rendered more hooks than during the previous render.");
    e = {
      memoizedState: (hr = e).memoizedState,
      baseState: hr.baseState,
      baseQueue: hr.baseQueue,
      queue: hr.queue,
      next: null
    }, null === mr ? pr.memoizedState = mr = e : mr = mr.next = e;
  }
  return mr;
}
function Sr(e, n) {
  return "function" == typeof n ? n(e) : n;
}
function Er(e) {
  var n = xr(),
    t = n.queue;
  if (null === t) throw Error("Should have a queue. This is likely a bug in React. Please file an issue.");
  t.lastRenderedReducer = e;
  var r = hr,
    i = r.baseQueue,
    l = t.pending;
  if (null !== l) {
    if (null !== i) {
      var a = i.next;
      i.next = l.next, l.next = a;
    }
    r.baseQueue = i = l, t.pending = null;
  }
  if (null !== i) {
    i = i.next, r = r.baseState;
    var o = a = l = null,
      u = i;
    do {
      var s = u.expirationTime;
      if (s < dr) {
        var c = {
          expirationTime: u.expirationTime,
          suspenseConfig: u.suspenseConfig,
          action: u.action,
          eagerReducer: u.eagerReducer,
          eagerState: u.eagerState,
          next: null
        };
        null === o ? (a = o = c, l = r) : o = o.next = c, s > pr.expirationTime && (pr.expirationTime = s, _l(s));
      } else null !== o && (o = o.next = {
        expirationTime: 1073741823,
        suspenseConfig: u.suspenseConfig,
        action: u.action,
        eagerReducer: u.eagerReducer,
        eagerState: u.eagerState,
        next: null
      }), Cl(s, u.suspenseConfig), r = u.eagerReducer === e ? u.eagerState : e(r, u.action);
      u = u.next;
    } while (null !== u && u !== i);
    null === o ? l = r : o.next = a, mt(r, n.memoizedState) || (qr = !0), n.memoizedState = r, n.baseState = l, n.baseQueue = o, t.lastRenderedState = r;
  }
  return [n.memoizedState, t.dispatch];
}
function kr(e) {
  var n = xr(),
    t = n.queue;
  if (null === t) throw Error("Should have a queue. This is likely a bug in React. Please file an issue.");
  t.lastRenderedReducer = e;
  var r = t.dispatch,
    i = t.pending,
    l = n.memoizedState;
  if (null !== i) {
    t.pending = null;
    var a = i = i.next;
    do {
      l = e(l, a.action), a = a.next;
    } while (a !== i);
    mt(l, n.memoizedState) || (qr = !0), n.memoizedState = l, null === n.baseQueue && (n.baseState = l), t.lastRenderedState = l;
  }
  return [l, r];
}
function wr(e) {
  var n = Tr();
  return "function" == typeof e && (e = e()), n.memoizedState = n.baseState = e, e = (e = n.queue = {
    pending: null,
    dispatch: null,
    lastRenderedReducer: Sr,
    lastRenderedState: e
  }).dispatch = jr.bind(null, pr, e), [n.memoizedState, e];
}
function Pr(e, n, t, r) {
  return e = {
    tag: e,
    create: n,
    destroy: t,
    deps: r,
    next: null
  }, null === (n = pr.updateQueue) ? (n = {
    lastEffect: null
  }, pr.updateQueue = n, n.lastEffect = e.next = e) : null === (t = n.lastEffect) ? n.lastEffect = e.next = e : (r = t.next, t.next = e, e.next = r, n.lastEffect = e), e;
}
function Rr() {
  return xr().memoizedState;
}
function Cr(e, n, t, r) {
  var i = Tr();
  pr.effectTag |= e, i.memoizedState = Pr(1 | n, t, void 0, void 0 === r ? null : r);
}
function _r(e, n, t, r) {
  var i = xr();
  r = void 0 === r ? null : r;
  var l = void 0;
  if (null !== hr) {
    var a = hr.memoizedState;
    if (l = a.destroy, null !== r && yr(r, a.deps)) return void Pr(n, t, l, r);
  }
  pr.effectTag |= e, i.memoizedState = Pr(1 | n, t, l, r);
}
function Nr(e, n) {
  return Cr(516, 4, e, n);
}
function zr(e, n) {
  return _r(516, 4, e, n);
}
function Ir(e, n) {
  return _r(4, 2, e, n);
}
function Ar(e, n) {
  return "function" == typeof n ? (e = e(), n(e), function () {
    n(null);
  }) : null !== n && void 0 !== n ? (e = e(), n.current = e, function () {
    n.current = null;
  }) : void 0;
}
function Mr(e, n, t) {
  return t = null !== t && void 0 !== t ? t.concat([e]) : null, _r(4, 2, Ar.bind(null, n, e), t);
}
function Dr() {}
function Ur(e, n) {
  return Tr().memoizedState = [e, void 0 === n ? null : n], e;
}
function Fr(e, n) {
  var t = xr();
  n = void 0 === n ? null : n;
  var r = t.memoizedState;
  return null !== r && null !== n && yr(n, r[1]) ? r[0] : (t.memoizedState = [e, n], e);
}
function Qr(e, n) {
  var t = xr();
  n = void 0 === n ? null : n;
  var r = t.memoizedState;
  return null !== r && null !== n && yr(n, r[1]) ? r[0] : (e = e(), t.memoizedState = [e, n], e);
}
function Hr(e, n, t) {
  var r = ut();
  ct(98 > r ? 98 : r, function () {
    e(!0);
  }), ct(97 < r ? 97 : r, function () {
    var r = fr.suspense;
    fr.suspense = void 0 === n ? null : n;
    try {
      e(!1), t();
    } finally {
      fr.suspense = r;
    }
  });
}
function jr(e, n, t) {
  var r = vl(),
    i = Qt.suspense;
  i = {
    expirationTime: r = yl(r, e, i),
    suspenseConfig: i,
    action: t,
    eagerReducer: null,
    eagerState: null,
    next: null
  };
  var l = n.pending;
  if (null === l ? i.next = i : (i.next = l.next, l.next = i), n.pending = i, l = e.alternate, e === pr || null !== l && l === pr) gr = !0, i.expirationTime = dr, pr.expirationTime = dr;else {
    if (0 === e.expirationTime && (null === l || 0 === l.expirationTime) && null !== (l = n.lastRenderedReducer)) try {
      var a = n.lastRenderedState,
        o = l(a, t);
      if (i.eagerReducer = l, i.eagerState = o, mt(o, a)) return;
    } catch (e) {}
    bl(e, r);
  }
}
function Wr() {}
var Or = {
    readContext: _t,
    useCallback: vr,
    useContext: vr,
    useEffect: vr,
    useImperativeHandle: vr,
    useLayoutEffect: vr,
    useMemo: vr,
    useReducer: vr,
    useRef: vr,
    useState: vr,
    useDebugValue: vr,
    useResponder: vr,
    useDeferredValue: vr,
    useTransition: vr,
    useEvent: vr
  },
  Br = {
    readContext: _t,
    useCallback: Ur,
    useContext: _t,
    useEffect: Nr,
    useImperativeHandle: function (e, n, t) {
      return t = null !== t && void 0 !== t ? t.concat([e]) : null, Cr(4, 2, Ar.bind(null, n, e), t);
    },
    useLayoutEffect: function (e, n) {
      return Cr(4, 2, e, n);
    },
    useMemo: function (e, n) {
      var t = Tr();
      return n = void 0 === n ? null : n, e = e(), t.memoizedState = [e, n], e;
    },
    useReducer: function (e, n, t) {
      var r = Tr();
      return n = void 0 !== t ? t(n) : n, r.memoizedState = r.baseState = n, e = (e = r.queue = {
        pending: null,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }).dispatch = jr.bind(null, pr, e), [r.memoizedState, e];
    },
    useRef: function (e) {
      return e = {
        current: e
      }, Tr().memoizedState = e;
    },
    useState: wr,
    useDebugValue: Dr,
    useResponder: sr,
    useDeferredValue: function (e, n) {
      var t = wr(e),
        r = t[0],
        i = t[1];
      return Nr(function () {
        var t = fr.suspense;
        fr.suspense = void 0 === n ? null : n;
        try {
          i(e);
        } finally {
          fr.suspense = t;
        }
      }, [e, n]), r;
    },
    useTransition: function (e) {
      var n = wr(!1),
        t = n[0];
      return n = n[1], [Ur(Hr.bind(null, n, e), [n, e]), t];
    },
    useEvent: function () {}
  },
  Lr = {
    readContext: _t,
    useCallback: Fr,
    useContext: _t,
    useEffect: zr,
    useImperativeHandle: Mr,
    useLayoutEffect: Ir,
    useMemo: Qr,
    useReducer: Er,
    useRef: Rr,
    useState: function () {
      return Er(Sr);
    },
    useDebugValue: Dr,
    useResponder: sr,
    useDeferredValue: function (e, n) {
      var t = Er(Sr),
        r = t[0],
        i = t[1];
      return zr(function () {
        var t = fr.suspense;
        fr.suspense = void 0 === n ? null : n;
        try {
          i(e);
        } finally {
          fr.suspense = t;
        }
      }, [e, n]), r;
    },
    useTransition: function (e) {
      var n = Er(Sr),
        t = n[0];
      return n = n[1], [Fr(Hr.bind(null, n, e), [n, e]), t];
    },
    useEvent: Wr
  },
  Vr = {
    readContext: _t,
    useCallback: Fr,
    useContext: _t,
    useEffect: zr,
    useImperativeHandle: Mr,
    useLayoutEffect: Ir,
    useMemo: Qr,
    useReducer: kr,
    useRef: Rr,
    useState: function () {
      return kr(Sr);
    },
    useDebugValue: Dr,
    useResponder: sr,
    useDeferredValue: function (e, n) {
      var t = kr(Sr),
        r = t[0],
        i = t[1];
      return zr(function () {
        var t = fr.suspense;
        fr.suspense = void 0 === n ? null : n;
        try {
          i(e);
        } finally {
          fr.suspense = t;
        }
      }, [e, n]), r;
    },
    useTransition: function (e) {
      var n = kr(Sr),
        t = n[0];
      return n = n[1], [Fr(Hr.bind(null, n, e), [n, e]), t];
    },
    useEvent: Wr
  },
  Yr = be.ReactCurrentOwner,
  qr = !1;
function Xr(e, n, t, r) {
  n.child = null === e ? Gt(n, null, t, r) : Kt(n, e.child, t, r);
}
function $r(e, n, t, r, i) {
  t = t.render;
  var l = n.ref;
  return Ct(n, i), r = br(e, n, t, r, l, i), null === e || qr ? (n.effectTag |= 1, Xr(e, n, r, i), n.child) : (n.updateQueue = e.updateQueue, n.effectTag &= -517, e.expirationTime <= i && (e.expirationTime = 0), di(e, n, i));
}
function Kr(e, n, t, r, i, l) {
  if (null === e) {
    var a = t.type;
    return "function" != typeof a || $l(a) || void 0 !== a.defaultProps || null !== t.compare || void 0 !== t.defaultProps ? ((e = Jl(t.type, null, r, null, n.mode, l)).ref = n.ref, e.return = n, n.child = e) : (n.tag = 15, n.type = a, Gr(e, n, a, r, i, l));
  }
  return a = e.child, i < l && (i = a.memoizedProps, (t = null !== (t = t.compare) ? t : vt)(i, r) && e.ref === n.ref) ? di(e, n, l) : (n.effectTag |= 1, (e = Gl(a, r)).ref = n.ref, e.return = n, n.child = e);
}
function Gr(e, n, t, r, i, l) {
  return null !== e && vt(e.memoizedProps, r) && e.ref === n.ref && (qr = !1, i < l) ? (n.expirationTime = e.expirationTime, di(e, n, l)) : Zr(e, n, t, r, l);
}
function Jr(e, n) {
  var t = n.ref;
  (null === e && null !== t || null !== e && e.ref !== t) && (n.effectTag |= 128);
}
function Zr(e, n, t, r, i) {
  var l = Fn(t) ? Dn : An.current;
  return l = Un(n, l), Ct(n, i), t = br(e, n, t, r, l, i), null === e || qr ? (n.effectTag |= 1, Xr(e, n, t, i), n.child) : (n.updateQueue = e.updateQueue, n.effectTag &= -517, e.expirationTime <= i && (e.expirationTime = 0), di(e, n, i));
}
function ei(e, n, t, r, i) {
  if (Fn(t)) {
    var l = !0;
    Wn(n);
  } else l = !1;
  if (Ct(n, i), null === n.stateNode) null !== e && (e.alternate = null, n.alternate = null, n.effectTag |= 2), Bt(n, t, r), Vt(n, t, r, i), r = !0;else if (null === e) {
    var a = n.stateNode,
      o = n.memoizedProps;
    a.props = o;
    var u = a.context,
      s = t.contextType;
    "object" == typeof s && null !== s ? s = _t(s) : s = Un(n, s = Fn(t) ? Dn : An.current);
    var c = t.getDerivedStateFromProps,
      f = "function" == typeof c || "function" == typeof a.getSnapshotBeforeUpdate;
    f || "function" != typeof a.UNSAFE_componentWillReceiveProps && "function" != typeof a.componentWillReceiveProps || (o !== r || u !== s) && Lt(n, a, r, s), Nt = !1;
    var d = n.memoizedState;
    a.state = d, Ut(n, r, a, i), u = n.memoizedState, o !== r || d !== u || Mn.current || Nt ? ("function" == typeof c && (jt(n, t, c, r), u = n.memoizedState), (o = Nt || Ot(n, t, o, r, d, u, s)) ? (f || "function" != typeof a.UNSAFE_componentWillMount && "function" != typeof a.componentWillMount || ("function" == typeof a.componentWillMount && a.componentWillMount(), "function" == typeof a.UNSAFE_componentWillMount && a.UNSAFE_componentWillMount()), "function" == typeof a.componentDidMount && (n.effectTag |= 4)) : ("function" == typeof a.componentDidMount && (n.effectTag |= 4), n.memoizedProps = r, n.memoizedState = u), a.props = r, a.state = u, a.context = s, r = o) : ("function" == typeof a.componentDidMount && (n.effectTag |= 4), r = !1);
  } else a = n.stateNode, It(e, n), o = n.memoizedProps, a.props = n.type === n.elementType ? o : Tt(n.type, o), u = a.context, "object" == typeof (s = t.contextType) && null !== s ? s = _t(s) : s = Un(n, s = Fn(t) ? Dn : An.current), (f = "function" == typeof (c = t.getDerivedStateFromProps) || "function" == typeof a.getSnapshotBeforeUpdate) || "function" != typeof a.UNSAFE_componentWillReceiveProps && "function" != typeof a.componentWillReceiveProps || (o !== r || u !== s) && Lt(n, a, r, s), Nt = !1, u = n.memoizedState, a.state = u, Ut(n, r, a, i), d = n.memoizedState, o !== r || u !== d || Mn.current || Nt ? ("function" == typeof c && (jt(n, t, c, r), d = n.memoizedState), (c = Nt || Ot(n, t, o, r, u, d, s)) ? (f || "function" != typeof a.UNSAFE_componentWillUpdate && "function" != typeof a.componentWillUpdate || ("function" == typeof a.componentWillUpdate && a.componentWillUpdate(r, d, s), "function" == typeof a.UNSAFE_componentWillUpdate && a.UNSAFE_componentWillUpdate(r, d, s)), "function" == typeof a.componentDidUpdate && (n.effectTag |= 4), "function" == typeof a.getSnapshotBeforeUpdate && (n.effectTag |= 256)) : ("function" != typeof a.componentDidUpdate || o === e.memoizedProps && u === e.memoizedState || (n.effectTag |= 4), "function" != typeof a.getSnapshotBeforeUpdate || o === e.memoizedProps && u === e.memoizedState || (n.effectTag |= 256), n.memoizedProps = r, n.memoizedState = d), a.props = r, a.state = d, a.context = s, r = c) : ("function" != typeof a.componentDidUpdate || o === e.memoizedProps && u === e.memoizedState || (n.effectTag |= 4), "function" != typeof a.getSnapshotBeforeUpdate || o === e.memoizedProps && u === e.memoizedState || (n.effectTag |= 256), r = !1);
  return ni(e, n, t, r, l, i);
}
function ni(e, n, t, r, i, l) {
  Jr(e, n);
  var a = 0 != (64 & n.effectTag);
  if (!r && !a) return i && On(n, t, !1), di(e, n, l);
  r = n.stateNode, Yr.current = n;
  var o = a && "function" != typeof t.getDerivedStateFromError ? null : r.render();
  return n.effectTag |= 1, null !== e && a ? (n.child = Kt(n, e.child, null, l), n.child = Kt(n, null, o, l)) : Xr(e, n, o, l), n.memoizedState = r.state, i && On(n, t, !0), n.child;
}
function ti(e) {
  var n = e.stateNode;
  n.pendingContext ? Hn(0, n.pendingContext, n.pendingContext !== n.context) : n.context && Hn(0, n.context, !1), rr(e, n.containerInfo);
}
var ri,
  ii,
  li,
  ai,
  oi = {
    dehydrated: null,
    retryTime: 0
  };
function ui(e, n, t) {
  var r,
    i = n.mode,
    l = n.pendingProps,
    a = or.current,
    o = !1;
  if ((r = 0 != (64 & n.effectTag)) || (r = 0 != (2 & a) && (null === e || null !== e.memoizedState)), r ? (o = !0, n.effectTag &= -65) : null !== e && null === e.memoizedState || void 0 === l.fallback || !0 === l.unstable_avoidThisFallback || (a |= 1), zn(or, 1 & a), null === e) {
    if (o) {
      if (o = l.fallback, (l = Zl(null, i, 0, null)).return = n, 0 == (2 & n.mode)) for (e = null !== n.memoizedState ? n.child.child : n.child, l.child = e; null !== e;) e.return = l, e = e.sibling;
      return (t = Zl(o, i, t, null)).return = n, l.sibling = t, n.memoizedState = oi, n.child = l, t;
    }
    return i = l.children, n.memoizedState = null, n.child = Gt(n, null, i, t);
  }
  if (null !== e.memoizedState) {
    if (i = (e = e.child).sibling, o) {
      if (l = l.fallback, (t = Gl(e, e.pendingProps)).return = n, 0 == (2 & n.mode) && (o = null !== n.memoizedState ? n.child.child : n.child) !== e.child) for (t.child = o; null !== o;) o.return = t, o = o.sibling;
      return (i = Gl(i, l)).return = n, t.sibling = i, t.childExpirationTime = 0, n.memoizedState = oi, n.child = t, i;
    }
    return t = Kt(n, e.child, l.children, t), n.memoizedState = null, n.child = t;
  }
  if (e = e.child, o) {
    if (o = l.fallback, (l = Zl(null, i, 0, null)).return = n, l.child = e, null !== e && (e.return = l), 0 == (2 & n.mode)) for (e = null !== n.memoizedState ? n.child.child : n.child, l.child = e; null !== e;) e.return = l, e = e.sibling;
    return (t = Zl(o, i, t, null)).return = n, l.sibling = t, t.effectTag |= 2, l.childExpirationTime = 0, n.memoizedState = oi, n.child = l, t;
  }
  return n.memoizedState = null, n.child = Kt(n, e, l.children, t);
}
function si(e, n) {
  e.expirationTime < n && (e.expirationTime = n);
  var t = e.alternate;
  null !== t && t.expirationTime < n && (t.expirationTime = n), Rt(e.return, n);
}
function ci(e, n, t, r, i, l) {
  var a = e.memoizedState;
  null === a ? e.memoizedState = {
    isBackwards: n,
    rendering: null,
    renderingStartTime: 0,
    last: r,
    tail: t,
    tailExpiration: 0,
    tailMode: i,
    lastEffect: l
  } : (a.isBackwards = n, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = t, a.tailExpiration = 0, a.tailMode = i, a.lastEffect = l);
}
function fi(e, n, t) {
  var r = n.pendingProps,
    i = r.revealOrder,
    l = r.tail;
  if (Xr(e, n, r.children, t), 0 != (2 & (r = or.current))) r = 1 & r | 2, n.effectTag |= 64;else {
    if (null !== e && 0 != (64 & e.effectTag)) e: for (e = n.child; null !== e;) {
      if (13 === e.tag) null !== e.memoizedState && si(e, t);else if (19 === e.tag) si(e, t);else if (null !== e.child) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === n) break e;
      for (; null === e.sibling;) {
        if (null === e.return || e.return === n) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (zn(or, r), 0 == (2 & n.mode)) n.memoizedState = null;else switch (i) {
    case "forwards":
      for (t = n.child, i = null; null !== t;) null !== (e = t.alternate) && null === ur(e) && (i = t), t = t.sibling;
      null === (t = i) ? (i = n.child, n.child = null) : (i = t.sibling, t.sibling = null), ci(n, !1, i, t, l, n.lastEffect);
      break;
    case "backwards":
      for (t = null, i = n.child, n.child = null; null !== i;) {
        if (null !== (e = i.alternate) && null === ur(e)) {
          n.child = i;
          break;
        }
        e = i.sibling, i.sibling = t, t = i, i = e;
      }
      ci(n, !0, t, null, l, n.lastEffect);
      break;
    case "together":
      ci(n, !1, null, null, void 0, n.lastEffect);
      break;
    default:
      n.memoizedState = null;
  }
  return n.child;
}
function di(e, n, t) {
  null !== e && (n.dependencies = e.dependencies);
  var r = n.expirationTime;
  if (0 !== r && _l(r), n.childExpirationTime < t) return null;
  if (null !== e && n.child !== e.child) throw Error("Resuming work not yet implemented.");
  if (null !== n.child) {
    for (t = Gl(e = n.child, e.pendingProps), n.child = t, t.return = n; null !== e.sibling;) e = e.sibling, (t = t.sibling = Gl(e, e.pendingProps)).return = n;
    t.sibling = null;
  }
  return n.child;
}
function pi(e, n, t, r) {
  for (var i = n.child; null !== i;) {
    if (5 === i.tag) {
      var l = i.stateNode;
      t && r && (l = Rn(l)), mn(e, l.node);
    } else if (6 === i.tag) {
      if (l = i.stateNode, t && r) throw Error("Not yet implemented.");
      mn(e, l.node);
    } else if (4 !== i.tag) {
      if (13 === i.tag && 0 != (4 & i.effectTag) && (l = null !== i.memoizedState)) {
        var a = i.child;
        if (null !== a && (null !== a.child && (a.child.return = a, pi(e, a, !0, l)), null !== (l = a.sibling))) {
          l.return = i, i = l;
          continue;
        }
      }
      if (null !== i.child) {
        i.child.return = i, i = i.child;
        continue;
      }
    }
    if (i === n) break;
    for (; null === i.sibling;) {
      if (null === i.return || i.return === n) return;
      i = i.return;
    }
    i.sibling.return = i.return, i = i.sibling;
  }
}
function hi(e, n) {
  switch (e.tailMode) {
    case "hidden":
      n = e.tail;
      for (var t = null; null !== n;) null !== n.alternate && (t = n), n = n.sibling;
      null === t ? e.tail = null : t.sibling = null;
      break;
    case "collapsed":
      t = e.tail;
      for (var r = null; null !== t;) null !== t.alternate && (r = t), t = t.sibling;
      null === r ? n || null === e.tail ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function mi(e, n, t) {
  var r = n.pendingProps;
  switch (n.tag) {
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
      return Fn(n.type) && Qn(), null;
    case 3:
      return ir(), Nn(Mn), Nn(An), (e = n.stateNode).pendingContext && (e.context = e.pendingContext, e.pendingContext = null), ii(n), null;
    case 5:
      ar(n);
      var i = tr(nr.current);
      if (t = n.type, null !== e && null != n.stateNode) li(e, n, t, r, i), e.ref !== n.ref && (n.effectTag |= 128);else {
        if (!r) {
          if (null === n.stateNode) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
          return null;
        }
        tr(Zt.current), e = Sn, Sn += 2, t = xn(t);
        var l = Ze(null, Le, r, t.validAttributes);
        i = un(e, t.uiViewClassName, i, l, n), e = new En(e, t, r, n), ri(e = {
          node: i,
          canonical: e
        }, n, !1, !1), n.stateNode = e, null !== n.ref && (n.effectTag |= 128);
      }
      return null;
    case 6:
      if (e && null != n.stateNode) ai(e, n, e.memoizedProps, r);else {
        if ("string" != typeof r && null === n.stateNode) throw Error("We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue.");
        e = tr(nr.current), i = tr(Zt.current), n.stateNode = kn(r, e, i, n);
      }
      return null;
    case 13:
      return Nn(or), r = n.memoizedState, 0 != (64 & n.effectTag) ? (n.expirationTime = t, n) : (r = null !== r, i = !1, null !== e && (i = null !== (t = e.memoizedState), r || null === t || null !== (t = e.child.sibling) && (null !== (l = n.firstEffect) ? (n.firstEffect = t, t.nextEffect = l) : (n.firstEffect = n.lastEffect = t, t.nextEffect = null), t.effectTag = 8)), r && !i && 0 != (2 & n.mode) && (null === e && !0 !== n.memoizedProps.unstable_avoidThisFallback || 0 != (1 & or.current) ? Gi === Wi && (Gi = Li) : (Gi !== Wi && Gi !== Li || (Gi = Vi), 0 !== tl && null !== Xi && (ia(Xi, Ki), la(Xi, tl)))), r && (n.effectTag |= 4), null);
    case 4:
      return ir(), ii(n), null;
    case 10:
      return Pt(n), null;
    case 17:
      return Fn(n.type) && Qn(), null;
    case 19:
      if (Nn(or), null === (r = n.memoizedState)) return null;
      if (i = 0 != (64 & n.effectTag), null === (l = r.rendering)) {
        if (i) hi(r, !1);else if (Gi !== Wi || null !== e && 0 != (64 & e.effectTag)) for (e = n.child; null !== e;) {
          if (null !== (l = ur(e))) {
            for (n.effectTag |= 64, hi(r, !1), null !== (e = l.updateQueue) && (n.updateQueue = e, n.effectTag |= 4), null === r.lastEffect && (n.firstEffect = null), n.lastEffect = r.lastEffect, e = t, r = n.child; null !== r;) t = e, (i = r).effectTag &= 2, i.nextEffect = null, i.firstEffect = null, i.lastEffect = null, null === (l = i.alternate) ? (i.childExpirationTime = 0, i.expirationTime = t, i.child = null, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null) : (i.childExpirationTime = l.childExpirationTime, i.expirationTime = l.expirationTime, i.child = l.child, i.memoizedProps = l.memoizedProps, i.memoizedState = l.memoizedState, i.updateQueue = l.updateQueue, t = l.dependencies, i.dependencies = null === t ? null : {
              expirationTime: t.expirationTime,
              firstContext: t.firstContext,
              responders: t.responders
            }), r = r.sibling;
            return zn(or, 1 & or.current | 2), n.child;
          }
          e = e.sibling;
        }
      } else {
        if (!i) if (null !== (e = ur(l))) {
          if (n.effectTag |= 64, i = !0, null !== (e = e.updateQueue) && (n.updateQueue = e, n.effectTag |= 4), hi(r, !0), null === r.tail && "hidden" === r.tailMode && !l.alternate) return null !== (n = n.lastEffect = r.lastEffect) && (n.nextEffect = null), null;
        } else 2 * ot() - r.renderingStartTime > r.tailExpiration && 1 < t && (n.effectTag |= 64, i = !0, hi(r, !1), n.expirationTime = n.childExpirationTime = t - 1);
        r.isBackwards ? (l.sibling = n.child, n.child = l) : (null !== (e = r.last) ? e.sibling = l : n.child = l, r.last = l);
      }
      return null !== r.tail ? (0 === r.tailExpiration && (r.tailExpiration = ot() + 500), e = r.tail, r.rendering = e, r.tail = e.sibling, r.lastEffect = n.lastEffect, r.renderingStartTime = ot(), e.sibling = null, n = or.current, zn(or, i ? 1 & n | 2 : 1 & n), e) : null;
  }
  throw Error("Unknown unit of work tag (" + n.tag + "). This error is likely caused by a bug in React. Please file an issue.");
}
function gi(e) {
  switch (e.tag) {
    case 1:
      Fn(e.type) && Qn();
      var n = e.effectTag;
      return 4096 & n ? (e.effectTag = -4097 & n | 64, e) : null;
    case 3:
      if (ir(), Nn(Mn), Nn(An), 0 != (64 & (n = e.effectTag))) throw Error("The root failed to unmount after an error. This is likely a bug in React. Please file an issue.");
      return e.effectTag = -4097 & n | 64, e;
    case 5:
      return ar(e), null;
    case 13:
      return Nn(or), 4096 & (n = e.effectTag) ? (e.effectTag = -4097 & n | 64, e) : null;
    case 19:
      return Nn(or), null;
    case 4:
      return ir(), null;
    case 10:
      return Pt(e), null;
    default:
      return null;
  }
}
function vi(e, n) {
  return {
    value: e,
    source: n,
    stack: bt(n)
  };
}
if (ri = function (e, n, t, r) {
  for (var i = n.child; null !== i;) {
    if (5 === i.tag) {
      var l = i.stateNode;
      t && r && (l = Rn(l)), hn(e.node, l.node);
    } else if (6 === i.tag) {
      if (l = i.stateNode, t && r) throw Error("Not yet implemented.");
      hn(e.node, l.node);
    } else if (4 !== i.tag) {
      if (13 === i.tag && 0 != (4 & i.effectTag) && (l = null !== i.memoizedState)) {
        var a = i.child;
        if (null !== a && (null !== a.child && (a.child.return = a, ri(e, a, !0, l)), null !== (l = a.sibling))) {
          l.return = i, i = l;
          continue;
        }
      }
      if (null !== i.child) {
        i.child.return = i, i = i.child;
        continue;
      }
    }
    if (i === n) break;
    for (; null === i.sibling;) {
      if (null === i.return || i.return === n) return;
      i = i.return;
    }
    i.sibling.return = i.return, i = i.sibling;
  }
}, ii = function (e) {
  var n = e.stateNode;
  if (null !== e.firstEffect) {
    var t = n.containerInfo,
      r = pn(t);
    pi(r, e, !1, !1), n.pendingChildren = r, e.effectTag |= 4, gn(t, r);
  }
}, li = function (e, n, t, r) {
  t = e.stateNode;
  var i = e.memoizedProps;
  if ((e = null === n.firstEffect) && i === r) n.stateNode = t;else {
    var l = n.stateNode;
    tr(Zt.current);
    var a = null;
    i !== r && (i = Ze(null, i, r, l.canonical.viewConfig.validAttributes), l.canonical.currentProps = r, a = i), e && null === a ? n.stateNode = t : (r = a, l = t.node, t = {
      node: e ? null !== r ? dn(l, r) : sn(l) : null !== r ? fn(l, r) : cn(l),
      canonical: t.canonical
    }, n.stateNode = t, e ? n.effectTag |= 4 : ri(t, n, !1, !1));
  }
}, ai = function (e, n, t, r) {
  t !== r ? (e = tr(nr.current), t = tr(Zt.current), n.stateNode = kn(r, e, t, n), n.effectTag |= 4) : n.stateNode = e.stateNode;
}, "function" != typeof u.ReactFiberErrorDialog.showErrorDialog) throw Error("Expected ReactFiberErrorDialog.showErrorDialog to be a function.");
var yi = "function" == typeof WeakSet ? WeakSet : Set;
function bi(e, n) {
  var t,
    r = n.source,
    i = n.stack;
  null === i && null !== r && (i = bt(r)), n = {
    componentName: null !== r ? Qe(r.type) : null,
    componentStack: null !== i ? i : "",
    error: n.value,
    errorBoundary: null,
    errorBoundaryName: null,
    errorBoundaryFound: !1,
    willRetry: !1
  }, null !== e && 1 === e.tag && (n.errorBoundary = e.stateNode, n.errorBoundaryName = Qe(e.type), n.errorBoundaryFound = !0, n.willRetry = !0);
  try {
    t = n, !1 !== u.ReactFiberErrorDialog.showErrorDialog(t) && console.error(t.error);
  } catch (e) {
    setTimeout(function () {
      throw e;
    });
  }
}
function Ti(e, n) {
  try {
    n.props = e.memoizedProps, n.state = e.memoizedState, n.componentWillUnmount();
  } catch (n) {
    Ol(e, n);
  }
}
function xi(e) {
  var n = e.ref;
  if (null !== n) if ("function" == typeof n) try {
    n(null);
  } catch (n) {
    Ol(e, n);
  } else n.current = null;
}
function Si(e, n) {
  switch (n.tag) {
    case 0:
    case 11:
    case 15:
    case 22:
      return;
    case 1:
      if (256 & n.effectTag && null !== e) {
        var t = e.memoizedProps,
          r = e.memoizedState;
        n = (e = n.stateNode).getSnapshotBeforeUpdate(n.elementType === n.type ? t : Tt(n.type, t), r), e.__reactInternalSnapshotBeforeUpdate = n;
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
function Ei(e, n) {
  if (null !== (n = null !== (n = n.updateQueue) ? n.lastEffect : null)) {
    var t = n = n.next;
    do {
      if ((t.tag & e) === e) {
        var r = t.destroy;
        t.destroy = void 0, void 0 !== r && r();
      }
      t = t.next;
    } while (t !== n);
  }
}
function ki(e, n) {
  if (null !== (n = null !== (n = n.updateQueue) ? n.lastEffect : null)) {
    var t = n = n.next;
    do {
      if ((t.tag & e) === e) {
        var r = t.create;
        t.destroy = r();
      }
      t = t.next;
    } while (t !== n);
  }
}
function wi(e, n, t) {
  switch (t.tag) {
    case 0:
    case 11:
    case 15:
    case 22:
      return void ki(3, t);
    case 1:
      if (e = t.stateNode, 4 & t.effectTag) if (null === n) e.componentDidMount();else {
        var r = t.elementType === t.type ? n.memoizedProps : Tt(t.type, n.memoizedProps);
        e.componentDidUpdate(r, n.memoizedState, e.__reactInternalSnapshotBeforeUpdate);
      }
      return void (null !== (n = t.updateQueue) && Ft(t, n, e));
    case 3:
      if (null !== (n = t.updateQueue)) {
        if (e = null, null !== t.child) switch (t.child.tag) {
          case 5:
            e = t.child.stateNode.canonical;
            break;
          case 1:
            e = t.child.stateNode;
        }
        Ft(t, n, e);
      }
      return;
    case 5:
      if (null === n && 4 & t.effectTag) throw Error("The current renderer does not support mutation. This error is likely caused by a bug in React. Please file an issue.");
      return;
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
function Pi(e, n, t) {
  switch ("function" == typeof Yl && Yl(n), n.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
    case 22:
      if (null !== (e = n.updateQueue) && null !== (e = e.lastEffect)) {
        var r = e.next;
        ct(97 < t ? 97 : t, function () {
          var e = r;
          do {
            var t = e.destroy;
            if (void 0 !== t) {
              var i = n;
              try {
                t();
              } catch (e) {
                Ol(i, e);
              }
            }
            e = e.next;
          } while (e !== r);
        });
      }
      break;
    case 1:
      xi(n), "function" == typeof (t = n.stateNode).componentWillUnmount && Ti(n, t);
      break;
    case 5:
      xi(n);
      break;
    case 4:
      pn(n.stateNode.containerInfo);
  }
}
function Ri(e) {
  var n = e.alternate;
  e.return = null, e.child = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.alternate = null, e.firstEffect = null, e.lastEffect = null, e.pendingProps = null, e.memoizedProps = null, e.stateNode = null, null !== n && Ri(n);
}
function Ci(e, n) {
  switch (n.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
    case 22:
      return void Ei(3, n);
    case 12:
      return;
    case 13:
      return null !== n.memoizedState && (il = ot()), void _i(n);
    case 19:
      return void _i(n);
  }
  e: {
    switch (n.tag) {
      case 1:
      case 5:
      case 6:
      case 20:
        break e;
      case 3:
      case 4:
        break e;
    }
    throw Error("This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue.");
  }
}
function _i(e) {
  var n = e.updateQueue;
  if (null !== n) {
    e.updateQueue = null;
    var t = e.stateNode;
    null === t && (t = e.stateNode = new yi()), n.forEach(function (n) {
      var r = Ll.bind(null, e, n);
      t.has(n) || (t.add(n), n.then(r, r));
    });
  }
}
var Ni = "function" == typeof WeakMap ? WeakMap : Map;
function zi(e, n, t) {
  (t = At(t, null)).tag = 3, t.payload = {
    element: null
  };
  var r = n.value;
  return t.callback = function () {
    ol || (ol = !0, ul = r), bi(e, n);
  }, t;
}
function Ii(e, n, t) {
  (t = At(t, null)).tag = 3;
  var r = e.type.getDerivedStateFromError;
  if ("function" == typeof r) {
    var i = n.value;
    t.payload = function () {
      return bi(e, n), r(i);
    };
  }
  var l = e.stateNode;
  return null !== l && "function" == typeof l.componentDidCatch && (t.callback = function () {
    "function" != typeof r && (null === sl ? sl = new Set([this]) : sl.add(this), bi(e, n));
    var t = n.stack;
    this.componentDidCatch(n.value, {
      componentStack: null !== t ? t : ""
    });
  }), t;
}
var Ai,
  Mi = Math.ceil,
  Di = be.ReactCurrentDispatcher,
  Ui = be.ReactCurrentOwner,
  Fi = 0,
  Qi = 8,
  Hi = 16,
  ji = 32,
  Wi = 0,
  Oi = 1,
  Bi = 2,
  Li = 3,
  Vi = 4,
  Yi = 5,
  qi = Fi,
  Xi = null,
  $i = null,
  Ki = 0,
  Gi = Wi,
  Ji = null,
  Zi = 1073741823,
  el = 1073741823,
  nl = null,
  tl = 0,
  rl = !1,
  il = 0,
  ll = 500,
  al = null,
  ol = !1,
  ul = null,
  sl = null,
  cl = !1,
  fl = null,
  dl = 90,
  pl = null,
  hl = 0,
  ml = null,
  gl = 0;
function vl() {
  return (48 & qi) !== Fi ? 1073741821 - (ot() / 10 | 0) : 0 !== gl ? gl : gl = 1073741821 - (ot() / 10 | 0);
}
function yl(e, n, t) {
  if (0 == (2 & (n = n.mode))) return 1073741823;
  var r = ut();
  if (0 == (4 & n)) return 99 === r ? 1073741823 : 1073741822;
  if ((qi & Hi) !== Fi) return Ki;
  if (null !== t) e = 1073741821 - 25 * (1 + ((1073741821 - e + (0 | t.timeoutMs || 5e3) / 10) / 25 | 0));else switch (r) {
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
  return null !== Xi && e === Ki && --e, e;
}
function bl(e, n) {
  if (50 < hl) throw hl = 0, ml = null, Error("Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops.");
  if (null !== (e = Tl(e, n))) {
    var t = ut();
    1073741823 === n ? (qi & Qi) !== Fi && (48 & qi) === Fi ? kl(e) : (Sl(e), qi === Fi && pt()) : Sl(e), (4 & qi) === Fi || 98 !== t && 99 !== t || (null === pl ? pl = new Map([[e, n]]) : (void 0 === (t = pl.get(e)) || t > n) && pl.set(e, n));
  }
}
function Tl(e, n) {
  e.expirationTime < n && (e.expirationTime = n);
  var t = e.alternate;
  null !== t && t.expirationTime < n && (t.expirationTime = n);
  var r = e.return,
    i = null;
  if (null === r && 3 === e.tag) i = e.stateNode;else for (; null !== r;) {
    if (t = r.alternate, r.childExpirationTime < n && (r.childExpirationTime = n), null !== t && t.childExpirationTime < n && (t.childExpirationTime = n), null === r.return && 3 === r.tag) {
      i = r.stateNode;
      break;
    }
    r = r.return;
  }
  return null !== i && (Xi === i && (_l(n), Gi === Vi && ia(i, Ki)), la(i, n)), i;
}
function xl(e) {
  var n = e.lastExpiredTime;
  if (0 !== n) return n;
  if (!ra(e, n = e.firstPendingTime)) return n;
  var t = e.lastPingedTime;
  return 2 >= (e = t > (e = e.nextKnownPendingLevel) ? t : e) && n !== e ? 0 : e;
}
function Sl(e) {
  if (0 !== e.lastExpiredTime) e.callbackExpirationTime = 1073741823, e.callbackPriority = 99, e.callbackNode = dt(kl.bind(null, e));else {
    var n = xl(e),
      t = e.callbackNode;
    if (0 === n) null !== t && (e.callbackNode = null, e.callbackExpirationTime = 0, e.callbackPriority = 90);else {
      var r = vl();
      if (1073741823 === n ? r = 99 : 1 === n || 2 === n ? r = 95 : r = 0 >= (r = 10 * (1073741821 - n) - 10 * (1073741821 - r)) ? 99 : 250 >= r ? 98 : 5250 >= r ? 97 : 95, null !== t) {
        var i = e.callbackPriority;
        if (e.callbackExpirationTime === n && i >= r) return;
        t !== et && Vn(t);
      }
      e.callbackExpirationTime = n, e.callbackPriority = r, n = 1073741823 === n ? dt(kl.bind(null, e)) : ft(r, El.bind(null, e), {
        timeout: 10 * (1073741821 - n) - ot()
      }), e.callbackNode = n;
    }
  }
}
function El(e, n) {
  if (gl = 0, n) {
    n = vl();
    var t = e.lastExpiredTime;
    return (0 === t || t > n) && (e.lastExpiredTime = n), Sl(e), null;
  }
  if (0 === (t = xl(e))) return null;
  if (n = e.callbackNode, (48 & qi) !== Fi) throw Error("Should not already be working.");
  Hl();
  var r = t,
    i = qi;
  qi |= Hi;
  var l = Rl();
  for (e === Xi && r === Ki || wl(e, r);;) try {
    Il();
    break;
  } catch (n) {
    Pl(e, n);
  }
  if (wt(), Di.current = l, qi = i, null !== $i ? i = Wi : (Xi = null, i = Gi), i !== Wi) {
    if (i === Bi && (i = Nl(e, t = 2 < t ? 2 : t)), i === Oi) throw n = Ji, wl(e, t), ia(e, t), Sl(e), n;
    switch (r = e.finishedWork = e.current.alternate, e.finishedExpirationTime = t, i) {
      case Wi:
      case Oi:
        throw Error("Root did not complete. This is a bug in React.");
      case Bi:
        Ul(e);
        break;
      case Li:
        if (ia(e, t), t === (i = e.lastSuspendedTime) && (e.nextKnownPendingLevel = Dl(r)), 1073741823 === Zi && 10 < (r = il + ll - ot())) {
          if (rl && (0 === (l = e.lastPingedTime) || l >= t)) {
            e.lastPingedTime = t, wl(e, t);
            break;
          }
          if (0 !== (l = xl(e)) && l !== t) break;
          if (0 !== i && i !== t) {
            e.lastPingedTime = i;
            break;
          }
          e.timeoutHandle = wn(Ul.bind(null, e), r);
          break;
        }
        Ul(e);
        break;
      case Vi:
        if (ia(e, t), t === (i = e.lastSuspendedTime) && (e.nextKnownPendingLevel = Dl(r)), rl && (0 === (r = e.lastPingedTime) || r >= t)) {
          e.lastPingedTime = t, wl(e, t);
          break;
        }
        if (0 !== (r = xl(e)) && r !== t) break;
        if (0 !== i && i !== t) {
          e.lastPingedTime = i;
          break;
        }
        if (1073741823 !== el ? r = 10 * (1073741821 - el) - ot() : 1073741823 === Zi ? r = 0 : (r = 10 * (1073741821 - Zi) - 5e3, t = 10 * (1073741821 - t) - (i = ot()), 0 > (r = i - r) && (r = 0), t < (r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Mi(r / 1960)) - r) && (r = t)), 10 < r) {
          e.timeoutHandle = wn(Ul.bind(null, e), r);
          break;
        }
        Ul(e);
        break;
      case Yi:
        if (1073741823 !== Zi && null !== nl) {
          l = Zi;
          var a = nl;
          if (0 >= (r = 0 | a.busyMinDurationMs) ? r = 0 : (i = 0 | a.busyDelayMs, r = (l = ot() - (10 * (1073741821 - l) - (0 | a.timeoutMs || 5e3))) <= i ? 0 : i + r - l), 10 < r) {
            ia(e, t), e.timeoutHandle = wn(Ul.bind(null, e), r);
            break;
          }
        }
        Ul(e);
        break;
      default:
        throw Error("Unknown root exit status.");
    }
  }
  return Sl(e), e.callbackNode === n ? El.bind(null, e) : null;
}
function kl(e) {
  if ((48 & qi) !== Fi) throw Error("Should not already be working.");
  Hl();
  var n = e.lastExpiredTime,
    t = Nl(e, n = 0 !== n ? e === Xi && Ki >= n ? Ki : n : 1073741823);
  if (0 !== e.tag && t === Bi && (t = Nl(e, n = 2 < n ? 2 : n)), t === Oi) throw t = Ji, wl(e, n), ia(e, n), Sl(e), t;
  return e.finishedWork = e.current.alternate, e.finishedExpirationTime = n, Ul(e), Sl(e), null;
}
function wl(e, n) {
  e.finishedWork = null, e.finishedExpirationTime = 0;
  var t = e.timeoutHandle;
  if (-1 !== t && (e.timeoutHandle = -1, Pn(t)), null !== $i) for (t = $i.return; null !== t;) {
    var r = t;
    switch (r.tag) {
      case 1:
        null !== (r = r.type.childContextTypes) && void 0 !== r && Qn();
        break;
      case 3:
        ir(), Nn(Mn), Nn(An);
        break;
      case 5:
        ar(r);
        break;
      case 4:
        ir();
        break;
      case 13:
      case 19:
        Nn(or);
        break;
      case 10:
        Pt(r);
    }
    t = t.return;
  }
  Xi = e, $i = Gl(e.current, null), Ki = n, Gi = Wi, Ji = null, el = Zi = 1073741823, nl = null, tl = 0, rl = !1;
}
function Pl(e, n) {
  for (;;) {
    try {
      if (wt(), cr.current = Or, gr) for (var t = pr.memoizedState; null !== t;) {
        var r = t.queue;
        null !== r && (r.pending = null), t = t.next;
      }
      if (dr = 0, mr = hr = pr = null, gr = !1, null === $i || null === $i.return) return Gi = Oi, Ji = n, $i = null;
      e: {
        var i = e,
          l = $i.return,
          a = $i,
          o = n;
        if (n = Ki, a.effectTag |= 2048, a.firstEffect = a.lastEffect = null, null !== o && "object" == typeof o && "function" == typeof o.then) {
          var u = o;
          if (0 == (2 & a.mode)) {
            var s = a.alternate;
            s ? (a.updateQueue = s.updateQueue, a.memoizedState = s.memoizedState, a.expirationTime = s.expirationTime) : (a.updateQueue = null, a.memoizedState = null);
          }
          var c = 0 != (1 & or.current),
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
                  var v = At(1073741823, null);
                  v.tag = 2, Mt(a, v);
                }
                a.expirationTime = 1073741823;
                break e;
              }
              o = void 0, a = n;
              var y = i.pingCache;
              if (null === y ? (y = i.pingCache = new Ni(), o = new Set(), y.set(u, o)) : void 0 === (o = y.get(u)) && (o = new Set(), y.set(u, o)), !o.has(a)) {
                o.add(a);
                var b = Bl.bind(null, i, u, a);
                u.then(b, b);
              }
              f.effectTag |= 4096, f.expirationTime = n;
              break e;
            }
            f = f.return;
          } while (null !== f);
          o = Error((Qe(a.type) || "A React component") + " suspended while rendering, but no fallback UI was specified.\n\nAdd a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display." + bt(a));
        }
        Gi !== Yi && (Gi = Bi), o = vi(o, a), f = l;
        do {
          switch (f.tag) {
            case 3:
              u = o, f.effectTag |= 4096, f.expirationTime = n, Dt(f, zi(f, u, n));
              break e;
            case 1:
              u = o;
              var T = f.type,
                x = f.stateNode;
              if (0 == (64 & f.effectTag) && ("function" == typeof T.getDerivedStateFromError || null !== x && "function" == typeof x.componentDidCatch && (null === sl || !sl.has(x)))) {
                f.effectTag |= 4096, f.expirationTime = n, Dt(f, Ii(f, u, n));
                break e;
              }
          }
          f = f.return;
        } while (null !== f);
      }
      $i = Ml($i);
    } catch (e) {
      n = e;
      continue;
    }
    break;
  }
}
function Rl() {
  var e = Di.current;
  return Di.current = Or, null === e ? Or : e;
}
function Cl(e, n) {
  e < Zi && 2 < e && (Zi = e), null !== n && e < el && 2 < e && (el = e, nl = n);
}
function _l(e) {
  e > tl && (tl = e);
}
function Nl(e, n) {
  var t = qi;
  qi |= Hi;
  var r = Rl();
  for (e === Xi && n === Ki || wl(e, n);;) try {
    zl();
    break;
  } catch (n) {
    Pl(e, n);
  }
  if (wt(), qi = t, Di.current = r, null !== $i) throw Error("Cannot commit an incomplete root. This error is likely caused by a bug in React. Please file an issue.");
  return Xi = null, Gi;
}
function zl() {
  for (; null !== $i;) $i = Al($i);
}
function Il() {
  for (; null !== $i && !nt();) $i = Al($i);
}
function Al(e) {
  var n = Ai(e.alternate, e, Ki);
  return e.memoizedProps = e.pendingProps, null === n && (n = Ml(e)), Ui.current = null, n;
}
function Ml(e) {
  $i = e;
  do {
    var n = $i.alternate;
    if (e = $i.return, 0 == (2048 & $i.effectTag)) {
      if (n = mi(n, $i, Ki), 1 === Ki || 1 !== $i.childExpirationTime) {
        for (var t = 0, r = $i.child; null !== r;) {
          var i = r.expirationTime,
            l = r.childExpirationTime;
          i > t && (t = i), l > t && (t = l), r = r.sibling;
        }
        $i.childExpirationTime = t;
      }
      if (null !== n) return n;
      null !== e && 0 == (2048 & e.effectTag) && (null === e.firstEffect && (e.firstEffect = $i.firstEffect), null !== $i.lastEffect && (null !== e.lastEffect && (e.lastEffect.nextEffect = $i.firstEffect), e.lastEffect = $i.lastEffect), 1 < $i.effectTag && (null !== e.lastEffect ? e.lastEffect.nextEffect = $i : e.firstEffect = $i, e.lastEffect = $i));
    } else {
      if (null !== (n = gi($i))) return n.effectTag &= 2047, n;
      null !== e && (e.firstEffect = e.lastEffect = null, e.effectTag |= 2048);
    }
    if (null !== (n = $i.sibling)) return n;
    $i = e;
  } while (null !== $i);
  return Gi === Wi && (Gi = Yi), null;
}
function Dl(e) {
  var n = e.expirationTime;
  return n > (e = e.childExpirationTime) ? n : e;
}
function Ul(e) {
  var n = ut();
  return ct(99, Fl.bind(null, e, n)), null;
}
function Fl(e, n) {
  do {
    Hl();
  } while (null !== fl);
  if ((48 & qi) !== Fi) throw Error("Should not already be working.");
  var t = e.finishedWork,
    r = e.finishedExpirationTime;
  if (null === t) return null;
  if (e.finishedWork = null, e.finishedExpirationTime = 0, t === e.current) throw Error("Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue.");
  e.callbackNode = null, e.callbackExpirationTime = 0, e.callbackPriority = 90, e.nextKnownPendingLevel = 0;
  var i = Dl(t);
  if (e.firstPendingTime = i, r <= e.lastSuspendedTime ? e.firstSuspendedTime = e.lastSuspendedTime = e.nextKnownPendingLevel = 0 : r <= e.firstSuspendedTime && (e.firstSuspendedTime = r - 1), r <= e.lastPingedTime && (e.lastPingedTime = 0), r <= e.lastExpiredTime && (e.lastExpiredTime = 0), e === Xi && ($i = Xi = null, Ki = 0), 1 < t.effectTag ? null !== t.lastEffect ? (t.lastEffect.nextEffect = t, i = t.firstEffect) : i = t : i = t.firstEffect, null !== i) {
    var l = qi;
    qi |= ji, Ui.current = null, al = i;
    do {
      try {
        Ql();
      } catch (e) {
        if (null === al) throw Error("Should be working on an effect.");
        Ol(al, e), al = al.nextEffect;
      }
    } while (null !== al);
    al = i;
    do {
      try {
        for (var a = e, o = n; null !== al;) {
          var u = al.effectTag;
          if (128 & u) {
            var s = al.alternate;
            if (null !== s) {
              var c = s.ref;
              null !== c && ("function" == typeof c ? c(null) : c.current = null);
            }
          }
          switch (1038 & u) {
            case 2:
              al.effectTag &= -3;
              break;
            case 6:
              al.effectTag &= -3, Ci(al.alternate, al);
              break;
            case 1024:
              al.effectTag &= -1025;
              break;
            case 1028:
              al.effectTag &= -1025, Ci(al.alternate, al);
              break;
            case 4:
              Ci(al.alternate, al);
              break;
            case 8:
              var f = al;
              e: for (var d = a, p = f, h = o, m = p;;) if (Pi(d, m, h), null !== m.child) m.child.return = m, m = m.child;else {
                if (m === p) break;
                for (; null === m.sibling;) {
                  if (null === m.return || m.return === p) break e;
                  m = m.return;
                }
                m.sibling.return = m.return, m = m.sibling;
              }
              Ri(f);
          }
          al = al.nextEffect;
        }
      } catch (e) {
        if (null === al) throw Error("Should be working on an effect.");
        Ol(al, e), al = al.nextEffect;
      }
    } while (null !== al);
    e.current = t, al = i;
    do {
      try {
        for (u = e; null !== al;) {
          var g = al.effectTag;
          if (36 & g && wi(u, al.alternate, al), 128 & g) {
            s = void 0;
            var v = al.ref;
            if (null !== v) {
              var y = al.stateNode;
              switch (al.tag) {
                case 5:
                  s = y.canonical;
                  break;
                default:
                  s = y;
              }
              "function" == typeof v ? v(s) : v.current = s;
            }
          }
          al = al.nextEffect;
        }
      } catch (e) {
        if (null === al) throw Error("Should be working on an effect.");
        Ol(al, e), al = al.nextEffect;
      }
    } while (null !== al);
    al = null, tt(), qi = l;
  } else e.current = t;
  if (cl) cl = !1, fl = e, dl = n;else for (al = i; null !== al;) n = al.nextEffect, al.nextEffect = null, al = n;
  if (0 === (n = e.firstPendingTime) && (sl = null), 1073741823 === n ? e === ml ? hl++ : (hl = 0, ml = e) : hl = 0, "function" == typeof Vl && Vl(t.stateNode, r), Sl(e), ol) throw ol = !1, e = ul, ul = null, e;
  return (qi & Qi) !== Fi ? null : (pt(), null);
}
function Ql() {
  for (; null !== al;) {
    var e = al.effectTag;
    0 != (256 & e) && Si(al.alternate, al), 0 == (512 & e) || cl || (cl = !0, ft(97, function () {
      return Hl(), null;
    })), al = al.nextEffect;
  }
}
function Hl() {
  if (90 !== dl) {
    var e = 97 < dl ? 97 : dl;
    return dl = 90, ct(e, jl);
  }
}
function jl() {
  if (null === fl) return !1;
  var e = fl;
  if (fl = null, (48 & qi) !== Fi) throw Error("Cannot flush passive effects while already rendering.");
  var n = qi;
  for (qi |= ji, e = e.current.firstEffect; null !== e;) {
    try {
      var t = e;
      if (0 != (512 & t.effectTag)) switch (t.tag) {
        case 0:
        case 11:
        case 15:
        case 22:
          Ei(5, t), ki(5, t);
      }
    } catch (n) {
      if (null === e) throw Error("Should be working on an effect.");
      Ol(e, n);
    }
    t = e.nextEffect, e.nextEffect = null, e = t;
  }
  return qi = n, pt(), !0;
}
function Wl(e, n, t) {
  Mt(e, n = zi(e, n = vi(t, n), 1073741823)), null !== (e = Tl(e, 1073741823)) && Sl(e);
}
function Ol(e, n) {
  if (3 === e.tag) Wl(e, e, n);else for (var t = e.return; null !== t;) {
    if (3 === t.tag) {
      Wl(t, e, n);
      break;
    }
    if (1 === t.tag) {
      var r = t.stateNode;
      if ("function" == typeof t.type.getDerivedStateFromError || "function" == typeof r.componentDidCatch && (null === sl || !sl.has(r))) {
        Mt(t, e = Ii(t, e = vi(n, e), 1073741823)), null !== (t = Tl(t, 1073741823)) && Sl(t);
        break;
      }
    }
    t = t.return;
  }
}
function Bl(e, n, t) {
  var r = e.pingCache;
  null !== r && r.delete(n), Xi === e && Ki === t ? Gi === Vi || Gi === Li && 1073741823 === Zi && ot() - il < ll ? wl(e, Ki) : rl = !0 : ra(e, t) && (0 !== (n = e.lastPingedTime) && n < t || (e.lastPingedTime = t, Sl(e)));
}
function Ll(e, n) {
  var t = e.stateNode;
  null !== t && t.delete(n), 0 === (n = 0) && (n = yl(n = vl(), e, null)), null !== (e = Tl(e, n)) && Sl(e);
}
Ai = function (e, n, t) {
  var r = n.expirationTime;
  if (null !== e) {
    if (e.memoizedProps !== n.pendingProps || Mn.current) qr = !0;else {
      if (r < t) {
        switch (qr = !1, n.tag) {
          case 3:
            ti(n);
            break;
          case 5:
            lr(n);
            break;
          case 1:
            Fn(n.type) && Wn(n);
            break;
          case 4:
            rr(n, n.stateNode.containerInfo);
            break;
          case 10:
            r = n.memoizedProps.value;
            var i = n.type._context;
            zn(xt, i._currentValue2), i._currentValue2 = r;
            break;
          case 13:
            if (null !== n.memoizedState) return 0 !== (r = n.child.childExpirationTime) && r >= t ? ui(e, n, t) : (zn(or, 1 & or.current), null !== (n = di(e, n, t)) ? n.sibling : null);
            zn(or, 1 & or.current);
            break;
          case 19:
            if (r = n.childExpirationTime >= t, 0 != (64 & e.effectTag)) {
              if (r) return fi(e, n, t);
              n.effectTag |= 64;
            }
            if (null !== (i = n.memoizedState) && (i.rendering = null, i.tail = null), zn(or, or.current), !r) return null;
        }
        return di(e, n, t);
      }
      qr = !1;
    }
  } else qr = !1;
  switch (n.expirationTime = 0, n.tag) {
    case 2:
      if (r = n.type, null !== e && (e.alternate = null, n.alternate = null, n.effectTag |= 2), e = n.pendingProps, i = Un(n, An.current), Ct(n, t), i = br(null, n, r, e, i, t), n.effectTag |= 1, "object" == typeof i && null !== i && "function" == typeof i.render && void 0 === i.$$typeof) {
        if (n.tag = 1, n.memoizedState = null, n.updateQueue = null, Fn(r)) {
          var l = !0;
          Wn(n);
        } else l = !1;
        n.memoizedState = null !== i.state && void 0 !== i.state ? i.state : null, zt(n);
        var a = r.getDerivedStateFromProps;
        "function" == typeof a && jt(n, r, a, e), i.updater = Wt, n.stateNode = i, i._reactInternalFiber = n, Vt(n, r, e, t), n = ni(null, n, r, !0, l, t);
      } else n.tag = 0, Xr(null, n, i, t), n = n.child;
      return n;
    case 16:
      e: {
        if (i = n.elementType, null !== e && (e.alternate = null, n.alternate = null, n.effectTag |= 2), e = n.pendingProps, Fe(i), 1 !== i._status) throw i._result;
        switch (i = i._result, n.type = i, l = n.tag = Kl(i), e = Tt(i, e), l) {
          case 0:
            n = Zr(null, n, i, e, t);
            break e;
          case 1:
            n = ei(null, n, i, e, t);
            break e;
          case 11:
            n = $r(null, n, i, e, t);
            break e;
          case 14:
            n = Kr(null, n, i, Tt(i.type, e), r, t);
            break e;
        }
        throw Error("Element type is invalid. Received a promise that resolves to: " + i + ". Lazy element type must resolve to a class or function.");
      }
      return n;
    case 0:
      return r = n.type, i = n.pendingProps, Zr(e, n, r, i = n.elementType === r ? i : Tt(r, i), t);
    case 1:
      return r = n.type, i = n.pendingProps, ei(e, n, r, i = n.elementType === r ? i : Tt(r, i), t);
    case 3:
      if (ti(n), r = n.updateQueue, null === e || null === r) throw Error("If the root does not have an updateQueue, we should have already bailed out. This error is likely caused by a bug in React. Please file an issue.");
      return r = n.pendingProps, i = null !== (i = n.memoizedState) ? i.element : null, It(e, n), Ut(n, r, null, t), (r = n.memoizedState.element) === i ? n = di(e, n, t) : (Xr(e, n, r, t), n = n.child), n;
    case 5:
      return lr(n), r = n.pendingProps.children, Jr(e, n), Xr(e, n, r, t), n = n.child;
    case 6:
      return null;
    case 13:
      return ui(e, n, t);
    case 4:
      return rr(n, n.stateNode.containerInfo), r = n.pendingProps, null === e ? n.child = Kt(n, null, r, t) : Xr(e, n, r, t), n.child;
    case 11:
      return r = n.type, i = n.pendingProps, $r(e, n, r, i = n.elementType === r ? i : Tt(r, i), t);
    case 7:
      return Xr(e, n, n.pendingProps, t), n.child;
    case 8:
    case 12:
      return Xr(e, n, n.pendingProps.children, t), n.child;
    case 10:
      e: {
        r = n.type._context, i = n.pendingProps, a = n.memoizedProps, l = i.value;
        var o = n.type._context;
        if (zn(xt, o._currentValue2), o._currentValue2 = l, null !== a) if (o = a.value, 0 === (l = mt(o, l) ? 0 : 0 | ("function" == typeof r._calculateChangedBits ? r._calculateChangedBits(o, l) : 1073741823))) {
          if (a.children === i.children && !Mn.current) {
            n = di(e, n, t);
            break e;
          }
        } else for (null !== (o = n.child) && (o.return = n); null !== o;) {
          var u = o.dependencies;
          if (null !== u) {
            a = o.child;
            for (var s = u.firstContext; null !== s;) {
              if (s.context === r && 0 != (s.observedBits & l)) {
                1 === o.tag && ((s = At(t, null)).tag = 2, Mt(o, s)), o.expirationTime < t && (o.expirationTime = t), null !== (s = o.alternate) && s.expirationTime < t && (s.expirationTime = t), Rt(o.return, t), u.expirationTime < t && (u.expirationTime = t);
                break;
              }
              s = s.next;
            }
          } else a = 10 === o.tag && o.type === n.type ? null : o.child;
          if (null !== a) a.return = o;else for (a = o; null !== a;) {
            if (a === n) {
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
        Xr(e, n, i.children, t), n = n.child;
      }
      return n;
    case 9:
      return i = n.type, r = (l = n.pendingProps).children, Ct(n, t), r = r(i = _t(i, l.unstable_observedBits)), n.effectTag |= 1, Xr(e, n, r, t), n.child;
    case 14:
      return l = Tt(i = n.type, n.pendingProps), Kr(e, n, i, l = Tt(i.type, l), r, t);
    case 15:
      return Gr(e, n, n.type, n.pendingProps, r, t);
    case 17:
      return r = n.type, i = n.pendingProps, i = n.elementType === r ? i : Tt(r, i), null !== e && (e.alternate = null, n.alternate = null, n.effectTag |= 2), n.tag = 1, Fn(r) ? (e = !0, Wn(n)) : e = !1, Ct(n, t), Bt(n, r, i), Vt(n, r, i, t), ni(null, n, r, !0, e, t);
    case 19:
      return fi(e, n, t);
  }
  throw Error("Unknown unit of work tag (" + n.tag + "). This error is likely caused by a bug in React. Please file an issue.");
};
var Vl = null,
  Yl = null;
function ql(e) {
  if ("undefined" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) return !1;
  var n = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (n.isDisabled || !n.supportsFiber) return !0;
  try {
    var t = n.inject(e);
    Vl = function (e) {
      try {
        n.onCommitFiberRoot(t, e, void 0, 64 == (64 & e.current.effectTag));
      } catch (e) {}
    }, Yl = function (e) {
      try {
        n.onCommitFiberUnmount(t, e);
      } catch (e) {}
    };
  } catch (e) {}
  return !0;
}
function Xl(e, n, t, r) {
  this.tag = e, this.key = t, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.effectTag = 0, this.lastEffect = this.firstEffect = this.nextEffect = null, this.childExpirationTime = this.expirationTime = 0, this.alternate = null;
}
function $l(e) {
  return !(!(e = e.prototype) || !e.isReactComponent);
}
function Kl(e) {
  if ("function" == typeof e) return $l(e) ? 1 : 0;
  if (void 0 !== e && null !== e) {
    if ((e = e.$$typeof) === _e) return 11;
    if (e === Ie) return 14;
  }
  return 2;
}
function Gl(e, n) {
  var t = e.alternate;
  return null === t ? ((t = new Xl(e.tag, n, e.key, e.mode)).elementType = e.elementType, t.type = e.type, t.stateNode = e.stateNode, t.alternate = e, e.alternate = t) : (t.pendingProps = n, t.effectTag = 0, t.nextEffect = null, t.firstEffect = null, t.lastEffect = null), t.childExpirationTime = e.childExpirationTime, t.expirationTime = e.expirationTime, t.child = e.child, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, n = e.dependencies, t.dependencies = null === n ? null : {
    expirationTime: n.expirationTime,
    firstContext: n.firstContext,
    responders: n.responders
  }, t.sibling = e.sibling, t.index = e.index, t.ref = e.ref, t;
}
function Jl(e, n, t, r, i, l) {
  var a = 2;
  if (r = e, "function" == typeof e) $l(e) && (a = 1);else if ("string" == typeof e) a = 5;else e: switch (e) {
    case Ee:
      return Zl(t.children, i, l, n);
    case Ce:
      a = 8, i |= 7;
      break;
    case ke:
      a = 8, i |= 1;
      break;
    case we:
      return (e = new Xl(12, t, n, 8 | i)).elementType = we, e.type = we, e.expirationTime = l, e;
    case Ne:
      return (e = new Xl(13, t, n, i)).type = Ne, e.elementType = Ne, e.expirationTime = l, e;
    case ze:
      return (e = new Xl(19, t, n, i)).elementType = ze, e.expirationTime = l, e;
    default:
      if ("object" == typeof e && null !== e) switch (e.$$typeof) {
        case Pe:
          a = 10;
          break e;
        case Re:
          a = 9;
          break e;
        case _e:
          a = 11;
          break e;
        case Ie:
          a = 14;
          break e;
        case Ae:
          a = 16, r = null;
          break e;
        case Me:
          a = 22;
          break e;
      }
      throw Error("Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: " + (null == e ? e : typeof e) + ".");
  }
  return (n = new Xl(a, t, n, i)).elementType = e, n.type = r, n.expirationTime = l, n;
}
function Zl(e, n, t, r) {
  return (e = new Xl(7, e, r, n)).expirationTime = t, e;
}
function ea(e, n, t) {
  return (e = new Xl(6, e, null, n)).expirationTime = t, e;
}
function na(e, n, t) {
  return (n = new Xl(4, null !== e.children ? e.children : [], e.key, n)).expirationTime = t, n.stateNode = {
    containerInfo: e.containerInfo,
    pendingChildren: null,
    implementation: e.implementation
  }, n;
}
function ta(e, n, t) {
  this.tag = n, this.current = null, this.containerInfo = e, this.pingCache = this.pendingChildren = null, this.finishedExpirationTime = 0, this.finishedWork = null, this.timeoutHandle = -1, this.pendingContext = this.context = null, this.hydrate = t, this.callbackNode = null, this.callbackPriority = 90, this.lastExpiredTime = this.lastPingedTime = this.nextKnownPendingLevel = this.lastSuspendedTime = this.firstSuspendedTime = this.firstPendingTime = 0;
}
function ra(e, n) {
  var t = e.firstSuspendedTime;
  return e = e.lastSuspendedTime, 0 !== t && t >= n && e <= n;
}
function ia(e, n) {
  var t = e.firstSuspendedTime,
    r = e.lastSuspendedTime;
  t < n && (e.firstSuspendedTime = n), (r > n || 0 === t) && (e.lastSuspendedTime = n), n <= e.lastPingedTime && (e.lastPingedTime = 0), n <= e.lastExpiredTime && (e.lastExpiredTime = 0);
}
function la(e, n) {
  n > e.firstPendingTime && (e.firstPendingTime = n);
  var t = e.firstSuspendedTime;
  0 !== t && (n >= t ? e.firstSuspendedTime = e.lastSuspendedTime = e.nextKnownPendingLevel = 0 : n >= e.lastSuspendedTime && (e.lastSuspendedTime = n + 1), n > e.nextKnownPendingLevel && (e.nextKnownPendingLevel = n));
}
function aa(e) {
  var n = e._reactInternalFiber;
  if (void 0 === n) {
    if ("function" == typeof e.render) throw Error("Unable to find node on an unmounted component.");
    throw Error("Argument appears to not be a ReactComponent. Keys: " + Object.keys(e));
  }
  return null === (e = Oe(n)) ? null : e.stateNode;
}
function oa(e, n, t, r) {
  var i = n.current,
    l = vl(),
    a = Qt.suspense;
  l = yl(l, i, a);
  e: if (t) {
    t = t._reactInternalFiber;
    n: {
      if (He(t) !== t || 1 !== t.tag) throw Error("Expected subtree parent to be a mounted class component. This error is likely caused by a bug in React. Please file an issue.");
      var o = t;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break n;
          case 1:
            if (Fn(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break n;
            }
        }
        o = o.return;
      } while (null !== o);
      throw Error("Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue.");
    }
    if (1 === t.tag) {
      var u = t.type;
      if (Fn(u)) {
        t = jn(t, u, o);
        break e;
      }
    }
    t = o;
  } else t = In;
  return null === n.context ? n.context = t : n.pendingContext = t, (n = At(l, a)).payload = {
    element: e
  }, null !== (r = void 0 === r ? null : r) && (n.callback = r), Mt(i, n), bl(i, l), l;
}
function ua(e, n, t) {
  var r = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return {
    $$typeof: Se,
    key: null == r ? null : "" + r,
    children: e,
    containerInfo: n,
    implementation: t
  };
}
function sa(e) {
  return null == e ? null : "number" == typeof e ? e : e._nativeTag ? e._nativeTag : e.canonical && e.canonical._nativeTag ? e.canonical._nativeTag : null == (e = aa(e)) ? e : e.canonical ? e.canonical._nativeTag : e._nativeTag;
}
en = function (e, n) {
  var t = qi;
  qi |= 1;
  try {
    return e(n);
  } finally {
    (qi = t) === Fi && pt();
  }
};
var ca,
  fa,
  da = new Map();
ca = {
  findFiberByHostInstance: ye,
  bundleType: 0,
  version: "16.13.0",
  rendererPackageName: "react-native-renderer",
  rendererConfig: {
    getInspectorDataForViewTag: function () {
      throw Error("getInspectorDataForViewTag() is not available in production");
    },
    getInspectorDataForViewAtPoint: function () {
      throw Error("getInspectorDataForViewAtPoint() is not available in production.");
    }.bind(null, sa)
  }
}, fa = ca.findFiberByHostInstance, ql({
  bundleType: ca.bundleType,
  version: ca.version,
  rendererPackageName: ca.rendererPackageName,
  rendererConfig: ca.rendererConfig,
  overrideHookState: null,
  overrideProps: null,
  setSuspenseHandler: null,
  scheduleUpdate: null,
  currentDispatcherRef: be.ReactCurrentDispatcher,
  findHostInstanceByFiber: function (e) {
    return null === (e = Oe(e)) ? null : e.stateNode;
  },
  findFiberByHostInstance: function (e) {
    return fa ? fa(e) : null;
  },
  findHostInstancesForRefresh: null,
  scheduleRefresh: null,
  scheduleRoot: null,
  setRefreshHandler: null,
  getCurrentFiber: null
}), l.createPortal = function (e, n) {
  return ua(e, n, null, 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null);
}, l.dispatchCommand = function (e, n, t) {
  null != e._nativeTag && (e._internalInstanceHandle ? nativeFabricUIManager.dispatchCommand(e._internalInstanceHandle.stateNode.node, n, t) : u.UIManager.dispatchViewManagerCommand(e._nativeTag, n, t));
}, l.findHostInstance_DEPRECATED = function (e) {
  return null == e ? null : e._nativeTag ? e : e.canonical && e.canonical._nativeTag ? e.canonical : null == (e = aa(e)) ? e : e.canonical ? e.canonical : e;
}, l.findNodeHandle = sa, l.render = function (e, n, t) {
  var r = da.get(n);
  if (!r) {
    r = new ta(n, 0, !1);
    var i = new Xl(3, null, null, 0);
    r.current = i, i.stateNode = r, zt(i), da.set(n, r);
  }
  oa(e, r, null, t);
  e: if (e = r.current, e.child) switch (e.child.tag) {
    case 5:
      e = e.child.stateNode.canonical;
      break e;
    default:
      e = e.child.stateNode;
  } else e = null;
  return e;
}, l.stopSurface = function (e) {
  var n = da.get(e);
  n && oa(null, n, null, function () {
    da.delete(e);
  });
}, l.unmountComponentAtNode = function (e) {
  this.stopSurface(e);
};
}
