/*!
 * module 2223
 * deps: [2,729,718]
 */
export default function __module_2223__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const windowDimensions = r(d[2]).default || r(d[2]);

  // 会员中心页样式：顶部会员信息区、Tab 栏与未读角标。
  const styles = ReactNative.StyleSheet.create({
    headerWrapper: {
      width: windowDimensions.window.width,
      height: 79,
      backgroundColor: "#323232",
      justifyContent: "center",
      alignItems: "center",
    },
    headerTextContainer: {
      flexDirection: "row",
      marginLeft: 15,
      marginTop: 10,
    },
    headerText: {
      fontSize: 13,
      color: "white",
    },
    headerTextBold: {
      fontSize: 13,
      color: "white",
      fontWeight: "bold",
    },
    headerTextSecondary: {
      fontSize: 13,
      color: colors.secondary,
    },
    headerBadgeContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginTop: 5,
    },
    headerBadge: {
      width: 20,
      height: 20,
      alignSelf: "center",
      marginRight: 7,
    },
    tabText: {
      fontSize: 14,
      lineHeight: 18,
      paddingHorizontal: 12,
      paddingVertical: 8,
      color: "white",
    },
    tabTextContainerStyle: {
      backgroundColor: "transparent",
      borderTopLeftRadius: 7,
      borderTopRightRadius: 7,
    },
    tabTextContainerActiveStyle: {
      backgroundColor: "#232323",
      borderBottomWidth: 3,
      borderBottomColor: colors.secondary,
      borderStyle: "solid",
    },
    tabsWrapper: {
      paddingVertical: 10,
    },
    unreadBadge: {
      backgroundColor: "red",
      width: 25,
      height: 25,
      borderRadius: 15,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 5,
    },
    unreadText: {
      color: "white",
      fontSize: 12,
      fontWeight: "bold",
    },
  });

  e.styles = styles;
}
