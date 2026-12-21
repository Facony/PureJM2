/*!
 * module 1661
 * deps: [1,155,156,157,159,162,55,2,808,1424,729,1662,810,825,1868,410,650,1620,1621,1628,1600,805,1629,718,809,651,1869,1630,1870,648]
 */
export default function __module_1661__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    u = t(r(d[5])),
    c = A(r(d[6])),
    f = r(d[7]),
    h = t(r(d[8])),
    p = t(r(d[9])),
    y = r(d[10]),
    v = r(d[11]),
    b = t(r(d[12])),
    w = A(r(d[13])),
    E = r(d[14]),
    S = r(d[15]),
    L = A(r(d[16])),
    k = r(d[17]),
    T = r(d[18]),
    _ = t(r(d[19])),
    C = r(d[20]),
    P = t(r(d[21])),
    x = t(r(d[22])),
    I = t(r(d[23])),
    D = r(d[24]),
    R = r(d[25]),
    M = A(r(d[26])),
    F = r(d[27]),
    O = t(r(d[28])),
    V = t(r(d[29]));
  function H(J) {
    if ("function" != typeof WeakMap) return null;
    var K = new WeakMap(),
      N = new WeakMap();
    return (H = function (Q) {
      return Q ? N : K;
    })(J);
  }
  function A(J, K) {
    if (!K && J && J.__esModule) return J;
    if (null === J || ("object" != typeof J && "function" != typeof J))
      return {
        default: J,
      };
    var N = H(K);
    if (N && N.has(J)) return N.get(J);
    var Q = {},
      U = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var X in J)
      if ("default" !== X && Object.prototype.hasOwnProperty.call(J, X)) {
        var Y = U ? Object.getOwnPropertyDescriptor(J, X) : null;
        Y && (Y.get || Y.set) ? Object.defineProperty(Q, X, Y) : (Q[X] = J[X]);
      }
    return (Q.default = J), N && N.set(J, Q), Q;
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
    } catch (J) {
      return false;
    }
  }
  var z = {
      width: 35,
      height: 35,
      color: "#000",
      border: 3,
      radius: 1,
      opacity: 0.2,
      x: -1,
      y: 0,
      side: "left",
    },
    W = {
      page: 1,
      order: "",
    },
    j = (function (J) {
      l.default(U, J);
      var K,
        N,
        Q =
          ((K = U),
          (N = B()),
          function () {
            var X,
              Y = u.default(K);
            if (N) {
              var Z = u.default(this).constructor;
              X = Reflect.construct(Y, arguments, Z);
            } else X = Y.apply(this, arguments);
            return s.default(this, X);
          });
      function U(X) {
        var Y;
        return (
          o.default(this, U),
          ((Y = Q.call(this, X)).scroll = new f.Animated.Value(0)),
          (Y.state = {
            showStatusBar: true,
            isAllLoaded: false,
            showBanner: true,
            sub_categories: [],
            showList: true,
            headerHeight: 0,
            myTags: [],
          }),
          (Y.initMyTags = function () {
            Y.setState({
              isLoading: true,
            }),
              V.default.fetchGet(L.API_TAGS_FAVORITE, "", function (Z) {
                var aa = Z.data.list;
                Y.setState({
                  myTags: aa,
                });
              });
          }),
          (Y.initData = function () {
            var Z = Y.props,
              aa = Z.categories,
              ab = Z.categoriesFilter,
              ac = Z.route,
              ad = ac && ac.params && ac.params.slug ? ac.params.slug : 0,
              ae =
                Y.props.route.params && Y.props.route.params.order
                  ? Y.props.route.params.order
                  : "";
            (W.c = ad),
              (W.page = 1),
              (W.o = ae),
              ab(L.API_CATEGORIES_FILTER_LIST, W, true),
              aa(L.API_CATEGORIES_LIST, {}, true);
          }),
          (Y.renderEngSite = function () {
            return c.default.createElement(
              f.View,
              {
                style:
                  "1" === g.darkMode
                    ? {
                        backgroundColor: y.colors.backgroundDark,
                      }
                    : {
                        backgroundColor: "white",
                      },
              },
              c.default.createElement(F.WebView, {
                ref: function (Z) {
                  return (Y.web = Z);
                },
                style: {
                  width: I.default.window.width,
                  height: I.default.window.height,
                },
                scalesPageToFit: true,
                onShouldStartLoadWithRequest: Y.onShouldStartLoadWithRequest,
                javaScriptEnabled: true,
                source: {
                  uri: "https://6bq9.cc/2nkRDn",
                },
                allowsFullscreenVideo: false,
                allowsInlineMediaPlayback: true,
              })
            );
          }),
          (Y._renderIndexPath = function (Z) {
            var aa = Z.row,
              ab = Y.props.CategoriesState,
              ac =
                ab && ab.categoriesFilterList.content
                  ? ab.categoriesFilterList.content
                  : [],
              ad =
                (ac = _.default.modifyData(ac)) &&
                ac[aa] &&
                ac[aa].map(function (ae, af) {
                  return c.default.createElement(p.default, {
                    key: af,
                    item: ae,
                    categoryStyle: k.comicVerticalListStyle.listCategory,
                    containerStyle: k.comicVerticalListStyle.listCardContainer,
                  });
                });
            return c.default.createElement(
              f.View,
              {
                style:
                  "1" === g.darkMode
                    ? D.mainStyle.categoriesListContentDark
                    : D.mainStyle.categoriesListContent,
              },
              ad
            );
          }),
          (Y._renderHeader = function () {
            return c.default.createElement(f.View, {
              style: {
                width: I.default.window.width,
              },
            });
          }),
          (Y.onLayout = function (Z) {
            var aa = Z.nativeEvent.layout,
              ab = aa.width,
              ac = aa.height;
            Y.setState({
              width: ab,
              headerHeight: ac,
            });
          }),
          (Y._renderStickeyHeader = function () {
            var Z,
              aa,
              ab,
              ac,
              ad,
              ae,
              af,
              ag,
              ah,
              ai,
              aj = Y.props,
              ak = aj.CategoriesState,
              al = aj.route,
              am = aj.Member,
              an = Y.state,
              ao = an.slug,
              ap = an.subSlug,
              aq = an.showList,
              ar = an.myTags,
              as =
                void 0 !==
                (null == al ? void 0 : null == (Z = al.params) ? void 0 : Z.slug)
                  ? null == al
                    ? void 0
                    : null == (aa = al.params)
                    ? void 0
                    : aa.slug
                  : "",
              at = ak.categoriesFilterList.tags || [],
              au = (null == ar ? void 0 : ar.slice(0, 5)) || [];
            return c.default.createElement(
              f.View,
              {
                onLayout: Y.onLayout,
                style:
                  "1" === g.darkMode
                    ? {
                        backgroundColor: y.colors.backgroundDark,
                      }
                    : {
                        backgroundColor: "white",
                      },
              },
              !ak.isLoading &&
                c.default.createElement(
                  f.View,
                  {
                    style: q.filterList,
                  },
                  c.default.createElement(
                    f.ScrollView,
                    {
                      horizontal: true,
                      showsHorizontalScrollIndicator: false,
                      contentContainerStyle: {
                        paddingRight: 50,
                      },
                    },
                    ak.categoriesList &&
                      ak.categoriesList.categories.map(function (av, aw) {
                        return "doujin" === av.slug
                          ? c.default.createElement(
                              c.default.Fragment,
                              {
                                key: aw,
                              },
                              c.default.createElement(
                                f.TouchableOpacity,
                                {
                                  onPress: function () {
                                    Y.props.navigation.navigate("Creator");
                                  },
                                },
                                c.default.createElement(
                                  f.Text,
                                  {
                                    style: q.filterListItem,
                                  },
                                  R.lang("禁漫書庫")
                                )
                              ),
                              c.default.createElement(
                                f.TouchableOpacity,
                                {
                                  onPress: function () {
                                    Y.props.navigation.navigate("Categories", {
                                      slug: av.slug,
                                    }),
                                      Y.setState({
                                        slug: av.slug,
                                        subSlug: "",
                                        sub_categories:
                                          void 0 !== av.sub_categories
                                            ? av.sub_categories
                                            : [],
                                      });
                                  },
                                },
                                c.default.createElement(
                                  f.Text,
                                  {
                                    style: [
                                      q.filterListItem,
                                      av.slug === ao
                                        ? q.active
                                        : ao || "" !== av.slug
                                        ? {}
                                        : q.active,
                                    ],
                                  },
                                  av.name
                                )
                              )
                            )
                          : c.default.createElement(
                              f.TouchableOpacity,
                              {
                                key: aw,
                                onPress: function () {
                                  Y.props.navigation.navigate("Categories", {
                                    slug: av.slug,
                                  }),
                                    Y.setState({
                                      slug: av.slug,
                                      subSlug: "",
                                      sub_categories:
                                        void 0 !== av.sub_categories
                                          ? av.sub_categories
                                          : [],
                                    });
                                },
                              },
                              c.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    q.filterListItem,
                                    av.slug === ao
                                      ? q.active
                                      : ao || "" !== av.slug
                                      ? {}
                                      : q.active,
                                  ],
                                },
                                av.name
                              )
                            );
                      })
                  ),
                  c.default.createElement(
                    f.View,
                    {
                      style: q.filterListRight,
                    },
                    c.default.createElement(
                      f.TouchableHighlight,
                      {
                        onPress: function () {
                          return w.navigate("MoreCategories");
                        },
                      },
                      c.default.createElement(
                        v.BoxShadow,
                        {
                          setting: z,
                        },
                        c.default.createElement(b.default, {
                          name: "ellipsis-h",
                          color: y.colors.secondary,
                          size: 20,
                          style: q.filterListRightIcon,
                        })
                      )
                    )
                  )
                ),
              "english_site" !== as &&
                c.default.createElement(
                  f.View,
                  {
                    style: q.filterList,
                  },
                  c.default.createElement(
                    f.TouchableHighlight,
                    {
                      onPress: function () {
                        return w.setParams({
                          order: "",
                        });
                      },
                    },
                    c.default.createElement(
                      f.Text,
                      {
                        style: [
                          q.filterListItem,
                          "" ==
                            (null == al
                              ? void 0
                              : null == (ab = al.params)
                              ? void 0
                              : ab.order) ||
                          void 0 === (null == (ac = al.params) ? void 0 : ac.order)
                            ? q.active
                            : {},
                        ],
                      },
                      R.lang("最新")
                    )
                  ),
                  c.default.createElement(
                    f.TouchableHighlight,
                    {
                      onPress: function () {
                        return w.setParams({
                          order: "tf",
                        });
                      },
                    },
                    c.default.createElement(
                      f.Text,
                      {
                        style: [
                          q.filterListItem,
                          "tf" ==
                            (null == al
                              ? void 0
                              : null == (ad = al.params)
                              ? void 0
                              : ad.order) && q.active,
                        ],
                      },
                      R.lang("最多愛心")
                    )
                  ),
                  c.default.createElement(
                    f.TouchableHighlight,
                    {
                      onPress: function () {
                        return w.setParams({
                          order: "mv",
                        });
                      },
                    },
                    c.default.createElement(
                      f.Text,
                      {
                        style: [
                          q.filterListItem,
                          "mv" ==
                            (null == al
                              ? void 0
                              : null == (ae = al.params)
                              ? void 0
                              : ae.order) && q.active,
                        ],
                      },
                      R.lang("總排行")
                    )
                  ),
                  "hanman" !== as &&
                    c.default.createElement(
                      c.default.Fragment,
                      null,
                      c.default.createElement(
                        f.TouchableHighlight,
                        {
                          onPress: function () {
                            return w.setParams({
                              order: "mv_m",
                            });
                          },
                        },
                        c.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.filterListItem,
                              "mv_m" ==
                                (null == al
                                  ? void 0
                                  : null == (af = al.params)
                                  ? void 0
                                  : af.order) && q.active,
                            ],
                          },
                          R.lang("月排行")
                        )
                      ),
                      c.default.createElement(
                        f.TouchableHighlight,
                        {
                          onPress: function () {
                            return w.setParams({
                              order: "mv_w",
                            });
                          },
                        },
                        c.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.filterListItem,
                              "mv_w" ==
                                (null == al
                                  ? void 0
                                  : null == (ag = al.params)
                                  ? void 0
                                  : ag.order) && q.active,
                            ],
                          },
                          R.lang("週排行")
                        )
                      ),
                      c.default.createElement(
                        f.TouchableHighlight,
                        {
                          onPress: function () {
                            return w.setParams({
                              order: "mv_t",
                            });
                          },
                        },
                        c.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.filterListItem,
                              "mv_t" ==
                                (null == al
                                  ? void 0
                                  : null == (ah = al.params)
                                  ? void 0
                                  : ah.order) && q.active,
                            ],
                          },
                          R.lang("日排行")
                        )
                      )
                    )
                ),
              0 !== (null == (ai = Y.state.sub_categories) ? void 0 : ai.length) &&
                !ak.isLoading &&
                c.default.createElement(
                  f.View,
                  {
                    style: q.filterList,
                  },
                  c.default.createElement(
                    f.ScrollView,
                    {
                      horizontal: true,
                      showsHorizontalScrollIndicator: false,
                      contentContainerStyle: {
                        paddingRight: 50,
                      },
                    },
                    Y.state.sub_categories.map(function (av, aw) {
                      return c.default.createElement(
                        f.TouchableOpacity,
                        {
                          key: aw,
                          onPress: function () {
                            Y.props.navigation.navigate("Categories", {
                              slug: Y.state.slug + "_" + av.slug,
                            }),
                              Y.setState({
                                subSlug: av.slug,
                              });
                          },
                        },
                        c.default.createElement(
                          f.Text,
                          {
                            style: [
                              q.filterListItem,
                              av.slug === ap
                                ? q.active
                                : ap || "" !== av.slug
                                ? {}
                                : q.active,
                            ],
                          },
                          av.name
                        )
                      );
                    })
                  )
                ),
              c.default.createElement(
                f.View,
                {
                  style: [
                    {
                      marginBottom: 5,
                      flexDirection: "row",
                      padding: 10,
                      alignItems: "center",
                    },
                    "1" === g.darkMode
                      ? {
                          backgroundColor: y.colors.primaryDark,
                        }
                      : {
                          backgroundColor: y.colors.primary,
                        },
                  ],
                },
                c.default.createElement(
                  f.Text,
                  {
                    style:
                      "1" === g.darkMode
                        ? {
                            color: y.colors.textPrimaryDark,
                          }
                        : {},
                  },
                  R.lang("熱門標籤")
                ),
                c.default.createElement(
                  f.ScrollView,
                  {
                    horizontal: true,
                    showsHorizontalScrollIndicator: false,
                  },
                  c.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginLeft: 15,
                      },
                    },
                    at.map(function (av, aw) {
                      return c.default.createElement(
                        f.TouchableOpacity,
                        {
                          key: aw,
                          style: [
                            q.tag,
                            {
                              marginRight: 10,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: y.colors.textPrimaryDark,
                                  backgroundColor: y.colors.backgroundDark,
                                  borderColor: y.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                          onPress: function () {
                            return w.navigate("Search", {
                              searchText: av,
                            });
                          },
                        },
                        c.default.createElement(
                          f.Text,
                          {
                            style: [
                              "1" === g.darkMode
                                ? {
                                    color: y.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          "#" + av
                        )
                      );
                    })
                  )
                )
              ),
              c.default.createElement(
                f.View,
                {
                  style: [
                    {
                      marginBottom: 5,
                      padding: 10,
                    },
                    "1" === g.darkMode
                      ? {
                          backgroundColor: y.colors.primaryDark,
                        }
                      : {
                          backgroundColor: y.colors.primary,
                        },
                  ],
                },
                c.default.createElement(
                  f.TouchableOpacity,
                  {
                    style: {
                      flexDirection: "row",
                    },
                    onPress: function () {
                      return Y.setState({
                        showList: !aq,
                      });
                    },
                  },
                  c.default.createElement(
                    f.Text,
                    {
                      style:
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                    },
                    R.lang("我的收藏標籤")
                  ),
                  c.default.createElement(b.default, {
                    name: aq ? "caret-up" : "caret-down",
                    color: y.colors.secondary,
                    size: 20,
                    style: {
                      marginLeft: "auto",
                    },
                  })
                ),
                aq &&
                  c.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginTop: 10,
                        flexWrap: "wrap",
                      },
                    },
                    c.default.createElement(O.default, null),
                    am.isLogin &&
                      (0 !== au.length
                        ? au.map(function (av, aw) {
                            var ax = av.updated_at,
                              ay = av.tag;
                            return c.default.createElement(
                              f.View,
                              {
                                key: aw,
                                style: {
                                  marginRight: 10,
                                  marginBottom: 10,
                                },
                              },
                              c.default.createElement(
                                f.TouchableOpacity,
                                {
                                  style: [
                                    q.tag,
                                    "1" === g.darkMode
                                      ? {
                                          color: y.colors.textPrimaryDark,
                                          backgroundColor: y.colors.backgroundDark,
                                          borderColor: y.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                  onPress: function () {
                                    return w.navigate("Search", {
                                      searchText: ay,
                                    });
                                  },
                                },
                                c.default.createElement(
                                  f.Text,
                                  {
                                    style: [
                                      {
                                        textAlign: "center",
                                      },
                                      "1" === g.darkMode
                                        ? {
                                            color: y.colors.textPrimaryDark,
                                          }
                                        : {},
                                    ],
                                  },
                                  "#" + ay
                                )
                              ),
                              c.default.createElement(
                                f.Text,
                                {
                                  style: {
                                    fontSize: 10,
                                    marginTop: 3,
                                    color: "#7F7F7F",
                                    marginHorizontal: 2,
                                  },
                                },
                                ax + R.lang("更新")
                              )
                            );
                          })
                        : c.default.createElement(
                            f.Text,
                            {
                              style: {
                                color: "red",
                                marginLeft: "auto",
                                marginRight: "auto",
                                marginVertical: 10,
                              },
                            },
                            R.lang("無資料，收藏漫畫關注最愛標籤")
                          ))
                  )
              )
            );
          }),
          (Y._onEndReach = function () {
            setTimeout(function () {
              var Z, aa;
              Y.FlatListRef.endLoading();
              var ab = Y.props,
                ac = ab.CategoriesState,
                ad = ab.categoriesFilter,
                ae = ab.route;
              if (
                (null == (Z = ac.searchList) ? void 0 : Z.content.length) >=
                parseInt(null == (aa = ac.searchList) ? void 0 : aa.total)
              )
                return (
                  Y.setState({
                    isAllLoaded: true,
                  }),
                  false
                );
              var af = ae && ae.params && ae.params.slug ? ae.params.slug : "";
              (W.c = af),
                (W.page += 1),
                ad(L.API_CATEGORIES_FILTER_LIST, W, true, true),
                (Y.onEndReachedCalledDuringMomentum = true);
            }, 2000);
          }),
          (Y.onEndReachedCalledDuringMomentum = true),
          (Y.FlatListRef = c.default.createRef()),
          (Y.headerY = f.Animated.multiply(f.Animated.diffClamp(Y.scroll, 0, 45), -1)),
          Y
        );
      }
      return (
        n.default(U, [
          {
            key: "componentDidUpdate",
            value: function (X) {
              var Y = this.props.Member;
              if (X.route) {
                var Z = X.route.params && X.route.params.slug ? X.route.params.slug : 0,
                  aa =
                    this.props.route.params && this.props.route.params.slug
                      ? this.props.route.params.slug
                      : 0,
                  ab = X.route.params && X.route.params.order ? X.route.params.order : "",
                  ac =
                    this.props.route.params && this.props.route.params.order
                      ? this.props.route.params.order
                      : "";
                if (Z !== aa || ab !== ac) {
                  var ad = this.props.categoriesFilter;
                  ad("", {}, true, false),
                    (W.c = aa),
                    (W.page = 1),
                    (W.o = ac),
                    ad(L.API_CATEGORIES_FILTER_LIST, W, true, false);
                }
                0 !== aa &&
                  -1 === aa.indexOf("_") &&
                  this.state.slug !== aa &&
                  this.setState({
                    slug: aa,
                    sub_categories: [],
                  });
              }
              !X.Member.isLogin && Y.isLogin && this.initMyTags();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var X = this,
                Y = this.props.Member;
              (this._unsubscribe = this.props.navigation.addListener(
                "focus",
                function () {
                  X.setState(
                    {
                      showStatusBar: !X.state.showStatusBar,
                      showBanner: false,
                    },
                    function () {
                      setTimeout(function () {
                        X.setState({
                          showStatusBar: !X.state.showStatusBar,
                          showBanner: true,
                        });
                      }, 100);
                    }
                  );
                }
              )),
                this.initData(),
                Y.isLogin && this.initMyTags();
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe();
            },
          },
          {
            key: "render",
            value: function () {
              var X,
                Y,
                Z = this,
                aa = this.state,
                ab = aa.showStatusBar,
                ac = aa.isAllLoaded,
                ad = aa.headerHeight,
                ae = this.props,
                af = ae.CategoriesState,
                ag = ae.route,
                ah =
                  af && af.categoriesFilterList.content
                    ? af.categoriesFilterList.content
                    : [],
                ai = [
                  {
                    items: _.default.modifyData(ah),
                  },
                ],
                aj =
                  void 0 !==
                  (null == ag ? void 0 : null == (X = ag.params) ? void 0 : X.slug)
                    ? null == ag
                      ? void 0
                      : null == (Y = ag.params)
                      ? void 0
                      : Y.slug
                    : "";
              return c.default.createElement(
                f.View,
                {
                  style: [
                    D.mainStyle.container,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: y.colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                c.default.createElement(h.default, {
                  backgroundOpacity: y.colors.main,
                }),
                ab &&
                  c.default.createElement(f.StatusBar, {
                    backgroundColor: y.colors.main,
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                af.isLoading
                  ? c.default.createElement(P.default, null)
                  : c.default.createElement(C.LargeList, {
                      scrollEnabled: "english_site" !== aj,
                      style: {
                        flex: 1,
                        paddingTop: 45,
                      },
                      initialContentOffset: {
                        x: 0,
                        y: 0,
                      },
                      contentStyle: [
                        "1" === g.darkMode
                          ? D.mainStyle.categoriesListDark
                          : D.mainStyle.categoriesList,
                        {},
                      ],
                      ref: function (ak) {
                        (Z.FlatListRef = ak), M.setMainScrollHandler(ak);
                      },
                      data:
                        "english_site" === aj
                          ? [
                              {
                                items: [[]],
                              },
                            ]
                          : ai,
                      heightForSection: function () {
                        return "english_site" === aj ? ad || 40 : ad || 115;
                      },
                      renderSection: this._renderStickeyHeader,
                      renderHeader: this._renderHeader,
                      heightForIndexPath:
                        "english_site" === aj
                          ? "android" === f.Platform.OS
                            ? function () {
                                return I.default.window.height - 150;
                              }
                            : function () {
                                return I.default.window.height - 230;
                              }
                          : function () {
                              return 255;
                            },
                      renderIndexPath:
                        "english_site" === aj
                          ? this.renderEngSite
                          : this._renderIndexPath,
                      loadingFooter:
                        "english_site" === aj
                          ? function () {
                              return c.default.createElement(c.default.Fragment, null);
                            }
                          : T.ChineseWithLastDateFooter,
                      allLoaded: ac,
                      onLoading: this._onEndReach,
                      refreshHeader: T.ChineseWithLastDateHeader,
                      onRefresh: function () {
                        setTimeout(function () {
                          Z.initData(), Z.initMyTags();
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
                af.isCategoriesFilterLoading && c.default.createElement(P.default, null),
                this.state.showBanner &&
                  c.default.createElement(x.default, {
                    width: I.default.window.width,
                    height: (I.default.window.width / 728) * 90,
                    group: "app_categories_bottom",
                    isCanClose: true,
                  })
              );
            },
          },
        ]),
        U
      );
    })(c.Component),
    G = S.connect(
      function (J) {
        return {
          CategoriesState: J.CategoriesState,
          Setting: J.Setting,
          Member: J.Member,
        };
      },
      {
        categories: E.categories,
        categoriesFilter: E.categoriesFilter,
      }
    )(j);
  e.default = G;
  var q = f.StyleSheet.create({
    filterListRightIcon: {
      position: "absolute",
      top: 5,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
    },
    filterListRight: {
      width: 35,
      height: "100%",
      position: "absolute",
      right: 0,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      backgroundColor: "#323232",
      zIndex: 9999,
    },
    filterList: {
      backgroundColor: "#323232",
      flexDirection: "row",
      borderBottomColor: y.colors.main,
      borderBottomWidth: 0.2,
      height: 35,
    },
    filterListItem: {
      color: "white",
      padding: 10,
      fontSize: 12,
    },
    active: {
      color: y.colors.secondary,
    },
    tag: {
      borderWidth: 1,
      borderColor: "black",
      borderRadius: 5,
      paddingHorizontal: 10,
      paddingVertical: 2,
      backgroundColor: "white",
    },
  });
}
