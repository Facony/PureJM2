/*!
 * module 1420
 * deps: [1,155,156,157,159,162,55,2,810,825,651,729,1421]
 */
export default function __module_1420__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    f = w(r(d[6])),
    p = r(d[7]),
    s = t(r(d[8])),
    v = w(r(d[9])),
    y = r(d[10]),
    b = r(d[11]),
    k = r(d[12]);
  function h(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (h = function (z) {
      return z ? x : q;
    })(j);
  }
  function w(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = h(q);
    if (x && x.has(j)) return x.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var C = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        C && (C.get || C.set) ? Object.defineProperty(z, B, C) : (z[B] = j[B]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function M() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (j) {
      return false;
    }
  }
  var O = (function (j) {
    l.default(A, j);
    var q,
      x,
      z =
        ((q = A),
        (x = M()),
        function () {
          var B,
            C = c.default(q);
          if (x) {
            var D = c.default(this).constructor;
            B = Reflect.construct(C, arguments, D);
          } else B = C.apply(this, arguments);
          return u.default(this, B);
        });
    function A() {
      return n.default(this, A), z.apply(this, arguments);
    }
    return (
      o.default(A, [
        {
          key: "componentDidMount",
          value: function () {},
        },
        {
          key: "render",
          value: function () {
            var B = [
              {
                icon: "paper-plane",
                title: y.lang("最新"),
                color: "#ff7a00",
                navigator: function () {
                  return v.navigate("Categories", {
                    order: "",
                    cid: 0,
                  });
                },
              },
              {
                icon: "fire",
                title: y.lang("熱門榜"),
                color: "red",
                navigator: function () {
                  return v.navigate("Categories", {
                    slug: "",
                    order: "mv",
                  });
                },
              },
              {
                icon: "apple-alt",
                title: y.lang("韓漫"),
                color: "#6300bf",
                navigator: function () {
                  return v.navigate("Categories", {
                    slug: "hanman",
                  });
                },
              },
              {
                icon: "book-open",
                title: y.lang("單本"),
                color: "#70b603",
                navigator: function () {
                  return v.navigate("Categories", {
                    slug: "single",
                  });
                },
              },
              {
                icon: "gamepad",
                title: y.lang("遊戲"),
                color: "#027db4",
                navigator: function () {
                  return v.navigate("Games");
                },
              },
              {
                icon: "video",
                title: y.lang("小電影"),
                color: "#555555",
                navigator: function () {
                  return v.navigate("Video");
                },
              },
              {
                icon: "boxes",
                title: y.lang("書庫"),
                color: "brown",
                navigator: function () {
                  return v.navigate("Creator");
                },
              },
            ];
            return f.default.createElement(
              p.View,
              {
                style: {
                  backgroundColor: "1" === g.darkMode ? b.colors.backgroundDark : "white",
                  flex: 1,
                  flexDirection: "row",
                  paddingLeft: 10,
                  paddingRight: 10,
                  marginBottom: 20,
                  minHeight: 50,
                },
              },
              f.default.createElement(
                p.View,
                {
                  style: [
                    k.topBarStyle.topBar,
                    "1" === g.darkMode && {
                      backgroundColor: b.colors.backgroundDark,
                    },
                  ],
                },
                B.map(function (C, D) {
                  return f.default.createElement(
                    p.TouchableHighlight,
                    {
                      style: {
                        flex: 1,
                      },
                      key: D,
                      onPress: C.navigator,
                    },
                    f.default.createElement(
                      p.View,
                      {
                        style: [
                          k.topBarStyle.topBarItem,
                          "1" === g.darkMode && {
                            backgroundColor: b.colors.backgroundDark,
                          },
                        ],
                      },
                      f.default.createElement(s.default, {
                        name: C.icon,
                        size: 15,
                        color: C.color,
                      }),
                      f.default.createElement(
                        p.Text,
                        {
                          style: [
                            k.topBarStyle.topBarItemText,
                            "1" === g.darkMode && {
                              color: "white",
                            },
                          ],
                        },
                        y.lang("" + C.title)
                      )
                    )
                  );
                })
              )
            );
          },
        },
      ]),
      A
    );
  })(f.Component);
  e.default = O;
}
