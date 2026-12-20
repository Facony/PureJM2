/*!
 * module 2074
 * deps: []
 */
export default function __module_2074__(g,r,i,a,m,e,d) {
var t,
  n = this && this.__extends || (t = function (n, o) {
    return (t = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (t, n) {
      t.__proto__ = n;
    } || function (t, n) {
      for (var o in n) n.hasOwnProperty(o) && (t[o] = n[o]);
    })(n, o);
  }, function (n, o) {
    function c() {
      this.constructor = n;
    }
    t(n, o), n.prototype = null === o ? Object.create(o) : (c.prototype = o.prototype, new c());
  });
Object.defineProperty(e, "__esModule", {
  value: !0
});
var o = function (t) {
  function o(n) {
    var o = t.call(this, n.message) || this;
    return o.name = n.type, o;
  }
  return n(o, t), o;
}(Error);
e.default = o;

}
