/*!
 * module 2043
 * deps: []
 */
export default function __module_2043__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    s = t(r(d[5])),
    c = t(r(d[6])),
    f = t(r(d[7])),
    p = R(r(d[8])),
    h = r(d[9]),
    y = r(d[10]),
    v = t(r(d[11])),
    _ = r(d[12]),
    w = t(r(d[13])),
    b = r(d[14]),
    T = t(r(d[15])),
    S = r(d[16]),
    E = r(d[17]),
    L = R(r(d[18])),
    k = t(r(d[19])),
    x = t(r(d[20])),
    q = t(r(d[21])),
    P = t(r(d[22])),
    V = r(d[23]),
    D = t(r(d[24])),
    C = r(d[25]),
    B = t(r(d[26]));
  function O(z) {
    if ("function" != typeof WeakMap) return null;
    var F = new WeakMap(),
      G = new WeakMap();
    return (O = function (J) {
      return J ? G : F;
    })(z);
  }
  function R(z, F) {
    if (!F && z && z.__esModule) return z;
    if (null === z || ("object" != typeof z && "function" != typeof z))
      return {
        default: z,
      };
    var G = O(F);
    if (G && G.has(z)) return G.get(z);
    var J = {},
      K = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var N in z)
      if ("default" !== N && Object.prototype.hasOwnProperty.call(z, N)) {
        var Q = K ? Object.getOwnPropertyDescriptor(z, N) : null;
        Q && (Q.get || Q.set) ? Object.defineProperty(J, N, Q) : (J[N] = z[N]);
      }
    return (J.default = z), G && G.set(z, J), J;
  }
  function H() {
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
  var I = {
      page: 1,
    },
    M = (function (z) {
      s.default(K, z);
      var F,
        G,
        J =
          ((F = K),
          (G = H()),
          function () {
            var N,
              Q = f.default(F);
            if (G) {
              var U = f.default(this).constructor;
              N = Reflect.construct(Q, arguments, U);
            } else N = Q.apply(this, arguments);
            return c.default(this, N);
          });
      function K() {
        var N, Q, U, W, X, Y, Z;
        l.default(this, K);
        for (var aa = arguments.length, ab = new Array(aa), ac = 0; ac < aa; ac++)
          ab[ac] = arguments[ac];
        return (
          ((Z = J.call.apply(J, [this].concat(ab))).state = {
            showStatusBar: true,
            isAllLoaded: false,
            showBanner: true,
            video_type:
              null !=
              (N =
                null == (Q = Z.props.route)
                  ? void 0
                  : null == (U = Q.params)
                  ? void 0
                  : U.video_type)
                ? N
                : "movie",
            search_query:
              null !=
              (W =
                null == (X = Z.props.route)
                  ? void 0
                  : null == (Y = X.params)
                  ? void 0
                  : Y.search_query)
                ? W
                : "",
            latestHanime: [],
          }),
          (Z.pressTag = function (ad) {
            Z.setState(
              n.default(
                {},
                ad.video_type && {
                  video_type: ad.video_type,
                },
                ad.search_query && {
                  search_query: ad.search_query,
                }
              )
            );
          }),
          (Z.stopListLoading = function () {
            return o.default.async(
              function (ad) {
                for (;;)
                  switch ((ad.prev = ad.next)) {
                    case 0:
                      return (ad.next = 2), o.default.awrap(Z.FlatListRef.endLoading());
                    case 2:
                    case "end":
                      return ad.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (Z._onEndReach = function () {
            var ad,
              ae,
              af = Z.props,
              ag = af.Videos,
              ah = af.videos,
              ai = Z.state,
              aj = ai.video_type,
              ak = ai.search_query;
            Z.state.isAllLoaded ||
              ag.isLoading ||
              ((null == (ad = ag.videos) ? void 0 : ad.list.length) >=
              parseInt(null == (ae = ag.videos) ? void 0 : ae.total, 10)
                ? Z.setState({
                    isAllLoaded: true,
                  })
                : ((I.video_type = aj),
                  (I.page += 1),
                  (I.search_query = ak),
                  ah(L.API_VIDEOS_LIST, I, true, true)));
          }),
          (Z._renderHeader = function () {
            var ad = Z.state,
              ae = ad.search_query,
              af = ad.video_type,
              ag = ad.latestHanime,
              ah = Z.props.navigation,
              ai = function (aj) {
                return p.default.createElement(
                  h.TouchableOpacity,
                  {
                    onPress: function () {
                      ah.navigate("VideoView", {
                        id: aj.id,
                        video_type: "video",
                      });
                    },
                    style: {
                      width: 0.32 * w.default.window.width,
                      marginHorizontal: 3,
                    },
                  },
                  p.default.createElement(v.default, {
                    source: {
                      uri: aj.photo,
                    },
                    style: {
                      width: "100%",
                      aspectRatio: 0.6802030456852792,
                      borderRadius: 5,
                    },
                    resizeMode: "cover",
                  }),
                  p.default.createElement(
                    h.Text,
                    {
                      style: {
                        fontSize: 13,
                        marginTop: 5,
                      },
                    },
                    null == aj ? void 0 : aj.title
                  )
                );
              };
            return p.default.createElement(
              h.View,
              {
                style: {
                  width: "100%",
                  height: "auto",
                },
              },
              p.default.createElement(T.default, {
                imageStyle: {
                  height: (w.default.window.width / 300) * 250,
                },
                data: {
                  type: "img",
                  group: "app_movies_top_banner",
                  v: g.ad_cache_version,
                },
              }),
              "video" === af &&
                p.default.createElement(
                  h.View,
                  null,
                  p.default.createElement(
                    h.View,
                    {
                      style: j.blockTitle,
                    },
                    p.default.createElement(
                      h.Text,
                      {
                        style: [
                          {
                            marginLeft: 6,
                          },
                          C.isDarkMode() && {
                            color: "white",
                          },
                        ],
                      },
                      V.lang("最新裏番")
                    )
                  ),
                  p.default.createElement(
                    h.ScrollView,
                    {
                      horizontal: true,
                      showsHorizontalScrollIndicator: false,
                      style: {
                        paddingVertical: 10,
                      },
                      contentContainerStyle: {
                        paddingHorizontal: 3,
                      },
                    },
                    ag.map(function (aj, ak) {
                      return p.default.createElement(
                        ai,
                        n.default(
                          {
                            key: ak,
                          },
                          aj
                        )
                      );
                    })
                  )
                ),
              p.default.createElement(
                h.View,
                {
                  style: j.blockTitle,
                },
                p.default.createElement(
                  h.Text,
                  {
                    style: [
                      {
                        marginLeft: 6,
                      },
                      C.isDarkMode() && {
                        color: "white",
                      },
                    ],
                  },
                  V.lang(
                    "movie" === af
                      ? "成人小電影"
                      : "mosaic" === af
                      ? "馬賽克破壞版"
                      : "cos" === af
                      ? "COS片"
                      : "H動漫"
                  ),
                  ae && " - " + ae
                )
              )
            );
          }),
          (Z._renderIndexPath = function (ad) {
            var ae = ad.row,
              af = Z.props,
              ag = af.Setting,
              ah = af.Videos,
              ai = Z.state.video_type;
            if (ae > 0 && ae % 5 == 0)
              return p.default.createElement(
                h.View,
                {
                  style: {
                    paddingTop: 0,
                    marginBottom: 5,
                  },
                },
                p.default.createElement(P.default, {
                  width: w.default.window.width,
                  height: (w.default.window.width / 728) * 90,
                  group: "app_movies_ten",
                })
              );
            var aj = k.default.modifyData(ah.videos.list, 2),
              ak =
                aj &&
                aj[ae] &&
                aj[ae].map(function (al, am) {
                  return p.default.createElement(x.default, {
                    pressTag: Z.pressTag,
                    Setting: ag,
                    key: am,
                    data: al,
                    video_type: ai,
                    containerStyle:
                      "1" === g.darkMode
                        ? {
                            backgroundColor: b.colors.backgroundDark,
                          }
                        : {
                            backgroundColor: "white",
                          },
                    titleStyle:
                      "1" === g.darkMode
                        ? {
                            color: b.colors.textPrimaryDark,
                          }
                        : {},
                  });
                });
            return p.default.createElement(
              h.View,
              {
                style: {
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 6,
                },
              },
              ak
            );
          }),
          (Z.initData = function () {
            var ad = Z.props,
              ae = ad.navigation,
              af = ad.videos,
              ag = Z.state,
              ah = ag.video_type,
              ai = ag.search_query,
              aj = ag.showStatusBar,
              ak = ag.latestHanime;
            af(
              L.API_VIDEOS_LIST,
              {
                page: 1,
                video_type: ah,
                search_query: ai,
              },
              true
            ),
              (Z._unsubscribe = ae.addListener("focus", function () {
                Z.setState(
                  {
                    showStatusBar: !aj,
                    showBanner: false,
                  },
                  function () {
                    setTimeout(function () {
                      Z.setState({
                        showStatusBar: !aj,
                        showBanner: true,
                      });
                    }, 100);
                  }
                );
              })),
              "video" !== ah ||
                ak.length ||
                B.default.fetchGet(L.API_LATEST_H_ANIME, {}, function (al) {
                  Z.setState({
                    latestHanime: al.data,
                  });
                });
          }),
          Z
        );
      }
      return (
        u.default(K, [
          {
            key: "componentDidUpdate",
            value: function (N, Q) {
              var U = this.props,
                W = U.route,
                X = U.Videos;
              if (!X.isLoading) {
                var Y,
                  Z = this.state,
                  aa = Z.video_type,
                  ab = Z.search_query,
                  ac = Q.video_type,
                  ad = Q.search_query;
                (aa === ac && ab === ad) || this.initData();
                var ae = null != (Y = W.params) ? Y : {};
                (void 0 === ae.video_type && void 0 === ae.search_query) ||
                  (ae.video_type === aa && ae.search_query === ab) ||
                  this.setState(
                    {
                      video_type: ae.video_type || aa,
                      search_query: ae.video_type !== aa ? "" : ae.search_query,
                    },
                    this.initData
                  );
              }
              X.isLoadMore &&
                N.Videos.isLoading &&
                !X.isLoading &&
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
              var N,
                Q = this,
                U = this.state,
                W = U.isAllLoaded,
                X = U.video_type,
                Y = U.search_query,
                Z = this.props,
                aa = Z.Videos,
                ab = Z.route,
                ac = null == aa ? void 0 : null == (N = aa.videos) ? void 0 : N.list,
                ad = [
                  {
                    items: k.default.modifyData(ac, 2),
                  },
                ];
              return p.default.createElement(
                h.SafeAreaView,
                {
                  style: [
                    {
                      flex: 1,
                    },
                    ab.params
                      ? {
                          paddingTop:
                            "android" === h.Platform.OS ? h.StatusBar.currentHeight : 0,
                        }
                      : {},
                    "1" === g.darkMode
                      ? {
                          backgroundColor: b.colors.primaryDark,
                        }
                      : {},
                  ],
                },
                p.default.createElement(h.StatusBar, {
                  backgroundColor: b.colors.main,
                  translucent: true,
                  barStyle: "light-content",
                  hidden: false,
                }),
                !ab.params &&
                  p.default.createElement(D.default, {
                    backgroundOpacity: b.colors.main,
                  }),
                !ab.params &&
                  p.default.createElement(
                    h.View,
                    {
                      style: j.headerTab,
                    },
                    [
                      {
                        label: V.lang("成人小電影"),
                        videoType: "movie",
                        query: "",
                      },
                      {
                        label: V.lang("馬賽克破壞版"),
                        videoType: "movie",
                        query: V.lang("馬賽克破壞版"),
                      },
                      {
                        label: V.lang("H動漫"),
                        videoType: "video",
                        query: "",
                      },
                      {
                        label: V.lang("COS片"),
                        videoType: "cos",
                        query: "",
                      },
                    ].map(function (ae) {
                      var af = ae.label,
                        ag = ae.videoType,
                        ah = ae.query,
                        ai = X === ag && (ah ? Y === ah : "" === Y);
                      return p.default.createElement(
                        h.TouchableOpacity,
                        {
                          key: af,
                          onPress: function () {
                            return Q.setState({
                              video_type: ag,
                              search_query: ah,
                            });
                          },
                          style: [
                            j.headerTabButton,
                            ai ? j.headerTabButtonActive : {},
                            {
                              color: b.colors.secondary,
                            },
                          ],
                        },
                        p.default.createElement(
                          h.Text,
                          {
                            style: [j.headerTabText, ai ? j.active : {}],
                            numberOfLines: 1,
                          },
                          af
                        )
                      );
                    })
                  ),
                !aa.isLoadMore && aa.isLoading
                  ? p.default.createElement(q.default, null)
                  : p.default.createElement(y.LargeList, {
                      style: {
                        flex: 1,
                      },
                      ref: function (ae) {
                        return (Q.FlatListRef = ae);
                      },
                      data: ad,
                      renderHeader: this._renderHeader,
                      renderFooter: function () {
                        return p.default.createElement(
                          h.View,
                          null,
                          p.default.createElement(
                            h.View,
                            {
                              style: {
                                backgroundColor: "white",
                                padding: 10,
                              },
                            },
                            p.default.createElement(
                              h.Text,
                              {
                                style: {
                                  textAlign: "center",
                                  color: b.colors.secondary,
                                },
                              },
                              V.lang("往上拉加載更多哦"),
                              "！"
                            )
                          ),
                          p.default.createElement(P.default, {
                            width: w.default.window.width,
                            height: (w.default.window.width / 300) * 250,
                            group: "app_movies_bottom",
                          })
                        );
                      },
                      heightForIndexPath: function (ae) {
                        var af = ae.row,
                          ag =
                            af > 0 && af % 5 == 0
                              ? "android" === h.Platform.OS
                                ? 16.7 * h.PixelRatio.get()
                                : 24 * h.PixelRatio.get()
                              : 65 * h.PixelRatio.get();
                        return af > 0 && af % 5 == 0 ? ag : ag < 240 ? 240 : ag;
                      },
                      renderIndexPath: this._renderIndexPath,
                      loadingFooter: _.ChineseWithLastDateFooter,
                      allLoaded: W,
                      onLoading: this._onEndReach,
                      refreshHeader: _.ChineseWithLastDateHeader,
                      onRefresh: function () {
                        setTimeout(function () {
                          return Q.initData();
                        }, 500);
                      },
                    }),
                p.default.createElement(P.default, {
                  width: w.default.window.width,
                  height: (w.default.window.width / 728) * 90,
                  group: "app_movies_fixed_bottom",
                  isCanClose: true,
                })
              );
            },
          },
        ]),
        K
      );
    })(p.Component),
    A = S.connect(
      function (z) {
        return {
          Setting: z.Setting,
          Videos: z.Videos,
        };
      },
      {
        videos: E.videos,
      }
    )(M);
  e.default = A;
  var j = h.StyleSheet.create({
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTab: {
      height: 45,
      marginTop: 45,
      backgroundColor: b.colors.main,
      flexDirection: "row",
      paddingHorizontal: 5,
    },
    headerTabText: {
      color: "white",
    },
    headerTabButton: {
      margin: 5,
      marginHorizontal: 10,
      justifyContent: "center",
    },
    headerTabButtonActive: {
      borderBottomColor: b.colors.secondary,
      borderBottomWidth: 3,
    },
    active: {
      color: b.colors.secondary,
    },
    headerRight: {
      justifyContent: "center",
      width: "13%",
    },
    headerRightText: {
      color: b.colors.secondary,
      paddingLeft: 15,
      paddingTop: 10,
      paddingRight: 5,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    blockTitle: {
      borderLeftWidth: 4,
      borderLeftColor: b.colors.secondary,
      marginTop: 10,
    },
  });
}
