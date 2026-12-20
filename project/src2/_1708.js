/*!
 * module 1708
 * deps: [1,58,155,156,157,159,162,55,1690,1666,1681]
 */
export default function __module_1708__(g,r,i,a,m,e,d) {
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
  h = t(r(d[8])),
  p = t(r(d[9])),
  v = r(d[10]);
function k() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var y = function (t) {
  (0, o.default)(B, t);
  var p,
    y,
    R = (p = B, y = k(), function () {
      var t,
        n = (0, c.default)(p);
      if (y) {
        var f = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, f);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function B() {
    return (0, f.default)(this, B), R.apply(this, arguments);
  }
  return (0, u.default)(B, [{
    key: "render",
    value: function () {
      var t = this.props,
        f = t.id,
        u = t.viewBox,
        o = t.preserveAspectRatio,
        l = t.refX,
        c = t.refY,
        p = t.markerUnits,
        k = t.orient,
        y = t.markerWidth,
        R = t.markerHeight,
        B = t.children;
      return s.default.createElement(v.RNSVGMarker, (0, n.default)({
        ref: this.refMethod,
        name: f,
        refX: l,
        refY: c,
        orient: String(k),
        markerUnits: p,
        markerWidth: y,
        markerHeight: R
      }, (0, h.default)({
        viewBox: u,
        preserveAspectRatio: o
      })), B);
    }
  }]), B;
}(p.default);
e.default = y, y.displayName = 'Marker', y.defaultProps = {
  refX: 0,
  refY: 0,
  orient: '0',
  markerWidth: 3,
  markerHeight: 3,
  markerUnits: 'strokeWidth'
};
}
