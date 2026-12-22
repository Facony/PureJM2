/*!
 * module 2204
 * deps: [2,729]
 */
export default function __module_2204__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 站内通知页样式。
  const styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      paddingBottom: 50,
    },
    filterContainer: {
      flexDirection: "row",
      marginBottom: 10,
      backgroundColor: "white",
      padding: 10,
    },
    filterButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    selectedButton: {
      borderBottomWidth: 2,
      borderBottomColor: colors.secondary,
    },
    filterText: {
      fontWeight: "bold",
    },
    notificationItem: {
      flexDirection: "row",
      padding: 15,
      marginBottom: 10,
      backgroundColor: "white",
    },
    date: {
      fontSize: 14,
    },
    title: {
      marginTop: 5,
      fontSize: 16,
      fontWeight: "bold",
    },
    details: {
      marginTop: 5,
      color: "#999",
    },
    markBtn: {
      flexDirection: "row",
      marginTop: 20,
      marginBottom: 10,
    },
    followBtn: {
      marginRight: 10,
    },
    flexRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    readBtn: {
      color: "#999",
    },
    brightFont: {
      color: "black",
    },
    darkFont: {
      color: "white",
    },
    typeActive: {
      color: colors.secondary,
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
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });

  e.styles = styles;
}
