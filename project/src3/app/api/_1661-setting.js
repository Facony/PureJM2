/*!
 * module 1661
 * deps: [1,155,156,157,159,162,55,2,808,1424,729,1662,810,825,1868,410,650,1620,1621,1628,1600,805,1629,718,809,651,1869,1630,1870,648]
 */
export default function __module_1661__(g, r, i, a, m, e, d) {
  var interopDefault = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var classCallCheck = interopDefault(r(d[1])),
    createClass = interopDefault(r(d[2])),
    inherits = interopDefault(r(d[3])),
    possibleConstructorReturn = interopDefault(r(d[4])),
    getPrototypeOf = interopDefault(r(d[5])),
    React = interopNamespace(r(d[6])),
    ReactNative = r(d[7]),
    HeaderBar = interopDefault(r(d[8])),
    ComicListItem = interopDefault(r(d[9])),
    colors = r(d[10]),
    shadowStyles = r(d[11]),
    Icon = interopDefault(r(d[12])),
    navigation = interopNamespace(r(d[13])),
    categoryActions = r(d[14]),
    reactRedux = r(d[15]),
    apiEndpoints = interopNamespace(r(d[16])),
    comicListStyles = r(d[17]),
    listIndicators = r(d[18]),
    utils = interopDefault(r(d[19])),
    largeList = r(d[20]),
    LoadingSpinner = interopDefault(r(d[21])),
    AdBanner = interopDefault(r(d[22])),
    windowDimensions = interopDefault(r(d[23])),
    commonStyles = r(d[24]),
    lang = r(d[25]),
    mainScrollHandler = interopNamespace(r(d[26])),
    webView = r(d[27]),
    MemberWidget = interopDefault(r(d[28])),
    apiClient = interopDefault(r(d[29]));
  function getWeakMapCache(J) {
    if ("function" != typeof WeakMap) return null;
    var K = new WeakMap(),
      N = new WeakMap();
    return (getWeakMapCache = function (Q) {
      return Q ? N : K;
    })(J);
  }
  function interopNamespace(J, K) {
    if (!K && J && J.__esModule) return J;
    if (null === J || ("object" != typeof J && "function" != typeof J))
      return {
        default: J,
      };
    var N = getWeakMapCache(K);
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
  function canReflectConstruct() {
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
  // 分类页：展示分类筛选列表，支持排序、收藏标签管理、分页加载与底部广告位。
  // 加载指示器配置与当前列表筛选状态（跨实例共享分页参数）。
  var indicatorConfig = {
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
    queryState = {
      page: 1,
      order: "",
    },
    CategoriesScreen = (function (J) {
      inherits.default(U, J);
      var K,
        N,
        Q =
          ((K = U),
          (N = canReflectConstruct()),
          function () {
            var X,
              Y = getPrototypeOf.default(K);
            if (N) {
              var Z = getPrototypeOf.default(this).constructor;
              X = Reflect.construct(Y, arguments, Z);
            } else X = Y.apply(this, arguments);
            return possibleConstructorReturn.default(this, X);
          });
      function U(X) {
        var Y;
        return (
          classCallCheck.default(this, U),
          ((Y = Q.call(this, X)).scroll = new ReactNative.Animated.Value(0)),
          (Y.state = {
            showStatusBar: true,
            isAllLoaded: false,
            showBanner: true,
            sub_categories: [],
            showList: true,
            headerHeight: 0,
            myTags: [],
          }),
          // 登录后加载「我的收藏标签」，用于顶部标签快捷筛选。
          (Y.initMyTags = function () {
            Y.setState({
              isLoading: true,
            }),
              apiClient.default.fetchGet(
                apiEndpoints.API_TAGS_FAVORITE,
                "",
                function (Z) {
                  var aa = Z.data.list;
                  Y.setState({
                    myTags: aa,
                  });
                }
              );
          }),
          // 按路由参数（slug/order）与分页状态加载分类列表与筛选列表。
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
            (queryState.c = ad),
              (queryState.page = 1),
              (queryState.o = ae),
              ab(apiEndpoints.API_CATEGORIES_FILTER_LIST, queryState, true),
              aa(apiEndpoints.API_CATEGORIES_LIST, {}, true);
          }),
          (Y.renderEngSite = function () {
            return React.default.createElement(
              ReactNative.View,
              {
                style:
                  "1" === g.darkMode
                    ? {
                        backgroundColor: colors.colors.backgroundDark,
                      }
                    : {
                        backgroundColor: "white",
                      },
              },
              React.default.createElement(webView.WebView, {
                ref: function (Z) {
                  return (Y.web = Z);
                },
                style: {
                  width: windowDimensions.default.window.width,
                  height: windowDimensions.default.window.height,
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
                (ac = utils.default.modifyData(ac)) &&
                ac[aa] &&
                ac[aa].map(function (ae, af) {
                  return React.default.createElement(ComicListItem.default, {
                    key: af,
                    item: ae,
                    categoryStyle: comicListStyles.comicVerticalListStyle.listCategory,
                    containerStyle:
                      comicListStyles.comicVerticalListStyle.listCardContainer,
                  });
                });
            return React.default.createElement(
              ReactNative.View,
              {
                style:
                  "1" === g.darkMode
                    ? commonStyles.mainStyle.categoriesListContentDark
                    : commonStyles.mainStyle.categoriesListContent,
              },
              ad
            );
          }),
          (Y._renderHeader = function () {
            return React.default.createElement(ReactNative.View, {
              style: {
                width: windowDimensions.default.window.width,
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
            return React.default.createElement(
              ReactNative.View,
              {
                onLayout: Y.onLayout,
                style:
                  "1" === g.darkMode
                    ? {
                        backgroundColor: colors.colors.backgroundDark,
                      }
                    : {
                        backgroundColor: "white",
                      },
              },
              !ak.isLoading &&
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: styles.filterList,
                  },
                  React.default.createElement(
                    ReactNative.ScrollView,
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
                          ? React.default.createElement(
                              React.default.Fragment,
                              {
                                key: aw,
                              },
                              React.default.createElement(
                                ReactNative.TouchableOpacity,
                                {
                                  onPress: function () {
                                    Y.props.navigation.navigate("Creator");
                                  },
                                },
                                React.default.createElement(
                                  ReactNative.Text,
                                  {
                                    style: styles.filterListItem,
                                  },
                                  lang.lang("禁漫書庫")
                                )
                              ),
                              React.default.createElement(
                                ReactNative.TouchableOpacity,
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
                                React.default.createElement(
                                  ReactNative.Text,
                                  {
                                    style: [
                                      styles.filterListItem,
                                      av.slug === ao
                                        ? styles.active
                                        : ao || "" !== av.slug
                                        ? {}
                                        : styles.active,
                                    ],
                                  },
                                  av.name
                                )
                              )
                            )
                          : React.default.createElement(
                              ReactNative.TouchableOpacity,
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
                              React.default.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    styles.filterListItem,
                                    av.slug === ao
                                      ? styles.active
                                      : ao || "" !== av.slug
                                      ? {}
                                      : styles.active,
                                  ],
                                },
                                av.name
                              )
                            );
                      })
                  ),
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: styles.filterListRight,
                    },
                    React.default.createElement(
                      ReactNative.TouchableHighlight,
                      {
                        onPress: function () {
                          return navigation.navigate("MoreCategories");
                        },
                      },
                      React.default.createElement(
                        shadowStyles.BoxShadow,
                        {
                          setting: indicatorConfig,
                        },
                        React.default.createElement(Icon.default, {
                          name: "ellipsis-h",
                          color: colors.colors.secondary,
                          size: 20,
                          style: styles.filterListRightIcon,
                        })
                      )
                    )
                  )
                ),
              "english_site" !== as &&
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: styles.filterList,
                  },
                  React.default.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      onPress: function () {
                        return navigation.setParams({
                          order: "",
                        });
                      },
                    },
                    React.default.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.filterListItem,
                          "" ==
                            (null == al
                              ? void 0
                              : null == (ab = al.params)
                              ? void 0
                              : ab.order) ||
                          void 0 === (null == (ac = al.params) ? void 0 : ac.order)
                            ? styles.active
                            : {},
                        ],
                      },
                      lang.lang("最新")
                    )
                  ),
                  React.default.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      onPress: function () {
                        return navigation.setParams({
                          order: "tf",
                        });
                      },
                    },
                    React.default.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.filterListItem,
                          "tf" ==
                            (null == al
                              ? void 0
                              : null == (ad = al.params)
                              ? void 0
                              : ad.order) && styles.active,
                        ],
                      },
                      lang.lang("最多愛心")
                    )
                  ),
                  React.default.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      onPress: function () {
                        return navigation.setParams({
                          order: "mv",
                        });
                      },
                    },
                    React.default.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.filterListItem,
                          "mv" ==
                            (null == al
                              ? void 0
                              : null == (ae = al.params)
                              ? void 0
                              : ae.order) && styles.active,
                        ],
                      },
                      lang.lang("總排行")
                    )
                  ),
                  "hanman" !== as &&
                    React.default.createElement(
                      React.default.Fragment,
                      null,
                      React.default.createElement(
                        ReactNative.TouchableHighlight,
                        {
                          onPress: function () {
                            return navigation.setParams({
                              order: "mv_m",
                            });
                          },
                        },
                        React.default.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.filterListItem,
                              "mv_m" ==
                                (null == al
                                  ? void 0
                                  : null == (af = al.params)
                                  ? void 0
                                  : af.order) && styles.active,
                            ],
                          },
                          lang.lang("月排行")
                        )
                      ),
                      React.default.createElement(
                        ReactNative.TouchableHighlight,
                        {
                          onPress: function () {
                            return navigation.setParams({
                              order: "mv_w",
                            });
                          },
                        },
                        React.default.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.filterListItem,
                              "mv_w" ==
                                (null == al
                                  ? void 0
                                  : null == (ag = al.params)
                                  ? void 0
                                  : ag.order) && styles.active,
                            ],
                          },
                          lang.lang("週排行")
                        )
                      ),
                      React.default.createElement(
                        ReactNative.TouchableHighlight,
                        {
                          onPress: function () {
                            return navigation.setParams({
                              order: "mv_t",
                            });
                          },
                        },
                        React.default.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.filterListItem,
                              "mv_t" ==
                                (null == al
                                  ? void 0
                                  : null == (ah = al.params)
                                  ? void 0
                                  : ah.order) && styles.active,
                            ],
                          },
                          lang.lang("日排行")
                        )
                      )
                    )
                ),
              0 !== (null == (ai = Y.state.sub_categories) ? void 0 : ai.length) &&
                !ak.isLoading &&
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: styles.filterList,
                  },
                  React.default.createElement(
                    ReactNative.ScrollView,
                    {
                      horizontal: true,
                      showsHorizontalScrollIndicator: false,
                      contentContainerStyle: {
                        paddingRight: 50,
                      },
                    },
                    Y.state.sub_categories.map(function (av, aw) {
                      return React.default.createElement(
                        ReactNative.TouchableOpacity,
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
                        React.default.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.filterListItem,
                              av.slug === ap
                                ? styles.active
                                : ap || "" !== av.slug
                                ? {}
                                : styles.active,
                            ],
                          },
                          av.name
                        )
                      );
                    })
                  )
                ),
              React.default.createElement(
                ReactNative.View,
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
                          backgroundColor: colors.colors.primaryDark,
                        }
                      : {
                          backgroundColor: colors.colors.primary,
                        },
                  ],
                },
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style:
                      "1" === g.darkMode
                        ? {
                            color: colors.colors.textPrimaryDark,
                          }
                        : {},
                  },
                  lang.lang("熱門標籤")
                ),
                React.default.createElement(
                  ReactNative.ScrollView,
                  {
                    horizontal: true,
                    showsHorizontalScrollIndicator: false,
                  },
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginLeft: 15,
                      },
                    },
                    at.map(function (av, aw) {
                      return React.default.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          key: aw,
                          style: [
                            styles.tag,
                            {
                              marginRight: 10,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: colors.colors.textPrimaryDark,
                                  backgroundColor: colors.colors.backgroundDark,
                                  borderColor: colors.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                          onPress: function () {
                            return navigation.navigate("Search", {
                              searchText: av,
                            });
                          },
                        },
                        React.default.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              "1" === g.darkMode
                                ? {
                                    color: colors.colors.textPrimaryDark,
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
              React.default.createElement(
                ReactNative.View,
                {
                  style: [
                    {
                      marginBottom: 5,
                      padding: 10,
                    },
                    "1" === g.darkMode
                      ? {
                          backgroundColor: colors.colors.primaryDark,
                        }
                      : {
                          backgroundColor: colors.colors.primary,
                        },
                  ],
                },
                React.default.createElement(
                  ReactNative.TouchableOpacity,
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
                  React.default.createElement(
                    ReactNative.Text,
                    {
                      style:
                        "1" === g.darkMode
                          ? {
                              color: colors.colors.textPrimaryDark,
                            }
                          : {},
                    },
                    lang.lang("我的收藏標籤")
                  ),
                  React.default.createElement(Icon.default, {
                    name: aq ? "caret-up" : "caret-down",
                    color: colors.colors.secondary,
                    size: 20,
                    style: {
                      marginLeft: "auto",
                    },
                  })
                ),
                aq &&
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginTop: 10,
                        flexWrap: "wrap",
                      },
                    },
                    React.default.createElement(MemberWidget.default, null),
                    am.isLogin &&
                      (0 !== au.length
                        ? au.map(function (av, aw) {
                            var ax = av.updated_at,
                              ay = av.tag;
                            return React.default.createElement(
                              ReactNative.View,
                              {
                                key: aw,
                                style: {
                                  marginRight: 10,
                                  marginBottom: 10,
                                },
                              },
                              React.default.createElement(
                                ReactNative.TouchableOpacity,
                                {
                                  style: [
                                    styles.tag,
                                    "1" === g.darkMode
                                      ? {
                                          color: colors.colors.textPrimaryDark,
                                          backgroundColor: colors.colors.backgroundDark,
                                          borderColor: colors.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                  onPress: function () {
                                    return navigation.navigate("Search", {
                                      searchText: ay,
                                    });
                                  },
                                },
                                React.default.createElement(
                                  ReactNative.Text,
                                  {
                                    style: [
                                      {
                                        textAlign: "center",
                                      },
                                      "1" === g.darkMode
                                        ? {
                                            color: colors.colors.textPrimaryDark,
                                          }
                                        : {},
                                    ],
                                  },
                                  "#" + ay
                                )
                              ),
                              React.default.createElement(
                                ReactNative.Text,
                                {
                                  style: {
                                    fontSize: 10,
                                    marginTop: 3,
                                    color: "#7F7F7F",
                                    marginHorizontal: 2,
                                  },
                                },
                                ax + lang.lang("更新")
                              )
                            );
                          })
                        : React.default.createElement(
                            ReactNative.Text,
                            {
                              style: {
                                color: "red",
                                marginLeft: "auto",
                                marginRight: "auto",
                                marginVertical: 10,
                              },
                            },
                            lang.lang("無資料，收藏漫畫關注最愛標籤")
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
              (queryState.c = af),
                (queryState.page += 1),
                ad(apiEndpoints.API_CATEGORIES_FILTER_LIST, queryState, true, true),
                (Y.onEndReachedCalledDuringMomentum = true);
            }, 2000);
          }),
          (Y.onEndReachedCalledDuringMomentum = true),
          (Y.FlatListRef = React.default.createRef()),
          (Y.headerY = ReactNative.Animated.multiply(
            ReactNative.Animated.diffClamp(Y.scroll, 0, 45),
            -1
          )),
          Y
        );
      }
      return (
        createClass.default(U, [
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
                    (queryState.c = aa),
                    (queryState.page = 1),
                    (queryState.o = ac),
                    ad(apiEndpoints.API_CATEGORIES_FILTER_LIST, queryState, true, false);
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
          // 挂载：监听页面 focus 事件切换状态栏/广告位显示，并加载列表与收藏标签。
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
                    items: utils.default.modifyData(ah),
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
              return React.default.createElement(
                ReactNative.View,
                {
                  style: [
                    commonStyles.mainStyle.container,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: colors.colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                React.default.createElement(HeaderBar.default, {
                  backgroundOpacity: colors.colors.main,
                }),
                ab &&
                  React.default.createElement(ReactNative.StatusBar, {
                    backgroundColor: colors.colors.main,
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                af.isLoading
                  ? React.default.createElement(LoadingSpinner.default, null)
                  : React.default.createElement(largeList.LargeList, {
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
                          ? commonStyles.mainStyle.categoriesListDark
                          : commonStyles.mainStyle.categoriesList,
                        {},
                      ],
                      ref: function (ak) {
                        (Z.FlatListRef = ak), mainScrollHandler.setMainScrollHandler(ak);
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
                          ? "android" === ReactNative.Platform.OS
                            ? function () {
                                return windowDimensions.default.window.height - 150;
                              }
                            : function () {
                                return windowDimensions.default.window.height - 230;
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
                              return React.default.createElement(
                                React.default.Fragment,
                                null
                              );
                            }
                          : listIndicators.ChineseWithLastDateFooter,
                      allLoaded: ac,
                      onLoading: this._onEndReach,
                      refreshHeader: listIndicators.ChineseWithLastDateHeader,
                      onRefresh: function () {
                        setTimeout(function () {
                          Z.initData(), Z.initMyTags();
                        }, 500);
                      },
                      onScroll: ReactNative.Animated.event(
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
                af.isCategoriesFilterLoading &&
                  React.default.createElement(LoadingSpinner.default, null),
                this.state.showBanner &&
                  React.default.createElement(AdBanner.default, {
                    width: windowDimensions.default.window.width,
                    height: (windowDimensions.default.window.width / 728) * 90,
                    group: "app_categories_bottom",
                    isCanClose: true,
                  })
              );
            },
          },
        ]),
        U
      );
    })(React.Component),
    ConnectedCategoriesScreen = reactRedux.connect(
      function (J) {
        return {
          CategoriesState: J.CategoriesState,
          Setting: J.Setting,
          Member: J.Member,
        };
      },
      {
        categories: categoryActions.categories,
        categoriesFilter: categoryActions.categoriesFilter,
      }
    )(CategoriesScreen);
  e.default = ConnectedCategoriesScreen;
  var styles = ReactNative.StyleSheet.create({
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
      borderBottomColor: colors.colors.main,
      borderBottomWidth: 0.2,
      height: 35,
    },
    filterListItem: {
      color: "white",
      padding: 10,
      fontSize: 12,
    },
    active: {
      color: colors.colors.secondary,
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
