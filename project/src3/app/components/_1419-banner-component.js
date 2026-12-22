/*!
 * module 1419
 * deps: [1,2,718,729]
 */
export default function __module_1419__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const windowDimensions = interopDefault(r(d[2]));
  // 首页轮播横幅样式（含分页圆点与图片尺寸）。
  e.bannerStyle = ReactNative.StyleSheet.create({
    banner: {
      width: windowDimensions.default.window.width,
      height: windowDimensions.default.window.width - 120,
    },
    bannerPaginationDots: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginHorizontal: 0,
      backgroundColor: "rgba(255, 255, 255, 0.99)",
    },
    bannerPagination: {
      backgroundColor: "rgba(0, 0, 0, 0)",
      opacity: 1,
      paddingVertical: 0,
      position: "absolute",
      bottom: 15,
      right: 0,
    },
    bannerTabBar: {
      position: "absolute",
      right: 0,
      bottom: 0,
      left: 0,
      borderTopWidth: 1,
      borderColor: "#ddd",
      backgroundColor: "#fff",
    },
    bannerDots: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginHorizontal: 8,
      backgroundColor: "rgba(255, 255, 255, 0.92)",
    },
    bannerImage: {
      width: windowDimensions.default.window.width,
      height: 250,
    },
  });
}
