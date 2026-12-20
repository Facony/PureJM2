/*!
 * module 204
 * deps: []
 */
export default function __module_204__(g,r,i,a,m,e,d) {
'use strict';

var n, t, o, l, u;
if ("undefined" == typeof window || "function" != typeof MessageChannel) {
  var s = null,
    c = null,
    f = function n() {
      if (null !== s) try {
        var t = e.unstable_now();
        s(!0, t), s = null;
      } catch (t) {
        throw setTimeout(n, 0), t;
      }
    },
    b = Date.now();
  e.unstable_now = function () {
    return Date.now() - b;
  }, n = function (t) {
    null !== s ? setTimeout(n, 0, t) : (s = t, setTimeout(f, 0));
  }, t = function (n, t) {
    c = setTimeout(n, t);
  }, o = function () {
    clearTimeout(c);
  }, l = function () {
    return !1;
  }, u = e.unstable_forceFrameRate = function () {};
} else {
  var p = window.performance,
    v = window.Date,
    w = window.setTimeout,
    y = window.clearTimeout;
  if ("undefined" != typeof console) {
    var _ = window.cancelAnimationFrame;
    "function" != typeof window.requestAnimationFrame && console.error("This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://fb.me/react-polyfills"), "function" != typeof _ && console.error("This browser doesn't support cancelAnimationFrame. Make sure that you load a polyfill in older browsers. https://fb.me/react-polyfills");
  }
  if ("object" == typeof p && "function" == typeof p.now) e.unstable_now = function () {
    return p.now();
  };else {
    var h = v.now();
    e.unstable_now = function () {
      return v.now() - h;
    };
  }
  var k = !1,
    T = null,
    x = -1,
    P = 5,
    F = 0;
  l = function () {
    return e.unstable_now() >= F;
  }, u = function () {}, e.unstable_forceFrameRate = function (n) {
    0 > n || 125 < n ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing framerates higher than 125 fps is not unsupported") : P = 0 < n ? Math.floor(1e3 / n) : 5;
  };
  var I = new MessageChannel(),
    M = I.port2;
  I.port1.onmessage = function () {
    if (null !== T) {
      var n = e.unstable_now();
      F = n + P;
      try {
        T(!0, n) ? M.postMessage(null) : (k = !1, T = null);
      } catch (n) {
        throw M.postMessage(null), n;
      }
    } else k = !1;
  }, n = function (n) {
    T = n, k || (k = !0, M.postMessage(null));
  }, t = function (n, t) {
    x = w(function () {
      n(e.unstable_now());
    }, t);
  }, o = function () {
    y(x), x = -1;
  };
}
function C(n, t) {
  var o = n.length;
  n.push(t);
  n: for (;;) {
    var l = o - 1 >>> 1,
      u = n[l];
    if (!(void 0 !== u && 0 < q(u, t))) break n;
    n[l] = t, n[o] = u, o = l;
  }
}
function A(n) {
  return void 0 === (n = n[0]) ? null : n;
}
function L(n) {
  var t = n[0];
  if (void 0 !== t) {
    var o = n.pop();
    if (o !== t) {
      n[0] = o;
      n: for (var l = 0, u = n.length; l < u;) {
        var s = 2 * (l + 1) - 1,
          c = n[s],
          f = s + 1,
          b = n[f];
        if (void 0 !== c && 0 > q(c, o)) void 0 !== b && 0 > q(b, c) ? (n[l] = b, n[f] = o, l = f) : (n[l] = c, n[s] = o, l = s);else {
          if (!(void 0 !== b && 0 > q(b, o))) break n;
          n[l] = b, n[f] = o, l = f;
        }
      }
    }
    return t;
  }
  return null;
}
function q(n, t) {
  var o = n.sortIndex - t.sortIndex;
  return 0 !== o ? o : n.id - t.id;
}
var D = [],
  R = [],
  j = 1,
  E = null,
  N = 3,
  B = !1,
  U = !1,
  W = !1;
function Y(n) {
  for (var t = A(R); null !== t;) {
    if (null === t.callback) L(R);else {
      if (!(t.startTime <= n)) break;
      L(R), t.sortIndex = t.expirationTime, C(D, t);
    }
    t = A(R);
  }
}
function z(o) {
  if (W = !1, Y(o), !U) if (null !== A(D)) U = !0, n(G);else {
    var l = A(R);
    null !== l && t(z, l.startTime - o);
  }
}
function G(n, u) {
  U = !1, W && (W = !1, o()), B = !0;
  var s = N;
  try {
    for (Y(u), E = A(D); null !== E && (!(E.expirationTime > u) || n && !l());) {
      var c = E.callback;
      if (null !== c) {
        E.callback = null, N = E.priorityLevel;
        var f = c(E.expirationTime <= u);
        u = e.unstable_now(), "function" == typeof f ? E.callback = f : E === A(D) && L(D), Y(u);
      } else L(D);
      E = A(D);
    }
    if (null !== E) var b = !0;else {
      var p = A(R);
      null !== p && t(z, p.startTime - u), b = !1;
    }
    return b;
  } finally {
    E = null, N = s, B = !1;
  }
}
function H(n) {
  switch (n) {
    case 1:
      return -1;
    case 2:
      return 250;
    case 5:
      return 1073741823;
    case 4:
      return 1e4;
    default:
      return 5e3;
  }
}
var J = u;
e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function (n) {
  n.callback = null;
}, e.unstable_continueExecution = function () {
  U || B || (U = !0, n(G));
}, e.unstable_getCurrentPriorityLevel = function () {
  return N;
}, e.unstable_getFirstCallbackNode = function () {
  return A(D);
}, e.unstable_next = function (n) {
  switch (N) {
    case 1:
    case 2:
    case 3:
      var t = 3;
      break;
    default:
      t = N;
  }
  var o = N;
  N = t;
  try {
    return n();
  } finally {
    N = o;
  }
}, e.unstable_pauseExecution = function () {}, e.unstable_requestPaint = J, e.unstable_runWithPriority = function (n, t) {
  switch (n) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      break;
    default:
      n = 3;
  }
  var o = N;
  N = n;
  try {
    return t();
  } finally {
    N = o;
  }
}, e.unstable_scheduleCallback = function (l, u, s) {
  var c = e.unstable_now();
  if ("object" == typeof s && null !== s) {
    var f = s.delay;
    f = "number" == typeof f && 0 < f ? c + f : c, s = "number" == typeof s.timeout ? s.timeout : H(l);
  } else s = H(l), f = c;
  return l = {
    id: j++,
    callback: u,
    priorityLevel: l,
    startTime: f,
    expirationTime: s = f + s,
    sortIndex: -1
  }, f > c ? (l.sortIndex = f, C(R, l), null === A(D) && l === A(R) && (W ? o() : W = !0, t(z, f - c))) : (l.sortIndex = s, C(D, l), U || B || (U = !0, n(G))), l;
}, e.unstable_shouldYield = function () {
  var n = e.unstable_now();
  Y(n);
  var t = A(D);
  return t !== E && null !== E && null !== t && null !== t.callback && t.startTime <= n && t.expirationTime < E.expirationTime || l();
}, e.unstable_wrapCallback = function (n) {
  var t = N;
  return function () {
    var o = N;
    N = t;
    try {
      return n.apply(this, arguments);
    } finally {
      N = o;
    }
  };
};
}
