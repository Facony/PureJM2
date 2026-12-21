/*!
 * module 2140
 * deps: []
 */
export default function __module_2140__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    u = t(r(d[5])),
    c = t(r(d[6])),
    f = D(r(d[7])),
    p = r(d[8]),
    h = t(r(d[9])),
    y = r(d[10]),
    b = r(d[11]),
    _ = t(r(d[12])),
    w = r(d[13]),
    v = D(r(d[14])),
    L = t(r(d[15])),
    B = r(d[16]),
    S = r(d[17]),
    x = D(r(d[18])),
    T = t(r(d[19])),
    E = t(r(d[20])),
    P = t(r(d[21])),
    k = t(r(d[22])),
    C = r(d[23]);
  function O(z) {
    if ("function" != typeof WeakMap) return null;
    var F = new WeakMap(),
      G = new WeakMap();
    return (O = function (H) {
      return H ? G : F;
    })(z);
  }
  function D(z, F) {
    if (!F && z && z.__esModule) return z;
    if (null === z || ("object" != typeof z && "function" != typeof z))
      return {
        default: z,
      };
    var G = O(F);
    if (G && G.has(z)) return G.get(z);
    var H = {},
      J = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var K in z)
      if ("default" !== K && Object.prototype.hasOwnProperty.call(z, K)) {
        var N = J ? Object.getOwnPropertyDescriptor(z, K) : null;
        N && (N.get || N.set) ? Object.defineProperty(H, K, N) : (H[K] = z[K]);
      }
    return (H.default = z), G && G.set(z, H), H;
  }
  function R() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (z) {
      return false;
    }
  }
  var j = {
      page: 1,
    },
    q = (function (z) {
      s.default(J, z);
      var F,
        G,
        H =
          ((F = J),
          (G = R()),
          function () {
            var K,
              N = c.default(F);
            if (G) {
              var Q = c.default(this).constructor;
              K = Reflect.construct(N, arguments, Q);
            } else K = N.apply(this, arguments);
            return u.default(this, K);
          });
      function J() {
        var K, N, Q, U, V;
        o.default(this, J);
        for (var W = arguments.length, X = new Array(W), Y = 0; Y < W; Y++)
          X[Y] = arguments[Y];
        return (
          ((V = H.call.apply(H, [this].concat(X))).state = {
            stickied: false,
            showStatusBar: true,
            isAllLoaded: false,
            showBanner: true,
            loadMoreLoading: false,
            blog_type:
              null != (K = null == (N = V.props.route) ? void 0 : N.blog_type)
                ? K
                : "dinner",
            search_query:
              null != (Q = null == (U = V.props.route) ? void 0 : U.search_query)
                ? Q
                : "",
          }),
          (V.stopListLoading = function () {
            return n.default.async(
              function (Z) {
                for (;;)
                  switch ((Z.prev = Z.next)) {
                    case 0:
                      return (Z.next = 2), n.default.awrap(V.FlatListRef.endLoading());
                    case 2:
                    case "end":
                      return Z.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (V._onEndReach = function () {
            var Z,
              aa,
              ab = V.props,
              ac = ab.Blogs,
              ad = ab.blogs;
            if (
              (null == (Z = ac.blogs) ? void 0 : Z.list.length) >=
              parseInt(null == (aa = ac.blogs) ? void 0 : aa.total)
            )
              return (
                V.setState({
                  isAllLoaded: true,
                }),
                false
              );
            (j.blog_type = V.state.blog_type),
              (j.page += 1),
              (j.search_query = V.state.search_query),
              ad(x.API_BLOGS_LIST, j, true, true);
          }),
          (V._renderHeader = function () {
            return f.default.createElement(
              p.View,
              null,
              f.default.createElement(L.default, {
                imageStyle: {
                  height: (_.default.window.width / 300) * 250,
                },
                data: {
                  type: "img",
                  group: "app_blogs_top_banner",
                  v: g.ad_cache_version,
                },
              }),
              f.default.createElement(
                p.Text,
                {
                  style: [
                    {
                      marginTop: 10,
                      marginBottom: 0,
                      borderLeftWidth: 4,
                      paddingLeft: 7,
                      borderLeftColor: w.colors.secondary,
                    },
                    "1" === g.darkMode
                      ? {
                          color: w.colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                "dinner" === V.state.blog_type ? C.lang("紳夜食堂") : C.lang("遊戲文庫"),
                V.state.search_query ? " - " + V.state.search_query : ""
              )
            );
          }),
          (V._renderIndexPath = function (Z) {
            var aa = Z.row,
              ab = V.props,
              ac = ab.Setting,
              ad = ab.Blogs.blogs.list[aa];
            return aa > 0 && aa % 5 == 0
              ? f.default.createElement(
                  p.View,
                  {
                    style: {
                      flex: 1,
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: 10,
                    },
                  },
                  f.default.createElement(E.default, {
                    Setting: ac,
                  })
                )
              : f.default.createElement(
                  p.View,
                  {
                    style: {
                      flex: 1,
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: 10,
                    },
                  },
                  f.default.createElement(T.default, {
                    Setting: ac,
                    data: ad,
                    blog_type: V.state.blog_type,
                    containerStyle:
                      "1" === g.darkMode
                        ? {
                            backgroundColor: w.colors.backgroundDark,
                          }
                        : {},
                    titleStyle:
                      "1" === g.darkMode
                        ? {
                            color: w.colors.textPrimaryDark,
                          }
                        : {},
                  })
                );
          }),
          (V.initData = function () {
            var Z = V.props,
              aa = Z.navigation;
            Z.blogs(
              x.API_BLOGS_LIST,
              {
                page: 1,
                blog_type: V.state.blog_type,
                search_query: V.state.search_query,
              },
              true
            ),
              (V._unsubscribe = aa.addListener("focus", function () {
                V.setState(
                  {
                    showStatusBar: !V.state.showStatusBar,
                    showBanner: false,
                  },
                  function () {
                    setTimeout(function () {
                      V.setState({
                        showStatusBar: !V.state.showStatusBar,
                        showBanner: true,
                      });
                    }, 100);
                  }
                );
              }));
          }),
          V
        );
      }
      return (
        l.default(J, [
          {
            key: "componentWillUnmount",
            value: function () {},
          },
          {
            key: "componentDidUpdate",
            value: function (K, N) {
              var Q,
                U,
                V = this.props.route;
              if (
                ((N.blog_type === this.state.blog_type &&
                  N.search_query === this.state.search_query) ||
                  this.props.Blogs.isLoading ||
                  this.initData(),
                ((null != (Q = V.params) && Q.blog_type) ||
                  (null != (U = V.params) && U.search_query)) &&
                  !this.props.Blogs.isLoading &&
                  (this.state.blog_type !== V.params.blog_type ||
                    this.state.search_query !== V.params.search_query))
              ) {
                var W,
                  X = {
                    blog_type:
                      this.state.blog_type !==
                      (null == (W = V.params) ? void 0 : W.blog_type)
                        ? V.params.blog_type
                        : this.state.blog_type,
                    search_query:
                      this.state.blog_type !== V.params.blog_type
                        ? ""
                        : V.params.search_query,
                  };
                this.setState(X), v.setParams(X);
              }
              this.props.Blogs.isLoadMore &&
                K.Blogs.isLoading &&
                !this.props.isLoading &&
                this.stopListLoading();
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
              var K,
                N = this,
                Q = this.state,
                U = Q.isAllLoaded,
                V = Q.blog_type,
                W = this.props.Blogs,
                X = [
                  {
                    items: null == W ? void 0 : null == (K = W.blogs) ? void 0 : K.list,
                  },
                ];
              return f.default.createElement(
                p.SafeAreaView,
                {
                  style: M.AndroidSafeArea,
                },
                f.default.createElement(
                  p.View,
                  {
                    style: [
                      {
                        flex: 1,
                        paddingTop:
                          "android" === p.Platform.OS
                            ? p.StatusBar.currentHeight + 25
                            : 45,
                        backgroundColor: w.colors.primary,
                      },
                      "1" === g.darkMode
                        ? {
                            backgroundColor: w.colors.primaryDark,
                          }
                        : {},
                    ],
                  },
                  f.default.createElement(p.StatusBar, {
                    backgroundColor: w.colors.main,
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                  f.default.createElement(
                    p.View,
                    {
                      style: [I.header],
                    },
                    f.default.createElement(
                      p.TouchableOpacity,
                      {
                        style: I.headerLeft,
                        onPress: function () {
                          v.goBack();
                        },
                      },
                      f.default.createElement(h.default, {
                        style: {
                          marginLeft: 5,
                        },
                        name: "arrow-left",
                        color: "#ececec",
                        size: 24,
                      })
                    ),
                    f.default.createElement(
                      p.View,
                      {
                        style: [I.headerTab],
                      },
                      f.default.createElement(
                        p.TouchableOpacity,
                        {
                          onPress: function () {
                            return v.navigate("BlogList", {
                              blog_type: "dinner",
                            });
                          },
                          style: [
                            I.headerTabButton,
                            "dinner" === V ? I.headerTabButtonActive : {},
                            {
                              color: w.colors.secondary,
                            },
                          ],
                        },
                        f.default.createElement(
                          p.Text,
                          {
                            style: [I.headerTabText, "dinner" === V ? I.active : {}],
                            numberOfLines: 1,
                          },
                          C.lang("紳夜食堂")
                        )
                      ),
                      f.default.createElement(
                        p.TouchableOpacity,
                        {
                          onPress: function () {
                            return v.navigate("BlogList", {
                              blog_type: "raiders",
                            });
                          },
                          style: [
                            I.headerTabButton,
                            "raiders" === V ? I.headerTabButtonActive : {},
                          ],
                        },
                        f.default.createElement(
                          p.Text,
                          {
                            style: [I.headerTabText, "raiders" === V ? I.active : {}],
                            numberOfLines: 1,
                          },
                          C.lang("遊戲文庫")
                        )
                      )
                    )
                  ),
                  !W.isLoadMore && W.isLoading
                    ? f.default.createElement(P.default, null)
                    : f.default.createElement(y.LargeList, {
                        style: {
                          flex: 1,
                        },
                        ref: function (Y) {
                          return (N.FlatListRef = Y);
                        },
                        data: X,
                        renderHeader: this._renderHeader,
                        renderFooter: function () {
                          return f.default.createElement(
                            p.View,
                            null,
                            f.default.createElement(
                              p.View,
                              {
                                style: {
                                  backgroundColor: "white",
                                  padding: 10,
                                },
                              },
                              f.default.createElement(
                                p.Text,
                                {
                                  style: {
                                    textAlign: "center",
                                    color: w.colors.secondary,
                                  },
                                },
                                C.lang("往上拉加載更多哦！")
                              )
                            ),
                            f.default.createElement(k.default, {
                              width: _.default.window.width,
                              height: (_.default.window.width / 300) * 250,
                              group: "app_blogs_bottom",
                            })
                          );
                        },
                        heightForIndexPath: function (Y) {
                          var Z = Y.row;
                          return Z > 0 && Z % 5 == 0
                            ? (p.Platform.OS, 90 * p.PixelRatio.get())
                            : "android" === p.Platform.OS
                            ? 150 * p.PixelRatio.get()
                            : 210 * p.PixelRatio.get();
                        },
                        renderIndexPath: this._renderIndexPath,
                        loadingFooter: b.ChineseWithLastDateFooter,
                        allLoaded: U,
                        onLoading: this._onEndReach,
                        refreshHeader: b.ChineseWithLastDateHeader,
                        onRefresh: function () {
                          setTimeout(function () {
                            return N.initData();
                          }, 500);
                        },
                      }),
                  f.default.createElement(k.default, {
                    width: _.default.window.width,
                    height: (_.default.window.width / 728) * 90,
                    group: "app_blogs_fixed_bottom",
                    isCanClose: true,
                  })
                )
              );
            },
          },
        ]),
        J
      );
    })(f.Component),
    A = B.connect(
      function (z) {
        return {
          Setting: z.Setting,
          Blogs: z.Blogs,
        };
      },
      {
        blogs: S.blogs,
      }
    )(q);
  e.default = A;
  var I = p.StyleSheet.create({
      header: {
        position: "absolute",
        zIndex: 2,
        backgroundColor: w.colors.main,
        width: _.default.window.width,
        height: 45,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingLeft: 5,
        paddingRight: 7,
      },
      headerLeft: {
        paddingTop: 10,
        paddingRight: 15,
        paddingBottom: 10,
        justifyContent: "center",
        alignItems: "stretch",
        alignSelf: "stretch",
      },
      headerTab: {
        justifyContent: "center",
        flexDirection: "row",
      },
      headerTabText: {
        color: "white",
      },
      headerTabButton: {
        margin: 5,
        bottom: 3,
        justifyContent: "center",
      },
      headerTabButtonActive: {
        borderBottomColor: w.colors.secondary,
        borderBottomWidth: 3,
      },
      active: {
        color: w.colors.secondary,
      },
      headerRight: {
        justifyContent: "center",
        width: "13%",
      },
      headerRightText: {
        color: w.colors.secondary,
        paddingLeft: 15,
        paddingTop: 10,
        paddingRight: 5,
        paddingBottom: 10,
        justifyContent: "center",
        alignItems: "stretch",
        alignSelf: "stretch",
      },
    }),
    M = p.StyleSheet.create({
      AndroidSafeArea: {
        flex: 1,
        backgroundColor: w.colors.main,
        paddingTop: "android" === p.Platform.OS ? p.StatusBar.currentHeight : 0,
      },
    });
}
