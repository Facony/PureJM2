/*!
 * module 1660
 * deps: [2,729]
 */
export default function __module_1660__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  // 底部/顶部 Tab 栏样式。
  e.tabBarStyle = ReactNative.StyleSheet.create({
    container: {
      backgroundColor: colors.main,
      flexDirection: "column",
    },
    tabs: {
      padding: 7,
      marginTop: 5,
      flexDirection: "row",
    },
    tab: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    item: {
      flexDirection: "column",
      alignItems: "center",
    },
  });
}
