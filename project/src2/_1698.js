/*!
 * module 1698
 * deps: [1,58,155,156,157,159,162,55,1690,1666,1681]
 */
export default function __module_1698__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  f = t(r(d[3])),
  l = t(r(d[4])),
  o = t(r(d[5])),
  c = t(r(d[6])),
  s = t(r(d[7])),
  p = t(r(d[8])),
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
  (0, l.default)(b, t);
  var y,
    R,
    _ = (y = b, R = v(), function () {
      var t,
        n = (0, c.default)(y);
      if (R) {
        var u = (0, c.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, o.default)(this, t);
    });
  function b() {
    return (0, u.default)(this, b), _.apply(this, arguments);
  }
  return (0, f.default)(b, [{
    key: "render",
    value: function () {
      var t = this.props,
        u = t.id,
        f = t.children;
      return s.default.createElement(h.RNSVGSymbol, (0, n.default)({
        ref: this.refMethod,
        name: u
      }, (0, p.default)(t)), f);
    }
  }]), b;
}(y.default);
e.default = R, R.displayName = 'Symbol';
}
