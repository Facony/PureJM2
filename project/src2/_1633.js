/*!
 * module 1633
 * deps: []
 */
export default function __module_1633__(g,r,i,a,m,e,d) {
var t = /[|\\{}()[\]^$+*?.-]/g;
m.exports = function (n) {
  if ('string' != typeof n) throw new TypeError('Expected a string');
  return n.replace(t, '\\$&');
};

}
