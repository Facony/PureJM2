/*!
 * module 933
 * deps: [924,925]
 */
export default function __module_933__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]);
m.exports = function (u) {
  return function c(f, o) {
    switch (arguments.length) {
      case 0:
        return c;
      case 1:
        return t(f) ? c : n(function (n) {
          return u(f, n);
        });
      default:
        return t(f) && t(o) ? c : t(f) ? n(function (n) {
          return u(n, o);
        }) : t(o) ? n(function (n) {
          return u(f, n);
        }) : u(f, o);
    }
  };
};

}
