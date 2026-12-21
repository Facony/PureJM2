/*!
 * module 2056
 * deps: [1,2,718]
 */
export default function __module_2056__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.chapterStyle = void 0);
  var n = r(d[1]),
    l = t(r(d[2])),
    o = n.StyleSheet.create({
      container: {
        flex: 1,
        flexDirection: "column",
        backgroundColor: "black",
      },
      listview: {
        height: l.default.window.height,
      },
      item: {
        height: 50,
        flexDirection: "column",
      },
      itemContainer: {
        height: 49,
        flexDirection: "row",
        alignItems: "center",
      },
      title: {
        flex: 1,
        marginLeft: 15,
      },
      skipImg: {
        marginRight: 20,
      },
      underline: {
        height: 0.5,
        backgroundColor: "#E6E6E6",
        marginLeft: 10,
        marginRight: 10,
      },
    });
  e.chapterStyle = o;
}
