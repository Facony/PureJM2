/*!
 * module 1709
 * deps: [1,58,155,156,157,159,162,55,1669,1691,1681]
 */
export default function __module_1709__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  o = t(r(d[4])),
  c = t(r(d[5])),
  l = t(r(d[6])),
  h = t(r(d[7])),
  s = r(d[8]),
  p = t(r(d[9])),
  y = r(d[10]);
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
var R = function (t) {
  (0, o.default)(x, t);
  var p,
    R,
    w = (p = x, R = v(), function () {
      var t,
        n = (0, l.default)(p);
      if (R) {
        var u = (0, l.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function x() {
    return (0, u.default)(this, x), w.apply(this, arguments);
  }
  return (0, f.default)(x, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.x,
        f = t.y,
        o = t.width,
        c = t.height,
        l = t.children;
      return h.default.createElement(y.RNSVGForeignObject, (0, n.default)({
        ref: this.refMethod
      }, (0, s.withoutXY)(this, t), {
        x: u,
        y: f,
        width: o,
        height: c
      }), l);
    }
  }]), x;
}(p.default);
e.default = R, R.displayName = 'ForeignObject', R.defaultProps = {
  x: '0%',
  y: '0%',
  width: '100%',
  height: '100%'
};
}
