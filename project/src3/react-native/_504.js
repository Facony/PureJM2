/*!
 * module 504
 * deps: [1,481,58,448,459,505,506,511]
 */
export default function __module_504__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, s) {
  var f,
    c = (0, p.default)(s),
    v = (0, l.default)(c, 2),
    h = v[0],
    y = v[1],
    b = [];
  null != y && y.initialRouteName && b.push({
    initialRouteName: y.initialRouteName,
    parentScreens: []
  });
  var w = null == y ? void 0 : y.screens,
    O = t.replace(/\/+/g, '/').replace(/^\//, '').replace(/\?.*$/, '');
  if (O = O.endsWith('/') ? O : O + "/", void 0 === w) {
    var k = O.split('/').filter(Boolean).map(function (n, o, u) {
      var l = decodeURIComponent(n);
      return o === u.length - 1 ? {
        name: l,
        params: W(t)
      } : {
        name: l
      };
    });
    return k.length ? R(k, b) : void 0;
  }
  var S,
    A,
    E = (f = []).concat.apply(f, (0, u.default)(Object.keys(w).map(function (t) {
      return j(h, t, w, [], b, []);
    }))).sort(function (t, n) {
      if (t.pattern === n.pattern) return n.routeNames.join('>').localeCompare(t.routeNames.join('>'));
      if (t.pattern.startsWith(n.pattern)) return -1;
      if (n.pattern.startsWith(t.pattern)) return 1;
      var o = t.pattern.split('/'),
        u = n.pattern.split('/'),
        l = o.indexOf('*'),
        s = u.indexOf('*');
      return -1 === l && -1 !== s ? -1 : -1 !== l && -1 === s ? 1 : l === s ? u.length - o.length : s - l;
    });
  if (E.reduce(function (t, u) {
    if (t[u.pattern]) {
      var l = t[u.pattern].routeNames,
        s = u.routeNames;
      if (!(l.length > s.length ? s.every(function (t, n) {
        return l[n] === t;
      }) : l.every(function (t, n) {
        return s[n] === t;
      }))) throw new Error("Found conflicting screens with the same pattern. The pattern '" + u.pattern + "' resolves to both '" + l.join(' > ') + "' and '" + s.join(' > ') + "'. Patterns must be unique and cannot resolve to more than one screen.");
    }
    return (0, o.default)(t, (0, n.default)({}, u.pattern, u));
  }, {}), '/' === O) {
    var I = E.find(function (t) {
      return '' === t.path && t.routeNames.every(function (t) {
        var n;
        return !(null != (n = E.find(function (n) {
          return n.screen === t;
        })) && n.path);
      });
    });
    return I ? R(I.routeNames.map(function (n, o, u) {
      return o === u.length - 1 ? {
        name: n,
        params: W(t, I.parse)
      } : {
        name: n
      };
    }), b) : void 0;
  }
  if (!1 === h) {
    var M = x(O, E.map(function (t) {
        return (0, o.default)({}, t, {
          regex: t.regex ? new RegExp(t.regex.source + '$') : void 0
        });
      })),
      _ = M.routes,
      C = M.remainingPath;
    void 0 !== _ && (A = R(_, b), O = C, S = A);
  } else for (; O;) {
    var U = x(O, E),
      $ = U.routes,
      B = U.remainingPath;
    if (O = B, void 0 === $) {
      var D = O.split('/');
      $ = [{
        name: decodeURIComponent(D[0])
      }], D.shift(), O = D.join('/');
    }
    var T = R($, b);
    if (A) {
      for (var q; null != (F = A) && F.routes[A.index || 0].state;) {
        var F;
        A = A.routes[A.index || 0].state;
      }
      A.routes[(null == (q = A) ? void 0 : q.index) || 0].state = T;
    } else S = T;
    A = T;
  }
  if (null == A || null == S) return;
  var L = P(A),
    z = W(t, N(L.name, E));
  z && (L.params = (0, o.default)({}, L.params, z));
  return S;
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  s = t(r(d[5])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      l = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var f = l ? Object.getOwnPropertyDescriptor(t, s) : null;
      f && (f.get || f.set) ? Object.defineProperty(u, s, f) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[6])),
  p = t(r(d[7]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
function v(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = h(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var u = 0;
    return function () {
      return u >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[u++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function h(t, n) {
  if (t) {
    if ("string" == typeof t) return y(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? y(t, n) : void 0;
  }
}
function y(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var b = function () {
    for (var t, n = arguments.length, o = new Array(n), l = 0; l < n; l++) o[l] = arguments[l];
    return (t = []).concat.apply(t, (0, u.default)(o.map(function (t) {
      return t.split('/');
    }))).filter(Boolean).join('/');
  },
  x = function (t, u) {
    for (var l, s, f = t, p = function (t) {
        if (!t.regex) return "continue";
        var s = f.match(t.regex);
        if (s) {
          var p,
            c = null == (p = t.pattern) ? void 0 : p.split('/').filter(function (t) {
              return t.startsWith(':');
            }).reduce(function (t, u, l) {
              return (0, o.default)(t, (0, n.default)({}, u, s[2 * (l + 1)].replace(/\//, '')));
            }, {});
          return l = t.routeNames.map(function (t) {
            var n,
              o = u.find(function (n) {
                return n.screen === t;
              }),
              l = null == o ? void 0 : null == (n = o.path) ? void 0 : n.split('/').filter(function (t) {
                return t.startsWith(':');
              }).reduce(function (t, n) {
                var u = c[n];
                if (u) {
                  var l,
                    s = n.replace(/^:/, '').replace(/\?$/, '');
                  t[s] = null != (l = o.parse) && l[s] ? o.parse[s](u) : u;
                }
                return t;
              }, {});
            return l && Object.keys(l).length ? {
              name: t,
              params: l
            } : {
              name: t
            };
          }), f = f.replace(s[1], ''), "break";
        }
      }, c = v(u); !(s = c()).done;) {
      var h = p(s.value);
      if ("continue" !== h && "break" === h) break;
    }
    return {
      routes: l,
      remainingPath: f
    };
  },
  j = function t(n, o, l) {
    var s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
      f = arguments.length > 4 ? arguments[4] : void 0,
      p = arguments.length > 5 ? arguments[5] : void 0,
      c = arguments.length > 6 ? arguments[6] : void 0,
      v = [];
    s.push(o), p.push(o);
    var h = l[o];
    if ('string' == typeof h) {
      var y = c ? b(c, h) : h;
      v.push(w(n, o, s, y, h));
    } else if ('object' == typeof h) {
      var x;
      if ('string' == typeof h.path) {
        if (n) x = !0 !== h.exact && c ? b(c, h.path) : h.path;else {
          if (h.exact && void 0 === h.path) throw new Error("A 'path' needs to be specified when specifying 'exact: true'. If you don't want this screen in the URL, specify it as empty string, e.g. `path: ''`.");
          x = !0 !== h.exact ? b(c || '', h.path || '') : h.path || '';
        }
        v.push(w(n, o, s, x, h.path, h.parse));
      }
      h.screens && (h.initialRouteName && f.push({
        initialRouteName: h.initialRouteName,
        parentScreens: p
      }), Object.keys(h.screens).forEach(function (o) {
        var l,
          y = t(n, o, h.screens, s, f, (0, u.default)(p), null != (l = x) ? l : c);
        v.push.apply(v, (0, u.default)(y));
      }));
    }
    return s.pop(), v;
  },
  w = function (t, n, o, l, f, p) {
    return {
      screen: n,
      regex: (l = l.split('/').filter(Boolean).join('/')) ? new RegExp("^(" + l.split('/').map(function (n) {
        if (t && '*' === n) throw new Error("Please update your config to the new format to use wildcard pattern ('*'). https://reactnavigation.org/docs/5.x/configuring-links/#updating-config");
        return n.startsWith(':') ? "(([^/]+\\/)" + (n.endsWith('?') ? '?' : '') + ")" : ('*' === n ? '.*' : (0, s.default)(n)) + "\\/";
      }).join('') + ")") : void 0,
      pattern: l,
      path: f,
      routeNames: (0, u.default)(o),
      parse: p
    };
  },
  N = function (t, n) {
    for (var o, u = v(n); !(o = u()).done;) {
      var l = o.value;
      if (t === l.routeNames[l.routeNames.length - 1]) return l.parse;
    }
  },
  O = function (t, n, o) {
    for (var u, l = v(o); !(u = l()).done;) {
      var s = u.value;
      if (n.length === s.parentScreens.length) {
        for (var f = !0, p = 0; p < n.length; p++) if (0 !== n[p].localeCompare(s.parentScreens[p])) {
          f = !1;
          break;
        }
        if (f) return t !== s.initialRouteName ? s.initialRouteName : void 0;
      }
    }
  },
  k = function (t, n, u) {
    return u ? t ? {
      index: 1,
      routes: [{
        name: t
      }, n]
    } : {
      routes: [n]
    } : t ? {
      index: 1,
      routes: [{
        name: t
      }, (0, o.default)({}, n, {
        state: {
          routes: []
        }
      })]
    } : {
      routes: [(0, o.default)({}, n, {
        state: {
          routes: []
        }
      })]
    };
  },
  R = function (t, n) {
    var o,
      u = t.shift(),
      l = [],
      s = O(u.name, l, n);
    if (l.push(u.name), o = k(s, u, 0 === t.length), t.length > 0) for (var f = o; u = t.shift();) {
      s = O(u.name, l, n);
      var p = f.index || f.routes.length - 1;
      f.routes[p].state = k(s, u, 0 === t.length), t.length > 0 && (f = f.routes[p].state), l.push(u.name);
    }
    return o;
  },
  P = function (t) {
    for (var n, o = t; null != (u = o) && u.routes[o.index || 0].state;) {
      var u;
      o = o.routes[o.index || 0].state;
    }
    return o.routes[(null == (n = o) ? void 0 : n.index) || 0];
  },
  W = function (t, n) {
    var o = t.split('?')[1],
      u = f.parse(o);
    return n && Object.keys(u).forEach(function (t) {
      n[t] && 'string' == typeof u[t] && (u[t] = n[t](u[t]));
    }), Object.keys(u).length ? u : void 0;
  };
}
