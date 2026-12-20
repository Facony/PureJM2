/*!
 * module 1898
 * deps: [1,155,156,157,159,162,55,69]
 */
export default function __module_1898__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  u = t(r(d[2])),
  o = t(r(d[3])),
  l = t(r(d[4])),
  f = t(r(d[5])),
  c = t(r(d[6])),
  p = r(d[7]);
function s() {
  if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
  if (Reflect.construct.sham) return !1;
  if ("function" == typeof Proxy) return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
  } catch (t) {
    return !1;
  }
}
var h = function (t) {
  (0, o.default)(y, t);
  var p,
    h,
    v = (p = y, h = s(), function () {
      var t,
        n = (0, f.default)(p);
      if (h) {
        var u = (0, f.default)(this).constructor;
        t = Reflect.construct(n, arguments, u);
      } else t = n.apply(this, arguments);
      return (0, l.default)(this, t);
    });
  function y() {
    var t;
    (0, n.default)(this, y);
    for (var u = arguments.length, o = new Array(u), l = 0; l < u; l++) o[l] = arguments[l];
    return (t = v.call.apply(v, [this].concat(o))).shouldComponentUpdate = function (t) {
      return !!t.shouldUpdate;
    }, t;
  }
  return (0, u.default)(y, [{
    key: "render",
    value: function () {
      var t = this.props.children;
      return null === t || !1 === t ? null : c.default.Children.only(t);
    }
  }]), y;
}(c.default.Component);
h.propTypes = {
  children: p.node,
  shouldUpdate: p.bool
};
var v = h;
e.default = v;
}
