/*!
 * module 426
 * deps: [1,427]
 */
export default function __module_426__(g,r,i,a,m,e,d) {
"use strict";

var n = r(d[0]);
e.__esModule = !0, e.wrapMapToPropsConstant = function (n) {
  return function (o, p) {
    var s = n(o, p);
    function t() {
      return s;
    }
    return t.dependsOnOwnProps = !1, t;
  };
}, e.getDependsOnOwnProps = o, e.wrapMapToPropsFunc = function (n, p) {
  return function (p, s) {
    s.displayName;
    var t = function (n, o) {
      return t.dependsOnOwnProps ? t.mapToProps(n, o) : t.mapToProps(n);
    };
    return t.dependsOnOwnProps = !0, t.mapToProps = function (p, s) {
      t.mapToProps = n, t.dependsOnOwnProps = o(n);
      var u = t(p, s);
      return 'function' == typeof u && (t.mapToProps = u, t.dependsOnOwnProps = o(u), u = t(p, s)), u;
    }, t;
  };
};
n(r(d[1]));
function o(n) {
  return null !== n.dependsOnOwnProps && void 0 !== n.dependsOnOwnProps ? Boolean(n.dependsOnOwnProps) : 1 !== n.length;
}
}
