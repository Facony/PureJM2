/*!
 * module 806
 * deps: [1,2,718,729]
 */
export default function __module_806__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const windowDimensions = interopDefault(r(d[2]));
  // 全屏加载指示器样式（基于窗口尺寸居中）。
  e.loadingStyle = ReactNative.StyleSheet.create({
    container: {
      width: 100,
      height: 80,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      position: "absolute",
      top: (windowDimensions.default.window.height - 50) / 2,
      left: (windowDimensions.default.window.width - 100) / 2,
      flexDirection: "column",
    },
    img: {
      width: 100,
      height: 100,
    },
    title: {
      fontSize: 14,
      color: "gray",
    },
  });
}
