/*!
 * module 1027
 * deps: [995]
 */
export default function __module_1027__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = 'function' == typeof Object.assign ? Object.assign : function (t) {
  if (null == t) throw new TypeError('Cannot convert undefined or null to object');
  for (var o = Object(t), f = 1, c = arguments.length; f < c;) {
    var u = arguments[f];
    if (null != u) for (var l in u) n(l, u) && (o[l] = u[l]);
    f += 1;
  }
  return o;
};

}
