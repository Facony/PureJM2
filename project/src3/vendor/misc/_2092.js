/*!
 * module 2092
 * deps: [55]
 */
export default function __module_2092__(g,r,i,a,m,e,d) {
var t,
  o = this && this.__extends || (t = function (o, n) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, o) {
      t.__proto__ = o;
    } || function (t, o) {
      for (var n in o) o.hasOwnProperty(n) && (t[n] = o[n]);
    })(o, n);
  }, function (o, n) {
    function p() {
      this.constructor = o;
    }
    t(o, n), o.prototype = null === n ? Object.create(n) : (p.prototype = n.prototype, new p());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var n = function (t) {
  function n(o, n) {
    var p = t.call(this, o, n) || this;
    return p._hasRenderedOnce = !1, p._didPropsChange = !1, p;
  }
  return o(n, t), n.prototype.shouldComponentUpdate = function (t, o) {
    return this.props !== t && this.componentWillReceivePropsCompat(t), !0;
  }, n.prototype.componentWillReceivePropsCompat = function (t) {}, n.prototype.componentWillMountCompat = function () {}, n.prototype.componentWillUpdateCompat = function () {}, n.prototype.render = function () {
    return this._hasRenderedOnce ? this.componentWillUpdateCompat() : (this._hasRenderedOnce = !0, this.componentWillMountCompat()), this.renderCompat();
  }, n;
}(r(d[0]).Component);
e.ComponentCompat = n;

}
