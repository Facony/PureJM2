/*!
 * module 512
 * deps: [1,448,58,459,506,511]
 */
export default function __module_512__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t, n) {
  if (null == t) throw Error("Got 'undefined' for the navigation state. You must pass a valid state object.");
  var c = (0, s.default)(n),
    h = (0, u.default)(c, 2),
    y = h[0],
    b = h[1],
    j = b ? w(y, b.screens) : {},
    x = '/',
    O = t,
    P = {},
    W = function () {
      for (var n = 'number' == typeof O.index ? O.index : 0, s = O.routes[n], c = void 0, h = void 0, w = l(t), b = j, W = [], _ = !0; s.name in b && _;) if (c = b[s.name].pattern, W.push(s.name), s.params && function () {
        var t,
          n,
          f = null == (t = b[s.name]) ? void 0 : t.stringify,
          l = p(Object.entries(s.params).map(function (t) {
            var n = (0, u.default)(t, 2),
              o = n[0],
              s = n[1];
            return [o, null != f && f[o] ? f[o](s) : String(s)];
          }));
        (c && (0, o.default)(P, l), w === s) && (h = (0, o.default)({}, l), null == (n = c) || n.split('/').filter(function (t) {
          return t.startsWith(':');
        }).forEach(function (t) {
          var n = v(t);
          h && delete h[n];
        }));
      }(), b[s.name].screens && void 0 !== s.state) {
        n = 'number' == typeof s.state.index ? s.state.index : s.state.routes.length - 1;
        var k = s.state.routes[n],
          E = b[s.name].screens;
        E && k.name in E ? (s = k, b = E) : _ = !1;
      } else _ = !1;
      if (void 0 === c && (c = W.join('/')), void 0 !== b[s.name] ? x += c.split('/').map(function (t) {
        var n = v(t);
        if ('*' === t) {
          if (y) throw new Error("Please update your config to the new format to use wildcard pattern ('*'). https://reactnavigation.org/docs/5.x/configuring-links/#updating-config");
          return s.name;
        }
        if (t.startsWith(':')) {
          var o = P[n];
          return void 0 === o && t.endsWith('?') ? '' : encodeURIComponent(o);
        }
        return encodeURIComponent(t);
      }).join('/') : x += encodeURIComponent(s.name), h || (h = w.params), s.state) x += '/';else if (h) {
        for (var M in h) 'undefined' === h[M] && delete h[M];
        var I = f.stringify(h);
        I && (x += "?" + I);
      }
      O = s.state;
    };
  for (; O;) W();
  return x = (x = x.replace(/\/+/g, '/')).length > 1 ? x.replace(/\/$/, '') : x;
};
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  f = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = c(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var s in t) if ("default" !== s && Object.prototype.hasOwnProperty.call(t, s)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, s) : null;
      l && (l.get || l.set) ? Object.defineProperty(u, s, l) : u[s] = t[s];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[4])),
  s = t(r(d[5]));
function c(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (c = function (t) {
    return t ? o : n;
  })(t);
}
var l = function t(n) {
  var o = 'number' == typeof n.index ? n.routes[n.index] : n.routes[n.routes.length - 1];
  return o.state ? t(o.state) : o;
};
var p = function (t) {
    return t.reduce(function (t, n) {
      var o = (0, u.default)(n, 2),
        f = o[0],
        s = o[1];
      if (t.hasOwnProperty(f)) throw new Error("A value for key '" + f + "' already exists in the object.");
      return t[f] = s, t;
    }, {});
  },
  v = function (t) {
    return t.replace(/^:/, '').replace(/\?$/, '');
  },
  h = function () {
    for (var t, o = arguments.length, u = new Array(o), f = 0; f < o; f++) u[f] = arguments[f];
    return (t = []).concat.apply(t, (0, n.default)(u.map(function (t) {
      return t.split('/');
    }))).filter(Boolean).join('/');
  },
  y = function (t, n, o) {
    var u, f;
    if ('string' == typeof n) return {
      pattern: o ? h(o, n) : n
    };
    if (t) f = !0 !== n.exact && o && n.path ? h(o, n.path) : n.path;else {
      if (n.exact && void 0 === n.path) throw new Error("A 'path' needs to be specified when specifying 'exact: true'. If you don't want this screen in the URL, specify it as empty string, e.g. `path: ''`.");
      f = !0 !== n.exact ? h(o || '', n.path || '') : n.path || '';
    }
    var s = n.screens ? w(t, n.screens, f) : void 0;
    return {
      pattern: null == (u = f) ? void 0 : u.split('/').filter(Boolean).join('/'),
      stringify: n.stringify,
      screens: s
    };
  },
  w = function (t, n, o) {
    return p(Object.entries(n).map(function (n) {
      var f = (0, u.default)(n, 2),
        s = f[0],
        c = f[1];
      return [s, y(t, c, o)];
    }));
  };
}
