/*!
 * module 1017
 * deps: [1,55,2,1018]
 */
export default function __module_1017__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var f = (0, n.default)(t, 1),
    p = f.prefixStyle.top,
    b = f.prefixSize;
  return o.default.createElement(l.View, {
    style: {
      top: p,
      width: 0,
      height: 0,
      borderStyle: 'solid',
      borderLeftWidth: b,
      borderLeftColor: t.color,
      borderTopWidth: b / 2,
      borderTopColor: 'transparent',
      borderBottomWidth: b / 2,
      borderBottomColor: 'transparent'
    }
  });
};
var o = t(r(d[1])),
  l = r(d[2]),
  n = t(r(d[3]));

}
