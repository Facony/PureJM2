/*!
 * module 1877
 * deps: [2]
 */
export default function __module_1877__(g,r,i,a,m,e,d) {
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var n = r(d[0]),
  o = n.Dimensions.get('window'),
  t = o.height,
  s = o.width,
  u = s / 320,
  l = s,
  c = t,
  f = 320,
  h = 414,
  v = s <= f || t <= 600,
  P = s > f && s < h,
  S = s >= h,
  p = s >= 480,
  x = 'android' === n.Platform.OS,
  _ = {
    getResponsiveFontSize: function (o) {
      var t = o * u;
      return 'ios' === n.Platform.OS ? Math.round(n.PixelRatio.roundToNearestPixel(t)) : Math.round(n.PixelRatio.roundToNearestPixel(t)) - 2;
    },
    normalizedFontSize: function (n) {
      return v ? n - 6 : P ? n : S ? n + 1 : n;
    },
    scrollPosition: function (n, o) {
      return .01 * o * n;
    },
    deviceWidth: l,
    deviceHeight: c,
    responsiveHeight: function (n) {
      return t * (n / 100);
    },
    responsiveWidth: function (n) {
      return s * (n / 100);
    },
    isSmallScreen: v,
    isNormalScreen: P,
    isBigScreen: S,
    isBiggestPhoneScreen: p,
    isAndroid: x
  };
e.default = _;
}
