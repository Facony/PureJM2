/*!
 * module 1438
 * deps: [1,58,448,1433]
 */
export default function __module_1438__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
  function l(u) {
    var l = {},
      f = l,
      c = o[u];
    if (c) {
      if (c[s]) throw Error("Base style cannot have includes, unexpected include in " + u + ".");
      f = (0, n.default)({}, c);
    }
    var v = t[u];
    return v && (f = (0, n.default)({}, f, v)), f === l && console.warn("Including unexisting style: " + u), f;
  }
  var c = new Set();
  return function t(n, o) {
    if (!u.isPlainObject(n)) return n;
    var c = n[s];
    var v = {};
    if (c) {
      if (!u.isArray(c)) throw Error('Include should be array');
      for (var p, b = f(c); !(p = b()).done;) {
        var h = p.value;
        if (o.has(h)) throw Error("Circular style include, including " + h);
        o.add(h), v = u.mergeWith({}, v, t(l(h), o), y), o.delete(h);
      }
    }
    var O = u.mergeWith({}, v, n, y);
    delete O[s];
    for (var j, w = f(u.keys(O)); !(j = w()).done;) {
      var P = j.value;
      O[P] = t(O[P], o);
    }
    return O;
  }(t, c);
}, e.INCLUDE = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var o = l(n);
    if (o && o.has(t)) return o.get(t);
    var u = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var v = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      v && (v.get || v.set) ? Object.defineProperty(u, c, v) : u[c] = t[c];
    }
    u.default = t, o && o.set(t, u);
    return u;
  }(r(d[3]));
function l(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    o = new WeakMap();
  return (l = function (t) {
    return t ? o : n;
  })(t);
}
function f(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = c(t)) || n && t && "number" == typeof t.length) {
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
function c(t, n) {
  if (t) {
    if ("string" == typeof t) return v(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? v(t, n) : void 0;
  }
}
function v(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, u = new Array(n); o < n; o++) u[o] = t[o];
  return u;
}
var s = '@@shoutem.theme/include';
function y(t, n) {
  var l,
    f = t;
  if (n && n[s] && (l = f && f[s] ? [].concat((0, o.default)(f[s]), (0, o.default)(n[s])) : n[s]), u.isUndefined(f) && u.isPlainObject(n)) {
    var c = u.mergeWith({}, n, function (t, n) {
      return n;
    });
    return l && (c[s] = l), c;
  }
  u.isPlainObject(f) && l && (f[s] = l);
}
e.INCLUDE = s;
}
