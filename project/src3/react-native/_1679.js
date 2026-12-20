/*!
 * module 1679
 * deps: [2]
 */
export default function __module_1679__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = function (n, t, l) {
  for (var p = t.onPress, u = t.disabled, R = t.onPressIn, c = t.onPressOut, b = t.onLongPress, h = t.delayPressIn, P = t.delayPressOut, v = t.delayLongPress, H = t.pointerEvents, S = !1, f = 0; f < s; f++) {
    var y = o[f],
      O = t[y];
    O && (S = !0, n[y] = O);
  }
  H && (n.pointerEvents = H);
  (null != u || p || R || c || b || h || P || v) && (S = !0, n.onResponderMove = l.touchableHandleResponderMove, n.onResponderGrant = l.touchableHandleResponderGrant, n.onResponderRelease = l.touchableHandleResponderRelease, n.onResponderTerminate = l.touchableHandleResponderTerminate, n.onStartShouldSetResponder = l.touchableHandleStartShouldSetResponder, n.onResponderTerminationRequest = l.touchableHandleResponderTerminationRequest);
  S && (n.responsible = !0);
};
var n = r(d[0]),
  o = Object.keys(n.PanResponder.create({}).panHandlers),
  s = o.length;

}
