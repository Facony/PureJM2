/*!
 * module 1687
 * deps: [1,58,155,156,157,159,162,55,1685,1666,1686]
 */
export default function __module_1687__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  f = t(r(d[4])),
  l = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
  v = t(r(d[9])),
  y = t(r(d[10]));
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
var P = function (t) {
  (0, f.default)(M, t);
  var v,
    P,
    R = (v = M, P = h(), function () {
      var t,
        n = (0, c.default)(v);
      if (P) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function M() {
    var t;
    (0, u.default)(this, M);
    for (var n = arguments.length, o = new Array(n), f = 0; f < n; f++) o[f] = arguments[f];
    return (t = R.call.apply(R, [this].concat(o))).setNativeProps = function (n) {
      var u = n.points;
      u && (n.d = "M" + (0, y.default)(u)), t.root && t.root.setNativeProps(n);
    }, t;
  }
  return (0, o.default)(M, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.points;
      return s.default.createElement(p.default, (0, n.default)({
        ref: this.refMethod,
        d: u && "M" + (0, y.default)(u)
      }, t));
    }
  }]), M;
}(v.default);
e.default = P, P.displayName = 'Polyline', P.defaultProps = {
  points: ''
};
}
