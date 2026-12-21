/*!
 * module 1598
 * deps: [1,55,2,825,651,729,730,655,410,718]
 */
export default function __module_1598__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = r(d[2]),
    l = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = p(h);
      if (j && j.has(b)) return j.get(b);
      var q = {},
        x = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var z in b)
        if ("default" !== z && Object.prototype.hasOwnProperty.call(b, z)) {
          var A = x ? Object.getOwnPropertyDescriptor(b, z) : null;
          A && (A.get || A.set) ? Object.defineProperty(q, z, A) : (q[z] = b[z]);
        }
      (q.default = b), j && j.set(b, q);
      return q;
    })(r(d[3])),
    c = r(d[4]),
    u = r(d[5]),
    f = t(r(d[6])),
    s = r(d[7]),
    k = r(d[8]),
    y = t(r(d[9]));
  function p(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (p = function (q) {
      return q ? j : h;
    })(b);
  }
  var w = k.connect(function (b) {
    return {
      Setting: b.Setting,
    };
  })(function (b) {
    var h = b.Setting,
      j = b.item,
      q = function (x) {
        var z = x.item;
        return o.default.createElement(
          n.Pressable,
          {
            onPress: function () {
              return (
                (A = z.id),
                void l.navigate("CreatorView", {
                  workId: A,
                })
              );
              var A;
            },
            key: z.id,
            style: [
              v.workCard,
              s.isDarkMode() && {
                backgroundColor: u.colors.backgroundDark,
              },
            ],
          },
          o.default.createElement(f.default, {
            source: {
              uri: h.info.img_host + "" + z.image,
            },
            style: v.workImage,
          }),
          o.default.createElement(
            n.Text,
            {
              numberOfLines: 1,
              style: [
                v.workTitle,
                s.isDarkMode() && {
                  color: u.colors.textPrimaryDark,
                },
              ],
            },
            z.name
          ),
          o.default.createElement(
            n.Text,
            {
              style: v.author,
            },
            z.author
          )
        );
      };
    return o.default.createElement(
      n.View,
      {
        style: [
          v.listBlock,
          "1" === g.darkMode
            ? {
                backgroundColor: u.colors.backgroundDark,
              }
            : {},
        ],
      },
      o.default.createElement(
        n.View,
        {
          style: {
            flexDirection: "row",
          },
        },
        o.default.createElement(
          n.Text,
          {
            style: [
              v.listTitle,
              "1" === g.darkMode
                ? {
                    color: u.colors.textPrimaryDark,
                  }
                : {},
            ],
          },
          j.title
        ),
        o.default.createElement(
          n.Text,
          {
            onPress: function () {
              return j.type, void l.navigate("Creator");
            },
            style: {
              marginLeft: "auto",
              marginRight: 10,
              color: u.colors.secondary,
            },
          },
          c.lang("查看更多")
        )
      ),
      o.default.createElement(n.FlatList, {
        nestedScrollEnabled: true,
        data: j.content,
        renderItem: function (x) {
          var z = x.item;
          return q({
            item: z,
          });
        },
        horizontal: true,
        keyExtractor: function (x) {
          return x.id;
        },
        showsHorizontalScrollIndicator: false,
      })
    );
  });
  e.default = w;
  var v = n.StyleSheet.create({
    listBlock: {
      padding: 8,
      backgroundColor: "white",
      overflow: "hidden",
      marginBottom: 20,
    },
    listTitle: {
      paddingLeft: 10,
    },
    workCard: {
      width: 0.32 * y.default.window.width,
      height: "auto",
      paddingTop: 5,
      padding: 3,
    },
    workImage: {
      marginTop: 5,
      width: "100%",
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 16,
      color: u.colors.tertiary,
    },
    author: {
      padding: 8,
      fontSize: 14,
      color: u.colors.tertiary,
      textDecorationLine: "underline",
    },
  });
}
