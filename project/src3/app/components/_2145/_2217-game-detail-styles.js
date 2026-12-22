/*!
 * module 2217
 * deps: [2,729]
 */
export default function __module_2217__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 游戏详情页样式与安全区样式。
  const styles = ReactNative.StyleSheet.create({
    header: {
      borderWidth: 0.5,
      borderColor: "gray",
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-around",
    },
    headerItem: {
      borderColor: "#ececec",
      borderWidth: 0.5,
      padding: 7,
      flexGrow: 1,
      textAlign: "center",
      justifyContent: "center",
    },
    headerItemText: {
      textAlign: "center",
      color: "#7F7F7F",
    },
    introRowTags: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    introRowTag: {
      color: "#7F7F7F",
      marginTop: 10,
      marginRight: 7,
      padding: 5,
      paddingHorizontal: 10,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 13,
    },
    active: {
      backgroundColor: colors.secondary,
      color: "white",
    },
  });

  const safeAreaStyles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });

  e.styles = styles;
  e.safeAreaStyles = safeAreaStyles;
}
