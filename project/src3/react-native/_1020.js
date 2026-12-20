/*!
 * module 1020
 * deps: [1,58,55,2,1018]
 */
export default function __module_1020__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var n = (0, f.default)(t),
    c = n.prefixSize,
    b = n.prefixStyle,
    v = (0, l.default)({
      borderColor: t.color,
      borderWidth: c / 10,
      borderRadius: c
    }, b);
  return o.default.createElement(u.View, {
    style: v
  });
};
var l = t(r(d[1])),
  o = t(r(d[2])),
  u = r(d[3]),
  f = t(r(d[4]));

}
