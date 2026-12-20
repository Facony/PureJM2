/*!
 * module 1997
 * deps: [1994]
 */
export default function __module_1997__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  o = Object.prototype,
  n = o.hasOwnProperty,
  c = o.toString,
  l = t ? t.toStringTag : void 0;
m.exports = function (t) {
  var o = n.call(t, l),
    v = t[l];
  try {
    t[l] = void 0;
  } catch (t) {}
  var p = c.call(t);
  return o ? t[l] = v : delete t[l], p;
};
}
