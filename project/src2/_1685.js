/*!
 * module 1685
 * deps: [1,58,155,156,157,159,162,55,1669,1666,1681]
 */
export default function __module_1685__(g,r,i,a,m,e,d) {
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
  h = r(d[8]),
  p = t(r(d[9])),
  v = r(d[10]);
function y() {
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
  (0, c.default)(_, t);
  var p,
    R,
    P = (p = _, R = y(), function () {
      var t,
        u = (0, o.default)(p);
      if (R) {
        var n = (0, o.default)(this).constructor;
        t = Reflect.construct(u, arguments, n);
      } else t = u.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function _() {
    return (0, n.default)(this, _), P.apply(this, arguments);
  }
  return (0, f.default)(_, [{
    key: "render",
    value: function () {
      var t = this.props;
      return s.default.createElement(v.RNSVGPath, (0, u.default)({
        ref: this.refMethod
      }, (0, h.extract)(this, t), {
        d: t.d
      }));
    }
  }]), _;
}(p.default);
e.default = R, R.displayName = 'Path';
}
