/*!
 * module 772
 * deps: [1,773,774,775,776,760,777,778,771]
 */
export default function __module_772__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), Object.defineProperty(e, "acc", {
  enumerable: !0,
  get: function () {
    return n.default;
  }
}), Object.defineProperty(e, "color", {
  enumerable: !0,
  get: function () {
    return u.default;
  }
}), Object.defineProperty(e, "diff", {
  enumerable: !0,
  get: function () {
    return f.default;
  }
}), Object.defineProperty(e, "diffClamp", {
  enumerable: !0,
  get: function () {
    return o.default;
  }
}), Object.defineProperty(e, "interpolate", {
  enumerable: !0,
  get: function () {
    return l.default;
  }
}), Object.defineProperty(e, "Extrapolate", {
  enumerable: !0,
  get: function () {
    return l.Extrapolate;
  }
}), Object.defineProperty(e, "interpolateColors", {
  enumerable: !0,
  get: function () {
    return c.default;
  }
}), Object.defineProperty(e, "onChange", {
  enumerable: !0,
  get: function () {
    return p.default;
  }
}), Object.defineProperty(e, "useCode", {
  enumerable: !0,
  get: function () {
    return b.default;
  }
});
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  l = function (t, n) {
    if (!n && t && t.__esModule) return t;
    if (null === t || "object" != typeof t && "function" != typeof t) return {
      default: t
    };
    var u = y(n);
    if (u && u.has(t)) return u.get(t);
    var f = {},
      o = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var l in t) if ("default" !== l && Object.prototype.hasOwnProperty.call(t, l)) {
      var c = o ? Object.getOwnPropertyDescriptor(t, l) : null;
      c && (c.get || c.set) ? Object.defineProperty(f, l, c) : f[l] = t[l];
    }
    f.default = t, u && u.set(t, f);
    return f;
  }(r(d[5])),
  c = t(r(d[6])),
  p = t(r(d[7])),
  b = t(r(d[8]));
function y(t) {
  if ("function" != typeof WeakMap) return null;
  var n = new WeakMap(),
    u = new WeakMap();
  return (y = function (t) {
    return t ? u : n;
  })(t);
}

}
