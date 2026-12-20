/*!
 * module 221
 * deps: [220]
 */
export default function __module_221__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = t.twoArgumentPooler;
function n(t, o) {
  this.left = t, this.top = o;
}
n.prototype.destructor = function () {
  this.left = null, this.top = null;
}, t.addPoolingTo(n, o), m.exports = n;

}
