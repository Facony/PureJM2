/*!
 * module 301
 * deps: [214,215,76,69,302]
 */
export default function __module_301__(g,r,i,a,m,e,d) {
var o = r(d[0]),
  n = r(d[1]),
  s = r(d[2]),
  t = r(d[3]),
  c = r(d[4]).DeprecatedAccessibilityRoles,
  l = n(s);
m.exports = {
  accessible: t.bool,
  accessibilityLabel: t.node,
  accessibilityHint: t.string,
  accessibilityActions: t.arrayOf(t.string),
  accessibilityIgnoresInvertColors: t.bool,
  accessibilityRole: t.oneOf(c),
  accessibilityState: t.object,
  accessibilityValue: t.object,
  accessibilityLiveRegion: t.oneOf(['none', 'polite', 'assertive']),
  importantForAccessibility: t.oneOf(['auto', 'yes', 'no', 'no-hide-descendants']),
  accessibilityViewIsModal: t.bool,
  accessibilityElementsHidden: t.bool,
  onAccessibilityAction: t.func,
  onAccessibilityTap: t.func,
  onMagicTap: t.func,
  testID: t.string,
  nativeID: t.string,
  onResponderGrant: t.func,
  onResponderMove: t.func,
  onResponderReject: t.func,
  onResponderRelease: t.func,
  onResponderTerminate: t.func,
  onResponderTerminationRequest: t.func,
  onStartShouldSetResponder: t.func,
  onStartShouldSetResponderCapture: t.func,
  onMoveShouldSetResponder: t.func,
  onMoveShouldSetResponderCapture: t.func,
  hitSlop: o,
  onLayout: t.func,
  pointerEvents: t.oneOf(['box-none', 'none', 'box-only', 'auto']),
  style: l,
  removeClippedSubviews: t.bool,
  renderToHardwareTextureAndroid: t.bool,
  shouldRasterizeIOS: t.bool,
  collapsable: t.bool,
  needsOffscreenAlphaCompositing: t.bool
};

}
