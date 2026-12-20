/*!
 * module 1668
 * deps: [1,58,155,156,157,159,162,55,1669,1666,1681]
 */
export default function __module_1668__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var u = t(r(d[1])),
  n = t(r(d[2])),
  f = t(r(d[3])),
  c = t(r(d[4])),
  l = t(r(d[5])),
  o = t(r(d[6])),
  h = t(r(d[7])),
  s = r(d[8]),
  y = t(r(d[9])),
  p = r(d[10]);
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
  (0, c.default)(w, t);
  var y,
    R,
    x = (y = w, R = v(), function () {
      var t,
        u = (0, o.default)(y);
      if (R) {
        var n = (0, o.default)(this).constructor;
        t = Reflect.construct(u, arguments, n);
      } else t = u.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function w() {
    return (0, n.default)(this, w), x.apply(this, arguments);
  }
  return (0, f.default)(w, [{
    key: "render",
    value: function () {
      var t = this.props,
        n = t.x,
        f = t.y,
        c = t.width,
        l = t.height,
        o = t.rx,
        y = t.ry;
      return h.default.createElement(p.RNSVGRect, (0, u.default)({
        ref: this.refMethod
      }, (0, s.withoutXY)(this, t), {
        x: n,
        y: f,
        width: c,
        height: l,
        rx: o,
        ry: y
      }));
    }
  }]), w;
}(y.default);
e.default = R, R.displayName = 'Rect', R.defaultProps = {
  x: 0,
  y: 0,
  width: 0,
  height: 0
};
}
