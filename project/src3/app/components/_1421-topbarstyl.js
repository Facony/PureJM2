/*!
 * module 1421
 * deps: [2]
 */
export default function __module_1421__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.topBarStyle = void 0);
  var t = r(d[0]).StyleSheet.create({
    topBar: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 10,
      paddingVertical: 10,
      backgroundColor: "white",
      top: 10,
      borderRadius: 10,
      shadowColor: "black",
      shadowOffset: {
        width: 0,
        height: 5,
      },
      shadowOpacity: 0.5,
      shadowRadius: 5,
      elevation: 4,
    },
    topBarItem: {
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "white",
    },
    topBarItemText: {
      fontSize: 12,
      marginTop: 5,
      color: "black",
    },
  });
  e.topBarStyle = t;
}
