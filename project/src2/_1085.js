/*!
 * module 1085
 * deps: [1086,924,1087]
 */
export default function __module_1085__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]),
  l = r(d[2]),
  o = n(function (n) {
    return l(n.length, function () {
      var l = 0,
        o = arguments[0],
        p = arguments[arguments.length - 1],
        u = Array.prototype.slice.call(arguments, 0);
      return u[0] = function () {
        var n = o.apply(this, t(arguments, [l, p]));
        return l += 1, n;
      }, n.apply(this, u);
    });
  });
m.exports = o;

}
