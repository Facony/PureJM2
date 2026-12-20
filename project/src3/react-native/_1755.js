/*!
 * module 1755
 * deps: [1715]
 */
export default function __module_1755__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = function t(o) {
  var c = {};
  for (var f in o) {
    var s = o[f];
    s && (Array.isArray(s) || s instanceof n ? s = s.map(t) : s.constructor === Object && (s = t(s))), c[f] = s;
  }
  return c;
};

}
