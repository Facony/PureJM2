/*!
 * module 2219
 * deps: [2,729]
 */
export default function __module_2219__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 视频列表页样式。
  const styles = ReactNative.StyleSheet.create({
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTab: {
      height: 45,
      marginTop: 45,
      backgroundColor: colors.main,
      flexDirection: "row",
      paddingHorizontal: 5,
    },
    headerTabText: {
      color: "white",
    },
    headerTabButton: {
      margin: 5,
      marginHorizontal: 10,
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
    blockTitle: {
      borderLeftWidth: 4,
      borderLeftColor: colors.secondary,
      marginTop: 10,
    },
  });

  e.styles = styles;
}
