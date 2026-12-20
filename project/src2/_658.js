/*!
 * module 658
 * deps: [659]
 */
export default function __module_658__(g,r,i,a,m,e,d) {
'use strict';

Object.defineProperty(e, '__esModule', {
  value: !0
});
var t = r(d[0]);
var n,
  o = (n = t) && 'object' == typeof n && 'default' in n ? n : {
    default: n
  };
function f(t) {
  return "Minified Redux error #" + t + "; visit https://redux.js.org/Errors?code=" + t + " for the full message or use the non-minified dev environment for full errors. ";
}
var u = 'function' == typeof Symbol && Symbol.observable || '@@observable',
  c = function () {
    return Math.random().toString(36).substring(7).split('').join('.');
  },
  p = {
    INIT: "@@redux/INIT" + c(),
    REPLACE: "@@redux/REPLACE" + c(),
    PROBE_UNKNOWN_ACTION: function () {
      return "@@redux/PROBE_UNKNOWN_ACTION" + c();
    }
  };
function l(t) {
  if ('object' != typeof t || null === t) return !1;
  for (var n = t; null !== Object.getPrototypeOf(n);) n = Object.getPrototypeOf(n);
  return Object.getPrototypeOf(t) === n;
}
function y(t) {
  Object.keys(t).forEach(function (n) {
    var o = t[n];
    if (void 0 === o(void 0, {
      type: p.INIT
    })) throw new Error(f(12));
    if (void 0 === o(void 0, {
      type: p.PROBE_UNKNOWN_ACTION()
    })) throw new Error(f(13));
  });
}
function v(t, n) {
  return function () {
    return n(t.apply(this, arguments));
  };
}
function h() {
  for (var t = arguments.length, n = new Array(t), o = 0; o < t; o++) n[o] = arguments[o];
  return 0 === n.length ? function (t) {
    return t;
  } : 1 === n.length ? n[0] : n.reduce(function (t, n) {
    return function () {
      return t(n.apply(void 0, arguments));
    };
  });
}
e.__DO_NOT_USE__ActionTypes = p, e.applyMiddleware = function () {
  for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++) n[u] = arguments[u];
  return function (t) {
    return function () {
      var u = t.apply(void 0, arguments),
        c = function () {
          throw new Error(f(15));
        },
        p = {
          getState: u.getState,
          dispatch: function () {
            return c.apply(void 0, arguments);
          }
        },
        l = n.map(function (t) {
          return t(p);
        });
      return c = h.apply(void 0, l)(u.dispatch), o.default(o.default({}, u), {}, {
        dispatch: c
      });
    };
  };
}, e.bindActionCreators = function (t, n) {
  if ('function' == typeof t) return v(t, n);
  if ('object' != typeof t || null === t) throw new Error(f(16));
  var o = {};
  for (var u in t) {
    var c = t[u];
    'function' == typeof c && (o[u] = v(c, n));
  }
  return o;
}, e.combineReducers = function (t) {
  for (var n = Object.keys(t), o = {}, u = 0; u < n.length; u++) {
    var c = n[u];
    'function' == typeof t[c] && (o[c] = t[c]);
  }
  var p,
    l = Object.keys(o);
  try {
    y(o);
  } catch (t) {
    p = t;
  }
  return function (t, n) {
    if (void 0 === t && (t = {}), p) throw p;
    for (var u = !1, c = {}, y = 0; y < l.length; y++) {
      var v = l[y],
        h = o[v],
        s = t[v],
        w = h(s, n);
      if (void 0 === w) throw n && n.type, new Error(f(14));
      c[v] = w, u = u || w !== s;
    }
    return (u = u || l.length !== Object.keys(t).length) ? c : t;
  };
}, e.compose = h, e.createStore = function t(n, o, c) {
  var y;
  if ('function' == typeof o && 'function' == typeof c || 'function' == typeof c && 'function' == typeof arguments[3]) throw new Error(f(0));
  if ('function' == typeof o && void 0 === c && (c = o, o = void 0), void 0 !== c) {
    if ('function' != typeof c) throw new Error(f(1));
    return c(t)(n, o);
  }
  if ('function' != typeof n) throw new Error(f(2));
  var v = n,
    h = o,
    s = [],
    w = s,
    E = !1;
  function b() {
    w === s && (w = s.slice());
  }
  function O() {
    if (E) throw new Error(f(3));
    return h;
  }
  function N(t) {
    if ('function' != typeof t) throw new Error(f(4));
    if (E) throw new Error(f(5));
    var n = !0;
    return b(), w.push(t), function () {
      if (n) {
        if (E) throw new Error(f(6));
        n = !1, b();
        var o = w.indexOf(t);
        w.splice(o, 1), s = null;
      }
    };
  }
  function _(t) {
    if (!l(t)) throw new Error(f(7));
    if (void 0 === t.type) throw new Error(f(8));
    if (E) throw new Error(f(9));
    try {
      E = !0, h = v(h, t);
    } finally {
      E = !1;
    }
    for (var n = s = w, o = 0; o < n.length; o++) (0, n[o])();
    return t;
  }
  return _({
    type: p.INIT
  }), (y = {
    dispatch: _,
    subscribe: N,
    getState: O,
    replaceReducer: function (t) {
      if ('function' != typeof t) throw new Error(f(10));
      v = t, _({
        type: p.REPLACE
      });
    }
  })[u] = function () {
    var t,
      n = N;
    return (t = {
      subscribe: function (t) {
        if ('object' != typeof t || null === t) throw new Error(f(11));
        function o() {
          t.next && t.next(O());
        }
        return o(), {
          unsubscribe: n(o)
        };
      }
    })[u] = function () {
      return this;
    }, t;
  }, y;
};
}
