/*!
 * module 1878
 * deps: [1,2,1879,1877]
 */
export default function __module_1878__(g,r,i,a,m,e,d) {
var t = r(d[0]);
Object.defineProperty(e, "__esModule", {
  value: !0
}), e.default = void 0;
var o = r(d[1]),
  l = r(d[2]),
  h = t(r(d[3])),
  n = {
    toolbarHeight: 100,
    headerHeight: (0, l.ifIphoneX)(92, h.default.responsiveHeight(13)),
    cardScreenHeaderHeight: o.Platform.select({
      ios: (0, l.ifIphoneX)(95, 85),
      android: 100
    }),
    userModalHeaderHeight: (0, l.ifIphoneX)(100, 75),
    homeScreenParallaxHeader: (0, l.ifIphoneX)(h.default.responsiveHeight(38), h.default.responsiveHeight(48)),
    cardScreenParallaxHeader: (0, l.ifIphoneX)(h.default.responsiveHeight(43), h.default.responsiveHeight(53)),
    userScreenParallaxHeader: (0, l.ifIphoneX)(h.default.responsiveHeight(43), h.default.responsiveHeight(53)),
    hitSlop: {
      top: 15,
      left: 15,
      bottom: 15,
      right: 15
    }
  };
e.default = n;
}
