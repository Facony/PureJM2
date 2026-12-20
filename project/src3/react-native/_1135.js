/*!
 * module 1135
 * deps: [935]
 */
export default function __module_1135__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = function (t) {
  return function f(o) {
    for (var l, u, h, c = [], s = 0, v = o.length; s < v;) {
      if (n(o[s])) for (h = 0, u = (l = t ? f(o[s]) : o[s]).length; h < u;) c[c.length] = l[h], h += 1;else c[c.length] = o[s];
      s += 1;
    }
    return c;
  };
};

}
