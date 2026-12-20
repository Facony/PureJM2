/*!
 * module 1707
 * deps: [1,58,155,156,157,159,162,55,1676,1669,1702,1666,1681]
 */
export default function __module_1707__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5])),
  s = t(r(d[6])),
  c = t(r(d[7])),
  h = t(r(d[8])),
  p = r(d[9]),
  v = t(r(d[10])),
  y = t(r(d[11])),
  k = r(d[12]);
function R() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var w = function (t) {
  (0, o.default)(M, t);
  var y,
    w,
    x = (y = M, w = R(), function () {
      var t,
        n = (0, s.default)(y);
      if (w) {
        var u = (0, s.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function M() {
    return (0, u.default)(this, M), x.apply(this, arguments);
  }
  return (0, f.default)(M, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.maskTransform,
        f = t.transform,
        o = t.x,
        l = t.y,
        s = t.width,
        y = t.height,
        R = t.maskUnits,
        w = t.maskContentUnits,
        x = t.children;
      return c.default.createElement(k.RNSVGMask, (0, n.default)({
        ref: this.refMethod
      }, (0, p.withoutXY)(this, t), {
        x: o,
        y: l,
        width: s,
        height: y,
        maskTransform: (0, h.default)(u || f || t),
        maskUnits: void 0 !== R ? v.default[R] : 0,
        maskContentUnits: void 0 !== w ? v.default[w] : 1
      }), x);
    }
  }]), M;
}(y.default);
e.default = w, w.displayName = 'Mask', w.defaultProps = {
  x: '0%',
  y: '0%',
  width: '100%',
  height: '100%'
};
}
