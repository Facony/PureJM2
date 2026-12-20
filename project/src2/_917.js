/*!
 * module 917
 * deps: [1,481,155,156,157,159,162,890,912]
 */
export default function __module_917__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortDualNativepropertyValidator = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
  f = t(r(d[6])),
  s = r(d[7]);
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
var h = function (t) {
  (0, l.default)(S, t);
  var h,
    p,
    y = (h = S, p = v(), function () {
      var t,
        n = (0, f.default)(h);
      if (p) {
        var u = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function S(t, n) {
    var o;
    return (0, u.default)(this, S), (o = y.call(this, t)).directions = n, o;
  }
  return (0, o.default)(S, [{
    key: "normalizeInlineCSSValue",
    value: function () {
      return null;
    }
  }, {
    key: "normalizeNativeValue",
    value: function (t) {
      var u;
      return new s.ShortMergeRequest((u = {}, (0, n.default)(u, this.directions[0], t), (0, n.default)(u, this.directions[1], t), u));
    }
  }]), S;
}(r(d[8]).ShortCSSPropertyValidator);
e.ShortDualNativepropertyValidator = h;
}
