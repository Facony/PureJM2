/*!
 * module 1139
 * deps: [932]
 */
export default function __module_1139__(g,r,i,a,m,e,d) {
var n = r(d[0])(function (n, t, o) {
  if (n > t) throw new Error('min must not be greater than max in clamp(min, max, value)');
  return o < n ? n : o > t ? t : o;
});
m.exports = n;

}
