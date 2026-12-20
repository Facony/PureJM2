/*!
 * module 125
 * deps: [8,126,19,49,28,3,127,5]
 */
export default function __module_125__(g,r,i,a,m,e,d) {
'use strict';

var t = r(d[0])(r(d[1])),
  n = r(d[2]),
  l = (r(d[3]), r(d[4]), r(d[5])),
  u = null;
function o() {
  return u || (u = r(d[6])), u();
}
var c = 16.666666666666668,
  f = [],
  s = [],
  v = [],
  h = [],
  I = [],
  T = {},
  b = 1,
  p = null,
  w = !1;
function k() {
  var t = v.indexOf(null);
  return -1 === t && (t = v.length), t;
}
function x(t, n) {
  var l = b++,
    u = k();
  return v[u] = l, f[u] = t, s[u] = n, l;
}
function y(t, n, l) {
  r(d[7])(t <= b, 'Tried to call timer with ID %s but no such timer exists.', t);
  var u = v.indexOf(t);
  if (-1 !== u) {
    var h = s[u],
      I = f[u];
    if (I && h) {
      'setInterval' !== h && q(u);
      try {
        'setTimeout' === h || 'setInterval' === h || 'setImmediate' === h ? I() : 'requestAnimationFrame' === h ? I(o()) : 'requestIdleCallback' === h ? I({
          timeRemaining: function () {
            return Math.max(0, c - (o() - n));
          },
          didTimeout: !!l
        }) : console.error('Tried to call a callback with invalid type: ' + h);
      } catch (t) {
        p ? p.push(t) : p = [t];
      }
    } else console.error('No callback found for timerID ' + t);
  }
}
function C() {
  if (0 === h.length) return !1;
  var t = h;
  h = [];
  for (var n = 0; n < t.length; ++n) y(t[n], 0);
  return h.length > 0;
}
function q(t) {
  v[t] = null, f[t] = null, s[t] = null;
}
function A(t) {
  if (null != t) {
    var n = v.indexOf(t);
    if (-1 !== n) {
      var l = s[n];
      q(n), 'setImmediate' !== l && 'requestIdleCallback' !== l && N(t);
    }
  }
}
var D,
  O = {
    setTimeout: function (t, n) {
      for (var l = arguments.length, u = new Array(l > 2 ? l - 2 : 0), o = 2; o < l; o++) u[o - 2] = arguments[o];
      var c = x(function () {
        return t.apply(void 0, u);
      }, 'setTimeout');
      return F(c, n || 0, Date.now(), !1), c;
    },
    setInterval: function (t, n) {
      for (var l = arguments.length, u = new Array(l > 2 ? l - 2 : 0), o = 2; o < l; o++) u[o - 2] = arguments[o];
      var c = x(function () {
        return t.apply(void 0, u);
      }, 'setInterval');
      return F(c, n || 0, Date.now(), !0), c;
    },
    setImmediate: function (t) {
      for (var n = arguments.length, l = new Array(n > 1 ? n - 1 : 0), u = 1; u < n; u++) l[u - 1] = arguments[u];
      var o = x(function () {
        return t.apply(void 0, l);
      }, 'setImmediate');
      return h.push(o), o;
    },
    requestAnimationFrame: function (t) {
      var n = x(t, 'requestAnimationFrame');
      return F(n, 1, Date.now(), !1), n;
    },
    requestIdleCallback: function (t, n) {
      0 === I.length && E(!0);
      var l = n && n.timeout,
        u = x(null != l ? function (n) {
          var l = T[u];
          return l && (O.clearTimeout(l), delete T[u]), t(n);
        } : t, 'requestIdleCallback');
      if (I.push(u), null != l) {
        var c = O.setTimeout(function () {
          var t = I.indexOf(u);
          t > -1 && (I.splice(t, 1), y(u, o(), !0)), delete T[u], 0 === I.length && E(!1);
        }, l);
        T[u] = c;
      }
      return u;
    },
    cancelIdleCallback: function (t) {
      A(t);
      var n = I.indexOf(t);
      -1 !== n && I.splice(n, 1);
      var l = T[t];
      l && (O.clearTimeout(l), delete T[t]), 0 === I.length && E(!1);
    },
    clearTimeout: function (t) {
      A(t);
    },
    clearInterval: function (t) {
      A(t);
    },
    clearImmediate: function (t) {
      A(t);
      var n = h.indexOf(t);
      -1 !== n && h.splice(n, 1);
    },
    cancelAnimationFrame: function (t) {
      A(t);
    },
    callTimers: function (t) {
      l(0 !== t.length, 'Cannot call `callTimers` with an empty list of IDs.'), p = null;
      for (var n = 0; n < t.length; n++) y(t[n], 0);
      if (p) {
        var u = p.length;
        if (u > 1) for (var o = 1; o < u; o++) O.setTimeout(function (t) {
          throw t;
        }.bind(null, p[o]), 0);
        throw p[0];
      }
    },
    callIdleCallbacks: function (t) {
      if (!(c - (o() - t) < 1)) {
        if (p = null, I.length > 0) {
          var n = I;
          I = [];
          for (var l = 0; l < n.length; ++l) y(n[l], t);
        }
        0 === I.length && E(!1), p && p.forEach(function (t) {
          return O.setTimeout(function () {
            throw t;
          }, 0);
        });
      }
    },
    callImmediates: function () {
      for (p = null; C(););
      p && p.forEach(function (t) {
        return O.setTimeout(function () {
          throw t;
        }, 0);
      });
    },
    emitTimeDriftWarning: function (t) {
      w || (w = !0, console.warn(t));
    }
  };
function F(n, u, o, c) {
  l(t.default, 'NativeTiming is available'), t.default.createTimer(n, u, o, c);
}
function N(n) {
  l(t.default, 'NativeTiming is available'), t.default.deleteTimer(n);
}
function E(n) {
  l(t.default, 'NativeTiming is available'), t.default.setSendIdleEvents(n);
}
t.default ? D = O : (console.warn("Timing native module is not available, can't set timers."), D = {
  callImmediates: O.callImmediates,
  setImmediate: O.setImmediate
}), n.setImmediatesCallback(O.callImmediates), m.exports = D;
}
