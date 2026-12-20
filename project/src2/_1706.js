/*!
 * module 1706
 * deps: [1,58,155,156,157,159,162,55,1676,1690,1702,1666,1681]
 */
export default function __module_1706__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  f = t(r(d[2])),
  u = t(r(d[3])),
  o = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
  h = t(r(d[9])),
  v = t(r(d[10])),
  y = t(r(d[11])),
  R = r(d[12]);
function x() {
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
  (0, o.default)(B, t);
  var y,
    w,
    P = (y = B, w = x(), function () {
      var t,
        n = (0, c.default)(y);
      if (w) {
        var f = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, f);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function B() {
    return (0, f.default)(this, B), P.apply(this, arguments);
  }
  return (0, u.default)(B, [{
    key: "render",
    value: function () {
      var t = this.props,
        f = t.patternTransform,
        u = t.transform,
        o = t.id,
        l = t.x,
        c = t.y,
        y = t.width,
        x = t.height,
        w = t.patternUnits,
        P = t.patternContentUnits,
        B = t.children,
        U = t.viewBox,
        _ = t.preserveAspectRatio,
        A = (0, p.default)(f || u || t);
      return s.default.createElement(R.RNSVGPattern, (0, n.default)({
        ref: this.refMethod,
        name: o,
        x: l,
        y: c,
        width: y,
        height: x,
        matrix: A,
        patternTransform: A,
        patternUnits: w && v.default[w] || 0,
        patternContentUnits: P ? v.default[P] : 1
      }, (0, h.default)({
        viewBox: U,
        preserveAspectRatio: _
      })), B);
    }
  }]), B;
}(y.default);
e.default = w, w.displayName = 'Pattern', w.defaultProps = {
  x: '0%',
  y: '0%',
  width: '100%',
  height: '100%'
};
}
