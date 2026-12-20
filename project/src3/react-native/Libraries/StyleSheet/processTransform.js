/*!
 * module 831
 * deps: [1,481]
 */
export default function __module_831__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = {};
  return Object.keys(t).forEach(function (f) {
    -1 !== s.indexOf(f) ? (o.transform || (o.transform = []), o.transform.push((0, n.default)({}, f, t[f]))) : o[f] = t[f];
  }), o;
};
var n = t(r(d[1])),
  s = ['perspective', 'rotate', 'rotateX', 'rotateY', 'rotateZ', 'scale', 'scaleX', 'scaleY', 'skewX', 'skewY', 'translateX', 'translateY'];

}
