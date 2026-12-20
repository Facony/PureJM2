/*!
 * module 935
 * deps: [924,936,937]
 */
export default function __module_935__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  o = r(d[2]),
  h = n(function (n) {
    return !!t(n) || !!n && 'object' == typeof n && !o(n) && (1 === n.nodeType ? !!n.length : 0 === n.length || n.length > 0 && n.hasOwnProperty(0) && n.hasOwnProperty(n.length - 1));
  });
m.exports = h;

}
