/*!
 * module 2111
 * deps: [1,155,156,157,159,162,55,2,729,718,825,2048,650,805,1868,410,651,648]
 */
export default function __module_2111__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    s = S(r(d[6])),
    f = r(d[7]),
    y = r(d[8]),
    k = t(r(d[9])),
    p = S(r(d[10])),
    h = t(r(d[11])),
    v = S(r(d[12])),
    T = t(r(d[13])),
    w = r(d[14]),
    E = r(d[15]),
    b = r(d[16]),
    x = t(r(d[17]));
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (P = function (A) {
      return A ? z : q;
    })(j);
  }
  function S(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = P(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = B ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(A, F, G) : (A[F] = j[F]);
      }
    return (A.default = j), z && z.set(j, A), A;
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
  var C = (function (j) {
      l.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = M()),
          function () {
            var F,
              G = u.default(q);
            if (z) {
              var H = u.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return c.default(this, F);
          });
      function B(F) {
        var G;
        return (
          o.default(this, B),
          ((G = A.call(this, F)).initData = function () {
            x.default.fetchSkipEc(
              v.API_COMBIC_HOT_TAGS,
              {},
              function (H) {
                H.data &&
                  H.data.length > 0 &&
                  G.setState({
                    hotTags: H.data,
                  });
              },
              function (H) {}
            );
          }),
          (G.state = {
            hotTags: [],
          }),
          G
        );
      }
      return (
        n.default(B, [
          {
            key: "componentDidMount",
            value: function () {
              this.props.categories(v.API_CATEGORIES_LIST, {}, true), this.initData();
            },
          },
          {
            key: "render",
            value: function () {
              var F = this.props.CategoriesState,
                G = this.state.hotTags;
              return s.default.createElement(
                f.SafeAreaView,
                {
                  style: _.AndroidSafeArea,
                },
                s.default.createElement(
                  f.View,
                  {
                    style: [
                      O.container,
                      "1" === g.darkMode
                        ? {
                            backgroundColor: y.colors.primaryDark,
                          }
                        : {},
                    ],
                  },
                  s.default.createElement(h.default, {
                    title: b.lang("更多分類"),
                  }),
                  F.isLoading
                    ? s.default.createElement(T.default, null)
                    : s.default.createElement(
                        f.ScrollView,
                        {
                          contentContainerStyle: {
                            paddingTop: 20,
                          },
                        },
                        s.default.createElement(
                          f.View,
                          {
                            style: [
                              O.row,
                              "1" === g.darkMode
                                ? {
                                    backgroundColor: y.colors.backgroundDark,
                                  }
                                : {},
                            ],
                          },
                          s.default.createElement(
                            f.Text,
                            {
                              style: [
                                O.rowTitle,
                                "1" === g.darkMode
                                  ? {
                                      color: y.colors.textPrimaryDark,
                                    }
                                  : {},
                              ],
                            },
                            b.lang("熱門成人主題")
                          ),
                          s.default.createElement(
                            f.View,
                            {
                              style: O.itemBlock,
                            },
                            (null == G ? void 0 : G.length) > 0 &&
                              G.map(function (H, I) {
                                return s.default.createElement(
                                  f.TouchableOpacity,
                                  {
                                    key: H + "_" + I,
                                    onPress: function () {
                                      return p.navigate("Search", {
                                        searchText: H,
                                      });
                                    },
                                  },
                                  s.default.createElement(
                                    f.Text,
                                    {
                                      numberOfLines: 1,
                                      style: [
                                        O.item,
                                        "1" === g.darkMode
                                          ? {
                                              color: y.colors.textPrimaryDark,
                                            }
                                          : {},
                                      ],
                                    },
                                    H
                                  )
                                );
                              })
                          )
                        ),
                        s.default.createElement(
                          f.View,
                          {
                            style: [
                              O.row,
                              "1" === g.darkMode
                                ? {
                                    backgroundColor: y.colors.backgroundDark,
                                  }
                                : {},
                            ],
                          },
                          s.default.createElement(
                            f.Text,
                            {
                              style: [
                                O.rowTitle,
                                "1" === g.darkMode
                                  ? {
                                      color: y.colors.textPrimaryDark,
                                    }
                                  : {},
                              ],
                            },
                            b.lang("類別")
                          ),
                          s.default.createElement(
                            f.View,
                            {
                              style: O.itemBlock,
                            },
                            F.categoriesList &&
                              F.categoriesList.categories.map(function (H, I) {
                                return s.default.createElement(
                                  f.TouchableOpacity,
                                  {
                                    key: H + "_" + I,
                                    onPress: function () {
                                      "search" === H.type
                                        ? p.navigate("Search", {
                                            searchText: H.slug,
                                          })
                                        : p.navigate("Categories", {
                                            slug: H.slug,
                                          });
                                    },
                                  },
                                  s.default.createElement(
                                    f.Text,
                                    {
                                      style: [
                                        O.item,
                                        "1" === g.darkMode
                                          ? {
                                              color: y.colors.textPrimaryDark,
                                            }
                                          : {},
                                      ],
                                    },
                                    H.name
                                  )
                                );
                              })
                          )
                        ),
                        s.default.createElement(
                          f.View,
                          {
                            style: [
                              O.row,
                              "1" === g.darkMode
                                ? {
                                    backgroundColor: y.colors.backgroundDark,
                                  }
                                : {},
                            ],
                          },
                          s.default.createElement(
                            f.Text,
                            {
                              style: [
                                O.rowTitle,
                                "1" === g.darkMode
                                  ? {
                                      color: y.colors.textPrimaryDark,
                                    }
                                  : {},
                              ],
                            },
                            b.lang("漫畫排行榜")
                          ),
                          s.default.createElement(
                            f.View,
                            {
                              style: O.itemBlock,
                            },
                            s.default.createElement(
                              f.TouchableOpacity,
                              {
                                key: "mv",
                                onPress: function () {
                                  return p.navigate("Categories", {
                                    order: "mv",
                                  });
                                },
                              },
                              s.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    O.item,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                b.lang("總排行")
                              )
                            ),
                            s.default.createElement(
                              f.TouchableOpacity,
                              {
                                key: "mv_m",
                                onPress: function () {
                                  return p.navigate("Categories", {
                                    order: "mv_m",
                                  });
                                },
                              },
                              s.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    O.item,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                b.lang("月排行")
                              )
                            ),
                            s.default.createElement(
                              f.TouchableOpacity,
                              {
                                key: "mv_w",
                                onPress: function () {
                                  return p.navigate("Categories", {
                                    order: "mv_w",
                                  });
                                },
                              },
                              s.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    O.item,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                b.lang("週排行")
                              )
                            ),
                            s.default.createElement(
                              f.TouchableOpacity,
                              {
                                key: "mv_t",
                                onPress: function () {
                                  return p.navigate("Categories", {
                                    order: "mv_t",
                                  });
                                },
                              },
                              s.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    O.item,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                b.lang("日排行")
                              )
                            )
                          )
                        ),
                        F.categoriesList &&
                          F.categoriesList.blocks.map(function (H, I) {
                            return s.default.createElement(
                              f.View,
                              {
                                style: [
                                  O.row,
                                  "1" === g.darkMode
                                    ? {
                                        backgroundColor: y.colors.backgroundDark,
                                      }
                                    : {},
                                ],
                                key: I,
                              },
                              s.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    O.rowTitle,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                H.title
                              ),
                              s.default.createElement(
                                f.View,
                                {
                                  style: O.itemBlock,
                                },
                                H.content.map(function (J, K) {
                                  return s.default.createElement(
                                    f.TouchableOpacity,
                                    {
                                      key: J + "_" + K,
                                      onPress: function () {
                                        return p.navigate("Search", {
                                          searchText: J,
                                        });
                                      },
                                    },
                                    s.default.createElement(
                                      f.Text,
                                      {
                                        style: [
                                          O.item,
                                          "1" === g.darkMode
                                            ? {
                                                color: y.colors.textPrimaryDark,
                                              }
                                            : {},
                                        ],
                                      },
                                      J
                                    )
                                  );
                                })
                              )
                            );
                          })
                      )
                )
              );
            },
          },
        ]),
        B
      );
    })(s.Component),
    D = E.connect(
      function (j) {
        return {
          CategoriesState: j.CategoriesState,
          Search: j.Search,
        };
      },
      {
        categories: w.categories,
      }
    )(C);
  e.default = D;
  var O = f.StyleSheet.create({
      container: {
        backgroundColor: y.colors.primary,
      },
      row: {
        backgroundColor: "white",
        padding: 10,
        marginTop: 10,
      },
      itemBlock: {
        flexDirection: "row",
        flexWrap: "wrap",
      },
      item: {
        borderWidth: 1,
        borderRadius: 5,
        borderColor: y.colors.primary,
        fontSize: 12,
        padding: 10,
        marginTop: 5,
        marginRight: 5,
        width: k.default.window.width / 4 - 10,
        textAlign: "center",
      },
    }),
    _ = f.StyleSheet.create({
      AndroidSafeArea: {
        flex: 1,
        backgroundColor: y.colors.main,
        paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
      },
    });
}
