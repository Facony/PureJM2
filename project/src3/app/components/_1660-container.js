/*!
 * module 1660
 * deps: [2,729]
 */
export default function __module_1660__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.tabBarStyle = void 0);
  var t = r(d[0]),
    n = r(d[1]),
    o = t.StyleSheet.create({
      container: {
        backgroundColor: n.colors.main,
        flexDirection: "column",
      },
      tabs: {
        padding: 7,
        marginTop: 5,
        flexDirection: "row",
      },
      tab: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      },
      item: {
        flexDirection: "column",
        alignItems: "center",
      },
    });
  e.tabBarStyle = o;
}
