/*!
 * module 2021
 * deps: []
 */
export default function __module_2021__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    s = t(r(d[5])),
    u = t(r(d[6])),
    f = x(r(d[7])),
    y = r(d[8]),
    h = r(d[9]),
    p = x(r(d[10])),
    b = r(d[11]),
    k = r(d[12]),
    v = t(r(d[13])),
    E = x(r(d[14])),
    w = t(r(d[15])),
    S = t(r(d[16]));
  function T(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (T = function (A) {
      return A ? z : q;
    })(j);
  }
  function x(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = T(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var C in j)
      if ("default" !== C && Object.prototype.hasOwnProperty.call(j, C)) {
        var F = B ? Object.getOwnPropertyDescriptor(j, C) : null;
        F && (F.get || F.set) ? Object.defineProperty(A, C, F) : (A[C] = j[C]);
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
  var D = (function (j) {
      c.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = M()),
          function () {
            var C,
              F = u.default(q);
            if (z) {
              var G = u.default(this).constructor;
              C = Reflect.construct(F, arguments, G);
            } else C = F.apply(this, arguments);
            return s.default(this, C);
          });
      function B(C) {
        var F;
        return (
          o.default(this, B),
          ((F = A.call(this, C)).initData = function () {
            F.setState({
              isLoading: true,
            }),
              w.default.fetchGet(p.API_TAGS_FAVORITE, "", function (G) {
                var H = G.data.list;
                F.setState({
                  tagsList: H,
                  isLoading: false,
                });
              });
          }),
          (F.deleteTags = function () {
            var G = F.state.selectedItems.join(",");
            w.default.fetchPost(
              p.API_TAGS_FAVORITE_UPDATE,
              {
                tags: G,
                type: "remove",
              },
              function (H) {
                if (H) {
                  var I = H.data.msg,
                    J = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "ok" !== H.data.status ? "danger" : "success",
                    };
                  g.toastTop.show(I, J);
                }
                F.initData(),
                  F.setState({
                    selectedItems: [],
                    isEditing: false,
                  });
              }
            );
          }),
          (F.toggleSelection = function (G) {
            var H = F.state.selectedItems;
            H.includes(G)
              ? F.setState({
                  selectedItems: H.filter(function (I) {
                    return I !== G;
                  }),
                })
              : F.setState({
                  selectedItems: [].concat(n.default(H), [G]),
                });
          }),
          (F.clearSelection = function () {
            F.state.isEditing
              ? F.setState({
                  selectedItems: [],
                  isEditing: false,
                })
              : F.setState({
                  isEditing: true,
                });
          }),
          (F.state = {
            isEditing: false,
            selectedItems: [],
            tagsList: [],
            isLoading: true,
          }),
          F
        );
      }
      return (
        l.default(B, [
          {
            key: "componentDidUpdate",
            value: function (C) {
              var F = this.props.Member;
              !C.Member.isLogin && F.isLogin && this.initData();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              this.props.Member.isLogin && this.initData();
            },
          },
          {
            key: "render",
            value: function () {
              var C = this,
                F = this.props.Member,
                G = this.state,
                H = G.isEditing,
                I = G.isLoading,
                J = G.selectedItems,
                K = G.tagsList;
              return F.isLogin
                ? f.default.createElement(
                    h.View,
                    {
                      style: [
                        {
                          padding: 20,
                          backgroundColor: "white",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: k.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    f.default.createElement(
                      h.View,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                        },
                      },
                      H
                        ? f.default.createElement(
                            h.Text,
                            {
                              style: [
                                {
                                  fontSize: 16,
                                  marginRight: "auto",
                                },
                                "1" === g.darkMode && {
                                  color: "white",
                                },
                              ],
                            },
                            b.lang("已選取 "),
                            f.default.createElement(
                              h.Text,
                              {
                                style: {
                                  fontSize: 24,
                                  fontWeight: "bold",
                                  letterSpacing: 5,
                                  color: k.colors.secondary,
                                },
                              },
                              J.length
                            ),
                            b.lang("個")
                          )
                        : f.default.createElement(
                            f.default.Fragment,
                            null,
                            f.default.createElement(
                              h.Text,
                              {
                                style: [
                                  {
                                    fontSize: 16,
                                  },
                                  "1" === g.darkMode && {
                                    color: "white",
                                  },
                                ],
                              },
                              b.lang("共  ")
                            ),
                            f.default.createElement(
                              h.Text,
                              {
                                style: [
                                  {
                                    fontSize: 24,
                                    fontWeight: "bold",
                                    letterSpacing: 5,
                                  },
                                  "1" === g.darkMode && {
                                    color: "white",
                                  },
                                ],
                              },
                              null == K ? void 0 : K.length,
                              "/50"
                            ),
                            f.default.createElement(
                              h.Text,
                              {
                                style: [
                                  {
                                    fontSize: 16,
                                    marginRight: "auto",
                                  },
                                  "1" === g.darkMode && {
                                    color: "white",
                                  },
                                ],
                              },
                              b.lang("  個標籤")
                            )
                          ),
                      H
                        ? f.default.createElement(
                            h.TouchableOpacity,
                            {
                              onPress: function () {
                                return C.deleteTags();
                              },
                              style: {
                                marginRight: 24,
                              },
                              disabled: 0 === J.length,
                            },
                            f.default.createElement(
                              h.Text,
                              {
                                style: "1" === g.darkMode && {
                                  color: "white",
                                },
                              },
                              b.lang("刪除")
                            )
                          )
                        : f.default.createElement(
                            h.TouchableOpacity,
                            {
                              onPress: function () {
                                return C.initData();
                              },
                              style: {
                                marginRight: 24,
                              },
                            },
                            I
                              ? f.default.createElement(h.ActivityIndicator, {
                                  color: "#999999",
                                })
                              : f.default.createElement(v.default, {
                                  name: "redo-alt",
                                  size: 20,
                                  color: k.colors.secondary,
                                })
                          ),
                      f.default.createElement(
                        h.TouchableOpacity,
                        {
                          onPress: function () {
                            return C.clearSelection();
                          },
                        },
                        H
                          ? f.default.createElement(
                              h.Text,
                              {
                                style: {
                                  color: k.colors.secondary,
                                },
                              },
                              b.lang("取消")
                            )
                          : f.default.createElement(v.default, {
                              name: "edit",
                              size: 20,
                              color: k.colors.secondary,
                            })
                      )
                    ),
                    f.default.createElement(
                      h.View,
                      {
                        style: {
                          flexDirection: "row",
                          flexWrap: "wrap",
                          marginTop: 20,
                        },
                      },
                      null == K
                        ? void 0
                        : K.map(function (L, N) {
                            var P = J.includes(L.tag);
                            return f.default.createElement(
                              h.TouchableOpacity,
                              {
                                disabled: !H,
                                style: {
                                  width: "50%",
                                  marginBottom: 25,
                                  flexDirection: "row",
                                  alignItems: "center",
                                  overflow: "hidden",
                                },
                                key: N,
                                onPress: function () {
                                  return C.toggleSelection(L.tag);
                                },
                              },
                              H &&
                                f.default.createElement(v.default, {
                                  name: P ? "check-square" : "square",
                                  color: k.colors.secondary,
                                  size: 20,
                                }),
                              f.default.createElement(
                                h.TouchableOpacity,
                                {
                                  disabled: H,
                                  onPress: function () {
                                    return E.navigate("Search", {
                                      searchText: L.tag,
                                    });
                                  },
                                  style: {
                                    marginLeft: 5,
                                    paddingHorizontal: 5,
                                    paddingVertical: 3,
                                    width: "50%",
                                    borderColor:
                                      H && P
                                        ? k.colors.secondary
                                        : "1" === g.darkMode
                                        ? k.colors.textPrimaryDark
                                        : "black",
                                    borderWidth: 1,
                                    borderRadius: 5,
                                    backgroundColor:
                                      H && P
                                        ? k.colors.secondary
                                        : "1" === g.darkMode
                                        ? k.colors.backgroundDark
                                        : "white",
                                  },
                                },
                                f.default.createElement(
                                  h.Text,
                                  {
                                    numberOfLines: 1,
                                    style: [
                                      {
                                        textAlign: "center",
                                        color:
                                          H && P
                                            ? "white"
                                            : "1" === g.darkMode
                                            ? k.colors.textPrimaryDark
                                            : "black",
                                      },
                                    ],
                                  },
                                  "#" + L.tag
                                )
                              ),
                              f.default.createElement(
                                h.Text,
                                {
                                  numberOfLines: 1,
                                  style: [
                                    {
                                      marginLeft: 5,
                                      fontSize: 10,
                                      flex: 1,
                                    },
                                    "1" === g.darkMode && {
                                      color: "#7F7F7F",
                                    },
                                  ],
                                },
                                L.updated_at
                              )
                            );
                          })
                    )
                  )
                : f.default.createElement(
                    h.View,
                    {
                      style: [
                        {
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center",
                          height: 0.4 * S.default.window.height,
                          backgroundColor: "white",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: k.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    f.default.createElement(
                      h.Text,
                      {
                        style: [
                          {
                            fontSize: 16,
                          },
                          "1" === g.darkMode
                            ? {
                                color: k.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      b.lang("請先登入")
                    )
                  );
            },
          },
        ]),
        B
      );
    })(f.Component),
    O = y.connect(function (j) {
      return {
        Member: j.Member,
        Favorite: j.Favorite,
        Achievement: j.Achievement,
      };
    }, {})(D);
  e.default = O;
}
