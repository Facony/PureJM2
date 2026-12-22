/*!
 * module 2205
 * deps: [2,729]
 */
export default function __module_2205__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 会员设置页样式。
  const styles = ReactNative.StyleSheet.create({
    infoPanel: {
      backgroundColor: "#ececec",
      flex: 1,
      paddingTop: 15,
      paddingBottom: 40,
    },
    infoRow: {
      flexDirection: "row",
      marginBottom: 1,
      backgroundColor: "white",
      paddingLeft: 5,
      paddingRight: 5,
      justifyContent: "space-between",
    },
    infoRowLeft: {
      padding: 10,
      fontSize: 14,
    },
    infoRowRight: {
      padding: 10,
      fontSize: 14,
    },
    infoRowRightButton: {
      marginLeft: 10,
    },
    infoRowRightButtonText: {
      fontSize: 14,
      padding: 10,
      color: colors.secondary,
    },
    settingRowRightText: {
      fontSize: 14,
      padding: 10,
      color: "#7F7F7F",
    },
    settingRow: {
      marginBottom: 15,
    },
    logoutRow: {
      backgroundColor: "white",
      justifyContent: "center",
      flexDirection: "row",
    },
    logoutItem: {
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
      flex: 1,
    },
    logoutText: {
      color: colors.secondary,
      textAlign: "center",
      padding: 15,
    },
  });

  e.styles = styles;
}
