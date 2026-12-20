/*!
 * module 219
 * deps: [220]
 */
export default function __module_219__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = t.twoArgumentPooler;
function n(t, o) {
  this.width = t, this.height = o;
}
n.prototype.destructor = function () {
  this.width = null, this.height = null;
}, n.getPooledFromElement = function (t) {
  return n.getPooled(t.offsetWidth, t.offsetHeight);
}, t.addPoolingTo(n, o), m.exports = n;

}
