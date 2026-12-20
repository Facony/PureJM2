/*!
 * module 1378
 * deps: [1,58,55,1379,990]
 */
export default function __module_1378__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.useULElementProps = f, e.default = void 0;
var u = t(r(d[1])),
  n = t(r(d[2])),
  l = t(r(d[3])),
  c = r(d[4]);
function s(t) {
  switch (t % 3) {
    case 0:
      return 'disc';
    case 1:
      return 'circle';
    default:
      return 'square';
  }
}
function f(t) {
  var n = (0, c.useRendererProps)('ul');
  return (0, u.default)({}, t, {
    getFallbackListStyleTypeFromNestLevel: s
  }, n);
}
var o = function (t) {
  return n.default.createElement(l.default, f(t));
};
e.default = o;
}
