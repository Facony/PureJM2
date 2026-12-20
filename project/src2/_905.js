/*!
 * module 905
 * deps: [1,155,156,157,159,162,896]
 */
export default function __module_905__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.LongEnumerationListCSSPropertyValidator = void 0;
var n = t(r(d[1])),
  o = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  f = t(r(d[5]));
function c(t, n) {
  var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
  if (o) return (o = o.call(t)).next.bind(o);
  if (Array.isArray(t) || (o = s(t)) || n && t && "number" == typeof t.length) {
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
function s(t, n) {
  if (t) {
    if ("string" == typeof t) return y(t, n);
    var o = Object.prototype.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? y(t, n) : void 0;
  }
}
function y(t, n) {
  (null == n || n > t.length) && (n = t.length);
  for (var o = 0, l = new Array(n); o < n; o++) l[o] = t[o];
  return l;
}
function v() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var p = /\s+/,
  h = function (t) {
    (0, l.default)(S, t);
    var s,
      y,
      h = (s = S, y = v(), function () {
        var t,
          n = (0, f.default)(s);
        if (y) {
          var o = (0, f.default)(this).constructor;
          t = Reflect.construct(n, arguments, o);
        } else t = n.apply(this, arguments);
        return (0, u.default)(this, t);
      });
    function S(t, o) {
      var l;
      return (0, n.default)(this, S), (l = h.call(this, t)).allowedList = o, l;
    }
    return (0, o.default)(S, [{
      key: "normalizeRawInlineCSSValue",
      value: function (t) {
        for (var n, o = [], l = c(t.split(p)); !(n = l()).done;) {
          var u = n.value;
          -1 !== this.allowedList.indexOf(u) && o.push(u);
        }
        return o.length > 0 ? o : null;
      }
    }]), S;
  }(r(d[6]).LongCSSPropertyValidator);
e.LongEnumerationListCSSPropertyValidator = h;
}
