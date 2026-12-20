/*!
 * module 836
 * deps: [1,835]
 */
export default function __module_836__(g,r,i,a,m,e,d) {
var n = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.registerAnimation = u, e.getAnimationByName = function (n) {
  return o[n];
}, e.getAnimationNames = function () {
  return Object.keys(o);
}, e.initializeRegistryWithDefinitions = function (n) {
  Object.keys(n).forEach(function (o) {
    u(o, (0, t.default)(n[o]));
  });
};
var t = n(r(d[1])),
  o = {};
function u(n, t) {
  o[n] = t;
}

}
