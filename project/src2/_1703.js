/*!
 * module 1703
 * deps: [1,58,155,156,157,159,162,55,1701,1666,1681]
 */
export default function __module_1703__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var f = t(r(d[1])),
  u = t(r(d[2])),
  n = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  o = t(r(d[6])),
  s = t(r(d[7])),
  y = t(r(d[8])),
  p = t(r(d[9])),
  v = r(d[10]);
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
var x = function (t) {
  (0, c.default)(_, t);
  var p,
    x,
    R = (p = _, x = h(), function () {
      var t,
        f = (0, o.default)(p);
      if (x) {
        var u = (0, o.default)(this).constructor;
        t = Reflect.construct(f, arguments, u);
      } else t = f.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function _() {
    return (0, u.default)(this, _), R.apply(this, arguments);
  }
  return (0, n.default)(_, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.rx,
        n = t.ry,
        c = t.r,
        l = t.cx,
        o = t.cy,
        p = t.fx,
        h = void 0 === p ? l : p,
        x = t.fy,
        R = void 0 === x ? o : x;
      return s.default.createElement(v.RNSVGRadialGradient, (0, f.default)({
        ref: this.refMethod,
        fx: h,
        fy: R,
        rx: u || c,
        ry: n || c,
        cx: l,
        cy: o
      }, (0, y.default)(t, this)));
    }
  }]), _;
}(p.default);
e.default = x, x.displayName = 'RadialGradient', x.defaultProps = {
  cx: '50%',
  cy: '50%',
  r: '50%'
};
}
