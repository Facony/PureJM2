/*!
 * module 1421
 * deps: [2]
 */
export default function __module_1421__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  // 首页快捷入口栏样式（卡片背景 + 阴影）。
  e.topBarStyle = ReactNative.StyleSheet.create({
    topBar: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 10,
      paddingVertical: 10,
      backgroundColor: "white",
      top: 10,
      borderRadius: 10,
      shadowColor: "black",
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.5,
      shadowRadius: 5,
      elevation: 4,
    },
    topBarItem: {
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "white",
    },
    topBarItemText: {
      fontSize: 12,
      marginTop: 5,
      color: "black",
    },
  });
}
