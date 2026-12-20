/*!
 * module 682
 * deps: []
 */
export default function __module_682__(g,r,i,a,m,e,d) {
function n(n) {
  return !!n.constructor && 'function' == typeof n.constructor.isBuffer && n.constructor.isBuffer(n);
}
function t(t) {
  return 'function' == typeof t.readFloatLE && 'function' == typeof t.slice && n(t.slice(0, 0));
}
m.exports = function (o) {
  return null != o && (n(o) || t(o) || !!o._isBuffer);
};

}
