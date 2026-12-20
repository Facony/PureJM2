/*!
 * module 567
 * deps: [2]
 */
export default function __module_567__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.isIphoneX = n, e.ifIphoneX = o, e.getStatusBarHeight = function (n) {
  return t.Platform.select({
    ios: o(n ? 44 : 30, 20),
    android: t.StatusBar.currentHeight,
    default: 0
  });
}, e.getBottomSpace = function () {
  return n() ? 34 : 0;
};
var t = r(d[0]);
function n() {
  var n = t.Dimensions.get('window');
  return !('ios' !== t.Platform.OS || t.Platform.isPad || t.Platform.isTVOS || 780 !== n.height && 780 !== n.width && 812 !== n.height && 812 !== n.width && 844 !== n.height && 844 !== n.width && 896 !== n.height && 896 !== n.width && 926 !== n.height && 926 !== n.width);
}
function o(t, o) {
  return n() ? t : o;
}

}
