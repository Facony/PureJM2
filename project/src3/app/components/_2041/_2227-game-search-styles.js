/*!
 * module 2227
 * deps: [2,729]
 */
export default function __module_2227__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 游戏列表/搜索页样式。
  const styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      backgroundColor: colors.primary,
      justifyContent: "center",
    },
    stickyHeader: {
      top: 45,
      position: "absolute",
      zIndex: 99,
    },
    filterList: {
      marginTop: 10,
      borderRadius: 50,
      padding: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    rank: {
      textAlign: "center",
      alignItems: "center",
      paddingTop: 3,
      fontWeight: "bold",
      position: "absolute",
      width: 25,
      height: 25,
      left: 10,
      zIndex: 100,
      color: "white",
    },
    blockTitle: {
      borderLeftWidth: 4,
      borderLeftColor: colors.secondary,
      marginTop: 10,
    },
  });

  e.styles = styles;
}
