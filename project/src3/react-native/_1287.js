/*!
 * module 1287
 * deps: [932]
 */
export default function __module_1287__(g,r,i,a,m,e,d) {
var c = r(d[0])(function (c, n, t) {
  var l = t.length,
    o = t.slice(),
    s = c < 0 ? l + c : c,
    h = n < 0 ? l + n : n,
    u = o.splice(s, 1);
  return s < 0 || s >= t.length || h < 0 || h >= t.length ? t : [].concat(o.slice(0, h)).concat(u).concat(o.slice(h, t.length));
});
m.exports = c;

}
