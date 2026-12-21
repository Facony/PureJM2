/*!
 * module 2108
 * deps: []
 */
export default function __module_2108__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    s = t(r(d[5])),
    u = A(r(d[6])),
    f = r(d[7]),
    h = t(r(d[8])),
    y = r(d[9]),
    p = r(d[10]),
    k = t(r(d[11])),
    b = A(r(d[12])),
    x = r(d[13]),
    w = r(d[14]),
    C = A(r(d[15])),
    S = t(r(d[16])),
    E = t(r(d[17])),
    T = r(d[18]),
    v = r(d[19]),
    D = t(r(d[20])),
    M = r(d[21]),
    R = t(r(d[22])),
    _ = t(r(d[23])),
    P = r(d[24]),
    L = t(r(d[25])),
    H = t(r(d[26])),
    I = t(r(d[27])),
    V = t(r(d[28]));
  function O(G) {
    if ("function" != typeof WeakMap) return null;
    var J = new WeakMap(),
      K = new WeakMap();
    return (O = function (N) {
      return N ? K : J;
    })(G);
  }
  function A(G, J) {
    if (!J && G && G.__esModule) return G;
    if (null === G || ("object" != typeof G && "function" != typeof G))
      return {
        default: G,
      };
    var K = O(J);
    if (K && K.has(G)) return K.get(G);
    var N = {},
      Q = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var U in G)
      if ("default" !== U && Object.prototype.hasOwnProperty.call(G, U)) {
        var X = Q ? Object.getOwnPropertyDescriptor(G, U) : null;
        X && (X.get || X.set) ? Object.defineProperty(N, U, X) : (N[U] = G[U]);
      }
    return (N.default = G), K && K.set(G, N), N;
  }
  function B() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (G) {
      return false;
    }
  }
  var F = {
      page: 1,
    },
    z = [
      {
        title: P.lang("最新"),
        key: "",
      },
      {
        title: P.lang("最多點閱"),
        key: "mv",
      },
      {
        title: P.lang("最多圖片"),
        key: "mp",
      },
      {
        title: P.lang("最多愛心"),
        key: "tf",
      },
    ],
    j = (function (G) {
      l.default(Q, G);
      var J,
        K,
        N =
          ((J = Q),
          (K = B()),
          function () {
            var U,
              X = s.default(J);
            if (K) {
              var Y = s.default(this).constructor;
              U = Reflect.construct(X, arguments, Y);
            } else U = X.apply(this, arguments);
            return c.default(this, U);
          });
      function Q(U) {
        var X;
        return (
          o.default(this, Q),
          ((X = N.call(this, U)).scroll = new f.Animated.Value(0)),
          (X.keyboardDidShowListener = {}),
          (X.setModal = function (Y) {
            X.setState({
              isVisible: Y,
            });
          }),
          (X._renderHeader = function (Y) {
            var Z = Object.values(z).filter(function (aa) {
              return aa.key === X.state.sort;
            })[0].title;
            return u.default.createElement(
              f.View,
              {
                style: [
                  {
                    margin: 10,
                  },
                ],
              },
              u.default.createElement(
                f.View,
                {
                  style: {
                    flexDirection: "row",
                    justifyContent: "space-between",
                    paddingBottom: 10,
                  },
                },
                u.default.createElement(
                  f.Text,
                  {
                    style: [
                      {
                        fontSize: 15,
                        padding: 5,
                      },
                      "1" === g.darkMode
                        ? {
                            color: y.colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  Y
                ),
                u.default.createElement(
                  f.TouchableOpacity,
                  {
                    onPress: X.toggleSortModal,
                    style: {
                      marginRight: 15,
                      padding: 5,
                      borderColor: y.colors.secondary,
                      borderWidth: 1,
                      borderRadius: 5,
                      flexDirection: "row",
                      justifyContent: "space-between",
                    },
                  },
                  u.default.createElement(
                    f.Text,
                    {
                      style: [
                        {
                          marginRight: 10,
                        },
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    Z
                  ),
                  u.default.createElement(h.default, {
                    name: "sort-down",
                    solid: true,
                    color: "1" === g.darkMode ? y.colors.textPrimaryDark : "black",
                  })
                )
              )
            );
          }),
          (X._renderFloatButtons = function () {
            var Y = X.scroll.interpolate({
              inputRange: [200, 300],
              outputRange: [0, 1],
            });
            return u.default.createElement(
              f.Animated.View,
              {
                style: {
                  position: "absolute",
                  right: 10,
                  bottom: 70,
                  width: 50,
                  height: 50,
                  opacity: Y,
                  zIndex: Y,
                },
              },
              u.default.createElement(
                f.View,
                {
                  style: {
                    width: 50,
                    height: 50,
                    borderRadius: 25,
                    backgroundColor: y.colors.secondary,
                    justifyContent: "center",
                    alignItems: "center",
                  },
                },
                u.default.createElement(h.default, {
                  name: "angle-double-up",
                  onPress: function () {
                    return X.FlatListRef.scrollTo({
                      x: 0,
                      y: 0,
                    });
                  },
                  color: "white",
                  size: 22,
                  style: {
                    padding: 13,
                    paddingHorizontal: 18,
                    borderRadius: 25,
                  },
                })
              )
            );
          }),
          (X.initData = function () {
            var Y = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
              Z = X.props,
              aa = Z.search,
              ab = Z.randomRecommend,
              ac = Z.route;
            ab(C.API_COMBIC_RANDOM_RECOMMEND, {}, true);
            var ad = ac.params && ac.params.searchText;
            X.setState({
              text: null != ad ? ad : "",
              sort: "",
            }),
              aa(
                C.API_COMBIC_SEARCH,
                {
                  search_query: null != ad ? ad : "",
                  page: 1,
                },
                true,
                false,
                Y
              ),
              f.AsyncStorage.getItem("searchHistory").then(function (ae) {
                var af = ae ? JSON.parse(ae) : [];
                X.setState(
                  {
                    searchHistory: af,
                  },
                  function () {
                    ad && X.setHistory(ad);
                  }
                );
              }),
              V.default.fetchSkipEc(
                C.API_COMBIC_HOT_TAGS,
                {},
                function (ae) {
                  ae.data &&
                    ae.data.length > 0 &&
                    X.setState({
                      hotTags: ae.data,
                    });
                },
                function (ae) {}
              );
          }),
          (X._onRefresh = function () {
            var Y = X.props,
              Z = Y.search,
              aa = Y.route,
              ab = aa.params && aa.params.searchText;
            X.setState({
              text: null != ab ? ab : "",
              sort: "",
            }),
              (F.page = 1),
              Z(
                C.API_COMBIC_SEARCH,
                {
                  search_query: null != ab ? ab : "",
                  page: 1,
                },
                true,
                false,
                true
              );
          }),
          (X._renderIndexPath = function (Y) {
            var Z = Y.row,
              aa = X.props.Search.searchList.content,
              ab =
                (aa = aa && D.default.modifyData(aa)) &&
                aa[Z] &&
                aa[Z].map(function (ac, ad) {
                  return u.default.createElement(k.default, {
                    key: ad,
                    item: ac,
                    categoryStyle: T.comicVerticalListStyle.listCategory,
                    containerStyle: T.comicVerticalListStyle.listCardContainer,
                    isPushStack: true,
                  });
                });
            return u.default.createElement(
              f.View,
              {
                style: {
                  flexDirection: "row",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  padding: 6,
                },
              },
              ab
            );
          }),
          (X.onClear = function () {
            X.setState({
              text: "",
            }),
              b.setParams({
                searchText: "",
              });
          }),
          (X.searchSubmit = function () {
            var Y = X.state,
              Z = Y.searchSelection,
              aa = Y.text;
            "comic" === Z &&
              b.setParams({
                searchText: X.state.text,
              }),
              "video" === Z &&
                b.navigate("VideoList", {
                  search_query: aa,
                  video_type: "video",
                }),
              "movie" === Z &&
                b.navigate("VideoList", {
                  search_query: aa,
                  video_type: "movie",
                });
          }),
          (X.onPressTag = function (Y) {
            X.setState(
              {
                text: Y,
              },
              function () {
                X.searchSubmit();
              }
            );
          }),
          (X.onChangeText = function (Y) {
            X.setState({
              text: Y,
            });
          }),
          (X.setHistory = function (Y) {
            if ("" !== Y) {
              var Z = X.state.searchHistory;
              0 ===
                Z.filter(function (aa) {
                  return aa.title === Y;
                }).length &&
                (Z.length >= 5 && Z.pop(),
                Z.unshift({
                  title: Y,
                }),
                X.setState({
                  searchHistory: Z,
                }),
                f.AsyncStorage.setItem("searchHistory", JSON.stringify(Z)));
            }
          }),
          (X.delHistory = function (Y) {
            if ("" !== Y) {
              var Z = X.state.searchHistory;
              (Z = Z.filter(function (aa) {
                return aa.title !== Y;
              })),
                X.setState({
                  searchHistory: Z,
                }),
                f.AsyncStorage.setItem("searchHistory", JSON.stringify(Z));
            }
          }),
          (X.cleanHistory = function () {
            X.setState({
              searchHistory: [],
            }),
              f.AsyncStorage.setItem("searchHistory", JSON.stringify([]));
          }),
          (X.toggleSortModal = function () {
            X.setState({
              showSortModal: !X.state.showSortModal,
            });
          }),
          (X.confirmSort = function (Y) {
            X.setState({
              sort: Y,
            });
            var Z = X.props.route.params && X.props.route.params.searchText;
            X.props.search(
              C.API_COMBIC_SEARCH,
              {
                search_query: Z,
                o: Y,
              },
              true,
              false,
              true
            );
          }),
          (X._onEndReach = function () {
            var Y = X.props,
              Z = Y.search,
              aa = Y.Search;
            setTimeout(function () {
              var ab;
              if (
                (X.FlatListRef.endLoading(),
                (null == (ab = aa.searchList) ? void 0 : ab.content.length) >=
                  parseInt(aa.searchList.total))
              )
                return (
                  X.setState({
                    isAllLoaded: true,
                  }),
                  false
                );
              (F.page += 1),
                Z(
                  C.API_COMBIC_SEARCH,
                  {
                    search_query: X.state.text,
                    page: 1,
                    o: X.state.sort,
                  },
                  false,
                  true
                );
            }, 1000);
          }),
          (X.state = {
            text: "",
            searchHistory: [],
            isAllLoaded: false,
            showSortModal: false,
            sort: "",
            isVisible: false,
            searchSelection: "comic",
            hotTags: [],
          }),
          (X.searchBarRef = u.default.createRef()),
          (X.FlatListRef = u.default.createRef()),
          (X.onEndReachedCalledDuringMomentum = true),
          X
        );
      }
      return (
        n.default(Q, [
          {
            key: "componentDidUpdate",
            value: function (U, X) {
              if (
                ((U.route.params && U.route.params.searchText) || "") !==
                ((this.props.route.params && this.props.route.params.searchText) || "")
              ) {
                F.page = 1;
                var Y = this.props,
                  Z = Y.search,
                  aa = Y.route,
                  ab = aa.params && aa.params.searchText;
                ab && this.setHistory(ab),
                  Z(
                    C.API_COMBIC_SEARCH,
                    {
                      search_query: null != ab ? ab : "",
                      o: this.state.sort,
                    },
                    true
                  );
              }
              U.Search.searchList.redirect_aid !==
                this.props.Search.searchList.redirect_aid &&
                void 0 !== this.props.Search.searchList.redirect_aid &&
                b.navigate("Detail", {
                  id: this.props.Search.searchList.redirect_aid,
                }),
                U.Search.searchList.redirect_aid ===
                  this.props.Search.searchList.redirect_aid &&
                  0 !== this.props.Search.searchList.total &&
                  void 0 !== this.props.Search.searchList.redirect_aid &&
                  X.text === this.state.text &&
                  b.navigate("Detail", {
                    id: this.props.Search.searchList.redirect_aid,
                  });
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              this.initData();
            },
          },
          {
            key: "render",
            value: function () {
              var U,
                X = this,
                Y = this.props.Search,
                Z = this.state,
                aa = Z.searchHistory,
                ab = Z.isVisible,
                ac = Z.searchSelection,
                ad = Z.hotTags,
                ae = Y.searchList && Y.searchList,
                af = Y.randomRecommendList && Y.randomRecommendList,
                ag =
                  P.lang("搜尋") +
                  "\x20\x22" +
                  ae.search_query +
                  "\x22\x20" +
                  P.lang("共") +
                  "\x20" +
                  ae.total +
                  "\x20" +
                  P.lang("結果"),
                ah = {
                  content: null != (U = ae.content) ? U : [],
                },
                ai = [
                  {
                    items: D.default.modifyData(ah.content),
                  },
                ],
                aj = [
                  {
                    key: P.lang("成人A漫"),
                    value: "comic",
                  },
                  {
                    key: P.lang("H動漫"),
                    value: "video",
                  },
                  {
                    key: P.lang("小電影"),
                    value: "movie",
                  },
                ];
              return u.default.createElement(
                f.SafeAreaView,
                {
                  style: [
                    q.AndroidSafeArea,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: y.colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                u.default.createElement(
                  f.View,
                  {
                    style: {
                      flex: 1,
                    },
                  },
                  u.default.createElement(L.default, {
                    title: "" + P.lang("排序"),
                    currentValue: "" + this.state.sort,
                    isModalVisible: this.state.showSortModal,
                    options: z,
                    toggleModal: this.toggleSortModal,
                    confirmCallback: this.confirmSort,
                    ignoreConfirm: true,
                  }),
                  u.default.createElement(f.StatusBar, {
                    backgroundColor: "rgba(50, 50, 50,1)",
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                  u.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        justifyContent: "flex-start",
                        alignItems: "center",
                        backgroundColor: y.colors.secondary,
                      },
                    },
                    u.default.createElement(h.default, {
                      onPress: function () {
                        return b.goBack();
                      },
                      name: "chevron-left",
                      size: 20,
                      style: {
                        paddingLeft: 10,
                        paddingRight: 10,
                      },
                      color: "white",
                    }),
                    u.default.createElement(
                      f.View,
                      {
                        style: {
                          flex: 1,
                        },
                      },
                      u.default.createElement(p.SearchBar, {
                        ref: function (ak) {
                          return (X.searchBarRef = ak);
                        },
                        onChangeText: this.onChangeText,
                        value: this.state.text,
                        containerStyle: q.searchBarContainer,
                        inputContainerStyle: q.searchInputContainer,
                        inputStyle: q.searchInput,
                        placeholder: P.lang("搜索關鍵字"),
                        searchIcon: function () {
                          return u.default.createElement(
                            f.TouchableHighlight,
                            {
                              onPress: function () {
                                return X.props.search(
                                  C.API_COMBIC_SEARCH,
                                  {
                                    search_query: X.state.text,
                                  },
                                  true
                                );
                              },
                            },
                            u.default.createElement(h.default, {
                              name: "search",
                              size: 20,
                              color: "#ababab",
                            })
                          );
                        },
                        onSubmitEditing: this.searchSubmit,
                        onClear: this.onClear,
                      }),
                      u.default.createElement(
                        f.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginLeft: 5,
                          },
                        },
                        aj.map(function (ak, al) {
                          return u.default.createElement(
                            f.TouchableOpacity,
                            {
                              key: al,
                              onPress: function () {
                                return X.setState({
                                  searchSelection: ak.value,
                                });
                              },
                              style: {
                                padding: 3,
                                marginLeft: 0,
                                marginRight: 5,
                                marginVertical: 5,
                                flexDirection: "row",
                                alignItems: "center",
                              },
                            },
                            u.default.createElement(
                              f.View,
                              {
                                style: {
                                  height: 10,
                                  width: 10,
                                  borderRadius: 10,
                                  backgroundColor: "white",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  marginRight: 8,
                                },
                              },
                              ac === ak.value &&
                                u.default.createElement(f.View, {
                                  style: {
                                    height: 5,
                                    width: 5,
                                    borderRadius: 10,
                                    backgroundColor: "black",
                                  },
                                })
                            ),
                            u.default.createElement(
                              f.Text,
                              {
                                style: {
                                  color: "white",
                                  fontSize: 12,
                                },
                              },
                              ak.key
                            )
                          );
                        })
                      ),
                      u.default.createElement(
                        f.TouchableWithoutFeedback,
                        {
                          onPress: function () {
                            return X.setModal(true);
                          },
                        },
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              flexDirection: "row",
                              marginLeft: 8,
                              marginBottom: 8,
                              alignItems: "center",
                            },
                          },
                          u.default.createElement(h.default, {
                            name: "question-circle",
                            size: 16,
                            color: "white",
                          }),
                          u.default.createElement(
                            f.Text,
                            {
                              style: {
                                marginLeft: 5,
                                color: "white",
                                fontSize: 12,
                              },
                            },
                            P.lang("搜尋的最佳姿勢？")
                          )
                        )
                      )
                    )
                  ),
                  u.default.createElement(
                    H.default,
                    {
                      isVisible: ab,
                    },
                    u.default.createElement(
                      f.View,
                      {
                        style: [
                          {
                            backgroundColor: "white",
                            justifyContent: "center",
                            padding: 20,
                          },
                          "1" === g.darkMode
                            ? {
                                backgroundColor: y.colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style: [
                            {
                              margin: 10,
                              fontSize: 16,
                              marginLeft: "auto",
                              marginRight: "auto",
                            },
                            "1" === g.darkMode
                              ? {
                                  color: y.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        P.lang("搜尋的最佳姿勢？")
                      ),
                      u.default.createElement(p.Divider, {
                        style: {
                          width: "90%",
                          marginLeft: "auto",
                          marginRight: "auto",
                        },
                      }),
                      u.default.createElement(
                        f.ScrollView,
                        {
                          style: {
                            maxHeight: 0.7 * I.default.window.height,
                          },
                        },
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              width: "100%",
                              marginTop: 20,
                            },
                          },
                          u.default.createElement(f.Image, {
                            style: {
                              width: 0.6 * I.default.window.width,
                              height: ((0.6 * I.default.window.width) / 756) * 766,
                              marginLeft: "auto",
                              marginRight: "auto",
                            },
                            resizeMode: "contain",
                            source: r(d[29]),
                          })
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalTitle,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("【包含搜尋】")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalContent,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("搜尋全彩[空格][+]人妻,僅顯示全彩且是人妻的本本")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalContent,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("範例:全彩 +人妻")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalTitle,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("【排除搜尋】")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalContent,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("搜尋全彩[空格][-]人妻,顯示全彩並排除人妻的本本")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalContent,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("範例:全彩 -人妻")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalTitle,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("【我都要搜尋】")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalContent,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("搜尋全彩[空格]人妻,會顯示所有包含全彩及人妻的本本")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.modalContent,
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          P.lang("範例:全彩 人妻")
                        )
                      ),
                      u.default.createElement(
                        f.View,
                        {
                          style: {
                            marginTop: 10,
                            marginHorizontal: 50,
                          },
                        },
                        u.default.createElement(f.Button, {
                          title: P.lang("我都學會了！"),
                          onPress: function () {
                            return X.setModal(false);
                          },
                          color: "" + y.colors.secondary,
                        })
                      )
                    )
                  ),
                  !Y.isRefreshing &&
                    !Y.isLoading &&
                    ah.content &&
                    ah.content.length > 0 &&
                    u.default.createElement(M.LargeList, {
                      style: [
                        {
                          flex: 1,
                          backgroundColor: "white",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: y.colors.backgroundDark,
                            }
                          : {},
                      ],
                      data: ai,
                      initialContentOffset: {
                        x: 0,
                        y: 0,
                      },
                      ref: function (ak) {
                        return (X.FlatListRef = ak);
                      },
                      renderHeader: function () {
                        return X._renderHeader(ag);
                      },
                      heightForIndexPath: function () {
                        return 220;
                      },
                      renderIndexPath: this._renderIndexPath,
                      loadingFooter: v.ChineseWithLastDateFooter,
                      allLoaded: this.state.isAllLoaded,
                      onLoading: this._onEndReach,
                      refreshHeader: v.ChineseWithLastDateHeader,
                      onRefresh: function () {
                        setTimeout(function () {
                          return X._onRefresh();
                        }, 500);
                      },
                      onScroll: f.Animated.event(
                        [
                          {
                            nativeEvent: {
                              contentOffset: {
                                y: this.scroll,
                              },
                            },
                          },
                        ],
                        {
                          useNativeDriver: false,
                        }
                      ),
                    }),
                  Y.isLoading
                    ? u.default.createElement(E.default, null)
                    : 0 === ah.content.length &&
                        u.default.createElement(
                          f.ScrollView,
                          {
                            style: [
                              {
                                paddingBottom: 50,
                              },
                              "1" === g.darkMode
                                ? {
                                    backgroundColor: y.colors.primaryDark,
                                  }
                                : {},
                            ],
                          },
                          !Y.isLoading &&
                            ae.search_query &&
                            0 === ah.content.length &&
                            u.default.createElement(
                              f.View,
                              {
                                style: [
                                  {
                                    backgroundColor: "white",
                                    padding: 15,
                                  },
                                  "1" === g.darkMode
                                    ? {
                                        backgroundColor: y.colors.primaryDark,
                                      }
                                    : {},
                                ],
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: q.noData,
                                },
                                P.lang("Ohoh...目前查無資料唷")
                              )
                            ),
                          u.default.createElement(
                            f.View,
                            {
                              style: [
                                q.section,
                                "1" === g.darkMode
                                  ? {
                                      backgroundColor: y.colors.backgroundDark,
                                    }
                                  : {},
                              ],
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                style: [
                                  q.sectionTitle,
                                  "1" === g.darkMode
                                    ? {
                                        color: y.colors.textPrimaryDark,
                                      }
                                    : {},
                                ],
                              },
                              P.lang("熱門成人主題")
                            ),
                            u.default.createElement(
                              f.View,
                              {
                                style: q.hotTags,
                              },
                              (null == ad ? void 0 : ad.length) > 0 &&
                                ad.map(function (ak, al) {
                                  return u.default.createElement(
                                    f.TouchableWithoutFeedback,
                                    {
                                      key: ak + "_" + al,
                                      onPress: function () {
                                        X.onPressTag(null != ak ? ak : "");
                                      },
                                    },
                                    u.default.createElement(
                                      f.Text,
                                      {
                                        style: [
                                          q.rowTag,
                                          "1" === g.darkMode
                                            ? {
                                                color: y.colors.textPrimaryDark,
                                                backgroundColor: y.colors.backgroundDark,
                                              }
                                            : {},
                                        ],
                                      },
                                      "#",
                                      ak
                                    )
                                  );
                                })
                            )
                          ),
                          aa &&
                            aa.length > 0 &&
                            u.default.createElement(
                              f.View,
                              {
                                style: [
                                  q.section,
                                  "1" === g.darkMode
                                    ? {
                                        backgroundColor: y.colors.backgroundDark,
                                      }
                                    : {},
                                ],
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    q.sectionTitle,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                P.lang("搜尋紀錄")
                              ),
                              aa.map(function (ak, al) {
                                return u.default.createElement(
                                  f.View,
                                  {
                                    key: al,
                                    style: q.historyRow,
                                  },
                                  u.default.createElement(
                                    f.TouchableHighlight,
                                    {
                                      onPress: function () {
                                        var am;
                                        X.onPressTag(null != (am = ak.title) ? am : "");
                                      },
                                      style: {
                                        padding: 5,
                                        flex: 1,
                                      },
                                    },
                                    u.default.createElement(
                                      f.Text,
                                      {
                                        style: [
                                          "1" === g.darkMode
                                            ? {
                                                color: y.colors.textPrimaryDark,
                                              }
                                            : {
                                                color: "#7F7F7F",
                                              },
                                        ],
                                      },
                                      ak.title
                                    )
                                  ),
                                  u.default.createElement(
                                    f.TouchableHighlight,
                                    {
                                      onPress: function () {
                                        return X.delHistory(ak.title);
                                      },
                                      style: {
                                        padding: 5,
                                        paddingHorizontal: 10,
                                      },
                                    },
                                    u.default.createElement(h.default, {
                                      name: "times",
                                      style: {},
                                      size: 18,
                                      color: "#7f7f7f",
                                    })
                                  )
                                );
                              }),
                              u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  style: q.historyRowClear,
                                  onPress: function () {
                                    return X.cleanHistory();
                                  },
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: {
                                      color: y.colors.secondary,
                                    },
                                  },
                                  P.lang("清除搜尋紀錄")
                                )
                              )
                            ),
                          Y.isRandomRecommendLoading
                            ? u.default.createElement(
                                f.View,
                                {
                                  style: {
                                    justifyContent: "center",
                                    flexDirection: "row",
                                  },
                                },
                                u.default.createElement(S.default, {
                                  source: r(d[30]),
                                  style: {
                                    width: 50,
                                    height: 50,
                                  },
                                })
                              )
                            : 0 === ah.content.length &&
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: [
                                      q.section,
                                      "1" === g.darkMode
                                        ? {
                                            backgroundColor: y.colors.backgroundDark,
                                          }
                                        : {},
                                    ],
                                  },
                                  u.default.createElement(
                                    f.Text,
                                    {
                                      style: [
                                        q.sectionTitle,
                                        "1" === g.darkMode
                                          ? {
                                              color: y.colors.textPrimaryDark,
                                              backgroundColor: y.colors.backgroundDark,
                                            }
                                          : {},
                                      ],
                                    },
                                    P.lang("隨機推薦")
                                  ),
                                  u.default.createElement(
                                    f.View,
                                    {
                                      style: [
                                        q.randomBlock,
                                        "1" === g.darkMode
                                          ? {
                                              backgroundColor: y.colors.backgroundDark,
                                            }
                                          : {},
                                      ],
                                    },
                                    af.map(function (ak, al) {
                                      return u.default.createElement(k.default, {
                                        key: al,
                                        item: ak,
                                        imageStyle: {
                                          height: 145,
                                        },
                                        contentContainerStyle: {
                                          flexDirection: "column",
                                          padding: 0,
                                        },
                                      });
                                    })
                                  ),
                                  u.default.createElement(
                                    f.TouchableOpacity,
                                    {
                                      onPress: function () {
                                        var ak,
                                          al =
                                            af && af.length > 0
                                              ? null ==
                                                (ak =
                                                  af[R.default.getRandom(0, af.length)])
                                                ? void 0
                                                : ak.id
                                              : 10000;
                                        b.navigate("Detail", {
                                          id: al,
                                        });
                                      },
                                      style: [
                                        {
                                          padding: 15,
                                          alignItems: "center",
                                          borderColor: y.colors.primary,
                                          borderWidth: 1,
                                        },
                                        "1" === g.darkMode
                                          ? {
                                              backgroundColor: y.colors.backgroundDark,
                                            }
                                          : {},
                                      ],
                                    },
                                    u.default.createElement(
                                      f.Text,
                                      {
                                        style: {
                                          color: y.colors.secondary,
                                        },
                                      },
                                      P.lang("隨機推薦")
                                    )
                                  )
                                ),
                          u.default.createElement(_.default, {
                            width: I.default.window.width,
                            height: (I.default.window.width / 728) * 90,
                            group: "app_search_bottom",
                          })
                        ),
                  this._renderFloatButtons()
                )
              );
            },
          },
        ]),
        Q
      );
    })(u.Component),
    W = x.connect(
      function (G) {
        return {
          Search: G.Search,
        };
      },
      {
        search: w.search,
        randomRecommend: w.randomRecommend,
      }
    )(j);
  e.default = W;
  var q = f.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: y.colors.primary,
      paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
    },
    modalTitle: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 15,
      lineHeight: 20,
    },
    modalContent: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 5,
      fontSize: 12,
    },
    section: {
      backgroundColor: "white",
      marginTop: 10,
      paddingBottom: 10,
    },
    sectionTitle: {
      fontWeight: "bold",
      margin: 10,
    },
    randomBlock: {
      flexDirection: "row",
      flexWrap: "wrap",
      padding: 7,
      backgroundColor: "white",
    },
    noData: {
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      color: "#7F7F7F",
    },
    searchBarContainer: {
      backgroundColor: y.colors.secondary,
      borderBottomColor: y.colors.secondary,
      borderTopColor: y.colors.secondary,
      flex: 14,
      height: 45,
      paddingBottom: 35,
      paddingTop: 7,
    },
    searchInputContainer: {
      backgroundColor: "white",
      color: "black",
      height: 30,
    },
    searchInput: {
      fontSize: 13,
      marginLeft: 4,
    },
    hotTags: {
      paddingHorizontal: 10,
      flexDirection: "row",
      flexWrap: "wrap",
    },
    rowTag: {
      color: "black",
      margin: 5,
      padding: 5,
      borderRadius: 5,
      fontSize: 11,
      marginLeft: 0,
      borderWidth: 1,
      borderColor: "#7F7F7F",
    },
    historyRow: {
      borderBottomColor: y.colors.primary,
      borderBottomWidth: 1,
      color: y.colors.primary,
      paddingVertical: 5,
      paddingHorizontal: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    historyRowClear: {
      justifyContent: "flex-end",
      flexDirection: "row",
      padding: 10,
      paddingRight: 10,
    },
  });
}
