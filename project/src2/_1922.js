/*!
 * module 1922
 * deps: [1,1923,1924,1925,1926,1927,1930]
 */
export default function __module_1922__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "getStatusBarHeight", {
  enumerable: !0,
  get: function () {
    return n.getStatusBarHeight;
  }
}), Object.defineProperty(e, "BackgroundImage", {
  enumerable: !0,
  get: function () {
    return u.default;
  }
}), Object.defineProperty(e, "colors", {
  enumerable: !0,
  get: function () {
    return o.default;
  }
}), Object.defineProperty(e, "fonts", {
  enumerable: !0,
  get: function () {
    return f.default;
  }
}), Object.defineProperty(e, "ThemeProvider", {
  enumerable: !0,
  get: function () {
    return c.default;
  }
}), Object.defineProperty(e, "ThemeConsumer", {
  enumerable: !0,
  get: function () {
    return c.ThemeConsumer;
  }
}), Object.defineProperty(e, "ThemeContext", {
  enumerable: !0,
  get: function () {
    return c.ThemeContext;
  }
}), Object.defineProperty(e, "withTheme", {
  enumerable: !0,
  get: function () {
    return l.default;
  }
});
var n = r(d[1]),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  c = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = p(n);
    if (u && u.has(t)) return u.get(t);
    var o = {},
      f = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var c in t) if ("default" !== c && Object.prototype.hasOwnProperty.call(t, c)) {
      var l = f ? Object.getOwnPropertyDescriptor(t, c) : null;
      l && (l.get || l.set) ? Object.defineProperty(o, c, l) : o[c] = t[c];
    }
    o.default = t, u && u.set(t, o);
    return o;
  }(r(d[5])),
  l = t(r(d[6]));
function p(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (p = function (t) {
    return t ? u : n;
  })(t);
}

}
