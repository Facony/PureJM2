/*!
 * module 938
 * deps: []
 */
export default function __module_938__(g,r,i,a,m,e,d) {
var t = function () {
  function t(t) {
    this.f = t;
  }
  return t.prototype['@@transducer/init'] = function () {
    throw new Error('init not implemented on XWrap');
  }, t.prototype['@@transducer/result'] = function (t) {
    return t;
  }, t.prototype['@@transducer/step'] = function (t, n) {
    return this.f(t, n);
  }, t;
}();
m.exports = function (n) {
  return new t(n);
};

}
