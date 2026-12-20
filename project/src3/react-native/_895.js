/*!
 * module 895
 * deps: [1,155,156,157,159,162,896,898]
 */
export default function __module_895__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongFontFamilyPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = r(d[6]),
  y = t(r(d[7]));
function s(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = p(t)) || n && t && "number" == typeof t.length) {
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
function p(t, n) {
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
function h() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var b = /,\s*/,
  S = function (t) {
    (0, u.default)(S, t);
    var c,
      p,
      v = (c = S, p = h(), function () {
        var t,
          n = (0, f.default)(c);
        if (p) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, l.default)(this, t);
      });
    function S() {
      return (0, n.default)(this, S), v.apply(this, arguments);
    }
    return (0, o.default)(S, [{
      key: "normalizeRawInlineCSSValue",
      value: function (t) {
        for (var n, o = s(t.split(b)); !(n = o()).done;) {
          var u = n.value,
            l = (0, y.default)(u),
            f = l.length && this.config.isFontSupported(l);
          if (f) return 'string' == typeof f ? f : l;
        }
        return null;
      }
    }, {
      key: "normalizeNativeValue",
      value: function (t) {
        return this.normalizeInlineCSSValue(t);
      }
    }]), S;
  }(c.LongCSSPropertyValidator);
e.LongFontFamilyPropertyValidator = S;
}
