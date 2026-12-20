/*!
 * module 1696
 * deps: [1,58,155,156,157,159,162,55,1669,1680,1666,1681]
 */
export default function __module_1696__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  f = t(r(d[2])),
  u = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  h = t(r(d[7])),
  s = r(d[8]),
  p = r(d[9]),
  v = t(r(d[10])),
  y = r(d[11]);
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
var R = function (t) {
  (0, l.default)(P, t);
  var v,
    R,
    w = (v = P, R = x(), function () {
      var t,
        n = (0, c.default)(v);
      if (R) {
        var f = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, f);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function P() {
    return (0, f.default)(this, P), w.apply(this, arguments);
  }
  return (0, u.default)(P, [{
    key: "render",
    value: function () {
      var t = this.props,
        f = t.children,
        u = t.x,
        l = t.y,
        o = t.width,
        c = t.height,
        v = t.xlinkHref,
        x = t.href,
        R = void 0 === x ? v : x,
        w = R && R.match(p.idPattern),
        P = w && w[1];
      return P || console.warn('Invalid `href` prop for `Use` element, expected a href like "#id", but got: "' + R + '"'), h.default.createElement(y.RNSVGUse, (0, n.default)({
        ref: this.refMethod
      }, (0, s.withoutXY)(this, t), {
        href: P,
        x: u,
        y: l,
        width: o,
        height: c
      }), f);
    }
  }]), P;
}(v.default);
e.default = R, R.displayName = 'Use', R.defaultProps = {
  x: 0,
  y: 0,
  width: 0,
  height: 0
};
}
