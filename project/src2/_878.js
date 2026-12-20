/*!
 * module 878
 * deps: [879,880,881,882]
 */
export default function __module_878__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  o = r(d[2]);
function s(n) {
  return this instanceof s ? (this.nodes = t(n), this) : new s(n);
}
s.prototype.toString = function () {
  return Array.isArray(this.nodes) ? o(this.nodes) : "";
}, s.prototype.walk = function (t, o) {
  return n(this.nodes, t, o), this;
}, s.unit = r(d[3]), s.walk = n, s.stringify = o, m.exports = s;

}
