/*!
 * module 2192
 * deps: [2]
 */
export default function __module_2192__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);

  // 漫画简介区样式。
  const styles = ReactNative.StyleSheet.create({
    introContainer: {
      flex: 1,
    },
    introIconContainer: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 10,
    },
    introIconRow: {
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
    },
    introIconText: {
      marginTop: 5,
      fontSize: 12,
    },
    introRowContainer: {
      padding: 10,
      flexDirection: "column",
    },
    introRow: {
      marginTop: 10,
      marginBottom: 10,
    },
    introRowTitle: {
      fontWeight: "normal",
      fontSize: 16,
    },
    introRowContent: {
      color: "#7F7F7F",
      paddingVertical: 10,
      fontSize: 14,
      lineHeight: 20,
    },
    introRowTags: {
      paddingTop: 5,
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
    },
    modalTitle: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 15,
      lineHeight: 20,
    },
  });

  e.styles = styles;
}
