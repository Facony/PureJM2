/*!
 * module 10
 * deps: [8,3,11]
 */
export default function __module_10__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.get = o, e.getEnforcing = function (n) {
  var u = o(n);
  return (0, t.default)(null != u, "TurboModuleRegistry.getEnforcing(...): '" + n + "' could not be found. Verify that a module by this name is registered in the native binary."), u;
};
var t = n(r(d[1])),
  u = r(d[2]),
  l = g.__turboModuleProxy;
function o(n) {
  if (!g.RN$Bridgeless) {
    var t = u[n];
    if (null != t) return t;
  }
  return null != l ? l(n) : null;
}

}
