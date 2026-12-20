/*!
 * module 880
 * deps: []
 */
export default function __module_880__(g,r,i,a,m,e,d) {
m.exports = function n(o, t, f) {
  var s, c, u, y;
  for (s = 0, c = o.length; s < c; s += 1) u = o[s], f || (y = t(u, s, o)), !1 !== y && "function" === u.type && Array.isArray(u.nodes) && n(u.nodes, t, f), f && t(u, s, o);
};

}
