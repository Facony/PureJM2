/*!
 * module 2139
 * deps: []
 */
export default function __module_2139__(g, r, i, a, m, e, d) {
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
    s = t(r(d[6])),
    f = M(r(d[7])),
    w = r(d[8]),
    h = r(d[9]),
    p = t(r(d[10])),
    y = t(r(d[11])),
    k = M(r(d[12])),
    v = r(d[13]),
    E = r(d[14]),
    b = t(r(d[15])),
    _ = t(r(d[16])),
    x = t(r(d[17])),
    D = r(d[18]),
    T = t(r(d[19])),
    V = t(r(d[20])),
    S = r(d[21]),
    R = r(d[22]),
    C = t(r(d[23])),
    B = r(d[24]);
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      G = new WeakMap();
    return (P = function (H) {
      return H ? G : q;
    })(j);
  }
  function M(j, q) {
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
        var L = J ? Object.getOwnPropertyDescriptor(j, K) : null;
        L && (L.get || L.set) ? Object.defineProperty(H, K, L) : (H[K] = j[K]);
      }
    return (H.default = j), G && G.set(j, H), H;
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
  var F = r(d[25]),
    A = (function (j) {
      c.default(J, j);
      var q,
        G,
        H =
          ((q = J),
          (G = O()),
          function () {
            var K,
              L = s.default(q);
            if (G) {
              var N = s.default(this).constructor;
              K = Reflect.construct(L, arguments, N);
            } else K = L.apply(this, arguments);
            return u.default(this, K);
          });
      function J() {
        var K;
        n.default(this, J);
        for (var L = arguments.length, N = new Array(L), Q = 0; Q < L; Q++)
          N[Q] = arguments[Q];
        return (
          ((K = H.call.apply(H, [this].concat(N))).state = {
            showStatusBar: true,
            showBanner: true,
            showAd: true,
          }),
          (K.handleBackButtonClick = function () {
            K.setState({
              showAd: false,
            });
          }),
          (K.onPressHDBtn = function (U) {
            h.Linking.openURL(U),
              h.AsyncStorage.getItem("movie_url_check")
                .then(function (W) {
                  var X, Y, Z, aa;
                  return o.default.async(
                    function (ab) {
                      for (;;)
                        switch ((ab.prev = ab.next)) {
                          case 0:
                            if (
                              ((X = Date.now()), W && !(X - parseInt(W, 10) >= 3600000))
                            ) {
                              ab.next = 18;
                              break;
                            }
                            return (
                              (Y = Date.now().toString()),
                              (ab.prev = 3),
                              (ab.next = 6),
                              o.default.awrap(
                                h.AsyncStorage.setItem("movie_url_check", Y)
                              )
                            );
                          case 6:
                            ab.next = 11;
                            break;
                          case 8:
                            (ab.prev = 8),
                              (ab.t0 = ab.catch(3)),
                              console.error("無法記錄時間戳：", ab.t0);
                          case 11:
                            return (ab.next = 13), o.default.awrap(fetch(U));
                          case 13:
                            (Z = ab.sent),
                              (aa = JSON.stringify(Z)),
                              200 !== Z.status &&
                                C.default.fetchPost(k.API_ERROR_LOG, {
                                  message: aa + ",\x20" + encodeURIComponent(U),
                                  user_agent: g.ua,
                                }),
                              (ab.next = 18);
                            break;
                          case 18:
                          case "end":
                            return ab.stop();
                        }
                    },
                    null,
                    null,
                    [[3, 8]],
                    Promise
                  );
                })
                .catch(function (W) {
                  console.error("發生錯誤：", W);
                });
          }),
          K
        );
      }
      return (
        l.default(J, [
          {
            key: "componentDidMount",
            value: function () {
              var K = this,
                L = this.props,
                N = L.video,
                Q = L.route,
                U = L.navigation;
              N(
                k.API_VIDEO_INFO,
                {
                  id: Q.params.id,
                  video_type: Q.params.video_type,
                },
                true
              ),
                (this._unsubscribe = U.addListener("focus", function () {
                  K.setState(
                    {
                      showStatusBar: !K.state.showStatusBar,
                      showBanner: false,
                    },
                    function () {
                      setTimeout(function () {
                        K.setState({
                          showStatusBar: !K.state.showStatusBar,
                          showBanner: true,
                        });
                      }, 100);
                    }
                  );
                })),
                h.BackHandler.addEventListener(
                  "hardwareBackPress",
                  this.handleBackButtonClick
                );
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe(),
                h.BackHandler.removeEventListener(
                  "hardwareBackPress",
                  this.handleBackButtonClick
                );
            },
          },
          {
            key: "componentDidUpdate",
            value: function (K) {
              if (K.route.params.id !== this.props.route.params.id) {
                var L = this.props,
                  N = L.video,
                  Q = L.route;
                N(
                  k.API_VIDEO_INFO,
                  {
                    id: Q.params.id,
                    video_type: Q.params.video_type,
                  },
                  true
                );
              }
            },
          },
          {
            key: "render",
            value: function () {
              var K,
                L,
                N,
                Q,
                U = this,
                W = this.props,
                X = W.Videos,
                Y = W.Setting,
                Z = this.state.showStatusBar,
                aa = this.props.route.params,
                ab = aa.id,
                ac = aa.video_type,
                ad = h.Dimensions.get("window").width,
                ae = null == (K = X.video) ? void 0 : K.video,
                af = null == ae ? void 0 : ae.channel,
                ag = null == (L = X.video) ? void 0 : L.related_videos,
                ah = null == (N = X.video) ? void 0 : N.videoSeries,
                ai = null == (Q = X.video) ? void 0 : Q.originalManga,
                aj = new Date(),
                ak = new Date(aj.toUTCString()),
                al = Math.floor(ak.getTime() / 1000),
                am =
                  "https://" +
                  g.api_host +
                  "/video_template?id=" +
                  ab +
                  "&video_type=" +
                  ac;
              return f.default.createElement(
                h.SafeAreaView,
                {
                  style: z.AndroidSafeArea,
                },
                X.isVideoLoading || !ae
                  ? f.default.createElement(b.default, null)
                  : f.default.createElement(
                      h.View,
                      {
                        style: [z.container],
                      },
                      Z &&
                        f.default.createElement(h.StatusBar, {
                          backgroundColor: "rgba(50, 50, 50,1)",
                          translucent: true,
                          barStyle: "light-content",
                          hidden: false,
                        }),
                      f.default.createElement(y.default, {
                        handleBackButtonClick: this.handleBackButtonClick,
                        title: ae.title,
                      }),
                      f.default.createElement(
                        h.ScrollView,
                        {
                          style: [
                            {
                              paddingTop: 0,
                              backgroundColor: D.colors.primary,
                            },
                            B.isDarkMode() && {
                              backgroundColor: D.colors.primaryDark,
                            },
                          ],
                        },
                        this.state.showAd &&
                          f.default.createElement(w.WebView, {
                            source: {
                              uri: am,
                              headers: {
                                Tokenparam: al + "," + S.version,
                                Token: F(String(al) + k.token),
                                "User-Agent": g.ua,
                              },
                            },
                            style: {
                              height: 300,
                              width: ad,
                              resizeMode: "contain",
                              flex: 1,
                              overflow: "hidden",
                              backgroundColor: "transparent",
                              opacity: 0.99,
                            },
                            scalesPageToFit: false,
                            scrollEnable: false,
                            ref: function (an) {
                              return (U.webViewRef = an);
                            },
                            javaScriptEnabled: true,
                            domStorageEnabled: true,
                            allowsFullscreenVideo: true,
                            showsHorizontalScrollIndicator: false,
                          }),
                        !("movie" !== ac && "13" === af) &&
                          f.default.createElement(
                            h.TouchableOpacity,
                            {
                              onPress: function () {
                                return U.onPressHDBtn(ae.full_url);
                              },
                            },
                            f.default.createElement(
                              h.View,
                              {
                                style: z.fullUrlView,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: {
                                    color: "white",
                                    textAlign: "center",
                                  },
                                },
                                R.lang("立即觀看 高畫質影片")
                              )
                            )
                          ),
                        f.default.createElement(
                          h.View,
                          {
                            style: z.introRowContainer,
                          },
                          f.default.createElement(
                            h.View,
                            {
                              style: z.introFlexRow,
                            },
                            f.default.createElement(
                              h.Text,
                              {
                                style: [
                                  {
                                    color: "#7F7F7F",
                                    fontSize: 14,
                                  },
                                  B.isDarkMode() && {
                                    color: D.colors.textPrimaryDark,
                                  },
                                ],
                              },
                              ae.date ? ae.date + " · " : "",
                              R.lang("觀看次數:") + (ae.view || 0)
                            )
                          ),
                          "" !== ae.factory &&
                            ae.factory &&
                            f.default.createElement(
                              h.View,
                              {
                                style: z.introFlexRow,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: [
                                    z.introRowTitle,
                                    B.isDarkMode() && {
                                      color: D.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                R.lang("廠商 :")
                              ),
                              "" !== ae.factory &&
                                ("無資料" !== ae.factory
                                  ? f.default.createElement(
                                      h.TouchableOpacity,
                                      {
                                        onPress: function () {
                                          return U.props.navigation.navigate(
                                            "VideoList",
                                            {
                                              search_query: ae.factory,
                                              video_type: ac,
                                            }
                                          );
                                        },
                                      },
                                      f.default.createElement(
                                        h.Text,
                                        {
                                          style: [
                                            z.introRowTag,
                                            B.isDarkMode() && {
                                              backgroundColor: D.colors.backgroundDark,
                                            },
                                          ],
                                        },
                                        ae.factory
                                      )
                                    )
                                  : f.default.createElement(
                                      h.Text,
                                      {
                                        style: [
                                          z.introRowTagNoBorder,
                                          B.isDarkMode() && {
                                            backgroundColor: D.colors.backgroundDark,
                                          },
                                        ],
                                      },
                                      ae.factory
                                    ))
                            ),
                          Boolean(ae.girls) &&
                            ae.girls.length > 0 &&
                            f.default.createElement(
                              h.View,
                              {
                                style: z.introFlexRow,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: [
                                    z.introRowTitle,
                                    B.isDarkMode() && {
                                      color: D.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                R.lang("女優 :")
                              ),
                              ae.girls.map(function (an, ao) {
                                return "無資料" !== an
                                  ? f.default.createElement(
                                      h.TouchableOpacity,
                                      {
                                        key: ao,
                                        onPress: function () {
                                          return U.props.navigation.navigate(
                                            "VideoList",
                                            {
                                              search_query: an,
                                              video_type: ac,
                                            }
                                          );
                                        },
                                      },
                                      f.default.createElement(
                                        h.Text,
                                        {
                                          style: [
                                            z.introRowTag,
                                            B.isDarkMode() && {
                                              backgroundColor: D.colors.backgroundDark,
                                            },
                                          ],
                                        },
                                        an
                                      )
                                    )
                                  : f.default.createElement(
                                      h.Text,
                                      {
                                        key: ao,
                                        style: [
                                          z.introRowTagNoBorder,
                                          B.isDarkMode() && {
                                            backgroundColor: D.colors.backgroundDark,
                                          },
                                        ],
                                      },
                                      an
                                    );
                              })
                            ),
                          Boolean(ae.works) &&
                            ae.works.length > 0 &&
                            ae.works.some(function (an) {
                              return "" !== an.trim();
                            }) &&
                            f.default.createElement(
                              h.View,
                              {
                                style: z.introFlexRow,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: [
                                    z.introRowTitle,
                                    B.isDarkMode() && {
                                      color: D.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                R.lang("作品 :")
                              ),
                              ae.works.map(function (an, ao) {
                                return an
                                  ? f.default.createElement(
                                      h.TouchableOpacity,
                                      {
                                        key: ao,
                                        onPress: function () {
                                          return U.props.navigation.navigate(
                                            "VideoList",
                                            {
                                              search_query: an,
                                              video_type: ac,
                                            }
                                          );
                                        },
                                      },
                                      f.default.createElement(
                                        h.Text,
                                        {
                                          style: [
                                            z.introRowTag,
                                            B.isDarkMode() && {
                                              backgroundColor: D.colors.backgroundDark,
                                            },
                                          ],
                                        },
                                        an
                                      )
                                    )
                                  : null;
                              })
                            ),
                          Boolean(ae.characters) &&
                            ae.characters.length > 0 &&
                            ae.characters.some(function (an) {
                              return "" !== an.trim();
                            }) &&
                            f.default.createElement(
                              h.View,
                              {
                                style: z.introFlexRow,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: [
                                    z.introRowTitle,
                                    B.isDarkMode() && {
                                      color: D.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                R.lang("角色 :")
                              ),
                              ae.characters.map(function (an, ao) {
                                return an
                                  ? f.default.createElement(
                                      h.TouchableOpacity,
                                      {
                                        key: ao,
                                        onPress: function () {
                                          return U.props.navigation.navigate(
                                            "VideoList",
                                            {
                                              search_query: an,
                                              video_type: ac,
                                            }
                                          );
                                        },
                                      },
                                      f.default.createElement(
                                        h.Text,
                                        {
                                          style: [
                                            z.introRowTag,
                                            B.isDarkMode() && {
                                              backgroundColor: D.colors.backgroundDark,
                                            },
                                          ],
                                        },
                                        an
                                      )
                                    )
                                  : null;
                              })
                            ),
                          ae.description && ae.description.length > 0
                            ? f.default.createElement(
                                h.View,
                                {
                                  style: z.introFlexRow,
                                },
                                f.default.createElement(
                                  h.Text,
                                  {
                                    style: [
                                      z.introRowTitle,
                                      B.isDarkMode() && {
                                        color: D.colors.textPrimaryDark,
                                      },
                                    ],
                                  },
                                  R.lang("描述 :")
                                ),
                                f.default.createElement(
                                  h.Text,
                                  {
                                    style: z.introRowTagNoBorder,
                                  },
                                  ae.description
                                )
                              )
                            : null,
                          ae.tags &&
                            ae.tags.length > 0 &&
                            f.default.createElement(
                              h.View,
                              {
                                style: z.introFlexRow,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: [
                                    z.introRowTitle,
                                    B.isDarkMode() && {
                                      color: D.colors.textPrimaryDark,
                                    },
                                  ],
                                },
                                R.lang("標籤 :")
                              ),
                              f.default.createElement(
                                function (an) {
                                  return an.tags.map(function (ao, ap) {
                                    return f.default.createElement(
                                      h.TouchableOpacity,
                                      {
                                        style: {
                                          marginBottom: 5,
                                        },
                                        key: ap,
                                        onPress: function () {
                                          return U.props.navigation.navigate(
                                            "VideoList",
                                            {
                                              search_query: ao,
                                              video_type: ac,
                                            }
                                          );
                                        },
                                      },
                                      f.default.createElement(
                                        h.Text,
                                        {
                                          style: [
                                            z.introRowTag,
                                            B.isDarkMode() && {
                                              color: D.colors.textPrimaryDark,
                                              backgroundColor: D.colors.backgroundDark,
                                            },
                                          ],
                                        },
                                        "#" + ao
                                      )
                                    );
                                  });
                                },
                                {
                                  tags: ae.tags,
                                }
                              )
                            )
                        ),
                        (null == ah ? void 0 : ah.length) > 0 &&
                          f.default.createElement(
                            h.View,
                            {
                              style: z.introRowContainer,
                            },
                            f.default.createElement(
                              h.View,
                              {
                                style: {
                                  borderColor: D.colors.tertiary,
                                  borderWidth: 1,
                                  borderRadius: 5,
                                },
                              },
                              f.default.createElement(
                                h.View,
                                {
                                  style: {
                                    backgroundColor: D.colors.tertiary,
                                    padding: 10,
                                  },
                                },
                                f.default.createElement(
                                  h.Text,
                                  {
                                    style: [
                                      {
                                        color: "white",
                                        fontSize: 15,
                                      },
                                      B.isDarkMode() && {
                                        color: D.colors.textPrimaryDark,
                                      },
                                    ],
                                  },
                                  R.lang("系列影片")
                                ),
                                f.default.createElement(
                                  h.View,
                                  null,
                                  f.default.createElement(
                                    h.Text,
                                    {
                                      style: {
                                        color: "white",
                                        fontSize: 12,
                                        marginTop: 5,
                                      },
                                    },
                                    ah.length + R.lang("部影片")
                                  )
                                )
                              ),
                              f.default.createElement(h.View, null),
                              f.default.createElement(
                                h.ScrollView,
                                {
                                  style: {
                                    height: V.default.window.height / 5,
                                  },
                                  nestedScrollEnabled: true,
                                },
                                ah.map(function (an, ao) {
                                  var ap =
                                    Y.info.img_host + an.photo + g.ad_cache_version;
                                  return f.default.createElement(
                                    h.TouchableOpacity,
                                    {
                                      key: ao,
                                      style: {
                                        flexDirection: "row",
                                        padding: 10,
                                        alignItems: "center",
                                      },
                                      onPress: function () {
                                        return U.props.navigation.navigate("VideoView", {
                                          id: an.vid,
                                          video_type: "video",
                                        });
                                      },
                                    },
                                    f.default.createElement(p.default, {
                                      source: {
                                        uri: ap,
                                      },
                                      style: {
                                        width: V.default.window.width / 2.5,
                                        height: ((V.default.window.width / 2.5) * 9) / 16,
                                      },
                                    }),
                                    f.default.createElement(
                                      h.Text,
                                      {
                                        style: [
                                          {
                                            marginLeft: 10,
                                            color: D.colors.secondary,
                                          },
                                        ],
                                      },
                                      an.title
                                    )
                                  );
                                })
                              )
                            )
                          ),
                        (null == ai ? void 0 : ai.length) > 0 &&
                          f.default.createElement(
                            h.View,
                            {
                              style: [
                                z.moreContainer,
                                B.isDarkMode() && {
                                  backgroundColor: D.colors.backgroundDark,
                                },
                              ],
                            },
                            f.default.createElement(
                              h.Text,
                              {
                                style: [
                                  z.moreText,
                                  B.isDarkMode() && {
                                    color: D.colors.textPrimaryDark,
                                  },
                                ],
                              },
                              R.lang("原作漫畫")
                            ),
                            f.default.createElement(
                              h.ScrollView,
                              {
                                horizontal: true,
                                showsHorizontalScrollIndicator: false,
                              },
                              ag.map(function (an, ao) {
                                return f.default.createElement(x.default, {
                                  item: an,
                                  key: ao,
                                });
                              })
                            )
                          ),
                        (null == ag ? void 0 : ag.length) > 0 &&
                          f.default.createElement(
                            h.View,
                            {
                              style: [
                                z.moreContainer,
                                B.isDarkMode() && {
                                  backgroundColor: D.colors.backgroundDark,
                                },
                              ],
                            },
                            f.default.createElement(
                              h.Text,
                              {
                                style: [
                                  z.moreText,
                                  B.isDarkMode() && {
                                    color: D.colors.textPrimaryDark,
                                  },
                                ],
                              },
                              R.lang("相關影片")
                            ),
                            f.default.createElement(
                              h.ScrollView,
                              {
                                horizontal: true,
                                showsHorizontalScrollIndicator: false,
                              },
                              ag.map(function (an, ao) {
                                return f.default.createElement(_.default, {
                                  video_type: ac,
                                  key: ao,
                                  Setting: Y,
                                  data: an,
                                  containerStyle: {
                                    width: ad / 3.1,
                                    marginHorizontal: 5,
                                  },
                                  hiddenTags: true,
                                  imageStyle: {
                                    height: 100,
                                  },
                                  titleStyle: [
                                    {
                                      fontSize: 13,
                                    },
                                    B.isDarkMode() && {
                                      color: D.colors.textPrimaryDark,
                                    },
                                  ],
                                });
                              })
                            )
                          ),
                        this.state.showAd &&
                          f.default.createElement(
                            h.View,
                            null,
                            f.default.createElement(
                              h.View,
                              {
                                style: {
                                  flexDirection: "row",
                                },
                              },
                              f.default.createElement(
                                h.View,
                                {
                                  style: {
                                    width: "50%",
                                  },
                                },
                                f.default.createElement(T.default, {
                                  width: 0.5 * V.default.window.width,
                                  height: ((0.5 * V.default.window.width) / 300) * 250,
                                  group: "app_movie_bottom_left_1",
                                })
                              ),
                              f.default.createElement(
                                h.View,
                                {
                                  style: {
                                    width: "50%",
                                  },
                                },
                                f.default.createElement(T.default, {
                                  width: 0.5 * V.default.window.width,
                                  height: ((0.5 * V.default.window.width) / 300) * 250,
                                  group: "app_movie_bottom_right_1",
                                })
                              )
                            ),
                            f.default.createElement(T.default, {
                              width: V.default.window.width,
                              height: (V.default.window.width / 728) * 90,
                              group: "app_movie_bottom_center",
                            }),
                            f.default.createElement(
                              h.View,
                              {
                                style: {
                                  flexDirection: "row",
                                },
                              },
                              f.default.createElement(
                                h.View,
                                {
                                  style: {
                                    width: "50%",
                                  },
                                },
                                f.default.createElement(T.default, {
                                  width: 0.5 * V.default.window.width,
                                  height: ((0.5 * V.default.window.width) / 300) * 250,
                                  group: "app_movie_bottom_left_2",
                                })
                              ),
                              f.default.createElement(
                                h.View,
                                {
                                  style: {
                                    width: "50%",
                                  },
                                },
                                f.default.createElement(T.default, {
                                  width: 0.5 * V.default.window.width,
                                  height: ((0.5 * V.default.window.width) / 300) * 250,
                                  group: "app_movie_bottom_right_2",
                                })
                              )
                            )
                          ),
                        this.state.showAd &&
                          f.default.createElement(
                            h.View,
                            {
                              style: {
                                marginTop: 10,
                              },
                            },
                            f.default.createElement(T.default, {
                              width: V.default.window.width,
                              height: (V.default.window.width / 300) * 250,
                              group: "app_movie_bottom",
                            })
                          )
                      ),
                      f.default.createElement(T.default, {
                        width: V.default.window.width,
                        height: (V.default.window.width / 728) * 90,
                        group: "app_movie_fixed_bottom",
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
    I = v.connect(
      function (j) {
        return {
          Videos: j.Videos,
          Setting: j.Setting,
        };
      },
      {
        video: E.video,
      }
    )(A);
  e.default = I;
  var z = h.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: D.colors.main,
      paddingTop: "android" === h.Platform.OS ? h.StatusBar.currentHeight : 0,
    },
    container: {
      flex: 1,
      backgroundColor: "white",
    },
    title: {
      padding: 10,
      backgroundColor: "white",
    },
    introRowContainer: {
      padding: 10,
    },
    introFlexRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      paddingVertical: 5,
    },
    introRowTitle: {
      fontWeight: "bold",
      fontSize: 15,
      marginRight: 5,
    },
    introRowTag: {
      color: "#7F7F7F",
      borderWidth: 1,
      borderColor: "#7F7F7F",
      marginRight: 10,
      padding: 5,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 12,
      overflow: "hidden",
    },
    introRowTagNoBorder: {
      color: "#7F7F7F",
      fontSize: 14,
      marginLeft: 5,
    },
    moreContainer: {
      paddingHorizontal: 5,
      paddingVertical: 10,
      marginVertical: 20,
      backgroundColor: "white",
    },
    moreText: {
      paddingLeft: 5,
      marginBottom: 10,
    },
    fullUrlView: {
      width: "100%",
      height: 50,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: D.colors.secondary,
    },
  });
}
