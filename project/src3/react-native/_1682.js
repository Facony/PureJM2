/*!
 * module 1682
 * deps: [1,58,155,156,157,159,162,55,1669,1666,1681]
 */
export default function __module_1682__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var u = t(r(d[1])),
  c = t(r(d[2])),
  n = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  o = t(r(d[6])),
  s = t(r(d[7])),
  p = r(d[8]),
  y = t(r(d[9])),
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
var R = function (t) {
  (0, f.default)(_, t);
  var y,
    R,
    x = (y = _, R = v(), function () {
      var t,
        u = (0, o.default)(y);
      if (R) {
        var c = (0, o.default)(this).constructor;
        t = Reflect.construct(u, arguments, c);
      } else t = u.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function _() {
    return (0, c.default)(this, _), x.apply(this, arguments);
  }
  return (0, n.default)(_, [{
    key: "render",
    value: function () {
      var t = this.props,
        c = t.cx,
        n = t.cy,
        f = t.r;
      return s.default.createElement(h.RNSVGCircle, (0, u.default)({
        ref: this.refMethod
      }, (0, p.extract)(this, t), {
        cx: c,
        cy: n,
        r: f
      }));
    }
  }]), _;
}(y.default);
e.default = R, R.displayName = 'Circle', R.defaultProps = {
  cx: 0,
  cy: 0,
  r: 0
};
}
