/*!
 * module 818
 * deps: []
 */
export default function __module_818__(g,r,i,a,m,e,d) {
var t = '[object String]',
  n = Object.prototype.toString,
  o = Array.isArray;
function c(t) {
  return !!t && 'object' == typeof t;
}
m.exports = function (f) {
  return 'string' == typeof f || !o(f) && c(f) && n.call(f) == t;
};

}
