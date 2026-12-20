/*!
 * module 833
 * deps: [1,58,2]
 */
export default function __module_833__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (t) {
  var o = (0, n.default)({}, f.StyleSheet.flatten(t));
  o.transform && (o.transform.forEach(function (t) {
    var n = Object.keys(t)[0];
    o[n] = t[n];
  }), delete o.transform);
  return o;
};
var n = t(r(d[1])),
  f = r(d[2]);

}
