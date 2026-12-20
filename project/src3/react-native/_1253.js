/*!
 * module 1253
 * deps: [933,1129,1087,1154]
 */
export default function __module_1253__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  o = r(d[1]),
  t = r(d[2]),
  l = r(d[3]),
  p = n(function (n, p) {
    return t(n + 1, function () {
      var t = arguments[n];
      if (null != t && o(t[p])) return t[p].apply(t, Array.prototype.slice.call(arguments, 0, n));
      throw new TypeError(l(t) + ' does not have a method named "' + p + '"');
    });
  });
m.exports = p;

}
