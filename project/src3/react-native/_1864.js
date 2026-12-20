/*!
 * module 1864
 * deps: []
 */
export default function __module_1864__(g,r,i,a,m,e,d) {
m.exports = function (n) {
  if ("even" === (n = n.trim().toLowerCase())) return [2, 0];
  if ("odd" === n) return [2, 1];
  var o,
    s = n.match(t);
  if (!s) throw new SyntaxError("n-th rule couldn't be parsed ('" + n + "')");
  return s[1] ? (o = parseInt(s[1], 10), isNaN(o) && (o = "-" === s[1].charAt(0) ? -1 : 1)) : o = 0, [o, s[3] ? parseInt((s[2] || "") + s[3], 10) : 0];
};
var t = /^([+\-]?\d*n)?\s*(?:([+\-]?)\s*(\d+))?$/;

}
