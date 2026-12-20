/*!
 * module 117
 * deps: [31]
 */
export default function __module_117__(g,r,i,a,m,e,d) {
var l = r(d[0]);
function o(o, t, n) {
  var c = Object.getOwnPropertyDescriptor(o, t),
    b = c || {},
    f = b.enumerable,
    u = b.writable,
    p = b.configurable;
  !c || p ? l(o, t, {
    get: n,
    enumerable: !1 !== f,
    writable: !1 !== u
  }) : console.error('Failed to set polyfill. ' + t + ' is not configurable.');
}
m.exports = {
  polyfillObjectProperty: o,
  polyfillGlobal: function (l, t) {
    o(g, l, t);
  }
};

}
