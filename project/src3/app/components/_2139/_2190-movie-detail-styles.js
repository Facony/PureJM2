/*!
 * module 2190
 * deps: [2,729]
 */
export default function __module_2190__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 视频详情页样式。
  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    container: {
      flex: 1,
      backgroundColor: "white",
    },
    title: {
      padding: 10,
      backgroundColor: "white",
    },
    introRowContainer: {
      padding: 10,
    },
    introFlexRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      paddingVertical: 5,
    },
    introRowTitle: {
      fontWeight: "bold",
      fontSize: 15,
      marginRight: 5,
    },
    introRowTag: {
      color: "#7F7F7F",
      borderWidth: 1,
      borderColor: "#7F7F7F",
      marginRight: 10,
      padding: 5,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 12,
      overflow: "hidden",
    },
    introRowTagNoBorder: {
      color: "#7F7F7F",
      fontSize: 14,
      marginLeft: 5,
    },
    moreContainer: {
      paddingHorizontal: 5,
      paddingVertical: 10,
      marginVertical: 20,
      backgroundColor: "white",
    },
    moreText: {
      paddingLeft: 5,
      marginBottom: 10,
    },
    fullUrlView: {
      width: "100%",
      height: 50,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.secondary,
    },
  });

  e.styles = styles;
}
