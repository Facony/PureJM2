/*!
 * module 1419
 * deps: []
 */
export default function __module_1419__(g, r, i, a, m, e, d) {
  var o = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.bannerStyle = void 0);
  var t = r(d[1]),
    n = o(r(d[2])),
    b =
      (r(d[3]),
      t.StyleSheet.create({
        banner: {
          width: n.default.window.width,
          height: n.default.window.width - 120,
        },
        bannerPaginationDots: {
          width: 10,
          height: 10,
          borderRadius: 5,
          marginHorizontal: 0,
          backgroundColor: "rgba(255, 255, 255, 0.99)",
        },
        bannerPagination: {
          backgroundColor: "rgba(0, 0, 0, 0)",
          opacity: 1,
          paddingVertical: 0,
          position: "absolute",
          bottom: 15,
          right: 0,
        },
        bannerTabBar: {
          position: "absolute",
          right: 0,
          bottom: 0,
          left: 0,
          borderTopWidth: 1,
          borderColor: "#ddd",
          backgroundColor: "#fff",
        },
        bannerDots: {
          width: 10,
          height: 10,
          borderRadius: 5,
          marginHorizontal: 8,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
        },
        bannerImage: {
          width: n.default.window.width,
          height: 250,
        },
      }));
  e.bannerStyle = b;
}
