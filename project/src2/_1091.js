/*!
 * module 1091
 * deps: [936,1092]
 */
export default function __module_1091__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]);
m.exports = function (p, f, l) {
  return function () {
    if (0 === arguments.length) return l();
    var o = Array.prototype.slice.call(arguments, 0),
      u = o.pop();
    if (!n(u)) {
      for (var c = 0; c < p.length;) {
        if ('function' == typeof u[p[c]]) return u[p[c]].apply(u, o);
        c += 1;
      }
      if (t(u)) return f.apply(null, o)(u);
    }
    return l.apply(this, arguments);
  };
};

}
