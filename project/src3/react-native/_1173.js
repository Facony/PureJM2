/*!
 * module 1173
 * deps: [933,1133,1127]
 */
export default function __module_1173__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]),
  c = n(function (n, c) {
    if (n > 10) throw new Error('Constructor with greater than ten arguments');
    return 0 === n ? function () {
      return new c();
    } : t(u(n, function (n, t, u, w, s, o, f, h, _, l) {
      switch (arguments.length) {
        case 1:
          return new c(n);
        case 2:
          return new c(n, t);
        case 3:
          return new c(n, t, u);
        case 4:
          return new c(n, t, u, w);
        case 5:
          return new c(n, t, u, w, s);
        case 6:
          return new c(n, t, u, w, s, o);
        case 7:
          return new c(n, t, u, w, s, o, f);
        case 8:
          return new c(n, t, u, w, s, o, f, h);
        case 9:
          return new c(n, t, u, w, s, o, f, h, _);
        case 10:
          return new c(n, t, u, w, s, o, f, h, _, l);
      }
    }));
  });
m.exports = c;

}
