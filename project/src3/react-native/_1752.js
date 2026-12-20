/*!
 * module 1752
 * deps: [1750]
 */
export default function __module_1752__(g,r,i,a,m,e,d) {
var t = r(d[0]);
function n() {
  this._array = [], this._sorted = !0, this._last = {
    generatedLine: -1,
    generatedColumn: 0
  };
}
n.prototype.unsortedForEach = function (t, n) {
  this._array.forEach(t, n);
}, n.prototype.add = function (n) {
  var o, s, h, _, p, u;
  o = this._last, s = n, h = o.generatedLine, _ = s.generatedLine, p = o.generatedColumn, u = s.generatedColumn, _ > h || _ == h && u >= p || t.compareByGeneratedPositionsInflated(o, s) <= 0 ? (this._last = n, this._array.push(n)) : (this._sorted = !1, this._array.push(n));
}, n.prototype.toArray = function () {
  return this._sorted || (this._array.sort(t.compareByGeneratedPositionsInflated), this._sorted = !0), this._array;
}, e.MappingList = n;

}
