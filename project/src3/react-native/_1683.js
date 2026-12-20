/*!
 * module 1683
 * deps: [1,58,155,156,157,159,162,55,1669,1666,1681]
 */
export default function __module_1683__(g,r,i,a,m,e,d) {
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
  s = t(r(d[7])),
  y = r(d[8]),
  p = t(r(d[9])),
  h = r(d[10]);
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
var x = function (t) {
  (0, c.default)(_, t);
  var p,
    x,
    R = (p = _, x = v(), function () {
      var t,
        u = (0, o.default)(p);
      if (x) {
        var n = (0, o.default)(this).constructor;
        t = Reflect.construct(u, arguments, n);
      } else t = u.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function _() {
    return (0, n.default)(this, _), R.apply(this, arguments);
  }
  return (0, f.default)(_, [{
    key: "render",
    value: function () {
      var t = this.props,
        n = t.cx,
        f = t.cy,
        c = t.rx,
        l = t.ry;
      return s.default.createElement(h.RNSVGEllipse, (0, u.default)({
        ref: this.refMethod
      }, (0, y.extract)(this, t), {
        cx: n,
        cy: f,
        rx: c,
        ry: l
      }));
    }
  }]), _;
}(p.default);
e.default = x, x.displayName = 'Ellipse', x.defaultProps = {
  cx: 0,
  cy: 0,
  rx: 0,
  ry: 0
};
}
