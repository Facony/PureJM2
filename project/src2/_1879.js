/*!
 * module 1879
 * deps: [2]
 */
export default function __module_1879__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.isIphoneX = n, e.ifIphoneX = function (t, o) {
  if (n()) return t;
  return o;
}, e.getSafelyScrollNode = function (t) {
  return t && t.scrollTo ? t : t.getNode();
}, e.setRef = function (t, n) {
  'function' == typeof t ? t(n) : null !== t && (t.current = n);
};
var t = r(d[0]);
function n() {
  var n = t.Dimensions.get('window');
  return !('ios' !== t.Platform.OS || t.Platform.isPad || t.Platform.isTVOS || 812 !== n.height && 812 !== n.width && 896 !== n.height && 896 !== n.width);
}

}
