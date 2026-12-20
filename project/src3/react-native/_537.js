/*!
 * module 537
 * deps: [1,459,2,538,540,541,542,539,543]
 */
export default function __module_537__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = {
  getDataUrlParts: !0,
  once: !0,
  isError: !0,
  hasOwnProperty: !0,
  stripTrailingSlash: !0,
  isIOS: !0,
  isAndroid: !0,
  tryJSONParse: !0,
  tryJSONStringify: !0,
  Base64: !0,
  ReferenceBase: !0
};
e.getDataUrlParts = function (t) {
  var n = t.includes(';base64'),
    c = t.split(','),
    f = (0, o.default)(c, 2),
    s = f[0],
    l = f[1];
  if (!s || !l) return {
    base64String: void 0,
    mediaType: void 0
  };
  s = s.replace('data:', '').replace(';base64', ''), l && l.includes('%') && (l = decodeURIComponent(l));
  n || (l = u.default.btoa(l));
  return {
    base64String: l,
    mediaType: s
  };
}, e.once = function (t, n) {
  var o,
    c = !1;
  return function () {
    if (!c) {
      c = !0;
      for (var u = arguments.length, f = new Array(u), s = 0; s < u; s++) f[s] = arguments[s];
      o = t.apply(n || this, f);
    }
    return o;
  };
}, e.isError = function (t) {
  if ('[object Error]' === Object.prototype.toString.call(t)) return !0;
  return t instanceof Error;
}, e.hasOwnProperty = function (t, n) {
  return Object.hasOwnProperty.call(t, n);
}, e.stripTrailingSlash = function (t) {
  if (!(0, f.isString)(t)) return t;
  return t.endsWith('/') ? t.slice(0, -1) : t;
}, e.tryJSONParse = function (t) {
  try {
    return t && JSON.parse(t);
  } catch (n) {
    return t;
  }
}, e.tryJSONStringify = function (t) {
  try {
    return JSON.stringify(t);
  } catch (t) {
    return null;
  }
}, Object.defineProperty(e, "Base64", {
  enumerable: !0,
  get: function () {
    return u.default;
  }
}), Object.defineProperty(e, "ReferenceBase", {
  enumerable: !0,
  get: function () {
    return p.default;
  }
}), e.isAndroid = e.isIOS = void 0;
var o = t(r(d[1])),
  c = r(d[2]),
  u = t(r(d[3])),
  f = r(d[4]);
Object.keys(f).forEach(function (t) {
  "default" !== t && "__esModule" !== t && (Object.prototype.hasOwnProperty.call(n, t) || t in e && e[t] === f[t] || Object.defineProperty(e, t, {
    enumerable: !0,
    get: function () {
      return f[t];
    }
  }));
});
var s = r(d[5]);
Object.keys(s).forEach(function (t) {
  "default" !== t && "__esModule" !== t && (Object.prototype.hasOwnProperty.call(n, t) || t in e && e[t] === s[t] || Object.defineProperty(e, t, {
    enumerable: !0,
    get: function () {
      return s[t];
    }
  }));
});
var l = r(d[6]);
Object.keys(l).forEach(function (t) {
  "default" !== t && "__esModule" !== t && (Object.prototype.hasOwnProperty.call(n, t) || t in e && e[t] === l[t] || Object.defineProperty(e, t, {
    enumerable: !0,
    get: function () {
      return l[t];
    }
  }));
});
var y = r(d[7]);
Object.keys(y).forEach(function (t) {
  "default" !== t && "__esModule" !== t && (Object.prototype.hasOwnProperty.call(n, t) || t in e && e[t] === y[t] || Object.defineProperty(e, t, {
    enumerable: !0,
    get: function () {
      return y[t];
    }
  }));
});
var p = t(r(d[8]));
var O = 'ios' === c.Platform.OS;
e.isIOS = O;
var b = 'android' === c.Platform.OS;
e.isAndroid = b;
}
