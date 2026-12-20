/*!
 * module 433
 * deps: [1,429]
 */
export default function __module_433__(g,r,i,a,m,e,d) {
var o = r(d[0]);
e.__esModule = !0, e.default = function (o, t, n, s) {
  p(o, 'mapStateToProps', s), p(t, 'mapDispatchToProps', s), p(n, 'mergeProps', s);
};
var t = o(r(d[1]));
function p(o, p, n) {
  if (!o) throw new Error("Unexpected value for " + p + " in " + n + ".");
  'mapStateToProps' !== p && 'mapDispatchToProps' !== p || Object.prototype.hasOwnProperty.call(o, 'dependsOnOwnProps') || (0, t.default)("The selector for " + p + " of " + n + " did not specify a value for dependsOnOwnProps.");
}

}
