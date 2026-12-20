/*!
 * module 1923
 * deps: [2]
 */
export default function __module_1923__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.getStatusBarHeight = function (o) {
  return n.Platform.select({
    ios: u,
    android: o ? 0 : n.StatusBar.currentHeight,
    default: 0
  });
}, e.isExpo = e.isIPhoneWithMonobrow = e.isIPhone12Max = e.isIPhone12 = e.isIPhoneXMax = e.isIPhoneX = void 0;
var n = r(d[0]),
  o = n.Dimensions.get('window'),
  t = o.height,
  s = o.width,
  u = 20,
  h = !1,
  P = !1,
  f = !1,
  c = !1,
  I = !1;
'ios' !== n.Platform.OS || n.Platform.isPad || n.Platform.isTVOS || (375 === s && 812 === t ? (I = !0, h = !0, u = 44) : 414 === s && 896 === t ? (I = !0, P = !0, u = 44) : 390 === s && 844 === t ? (I = !0, f = !0, u = 47) : 428 === s && 926 === t && (I = !0, c = !0, u = 47));
e.isIPhoneX = function () {
  return h;
};
e.isIPhoneXMax = function () {
  return P;
};
e.isIPhone12 = function () {
  return f;
};
e.isIPhone12Max = function () {
  return c;
};
e.isIPhoneWithMonobrow = function () {
  return I;
};
e.isExpo = function () {
  return void 0 !== (g.Expo || g.__expo || g.__exponent);
};
}
