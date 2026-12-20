/*!
 * module 932
 * deps: [924,933,925]
 */
export default function __module_932__(g,r,i,a,m,e,d) {
var n = r(d[0]),
  t = r(d[1]),
  u = r(d[2]);
m.exports = function (c) {
  return function f(o, s, h) {
    switch (arguments.length) {
      case 0:
        return f;
      case 1:
        return u(o) ? f : t(function (n, t) {
          return c(o, n, t);
        });
      case 2:
        return u(o) && u(s) ? f : u(o) ? t(function (n, t) {
          return c(n, s, t);
        }) : u(s) ? t(function (n, t) {
          return c(o, n, t);
        }) : n(function (n) {
          return c(o, s, n);
        });
      default:
        return u(o) && u(s) && u(h) ? f : u(o) && u(s) ? t(function (n, t) {
          return c(n, t, h);
        }) : u(o) && u(h) ? t(function (n, t) {
          return c(n, s, t);
        }) : u(s) && u(h) ? t(function (n, t) {
          return c(o, n, t);
        }) : u(o) ? n(function (n) {
          return c(n, s, h);
        }) : u(s) ? n(function (n) {
          return c(o, n, h);
        }) : u(h) ? n(function (n) {
          return c(o, s, n);
        }) : c(o, s, h);
    }
  };
};

}
