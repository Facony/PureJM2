/*!
 * module 1423
 * deps: [2,729]
 */
export default function __module_1423__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  // 横向漫画列表区块样式。
  e.comicHorizontalListStyle = ReactNative.StyleSheet.create({
    listBlock: {
      padding: 8,
      backgroundColor: "white",
      overflow: "hidden",
      marginBottom: 20,
    },
    listTitle: {
      paddingLeft: 10,
    },
  });
}
