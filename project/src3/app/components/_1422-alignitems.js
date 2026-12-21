/*!
 * module 1422
 * deps: [1,55,2,1423,1424,825,651,729,655]
 */
export default function __module_1422__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = r(d[2]),
    l = r(d[3]),
    c = t(r(d[4])),
    u = (function (b, h) {
      if (!h && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var j = y(h);
      if (j && j.has(b)) return j.get(b);
      var k = {},
        q = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var w in b)
        if ("default" !== w && Object.prototype.hasOwnProperty.call(b, w)) {
          var x = q ? Object.getOwnPropertyDescriptor(b, w) : null;
          x && (x.get || x.set) ? Object.defineProperty(k, w, x) : (k[w] = b[w]);
        }
      (k.default = b), j && j.set(b, k);
      return k;
    })(r(d[5])),
    s = r(d[6]),
    f = r(d[7]),
    p = r(d[8]);
  function y(b) {
    if ("function" != typeof WeakMap) return null;
    var h = new WeakMap(),
      j = new WeakMap();
    return (y = function (k) {
      return k ? j : h;
    })(b);
  }
  var v = function (b) {
    var h = b.item,
      j = "26" === h.id;
    return n.default.createElement(
      o.View,
      {
        style: [
          l.comicHorizontalListStyle.listBlock,
          p.isDarkMode() && {
            backgroundColor: f.colors.backgroundDark,
          },
        ],
      },
      n.default.createElement(
        o.View,
        {
          style: {
            flexDirection: "row",
            alignItems: "center",
          },
        },
        n.default.createElement(
          o.Text,
          {
            style: [
              l.comicHorizontalListStyle.listTitle,
              p.isDarkMode() && {
                color: f.colors.textPrimaryDark,
              },
            ],
          },
          j
            ? s.lang(
                [
                  "週日連載更新",
                  "週一連載更新",
                  "週二連載更新",
                  "週三連載更新",
                  "週四連載更新",
                  "週五連載更新",
                  "週六連載更新",
                ][new Date().getDay()]
              )
            : h.title
        ),
        h.type &&
          n.default.createElement(
            o.Pressable,
            {
              style: {
                marginLeft: "auto",
                paddingHorizontal: 10,
                paddingVertical: 5,
              },
              onPress: function () {
                "26" === h.id
                  ? u.navigate("SerializationList")
                  : "promote" === h.type
                  ? u.navigate("MoreList", {
                      id: h.id,
                      page: 0,
                      title: h.title,
                    })
                  : u.navigate("Categories", {
                      slug: h.slug,
                    });
              },
            },
            n.default.createElement(
              o.Text,
              {
                style: {
                  color: f.colors.secondary,
                },
              },
              s.lang("查看更多")
            )
          )
      ),
      n.default.createElement(o.FlatList, {
        nestedScrollEnabled: true,
        data: h.content,
        renderItem: function (k) {
          var q = k.item;
          return n.default.createElement(c.default, {
            showUpdate: j,
            item: q,
          });
        },
        horizontal: true,
        keyExtractor: function (k) {
          return k.id;
        },
        showsHorizontalScrollIndicator: false,
      })
    );
  };
  e.default = v;
}
