/*!
 * module 889
 * deps: [1,448,888]
 */
export default function __module_889__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = t(r(d[1])),
  l = r(d[2]);
var o = function (t) {
  var o = t.filter(l.isNotEmpty);
  return o.length ? Object.assign.apply(Object, [{}].concat((0, n.default)(o))) : l.emptyProps;
};
e.default = o;
}
