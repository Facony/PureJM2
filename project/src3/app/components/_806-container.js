/*!
 * module 806
 * deps: [1,2,718,729]
 */
export default function __module_806__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.loadingStyle = void 0);
  var o = r(d[1]),
    n = t(r(d[2])),
    l =
      (r(d[3]),
      o.StyleSheet.create({
        container: {
          width: 100,
          height: 80,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "transparent",
          position: "absolute",
          top: (n.default.window.height - 50) / 2,
          left: (n.default.window.width - 100) / 2,
          flexDirection: "column",
        },
        img: {
          width: 100,
          height: 100,
        },
        title: {
          fontSize: 14,
          color: "gray",
        },
      }));
  e.loadingStyle = l;
}
