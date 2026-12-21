/*!
 * module 2144
 * deps: []
 */
export default function __module_2144__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    l = t(r(d[2])),
    n = t(r(d[3])),
    c = t(r(d[4])),
    s = t(r(d[5])),
    u = O(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    w = t(r(d[9])),
    p = t(r(d[10])),
    b = t(r(d[11])),
    y = r(d[12]),
    k = r(d[13]),
    E = r(d[14]),
    v = r(d[15]),
    _ = t(r(d[16])),
    S = t(r(d[17])),
    V = r(d[18]),
    D = t(r(d[19])),
    T = O(r(d[20])),
    x = t(r(d[21])),
    C = t(r(d[22])),
    B = O(r(d[23])),
    M = r(d[24]),
    R = t(r(d[25])),
    L = t(r(d[26])),
    I = r(d[27]);
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      G = new WeakMap();
    return (P = function (H) {
      return H ? G : q;
    })(j);
  }
  function O(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var G = P(q);
    if (G && G.has(j)) return G.get(j);
    var H = {},
      J = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var K in j)
      if ("default" !== K && Object.prototype.hasOwnProperty.call(j, K)) {
        var N = J ? Object.getOwnPropertyDescriptor(j, K) : null;
        N && (N.get || N.set) ? Object.defineProperty(H, K, N) : (H[K] = j[K]);
      }
    return (H.default = j), G && G.set(j, H), H;
  }
  function z() {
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
  var A = (function (j) {
      n.default(J, j);
      var q,
        G,
        H =
          ((q = J),
          (G = z()),
          function () {
            var K,
              N = s.default(q);
            if (G) {
              var Q = s.default(this).constructor;
              K = Reflect.construct(N, arguments, Q);
            } else K = N.apply(this, arguments);
            return c.default(this, K);
          });
      function J(K) {
        var N;
        return (
          o.default(this, J),
          ((N = H.call(this, K)).handleBackButtonClick = function () {
            N.setState({
              showAd: false,
            });
          }),
          (N.initData = function () {
            var Q = N.props,
              U = Q.blog,
              X = Q.route.params.id;
            U(
              v.API_BLOG_INFO,
              {
                id: X,
              },
              true
            );
          }),
          (N.handleWebViewMessage = function (Q) {
            var U = Number(Q.nativeEvent.data);
            !isNaN(U) &&
              U > 0 &&
              N.setState({
                webViewHeight: U,
              });
          }),
          (N.handleWebViewLoadEnd = function () {
            N.webViewRef.injectJavaScript(
              "window.ReactNativeWebView.postMessage(document.body.scrollHeight)"
            ),
              N.setState({
                loadEnd: true,
              });
          }),
          (N.injectJS = function () {
            return "\n            setTimeout(function () {\n                window.ReactNativeWebView.postMessage(document.getElementById('blog_content').offsetHeight);\n            }, 500);\n            ";
          }),
          (N.state = {
            loadMore: false,
            showAd: true,
            height: 0,
            isLiked: false,
            reload: false,
            webViewHeight: 0,
          }),
          (N.scrollViewRef = new u.default.createRef({})),
          N
        );
      }
      return (
        l.default(J, [
          {
            key: "componentDidUpdate",
            value: function (K) {
              var N,
                Q = this.props,
                U = Q.Favorite,
                X = Q.Blogs;
              K.Blogs.isBlogLoading &&
                !this.props.Blogs.isBlogLoading &&
                this.setState({
                  isLiked: null == (N = X.blog) ? void 0 : N.info.is_liked,
                });
              if (true === K.Favorite.isLikeLoading && false === U.isLikeLoading) {
                var Y =
                    200 === U.likeResult.code
                      ? U.likeResult.data.msg
                      : U.likeResult.errorMsg,
                  Z = 200 !== U.likeResult.code ? "danger" : "success",
                  aa = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: Z,
                  };
                "success" === Z &&
                  this.setState({
                    isLiked: true,
                  }),
                  g.toastTop.show(Y, aa);
              }
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var K = this,
                N = this.props.navigation;
              this.initData(),
                (this._unsubscribe = N.addListener("focus", function () {
                  K.setState(
                    {
                      reload: true,
                    },
                    function () {
                      setTimeout(function () {
                        K.setState({
                          reload: false,
                          showAd: true,
                        });
                      }, 100);
                    }
                  );
                })),
                N.addListener("blur", function () {
                  K.setState({
                    showAd: false,
                  });
                }),
                f.BackHandler.addEventListener(
                  "hardwareBackPress",
                  this.handleBackButtonClick
                );
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe(),
                f.BackHandler.removeEventListener(
                  "hardwareBackPress",
                  this.handleBackButtonClick
                );
            },
          },
          {
            key: "render",
            value: function () {
              var K,
                N = this,
                Q = this.props,
                U = Q.Blogs,
                X = Q.Setting,
                Y = Q.route,
                Z = Q.like,
                aa = Q.Forum,
                ab = this.state,
                ac = ab.reload,
                ad = ab.webViewHeight,
                ae = null == (K = U.blog) ? void 0 : K.info,
                af = Y.params.blog_type,
                ag = I.isDarkMode() ? h.colors.textPrimaryDark : "black",
                ah = I.isDarkMode() ? h.colors.backgroundDark : "white";
              return u.default.createElement(
                f.SafeAreaView,
                {
                  style: W.AndroidSafeArea,
                },
                u.default.createElement(
                  f.View,
                  {
                    style: [
                      {
                        flex: 1,
                        backgroundColor: h.colors.primary,
                      },
                      I.isDarkMode() && {
                        backgroundColor: h.colors.primaryDark,
                      },
                    ],
                  },
                  ac || U.isBlogLoading || !ae
                    ? u.default.createElement(_.default, null)
                    : u.default.createElement(
                        u.default.Fragment,
                        null,
                        u.default.createElement(w.default, {
                          handleBackButtonClick: this.handleBackButtonClick,
                          headerStyle: {
                            marginBottom: 10,
                          },
                          title: ae.title,
                          rightButtonIcon: "ellipsis-h",
                          rightButtonIconStyle: {
                            color: "white",
                          },
                          rightButtonFunction: function () {
                            return R.default.open({
                              title: ae.title,
                              url: "https://" + X.info.main_web_host + "/blog/" + ae.id,
                            });
                          },
                        }),
                        u.default.createElement(
                          f.View,
                          {
                            style: [
                              {
                                top: 55,
                                position: "absolute",
                                zIndex: 1,
                                width: b.default.window.width,
                                backgroundColor: "white",
                              },
                              I.isDarkMode() && {
                                backgroundColor: h.colors.backgroundDark,
                              },
                            ],
                          },
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                padding: 10,
                              },
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                numberOfLines: 2,
                                style: [
                                  {
                                    fontSize: 15,
                                  },
                                  I.isDarkMode() && {
                                    color: h.colors.textPrimaryDark,
                                  },
                                ],
                              },
                              ae.title
                            ),
                            u.default.createElement(
                              f.ScrollView,
                              {
                                showsHorizontalScrollIndicator: false,
                                horizontal: true,
                              },
                              u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  disabled: aa.isLoading,
                                  onPress: function () {
                                    return B.navigate("BlogList", {
                                      blog_type: af,
                                    });
                                  },
                                },
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: W.introRowTags,
                                  },
                                  u.default.createElement(
                                    f.Text,
                                    {
                                      style: [W.introRowTag, W.active],
                                    },
                                    af && "raiders" === af
                                      ? V.lang("遊戲文庫")
                                      : V.lang("紳夜食堂")
                                  )
                                )
                              ),
                              void 0 !== ad &&
                                ae.tags.length > 0 &&
                                ae.tags[0].split(",").map(function (ai, aj) {
                                  return u.default.createElement(
                                    f.TouchableOpacity,
                                    {
                                      disabled: aa.isLoading,
                                      key: aj,
                                      onPress: function () {
                                        return B.navigate("Search", {
                                          searchText: ai,
                                        });
                                      },
                                    },
                                    u.default.createElement(
                                      f.View,
                                      {
                                        style: W.introRowTags,
                                      },
                                      u.default.createElement(
                                        f.Text,
                                        {
                                          style: [
                                            W.introRowTag,
                                            {
                                              fontWeight: "bold",
                                            },
                                          ],
                                        },
                                        ai
                                      )
                                    )
                                  );
                                })
                            )
                          ),
                          u.default.createElement(
                            f.View,
                            {
                              style: W.header,
                            },
                            u.default.createElement(
                              f.View,
                              {
                                style: W.headerItem,
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: W.headerItemText,
                                },
                                S.default.fomatFloat(ae.total_likes, 1),
                                "\x20",
                                V.lang("喜歡")
                              )
                            ),
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                onPress: function () {
                                  return N.scrollViewRef.scrollTo({
                                    y: N.state.height - 1500,
                                  });
                                },
                                style: {
                                  flexGrow: 1,
                                },
                              },
                              u.default.createElement(
                                f.View,
                                {
                                  style: W.headerItem,
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: W.headerItemText,
                                  },
                                  S.default.fomatFloat(ae.total_comments, 1),
                                  "\x20",
                                  V.lang("回覆")
                                )
                              )
                            ),
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                onPress: function () {
                                  return Z(
                                    v.API_LIKE_DATA,
                                    {
                                      id: ae.id,
                                      like_type: "blog",
                                    },
                                    true
                                  );
                                },
                                style: {
                                  flexGrow: 1,
                                },
                              },
                              u.default.createElement(
                                f.View,
                                {
                                  style: W.headerItem,
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: [
                                      W.headerItemText,
                                      this.state.isLiked && {
                                        color: h.colors.secondary,
                                      },
                                    ],
                                  },
                                  this.state.isLiked
                                    ? V.lang("已喜歡")
                                    : V.lang("給個喜歡")
                                )
                              )
                            )
                          )
                        ),
                        u.default.createElement(
                          f.ScrollView,
                          {
                            ref: function (ai) {
                              return (N.scrollViewRef = ai);
                            },
                            onContentSizeChange: function (ai, aj) {
                              return N.setState({
                                height: aj,
                              });
                            },
                          },
                          u.default.createElement(
                            f.View,
                            {
                              style: [
                                {
                                  backgroundColor: "white",
                                  padding: 15,
                                  marginTop: "android" === f.Platform.OS ? 135 : 125,
                                },
                                I.isDarkMode() && {
                                  backgroundColor: h.colors.backgroundDark,
                                },
                              ],
                            },
                            this.state.showAd &&
                              u.default.createElement(
                                f.View,
                                {
                                  style: {
                                    height: ad,
                                  },
                                },
                                u.default.createElement(y.WebView, {
                                  ref: function (ai) {
                                    return (N.webViewRef = ai);
                                  },
                                  style: {
                                    flex: 1,
                                    overflow: "hidden",
                                    backgroundColor: "transparent",
                                    opacity: 0.99,
                                  },
                                  containerStyle: [
                                    I.isDarkMode() && {
                                      backgroundColor: "black",
                                    },
                                  ],
                                  originWhitelist: ["*"],
                                  source: {
                                    html:
                                      '<meta name="viewport" content="width=device-width, initial-scale=1.0"><style>img{height:auto !important} p{color:' +
                                      ag +
                                      " !important} span{color:" +
                                      ag +
                                      " !important} body{background-color:" +
                                      ah +
                                      " !important}</style>" +
                                      ae.content,
                                  },
                                  onMessage: this.handleWebViewMessage,
                                  onLoadEnd: this.handleWebViewLoadEnd,
                                  javaScriptEnabled: true,
                                  injectedJavaScript:
                                    "setTimeout(() => { window.ReactNativeWebView.postMessage(document.body.scrollHeight); }, 100);",
                                })
                              ),
                            void 0 === ad &&
                              u.default.createElement(f.ActivityIndicator, {
                                size: "small",
                                style: {
                                  marginTop: 10,
                                  justifyContent: "center",
                                },
                                color: I.isDarkMode() ? h.colors.primary : h.colors.main,
                              })
                          ),
                          U.blog.related_blogs &&
                            U.blog.related_blogs.length > 0 &&
                            u.default.createElement(
                              f.View,
                              {
                                style: [
                                  {
                                    backgroundColor: "white",
                                    marginTop: 10,
                                    padding: 10,
                                  },
                                  I.isDarkMode() && {
                                    backgroundColor: h.colors.backgroundDark,
                                  },
                                ],
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    {
                                      fontSize: 14,
                                    },
                                    I.isDarkMode() && {
                                      color: h.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                V.lang("相關文章")
                              ),
                              u.default.createElement(
                                f.ScrollView,
                                {
                                  horizontal: true,
                                  showsHorizontalScrollIndicator: false,
                                  style: {
                                    paddingBottom: 10,
                                    paddingRight: 10,
                                  },
                                },
                                U.blog.related_blogs.map(function (ai, aj) {
                                  return u.default.createElement(L.default, {
                                    key: aj,
                                    isPushStack: true,
                                    Setting: X,
                                    data: ai,
                                    blog_type: af,
                                    containerStyle: [
                                      {
                                        width: 300,
                                        height: 250,
                                        marginRight: 10,
                                      },
                                      I.isDarkMode() && {
                                        backgroundColor: h.colors.backgroundDark,
                                      },
                                    ],
                                    titleStyle: I.isDarkMode() && {
                                      color: h.colors.textPrimaryDark,
                                    },
                                  });
                                })
                              ),
                              u.default.createElement(
                                T.View,
                                {
                                  useNativeDriver: true,
                                  animation: "slideInRight",
                                  iterationCount: "infinite",
                                  direction: "alternate",
                                  style: {
                                    position: "absolute",
                                    right: 10,
                                    top: "50%",
                                  },
                                },
                                u.default.createElement(x.default, {
                                  name: "angle-right",
                                  size: 25,
                                  color: h.colors.secondary,
                                })
                              )
                            ),
                          U.blog.related_comics &&
                            u.default.createElement(
                              f.View,
                              {
                                style: [
                                  {
                                    backgroundColor: "white",
                                    marginTop: 10,
                                    padding: 10,
                                  },
                                  I.isDarkMode() && {
                                    backgroundColor: h.colors.backgroundDark,
                                  },
                                ],
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    {
                                      fontSize: 14,
                                    },
                                    I.isDarkMode() && {
                                      color: h.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                V.lang("文章推薦漫畫")
                              ),
                              u.default.createElement(
                                f.ScrollView,
                                {
                                  horizontal: true,
                                  showsHorizontalScrollIndicator: false,
                                  style: {
                                    paddingBottom: 10,
                                  },
                                },
                                U.blog.related_comics &&
                                  U.blog.related_comics.map(function (ai, aj) {
                                    return u.default.createElement(D.default, {
                                      key: aj,
                                      item: ai,
                                      hideCategory: true,
                                    });
                                  })
                              ),
                              u.default.createElement(
                                T.View,
                                {
                                  useNativeDriver: true,
                                  animation: "slideInRight",
                                  iterationCount: "infinite",
                                  direction: "alternate",
                                  style: {
                                    position: "absolute",
                                    right: 10,
                                    top: "50%",
                                  },
                                },
                                u.default.createElement(x.default, {
                                  name: "angle-right",
                                  size: 25,
                                  color: h.colors.secondary,
                                })
                              )
                            ),
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                marginTop: 10,
                              },
                            },
                            u.default.createElement(C.default, {
                              isBlogView: true,
                              commentOnEnd: this.state.loadMore,
                              hideFooter: false,
                              mode: "blog",
                              bid: ae.id,
                              commentOpenModal: false,
                            }),
                            aa.isLoading &&
                              u.default.createElement(f.ActivityIndicator, {
                                size: "small",
                                style: {
                                  marginTop: 10,
                                  justifyContent: "center",
                                },
                                color: I.isDarkMode() ? h.colors.primary : h.colors.main,
                              }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: [
                                  {
                                    marginTop: 10,
                                    padding: 10,
                                    paddingHorizontal: 20,
                                    marginLeft: "auto",
                                    marginRight: "auto",
                                    backgroundColor: "white",
                                  },
                                  I.isDarkMode() && {
                                    backgroundColor: h.colors.backgroundDark,
                                    color: "white",
                                  },
                                ],
                                onPress: function () {
                                  N.setState(
                                    {
                                      loadMore: true,
                                    },
                                    function () {
                                      N.setState({
                                        loadMore: false,
                                      });
                                    }
                                  );
                                },
                              },
                              V.lang("點擊加載更多留言")
                            )
                          ),
                          this.state.showAd &&
                            u.default.createElement(
                              f.View,
                              null,
                              u.default.createElement(
                                f.View,
                                {
                                  style: {
                                    flexDirection: "row",
                                  },
                                },
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: {
                                      width: "50%",
                                    },
                                  },
                                  u.default.createElement(p.default, {
                                    width: 0.5 * b.default.window.width,
                                    height: ((0.5 * b.default.window.width) / 300) * 250,
                                    group: "app_blog_bottom_left_1",
                                  })
                                ),
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: {
                                      width: "50%",
                                    },
                                  },
                                  u.default.createElement(p.default, {
                                    width: 0.5 * b.default.window.width,
                                    height: ((0.5 * b.default.window.width) / 300) * 250,
                                    group: "app_blog_bottom_right_1",
                                  })
                                )
                              ),
                              u.default.createElement(p.default, {
                                width: b.default.window.width,
                                height: (b.default.window.width / 728) * 90,
                                group: "app_blog_bottom_center",
                              }),
                              u.default.createElement(
                                f.View,
                                {
                                  style: {
                                    flexDirection: "row",
                                  },
                                },
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: {
                                      width: "50%",
                                    },
                                  },
                                  u.default.createElement(p.default, {
                                    width: 0.5 * b.default.window.width,
                                    height: ((0.5 * b.default.window.width) / 300) * 250,
                                    group: "app_blog_bottom_left_2",
                                  })
                                ),
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: {
                                      width: "50%",
                                    },
                                  },
                                  u.default.createElement(p.default, {
                                    width: 0.5 * b.default.window.width,
                                    height: ((0.5 * b.default.window.width) / 300) * 250,
                                    group: "app_blog_bottom_right_2",
                                  })
                                )
                              )
                            ),
                          this.state.showAd &&
                            u.default.createElement(
                              f.View,
                              {
                                style: {
                                  marginTop: 10,
                                },
                              },
                              u.default.createElement(p.default, {
                                width: b.default.window.width,
                                height: (b.default.window.width / 300) * 250,
                                group: "app_blog_bottom",
                              })
                            )
                        )
                      ),
                  u.default.createElement(p.default, {
                    width: b.default.window.width,
                    height: (b.default.window.width / 728) * 90,
                    group: "app_blog_fixed_bottom",
                    isCanClose: true,
                  })
                )
              );
            },
          },
        ]),
        J
      );
    })(u.Component),
    F = k.connect(
      function (j) {
        var q = j.Forum;
        return {
          Setting: j.Setting,
          Blogs: j.Blogs,
          Favorite: j.Favorite,
          Forum: q,
        };
      },
      {
        blog: E.blog,
        like: M.like,
      }
    )(A);
  e.default = F;
  var W = f.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: h.colors.main,
      paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
    },
    header: {
      borderWidth: 0.5,
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-around",
      borderColor: "#ececec",
    },
    headerItem: {
      borderColor: "#ececec",
      borderWidth: 0.5,
      padding: 7,
      flexGrow: 1,
      textAlign: "center",
      justifyContent: "center",
    },
    headerItemText: {
      textAlign: "center",
      color: "#7F7F7F",
    },
    introRowTags: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    introRowTag: {
      color: "#7F7F7F",
      marginTop: 10,
      marginRight: 7,
      padding: 5,
      paddingHorizontal: 10,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 13,
    },
    active: {
      backgroundColor: h.colors.secondary,
      color: "white",
    },
  });
}
