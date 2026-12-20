/*!
 * module 657
 * deps: []
 */
export default function __module_657__(g,r,i,a,m,e,d) {
function t(t) {
  return function (n) {
    var u = n.dispatch,
      c = n.getState;
    return function (n) {
      return function (f) {
        return 'function' == typeof f ? f(u, c, t) : n(f);
      };
    };
  };
}
e.__esModule = !0;
var n = t();
n.withExtraArgument = t, e.default = n;

}
