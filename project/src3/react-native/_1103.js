/*!
 * module 1103
 * deps: [995]
 */
export default function __module_1103__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = Object.prototype.toString,
  c = function () {
    return '[object Arguments]' === n.call(arguments) ? function (t) {
      return '[object Arguments]' === n.call(t);
    } : function (n) {
      return t('callee', n);
    };
  }();
m.exports = c;

}
