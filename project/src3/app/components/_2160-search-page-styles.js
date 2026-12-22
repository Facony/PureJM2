/*!
 * module 2160
 * deps: [2,729]
 */
export default function __module_2160__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.primary,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    modalTitle: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 15,
      lineHeight: 20,
    },
    modalContent: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 5,
      fontSize: 12,
    },
    section: {
      backgroundColor: "white",
      marginTop: 10,
      paddingBottom: 10,
    },
    sectionTitle: {
      fontWeight: "bold",
      margin: 10,
    },
    randomBlock: {
      flexDirection: "row",
      flexWrap: "wrap",
      padding: 7,
      backgroundColor: "white",
    },
    noData: {
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      color: "#7F7F7F",
    },
    searchBarContainer: {
      backgroundColor: colors.secondary,
      borderBottomColor: colors.secondary,
      borderTopColor: colors.secondary,
      flex: 14,
      height: 45,
      paddingBottom: 35,
      paddingTop: 7,
    },
    searchInputContainer: {
      backgroundColor: "white",
      color: "black",
      height: 30,
    },
    searchInput: {
      fontSize: 13,
      marginLeft: 4,
    },
    hotTags: {
      paddingHorizontal: 10,
      flexDirection: "row",
      flexWrap: "wrap",
    },
    rowTag: {
      color: "black",
      margin: 5,
      padding: 5,
      borderRadius: 5,
      fontSize: 11,
      marginLeft: 0,
      borderWidth: 1,
      borderColor: "#7F7F7F",
    },
    historyRow: {
      borderBottomColor: colors.primary,
      borderBottomWidth: 1,
      color: colors.primary,
      paddingVertical: 5,
      paddingHorizontal: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    historyRowClear: {
      justifyContent: "flex-end",
      flexDirection: "row",
      padding: 10,
      paddingRight: 10,
    },
  });

  e.styles = styles;
}
