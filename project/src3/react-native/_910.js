/*!
 * module 910
 * deps: [1,155,156,556,157,159,162,911,898]
 */
export default function __module_910__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortFontCSSValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  s = r(d[7]),
  p = t(r(d[8]));
function y(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = h(t)) || n && t && "number" == typeof t.length) {
    o && (t = o);
    var l = 0;
    return function () {
      return l >= t.length ? {
        done: !0
      } : {
        done: !1,
        value: t[l++]
      };
    };
  }
  throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function h(t, n) {
  if (t) {
    if ("string" == typeof t) return v(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? v(t, n) : void 0;
  }
}
function v(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, l = new Array(n); o < n; o++) l[o] = t[o];
  return l;
}
function S() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var b = /\s+/,
  C = function (t) {
    (0, u.default)(C, t);
    var s,
      h,
      v = (s = C, h = S(), function () {
        var t,
          n = (0, c.default)(s);
        if (h) {
          var o = (0, c.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, f.default)(this, t);
      });
    function C() {
      return (0, n.default)(this, C), v.apply(this, arguments);
    }
    return (0, o.default)(C, [{
      key: "normalizeInlineCSSValue",
      value: function (t) {
        var n = t.split(','),
          o = null;
        if (1 === n.length) return (0, l.default)((0, c.default)(C.prototype), "normalizeInlineCSSValue", this).call(this, n[0]);
        for (var u, f = n.splice(0, 1)[0], s = y(n); !(u = s()).done;) {
          var h = u.value,
            v = (0, p.default)(h),
            S = this.config.isFontSupported(v);
          if (S) {
            o = 'string' == typeof S ? S : v;
            break;
          }
        }
        return (0, l.default)((0, c.default)(C.prototype), "normalizeInlineCSSValue", this).call(this, f.split(b).slice(0, -1).join(' ') + ' ' + (o || 'system'));
      }
    }]), C;
  }(s.ShortCSSToReactNativeValidator);
e.ShortFontCSSValidator = C;
}
