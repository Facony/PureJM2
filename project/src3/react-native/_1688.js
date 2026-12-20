/*!
 * module 1688
 * deps: [1,58,155,156,157,159,162,55,1669,1666,1681]
 */
export default function __module_1688__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  c = t(r(d[5])),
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
  (0, l.default)(_, t);
  var p,
    x,
    R = (p = _, x = v(), function () {
      var t,
        n = (0, o.default)(p);
      if (x) {
        var u = (0, o.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, c.default)(this, t);
    });
  function _() {
    return (0, u.default)(this, _), R.apply(this, arguments);
  }
  return (0, f.default)(_, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.x1,
        f = t.y1,
        l = t.x2,
        c = t.y2;
      return s.default.createElement(h.RNSVGLine, (0, n.default)({
        ref: this.refMethod
      }, (0, y.extract)(this, t), {
        x1: u,
        y1: f,
        x2: l,
        y2: c
      }));
    }
  }]), _;
}(p.default);
e.default = x, x.displayName = 'Line', x.defaultProps = {
  x1: 0,
  y1: 0,
  x2: 0,
  y2: 0
};
}
