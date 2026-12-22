/*!
 * module 2019
 * deps: [1,2,718]
 */
export default function __module_2019__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const windowDimensions = interopDefault(r(d[2]));
  // 收藏列表卡片样式（宽屏三列布局）。
  e.comicFavoriteListStyle = ReactNative.StyleSheet.create({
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
