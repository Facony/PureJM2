/*!
 * module 2145
 * deps: []
 */
export default function __module_2145__(g, r, i, a, m, e, d) {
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
    s = D(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    w = t(r(d[9])),
    p = t(r(d[10])),
    b = r(d[11]),
    y = r(d[12]),
    k = r(d[13]),
    v = r(d[14]),
    E = t(r(d[15])),
    _ = r(d[16]),
    S = D(r(d[17])),
    V = t(r(d[18])),
    C = D(r(d[19])),
    x = r(d[20]),
    B = t(r(d[21])),
    T = t(r(d[22])),
    M = t(r(d[23]));
  function R(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      F = new WeakMap();
    return (R = function (G) {
      return G ? F : q;
    })(j);
  }
  function D(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var F = R(q);
    if (F && F.has(j)) return F.get(j);
    var G = {},
      I = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var J in j)
      if ("default" !== J && Object.prototype.hasOwnProperty.call(j, J)) {
        var K = I ? Object.getOwnPropertyDescriptor(j, J) : null;
        K && (K.get || K.set) ? Object.defineProperty(G, J, K) : (G[J] = j[J]);
      }
    return (G.default = j), F && F.set(j, G), G;
  }
  function O() {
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
      l.default(I, j);
      var q,
        F,
        G =
          ((q = I),
          (F = O()),
          function () {
            var J,
              K = u.default(q);
            if (F) {
              var L = u.default(this).constructor;
              J = Reflect.construct(K, arguments, L);
            } else J = K.apply(this, arguments);
            return c.default(this, J);
          });
      function I(J) {
        var K;
        return (
          o.default(this, I),
          ((K = G.call(this, J)).state = {
            webheight: 300,
            contentLoading: true,
            height: 0,
            isLiked: false,
            reload: false,
            webViewHeight: 0,
          }),
          (K.scroll = new f.Animated.Value(0)),
          (K.scrollViewRef = new s.default.createRef({})),
          (K.handleBackButtonClick = function () {
            K.setState({
              showAd: false,
            });
          }),
          (K.initData = function () {
            var L = K.props,
              N = (L.blog, L.game),
              Q = L.route.params.gid;
            N(v.API_GAME_INFO + "/" + Q, true);
          }),
          (K.onWebViewMessage = function (L) {
            K.setState({
              webViewHeight: Number(L.nativeEvent.data),
            });
          }),
          (K.injectJS = function () {
            return "\n\n            setTimeout(function () {\n                window.ReactNativeWebView.postMessage(document.getElementById('blog_content').offsetHeight);\n            }, 500);\n            ";
          }),
          (K.state = {
            showAd: true,
          }),
          K
        );
      }
      return (
        n.default(I, [
          {
            key: "componentDidUpdate",
            value: function (J) {},
          },
          {
            key: "componentDidMount",
            value: function () {
              var J = this,
                K = this.props.navigation;
              this.initData(),
                (this._unsubscribe = K.addListener("focus", function () {
                  J.setState(
                    {
                      reload: true,
                    },
                    function () {
                      setTimeout(function () {
                        J.setState({
                          reload: false,
                          showAd: true,
                        });
                      }, 100);
                    }
                  );
                })),
                K.addListener("blur", function () {
                  J.setState({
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
              var J,
                K = this,
                L = f.Dimensions.get("window"),
                N = L.width,
                Q = (L.height, this.props),
                U = Q.Blogs,
                W = Q.Setting,
                X = Q.route,
                Y = (Q.like, Q.Forum, U.game),
                Z = X.params.gid,
                aa = null == (J = U.game) ? void 0 : J.info,
                ab = null == Y ? void 0 : Y.related_games,
                ac =
                  (X.params.blog_type,
                  this.scroll.interpolate({
                    inputRange: [0, 100],
                    outputRange: [45, -30],
                    extrapolate: "clamp",
                  }),
                  "1" === g.darkMode ? h.colors.textPrimaryDark : "black"),
                ad = "1" === g.darkMode ? h.colors.backgroundDark : "white";
              return s.default.createElement(
                f.SafeAreaView,
                {
                  style: H.AndroidSafeArea,
                },
                s.default.createElement(
                  f.View,
                  {
                    style: [
                      {
                        flex: 1,
                        backgroundColor: h.colors.primary,
                      },
                      "1" === g.darkMode
                        ? {
                            backgroundColor: h.colors.primaryDark,
                          }
                        : {},
                    ],
                  },
                  this.state.reload || U.isGameLoading || !aa
                    ? s.default.createElement(E.default, null)
                    : s.default.createElement(
                        s.default.Fragment,
                        null,
                        s.default.createElement(w.default, {
                          handleBackButtonClick: this.handleBackButtonClick,
                          headerStyle: {
                            marginBottom: 10,
                          },
                          title: null == aa ? void 0 : aa.title,
                          rightButtonIcon: "ellipsis-h",
                          rightButtonIconStyle: {
                            color: "white",
                          },
                          rightButtonFunction: function () {
                            return B.default.open({
                              title: aa.title,
                              url: "https://" + W.info.main_web_host + "/game/" + Z,
                            });
                          },
                        }),
                        s.default.createElement(
                          f.View,
                          {
                            style: [
                              {
                                top: 55,
                                position: "absolute",
                                zIndex: 1,
                                width: N,
                                backgroundColor: "white",
                              },
                              "1" === g.darkMode
                                ? {
                                    backgroundColor: h.colors.backgroundDark,
                                  }
                                : {},
                            ],
                          },
                          s.default.createElement(
                            f.View,
                            {
                              style: {
                                padding: 10,
                              },
                            },
                            s.default.createElement(
                              f.Text,
                              {
                                numberOfLines: 2,
                                style: [
                                  {
                                    fontSize: 15,
                                  },
                                  "1" === g.darkMode
                                    ? {
                                        color: h.colors.textPrimaryDark,
                                      }
                                    : {},
                                ],
                              },
                              null == aa ? void 0 : aa.title
                            ),
                            s.default.createElement(
                              f.ScrollView,
                              {
                                showsHorizontalScrollIndicator: false,
                                horizontal: true,
                              },
                              aa.categories.name &&
                                s.default.createElement(
                                  f.TouchableOpacity,
                                  {
                                    disabled: true,
                                  },
                                  s.default.createElement(
                                    f.View,
                                    {
                                      style: z.introRowTags,
                                    },
                                    s.default.createElement(
                                      f.Text,
                                      {
                                        style: [z.introRowTag, z.active],
                                      },
                                      aa.categories.name
                                    )
                                  )
                                ),
                              "" !== (null == aa ? void 0 : aa.tags) &&
                                (null == aa
                                  ? void 0
                                  : aa.tags.split(",").map(function (ae, af) {
                                      return s.default.createElement(
                                        f.TouchableOpacity,
                                        {
                                          disabled: true,
                                          key: af,
                                        },
                                        s.default.createElement(
                                          f.View,
                                          {
                                            style: z.introRowTags,
                                          },
                                          s.default.createElement(
                                            f.Text,
                                            {
                                              style: [
                                                z.introRowTag,
                                                {
                                                  fontWeight: "bold",
                                                },
                                              ],
                                            },
                                            ae
                                          )
                                        )
                                      );
                                    }))
                            )
                          )
                        ),
                        s.default.createElement(
                          f.ScrollView,
                          {
                            ref: function (ae) {
                              return (K.scrollViewRef = ae);
                            },
                            onContentSizeChange: function (ae, af) {
                              return K.setState({
                                height: af,
                              });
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
                          },
                          s.default.createElement(
                            f.View,
                            {
                              style: [
                                {
                                  backgroundColor: "white",
                                  padding: 15,
                                  marginTop:
                                    "android" === f.Platform.OS
                                      ? "" !== (null == aa ? void 0 : aa.tags)
                                        ? 85
                                        : 50
                                      : "" !== (null == aa ? void 0 : aa.tags)
                                      ? 75
                                      : 40,
                                },
                                "1" === g.darkMode
                                  ? {
                                      backgroundColor: h.colors.backgroundDark,
                                    }
                                  : {},
                              ],
                            },
                            s.default.createElement(M.default, {
                              source: {
                                uri: aa.photo,
                              },
                              style: {
                                width: T.default.window.width - 30,
                                height: 200,
                              },
                              resizeMode: "contain",
                            }),
                            this.state.showAd &&
                              s.default.createElement(
                                f.View,
                                {
                                  style: {
                                    height: this.state.webViewHeight,
                                  },
                                },
                                s.default.createElement(b.WebView, {
                                  style: {
                                    flex: 1,
                                    overflow: "hidden",
                                    backgroundColor: "transparent",
                                    opacity: 0.99,
                                  },
                                  containerStyle: [
                                    1 === g.darkMode
                                      ? {
                                          backgroundColor: "black",
                                        }
                                      : {},
                                  ],
                                  originWhitelist: ["*"],
                                  source: {
                                    html:
                                      '<meta name="viewport" content="width=device-width, initial-scale=1.0"><style>img{height:auto !important} p{color:' +
                                      ac +
                                      " !important} div{color:" +
                                      ac +
                                      " !important} body{background-color:" +
                                      ad +
                                      " !important} a{color:" +
                                      h.colors.secondary +
                                      " !important}</style><div>" +
                                      aa.description +
                                      "</div>",
                                  },
                                  injectedJavaScript:
                                    "window.ReactNativeWebView.postMessage(document.documentElement.scrollHeight)",
                                  onMessage: this.onWebViewMessage,
                                })
                              ),
                            void 0 !== this.state.webViewHeight &&
                              (null == aa
                                ? void 0
                                : aa.download_link.split(",").map(function (ae, af) {
                                    return s.default.createElement(
                                      f.View,
                                      {
                                        style: {
                                          marginTop: 20,
                                        },
                                      },
                                      s.default.createElement(f.Button, {
                                        color: h.colors.secondary,
                                        style: {
                                          width: 100,
                                        },
                                        onPress: function () {
                                          return f.Linking.openURL(ae);
                                        },
                                        title: _.lang(
                                          null == aa
                                            ? void 0
                                            : aa.download_title.split(",")[af]
                                        ),
                                      })
                                    );
                                  })),
                            void 0 === this.state.webViewHeight &&
                              s.default.createElement(f.ActivityIndicator, {
                                size: "small",
                                style: {
                                  marginTop: 10,
                                  justifyContent: "center",
                                },
                                color:
                                  "1" === g.darkMode ? h.colors.primary : h.colors.main,
                              })
                          ),
                          ab &&
                            ab.length > 0 &&
                            s.default.createElement(
                              f.View,
                              {
                                style: [
                                  {
                                    backgroundColor: "white",
                                    margin: 10,
                                    padding: 10,
                                  },
                                  "1" === g.darkMode
                                    ? {
                                        backgroundColor: h.colors.backgroundDark,
                                      }
                                    : {},
                                ],
                              },
                              s.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    {
                                      fontSize: 14,
                                      marginHorizontal: 10,
                                      marginBottom: 10,
                                    },
                                    "1" === g.darkMode
                                      ? {
                                          color: h.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                _.lang("相關遊戲")
                              ),
                              s.default.createElement(
                                f.ScrollView,
                                {
                                  horizontal: true,
                                  showsHorizontalScrollIndicator: false,
                                },
                                ab.map(function (ae, af) {
                                  return s.default.createElement(
                                    f.TouchableOpacity,
                                    {
                                      onPress: function () {
                                        C.push("GameView", {
                                          gid: ae.GID,
                                        });
                                      },
                                      style: {
                                        width: 0.7 * T.default.window.width,
                                        paddingHorizontal: 10,
                                      },
                                    },
                                    s.default.createElement(M.default, {
                                      source: {
                                        uri: ae.photo,
                                      },
                                      style: {
                                        width: "100%",
                                        height: 120,
                                        borderRadius: 8,
                                      },
                                      resizeMode: "stretch",
                                    }),
                                    s.default.createElement(
                                      f.View,
                                      {
                                        style: {
                                          paddingTop: 5,
                                          width: "100%",
                                        },
                                      },
                                      s.default.createElement(
                                        f.Text,
                                        {
                                          style: [
                                            "1" === g.darkMode
                                              ? {
                                                  color: "white",
                                                }
                                              : {},
                                          ],
                                          numberOfLines: 1,
                                        },
                                        ae.title
                                      ),
                                      s.default.createElement(
                                        f.View,
                                        {
                                          style: {
                                            flexDirection: "row",
                                            width: "100%",
                                          },
                                        },
                                        s.default.createElement(
                                          f.Text,
                                          {
                                            style: {
                                              paddingTop: 2,
                                              color: h.colors.secondary,
                                              flex: 1,
                                            },
                                            numberOfLines: 1,
                                          },
                                          ae.tags
                                        )
                                      )
                                    )
                                  );
                                })
                              ),
                              s.default.createElement(
                                S.View,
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
                                s.default.createElement(V.default, {
                                  name: "angle-right",
                                  size: 25,
                                  color: h.colors.secondary,
                                })
                              )
                            ),
                          this.state.showAd &&
                            s.default.createElement(
                              f.View,
                              {
                                style: {
                                  flexDirection: "row",
                                },
                              },
                              s.default.createElement(
                                f.View,
                                {
                                  style: {
                                    width: "50%",
                                  },
                                },
                                s.default.createElement(p.default, {
                                  width: 0.5 * T.default.window.width,
                                  height: ((0.5 * T.default.window.width) / 300) * 250,
                                  group: "app_blog_bottom_left_1",
                                }),
                                s.default.createElement(p.default, {
                                  width: 0.5 * T.default.window.width,
                                  height: ((0.5 * T.default.window.width) / 300) * 250,
                                  group: "app_blog_bottom_left_2",
                                })
                              ),
                              s.default.createElement(
                                f.View,
                                {
                                  style: {
                                    width: "50%",
                                  },
                                },
                                s.default.createElement(p.default, {
                                  width: 0.5 * T.default.window.width,
                                  height: ((0.5 * T.default.window.width) / 300) * 250,
                                  group: "app_blog_bottom_right_1",
                                }),
                                s.default.createElement(p.default, {
                                  width: 0.5 * T.default.window.width,
                                  height: ((0.5 * T.default.window.width) / 300) * 250,
                                  group: "app_blog_bottom_right_2",
                                })
                              )
                            ),
                          this.state.showAd &&
                            s.default.createElement(
                              f.View,
                              {
                                style: {
                                  marginTop: 10,
                                },
                              },
                              s.default.createElement(p.default, {
                                width: T.default.window.width,
                                height: (T.default.window.width / 300) * 250,
                                group: "app_blog_bottom",
                              })
                            )
                        )
                      ),
                  s.default.createElement(p.default, {
                    width: T.default.window.width,
                    height: (T.default.window.width / 728) * 90,
                    group: "app_blog_fixed_bottom",
                    isCanClose: true,
                  })
                )
              );
            },
          },
        ]),
        I
      );
    })(s.Component),
    P = y.connect(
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
        blog: k.blog,
        like: x.like,
        game: k.game,
      }
    )(A);
  e.default = P;
  var z = f.StyleSheet.create({
      header: {
        borderWidth: 0.5,
        borderColor: "gray",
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
    }),
    H = f.StyleSheet.create({
      AndroidSafeArea: {
        flex: 1,
        backgroundColor: h.colors.main,
        paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
      },
    });
}
