/*!
 * module 1620
 * deps: [1,2,718,729]
 */
export default function __module_1620__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const windowDimensions = interopDefault(r(d[2]));
  // 纵向漫画列表区块样式（三列卡片）。
  e.comicVerticalListStyle = ReactNative.StyleSheet.create({
    listBlock: {
      backgroundColor: "white",
      overflow: "hidden",
      marginBottom: 10,
    },
    listTitle: {
      paddingLeft: 5,
    },
    list: {
      backgroundColor: "white",
      marginBottom: 20,
    },
    listCategory: {
      right: 10,
      top: 12,
    },
    listCardContainer: {
      width: 0.32 * windowDimensions.default.window.width,
      padding: 3,
    },
  });
}
