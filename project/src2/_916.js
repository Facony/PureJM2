/*!
 * module 916
 * deps: [1,481,155,156,157,159,162,890,912]
 */
export default function __module_916__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.ShortCardinalCSSpropertyValidator = void 0;
var o = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  u = t(r(d[4])),
  s = t(r(d[5])),
  f = t(r(d[6])),
  c = r(d[7]);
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
var p = /\s+/,
  S = function (t) {
    (0, u.default)(R, t);
    var S,
      v,
      y = (S = R, v = h(), function () {
        var t,
          o = (0, f.default)(S);
        if (v) {
          var n = (0, f.default)(this).constructor;
          t = Reflect.construct(o, arguments, n);
        } else t = o.apply(this, arguments);
        return (0, s.default)(this, t);
      });
    function R(t, o) {
      var l;
      return (0, n.default)(this, R), (l = y.call(this, t)).directions = o, l;
    }
    return (0, l.default)(R, [{
      key: "normalizeInlineCSSValue",
      value: function (t) {
        var n;
        if ('number' == typeof t) return new c.ShortMergeRequest((n = {}, (0, o.default)(n, this.directions.top, t), (0, o.default)(n, this.directions.right, t), (0, o.default)(n, this.directions.bottom, t), (0, o.default)(n, this.directions.left, t), n));
        var l,
          u,
          s,
          f,
          h = t.split(p);
        return 4 === h.length ? new c.ShortMergeRequest((l = {}, (0, o.default)(l, this.directions.top, h[0]), (0, o.default)(l, this.directions.right, h[1]), (0, o.default)(l, this.directions.bottom, h[2]), (0, o.default)(l, this.directions.left, h[3]), l)) : 3 === h.length ? new c.ShortMergeRequest((u = {}, (0, o.default)(u, this.directions.top, h[0]), (0, o.default)(u, this.directions.right, h[1]), (0, o.default)(u, this.directions.bottom, h[2]), (0, o.default)(u, this.directions.left, h[1]), u)) : 2 === h.length ? new c.ShortMergeRequest((s = {}, (0, o.default)(s, this.directions.top, h[0]), (0, o.default)(s, this.directions.right, h[1]), (0, o.default)(s, this.directions.bottom, h[0]), (0, o.default)(s, this.directions.left, h[1]), s)) : 1 === h.length ? new c.ShortMergeRequest((f = {}, (0, o.default)(f, this.directions.top, h[0]), (0, o.default)(f, this.directions.right, h[0]), (0, o.default)(f, this.directions.bottom, h[0]), (0, o.default)(f, this.directions.left, h[0]), f)) : null;
      }
    }, {
      key: "normalizeNativeValue",
      value: function (t) {
        return this.normalizeInlineCSSValue(t);
      }
    }]), R;
  }(r(d[8]).ShortCSSPropertyValidator);
e.ShortCardinalCSSpropertyValidator = S;
}
