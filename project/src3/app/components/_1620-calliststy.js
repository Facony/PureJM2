/*!
 * module 1620
 * deps: [1,2,718,729]
 */
export default function __module_1620__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.comicVerticalListStyle = void 0);
  var o = r(d[1]),
    l = t(r(d[2])),
    n =
      (r(d[3]),
      o.StyleSheet.create({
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
      }));
  e.comicVerticalListStyle = n;
}
