/*!
 * module 1499
 * deps: [1500]
 */
export default function __module_1499__(g,r,i,a,m,e,d) {
var t = r(d[0]);
function n(t) {
  this._rafLoop = this._rafLoop.bind(this), this.terminate = this.terminate.bind(this), this._t0 = Date.now(), this._config = t, this._rafLoop();
}
m.exports = function (t) {
  return new n(t);
}, n.prototype._rafLoop = function () {
  if (!this._break) {
    var n = this._config,
      o = n.duration,
      s = n.start,
      f = n.end,
      h = n.easingType,
      _ = Date.now() - this._t0;
    if (_ >= o) return this._config.onFrame(f), void this._config.onEnd();
    var p = t[h](_, s, f, o);
    this._config.onFrame(p), requestAnimationFrame(this._rafLoop);
  }
}, n.prototype.terminate = function () {
  this._break = !0;
};
}
