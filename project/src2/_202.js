/*!
 * module 202
 * deps: [94]
 */
export default function __module_202__(g,r,i,a,m,e,d) {
var n = r(d[0]);
m.exports = {
  showErrorDialog: function (o) {
    var t,
      c = o.componentStack,
      p = o.error;
    t = p instanceof Error ? p : 'string' == typeof p ? new n.SyntheticError(p) : new n.SyntheticError('Unspecified error');
    try {
      t.componentStack = c, t.isComponentError = !0;
    } catch (n) {}
    return (0, n.handleException)(t, !1), !1;
  }
};

}
