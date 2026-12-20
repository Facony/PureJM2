/*!
 * module 1989
 * deps: [1990]
 */
export default function __module_1989__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  c = /^\s+/;
m.exports = function (t) {
  return t ? t.slice(0, n(t) + 1).replace(c, '') : t;
};

}
