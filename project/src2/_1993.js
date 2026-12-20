/*!
 * module 1993
 * deps: [1994,1997,1998]
 */
export default function __module_1993__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  c = '[object Null]',
  u = '[object Undefined]',
  l = n ? n.toStringTag : void 0;
m.exports = function (n) {
  return null == n ? void 0 === n ? u : c : l && l in Object(n) ? t(n) : o(n);
};
}
