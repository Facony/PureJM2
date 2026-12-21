/*!
 * module 2019
 * deps: [1,2,718]
 */
export default function __module_2019__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.comicFavoriteListStyle = void 0);
  var o = r(d[1]),
    l = t(r(d[2])),
    n = o.StyleSheet.create({
      listBlock: {
        backgroundColor: "white",
        overflow: "hidden",
        marginBottom: 10,
      },
      listTitle: {
        paddingLeft: 5,
      },
      list: {
        backgroundColor: "white",
        marginBottom: 20,
      },
      listCategory: {
        right: 10,
        top: 12,
      },
      listCardContainer: {
        width: 0.32 * l.default.window.width,
        padding: 3,
      },
    });
  e.comicFavoriteListStyle = n;
}
