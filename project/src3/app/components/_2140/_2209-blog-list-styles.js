/*!
 * module 2209
 * deps: [2,729,718]
 */
export default function __module_2209__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const windowDimensions = r(d[2]).default || r(d[2]);

  // 博客/游戏文库列表页样式与顶部栏样式。
  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });

  const headerStyles = ReactNative.StyleSheet.create({
    header: {
      position: "absolute",
      zIndex: 2,
      backgroundColor: colors.main,
      width: windowDimensions.window.width,
      height: 45,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingLeft: 5,
      paddingRight: 7,
    },
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTab: {
      justifyContent: "center",
      flexDirection: "row",
    },
    headerTabText: {
      color: "white",
    },
    headerTabButton: {
      margin: 5,
      bottom: 3,
      justifyContent: "center",
    },
    headerTabButtonActive: {
      borderBottomColor: colors.secondary,
      borderBottomWidth: 3,
    },
    active: {
      color: colors.secondary,
    },
    headerRight: {
      justifyContent: "center",
      width: "13%",
    },
    headerRightText: {
      color: colors.secondary,
      paddingLeft: 15,
      paddingTop: 10,
      paddingRight: 5,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
  });

  e.styles = styles;
  e.headerStyles = headerStyles;
}
