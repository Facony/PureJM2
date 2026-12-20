/*!
 * module 1070
 * deps: [1,58,55,1071,990]
 */
export default function __module_1070__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useOLElementProps = f, e.default = void 0;
var u = t(r(d[1])),
  l = t(r(d[2])),
  n = t(r(d[3])),
  o = r(d[4]);
function c(t) {
  switch (t % 3) {
    case 0:
      return 'decimal';
    case 1:
      return 'upper-alpha';
    default:
      return 'lower-alpha';
  }
}
function f(t) {
  var l = (0, o.useRendererProps)('ol');
  return (0, u.default)({}, t, {
    getFallbackListStyleTypeFromNestLevel: c
  }, l);
}
var s = function (t) {
  return l.default.createElement(n.default, f(t));
};
e.default = s;
}
