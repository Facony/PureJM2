/*!
 * module 2087
 * deps: []
 */
export default function __module_2087__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
});
var t = function () {
  function t() {
    this._recyclableObjectMap = {}, this._availabilitySet = {};
  }
  return t.prototype.putRecycledObject = function (t, l) {
    t = this._stringify(t);
    var n = this._getRelevantSet(t);
    this._availabilitySet[l] || (n[l] = null, this._availabilitySet[l] = t);
  }, t.prototype.getRecycledObject = function (t) {
    t = this._stringify(t);
    var l,
      n = this._getRelevantSet(t);
    for (var o in n) if (n.hasOwnProperty(o)) {
      l = o;
      break;
    }
    return l && (delete n[l], delete this._availabilitySet[l]), l;
  }, t.prototype.removeFromPool = function (t) {
    return !!this._availabilitySet[t] && (delete this._getRelevantSet(this._availabilitySet[t])[t], delete this._availabilitySet[t], !0);
  }, t.prototype.clearAll = function () {
    this._recyclableObjectMap = {}, this._availabilitySet = {};
  }, t.prototype._getRelevantSet = function (t) {
    var l = this._recyclableObjectMap[t];
    return l || (l = {}, this._recyclableObjectMap[t] = l), l;
  }, t.prototype._stringify = function (t) {
    return "number" == typeof t && (t = t.toString()), t;
  }, t;
}();
e.default = t;

}
