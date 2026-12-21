/*!
 * module 2041
 * deps: []
 */
export default function __module_2041__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = t(r(d[3])),
    u = t(r(d[4])),
    s = t(r(d[5])),
    c = t(r(d[6])),
    f = R(r(d[7])),
    h = r(d[8]),
    p = t(r(d[9])),
    y = t(r(d[10])),
    w = r(d[11]),
    b = r(d[12]),
    S = t(r(d[13])),
    v = t(r(d[14])),
    L = r(d[15]),
    k = R(r(d[16])),
    E = t(r(d[17])),
    _ = t(r(d[18])),
    T = r(d[19]),
    x = t(r(d[20])),
    D = r(d[21]),
    I = r(d[22]),
    P = r(d[23]),
    M = t(r(d[24]));
  function C(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (C = function (B) {
      return B ? z : q;
    })(j);
  }
  function R(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = C(q);
    if (z && z.has(j)) return z.get(j);
    var B = {},
      G = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var J in j)
      if ("default" !== J && Object.prototype.hasOwnProperty.call(j, J)) {
        var K = G ? Object.getOwnPropertyDescriptor(j, J) : null;
        K && (K.get || K.set) ? Object.defineProperty(B, J, K) : (B[J] = j[J]);
      }
    return (B.default = j), z && z.set(j, B), B;
  }
  function V() {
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
  var A = {
      page: 1,
    },
    O = (function (j) {
      u.default(G, j);
      var q,
        z,
        B =
          ((q = G),
          (z = V()),
          function () {
            var J,
              K = c.default(q);
            if (z) {
              var N = c.default(this).constructor;
              J = Reflect.construct(K, arguments, N);
            } else J = K.apply(this, arguments);
            return s.default(this, J);
          });
      function G(J) {
        var K;
        return (
          l.default(this, G),
          ((K = B.call(this, J)).refreshData = function () {
            K.setState({
              isLoading: true,
              isLoadMore: false,
            });
            var N = K.state,
              Q = N.currentSlug,
              U = N.currentSubType;
            (A = U
              ? {
                  page: 1,
                  game_type: U,
                }
              : "" !== Q
              ? {
                  page: 1,
                  category: Q,
                }
              : {
                  page: 1,
                }),
              M.default.fetchGet(k.API_ALL_GAMES_LIST, A, function (W) {
                null != W &&
                  W.data &&
                  K.setState({
                    gameData: W.data,
                    isLoading: false,
                    isAllLoaded: false,
                  });
              });
          }),
          (K.initData = function () {
            K.setState({
              isLoading: true,
              isLoadMore: false,
            }),
              M.default.fetchGet(k.API_ALL_GAMES_LIST, A, function (N) {
                null != N &&
                  N.data &&
                  K.setState({
                    gameData: N.data,
                    isLoading: false,
                    isAllLoaded: false,
                  });
              });
          }),
          (K._renderIndexPath = function (N) {
            var Q = N.row,
              U = K.state.gameData,
              W = (null == U ? void 0 : U.games) || [];
            return f.default.createElement(
              h.View,
              null,
              0 === Q &&
                f.default.createElement(
                  h.View,
                  {
                    style: H.blockTitle,
                  },
                  f.default.createElement(
                    h.Text,
                    {
                      style: [
                        {
                          marginLeft: 6,
                        },
                        P.isDarkMode() && {
                          color: "white",
                        },
                      ],
                    },
                    I.lang("所有遊戲")
                  )
                ),
              K._renderItem({
                item: W[Q],
                index: Q,
              })
            );
          }),
          (K._renderRankHeader = function () {
            var N,
              Q = K.state.gameData,
              U = [].concat(null == Q ? void 0 : Q.hot_games),
              W = U[0];
            return f.default.createElement(
              h.View,
              {
                style: {
                  width: x.default.window.width,
                },
              },
              f.default.createElement(
                h.View,
                {
                  style: H.blockTitle,
                },
                f.default.createElement(
                  h.Text,
                  {
                    style: [
                      {
                        marginLeft: 6,
                      },
                      P.isDarkMode() && {
                        color: "white",
                      },
                    ],
                  },
                  I.lang("遊戲排行")
                )
              ),
              W &&
                K._renderItem({
                  item: W,
                  index: 0,
                  rank: 0,
                }),
              f.default.createElement(
                h.ScrollView,
                {
                  horizontal: true,
                  showsHorizontalScrollIndicator: false,
                },
                U.map(function (X, Y) {
                  return 0 === Y
                    ? null
                    : f.default.createElement(
                        h.View,
                        {
                          key: X.gid,
                          style: {
                            width: 0.7 * x.default.window.width,
                          },
                        },
                        K._renderItem({
                          item: X,
                          index: Y,
                          rank: Y,
                        })
                      );
                })
              ),
              0 === (null == Q ? void 0 : null == (N = Q.games) ? void 0 : N.length) &&
                f.default.createElement(
                  h.View,
                  {
                    style: {
                      paddingVertical: 50,
                      justifyContent: "center",
                      alignItems: "center",
                    },
                  },
                  f.default.createElement(
                    h.Text,
                    {
                      style: P.isDarkMode() && {
                        color: "white",
                      },
                    },
                    I.lang("沒有相關遊戲")
                  )
                )
            );
          }),
          (K._renderItem = function (N) {
            var Q,
              U = N.item,
              W = N.index,
              X = N.rank,
              Y = K.props.Setting,
              Z = [
                "rgba(215, 0, 26, 0.8)",
                "rgba(255, 122, 0, 0.8)",
                "rgba(112, 182, 3, 0.8)",
                "rgba(0, 0, 0, 0.8)",
              ],
              aa = Z[W] || Z[3],
              ab = {
                Android: "android",
                iOS: "apple",
                PC: "laptop",
              },
              ac = (null == U ? void 0 : U.description) || null;
            return f.default.createElement(
              h.TouchableOpacity,
              {
                key: W,
                onPress: function () {
                  return h.Linking.openURL(U.link);
                },
                style: {
                  margin: 10,
                },
              },
              void 0 !== X &&
                f.default.createElement(
                  h.Text,
                  {
                    style: [
                      H.rank,
                      {
                        backgroundColor: aa,
                      },
                    ],
                  },
                  W + 1
                ),
              f.default.createElement(E.default, {
                source: {
                  uri: Y.info.img_host + (null == U ? void 0 : U.photo),
                },
                style: [
                  {
                    width: "100%",
                    height: 180,
                    borderRadius: 8,
                  },
                  X > 0 && {
                    height: 120,
                  },
                ],
                resizeMode: "stretch",
              }),
              f.default.createElement(
                h.View,
                {
                  style: {
                    paddingTop: 5,
                    width: "100%",
                  },
                },
                f.default.createElement(
                  h.View,
                  {
                    style: {
                      flexDirection: "row",
                      width: "100%",
                      justifyContent: "space-between",
                    },
                  },
                  f.default.createElement(
                    h.Text,
                    {
                      style: [
                        {
                          flex: 1,
                          fontWeight: "bold",
                        },
                        P.isDarkMode() && {
                          color: "white",
                        },
                      ],
                      numberOfLines: 1,
                    },
                    null == U ? void 0 : U.title
                  ),
                  (null == U ? void 0 : U.type) &&
                    ((Q = null == U ? void 0 : U.type),
                    Object.keys(ab).map(function (ad) {
                      return Q.indexOf(ad) > -1
                        ? f.default.createElement(_.default, {
                            key: ad,
                            name: ab[ad],
                            style: {
                              marginLeft: 5,
                            },
                            color: "#ababab",
                            size: 18,
                          })
                        : null;
                    }))
                ),
                ac &&
                  f.default.createElement(
                    h.Text,
                    {
                      style: {
                        color: "#7F7F7F",
                      },
                      numberOfLines: 1,
                    },
                    null == U ? void 0 : U.description
                  )
              )
            );
          }),
          (K._renderStickyHeader = function () {
            var N = K.state,
              Q = N.gameData,
              U = N.currentSlug,
              W = N.currentSubType,
              X = N.onSearch,
              Y = (null == Q ? void 0 : Q.categories) || [],
              Z = Y.find(function (ad) {
                return ad.slug === U;
              }),
              aa = P.isDarkMode(),
              ab = aa ? "#323232" : "white",
              ac = aa ? "white" : "black";
            return f.default.createElement(
              h.View,
              {
                style: H.stickyHeader,
              },
              f.default.createElement(y.default, {
                imageStyle: {
                  height: (x.default.window.width / 850) * 250,
                },
                data: {
                  type: "img",
                  group: "game_banners",
                  v: g.ad_cache_version,
                },
              }),
              f.default.createElement(
                h.View,
                {
                  style: {
                    padding: 10,
                  },
                },
                f.default.createElement(
                  h.Text,
                  {
                    style: {
                      color: D.colors.secondary,
                      fontSize: 20,
                    },
                  },
                  I.lang("禁漫遊戲區")
                ),
                Y.length > 0 &&
                  f.default.createElement(
                    h.View,
                    null,
                    f.default.createElement(
                      h.View,
                      {
                        style: [
                          H.filterList,
                          {
                            backgroundColor: ab,
                          },
                        ],
                      },
                      f.default.createElement(h.View, {
                        style: {
                          height: 20,
                        },
                      }),
                      X
                        ? f.default.createElement(h.TextInput, {
                            ref: function (ad) {
                              return (K.searchInput = ad);
                            },
                            style: {
                              flex: 1,
                              marginHorizontal: 10,
                              height: 20,
                              borderRadius: 50,
                              backgroundColor: ab,
                              color: ac,
                            },
                            placeholder: I.lang("搜尋遊戲"),
                            placeholderTextColor: "#7F7F7F",
                            onChangeText: function (ad) {
                              A = {
                                page: 1,
                                search: ad,
                              };
                            },
                            onSubmitEditing: function () {
                              K.initData();
                            },
                          })
                        : Y.map(function (ad) {
                            return f.default.createElement(
                              h.Pressable,
                              {
                                key: ad.slug,
                                style: {
                                  paddingHorizontal: 10,
                                },
                                onPress: function () {
                                  return K.setState({
                                    currentSlug: ad.slug,
                                  });
                                },
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: {
                                    color: U === ad.slug ? D.colors.secondary : ac,
                                  },
                                },
                                ad.name
                              )
                            );
                          }),
                      f.default.createElement(
                        h.Pressable,
                        {
                          style: {
                            paddingHorizontal: 10,
                            marginLeft: "auto",
                          },
                          onPress: function () {
                            return K.setState(
                              {
                                onSearch: !X,
                              },
                              function () {
                                X || K.searchInput.focus();
                              }
                            );
                          },
                        },
                        f.default.createElement(_.default, {
                          name: X ? "times" : "search",
                          size: 16,
                          color: X ? "#7F7F7F" : D.colors.secondary,
                        })
                      )
                    ),
                    (null == Z ? void 0 : Z.game_types) &&
                      f.default.createElement(
                        h.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginHorizontal: 10,
                          },
                        },
                        Z.game_types.map(function (ad) {
                          var ae = W === ad.slug;
                          return f.default.createElement(
                            h.Pressable,
                            {
                              key: ad.slug,
                              style: [
                                {
                                  marginTop: 5,
                                  paddingHorizontal: 10,
                                  paddingVertical: 5,
                                  borderRadius: 50,
                                  borderWidth: 1,
                                  borderColor: D.colors.secondary,
                                  alignSelf: "flex-start",
                                  marginLeft: 10,
                                  backgroundColor: ae ? D.colors.secondary : ab,
                                },
                              ],
                              onPress: function () {
                                return K.setState({
                                  currentSubType: ad.slug,
                                });
                              },
                            },
                            f.default.createElement(
                              h.Text,
                              {
                                style: {
                                  color: ae ? "white" : D.colors.secondary,
                                },
                              },
                              ad.name
                            )
                          );
                        })
                      )
                  )
              )
            );
          }),
          (K._onEndReach = function () {
            K.setState({
              isLoadMore: true,
            }),
              setTimeout(function () {
                var N = K.state,
                  Q = N.gameData,
                  U = N.currentSlug;
                K.FlatListRef.endLoading(),
                  (A.page += 1),
                  "" !== U && (A.category = U),
                  M.default.fetchGet(k.API_ALL_GAMES_LIST, A, function (W) {
                    if (null != W && W.data) {
                      var X = (null == Q ? void 0 : Q.games) || [];
                      X.length < 18 &&
                        K.setState({
                          isAllLoaded: true,
                        }),
                        K.setState({
                          gameData: n.default({}, Q, {
                            games: X.concat(W.data.games),
                          }),
                        });
                    }
                  });
              }, 2000);
          }),
          (K.FlatListRef = f.default.createRef()),
          (K.state = {
            showStatusBar: true,
            isAllLoaded: false,
            isLoading: true,
            isLoadMore: false,
            showBanner: true,
            gameData: {},
            onSearch: false,
            currentSlug: "",
            currentSubType: "",
          }),
          (K.scroll = new h.Animated.Value(0)),
          K
        );
      }
      return (
        o.default(G, [
          {
            key: "componentDidUpdate",
            value: function (J, K) {
              var N,
                Q,
                U = this.state,
                W = U.currentSlug,
                X = U.currentSubType,
                Y = U.gameData,
                Z =
                  null == Y
                    ? void 0
                    : null == (N = Y.categories)
                    ? void 0
                    : N.find(function (ab) {
                        return ab.slug === W;
                      }),
                aa =
                  (null == Z ? void 0 : null == (Q = Z.game_types) ? void 0 : Q.length) >
                  0;
              K.currentSlug !== W &&
                (this.setState({
                  currentSubType: null,
                }),
                aa ||
                  ((A = {
                    page: 1,
                    category: W,
                  }),
                  "" === W && delete A.category,
                  this.initData())),
                K.currentSubType !== X &&
                  X &&
                  ((A = {
                    page: 1,
                    category: W,
                    game_type: X,
                  }),
                  this.initData());
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var J = this;
              this.initData(),
                (this._unsubscribe = this.props.navigation.addListener(
                  "focus",
                  function () {
                    J.setState(
                      {
                        showStatusBar: !J.state.showStatusBar,
                        showBanner: false,
                      },
                      function () {
                        setTimeout(function () {
                          J.setState({
                            showStatusBar: !J.state.showStatusBar,
                            showBanner: true,
                          });
                        }, 100);
                      }
                    );
                  }
                ));
            },
          },
          {
            key: "render",
            value: function () {
              var J,
                K = this,
                N = this.state,
                Q = N.showStatusBar,
                U = N.isAllLoaded,
                W = N.gameData,
                X = N.isLoading,
                Y = N.isLoadMore,
                Z = N.currentSlug,
                aa = [
                  {
                    items: null == W ? void 0 : W.games,
                  },
                ];
              return f.default.createElement(
                h.View,
                {
                  style: [
                    H.container,
                    P.isDarkMode() && {
                      backgroundColor: D.colors.backgroundDark,
                    },
                  ],
                },
                Q &&
                  f.default.createElement(h.StatusBar, {
                    backgroundColor: D.colors.main,
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                f.default.createElement(S.default, {
                  backgroundOpacity: D.colors.main,
                }),
                this._renderStickyHeader(),
                X && !Y
                  ? f.default.createElement(p.default, null)
                  : f.default.createElement(w.LargeList, {
                      style: [
                        {
                          flex: 1,
                        },
                        {
                          marginTop:
                            Z &&
                            null != W &&
                            null != (J = W.categories) &&
                            J.some(function (ab) {
                              return ab.slug === Z && ab.game_types;
                            })
                              ? 170 + (x.default.window.width / 850) * 250
                              : 140 + (x.default.window.width / 850) * 250,
                        },
                      ],
                      ref: function (ab) {
                        return (K.FlatListRef = ab);
                      },
                      data: aa,
                      renderHeader: this._renderRankHeader,
                      renderIndexPath: this._renderIndexPath,
                      onLoading: this._onEndReach,
                      heightForIndexPath: function () {
                        return 270;
                      },
                      allLoaded: U,
                      loadingFooter: b.ChineseWithLastDateFooter,
                      refreshHeader: b.ChineseWithLastDateHeader,
                      onRefresh: function () {
                        setTimeout(function () {
                          return K.refreshData();
                        }, 500);
                      },
                    }),
                !X &&
                  this.state.showBanner &&
                  f.default.createElement(v.default, {
                    width: x.default.window.width,
                    height: (x.default.window.width / 728) * 90,
                    group: "app_categories_bottom",
                    isCanClose: true,
                  })
              );
            },
          },
        ]),
        G
      );
    })(f.Component),
    F = L.connect(
      function (j) {
        return {
          Setting: j.Setting,
        };
      },
      {
        games: T.games,
      }
    )(O);
  e.default = F;
  var H = h.StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      backgroundColor: D.colors.primary,
      justifyContent: "center",
    },
    stickyHeader: {
      top: 45,
      position: "absolute",
      zIndex: 99,
    },
    filterList: {
      marginTop: 10,
      borderRadius: 50,
      padding: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    rank: {
      textAlign: "center",
      alignItems: "center",
      paddingTop: 3,
      fontWeight: "bold",
      position: "absolute",
      width: 25,
      height: 25,
      left: 10,
      zIndex: 100,
      color: "white",
    },
    blockTitle: {
      borderLeftWidth: 4,
      borderLeftColor: D.colors.secondary,
      marginTop: 10,
    },
  });
}
