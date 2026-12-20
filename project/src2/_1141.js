/*!
 * module 1141
 * deps: [1142,1143]
 */
export default function __module_1141__(g,r,i,a,m,e,d) {
var t = r(d[0]),
  n = r(d[1]);
m.exports = function u(c, f, o, s) {
  var v = function (t) {
    for (var n = f.length, v = 0; v < n;) {
      if (c === f[v]) return o[v];
      v += 1;
    }
    for (var l in f[v + 1] = c, o[v + 1] = t, c) t[l] = s ? u(c[l], f, o, !0) : c[l];
    return t;
  };
  switch (n(c)) {
    case 'Object':
      return v({});
    case 'Array':
      return v([]);
    case 'Date':
      return new Date(c.valueOf());
    case 'RegExp':
      return t(c);
    default:
      return c;
  }
};

}
