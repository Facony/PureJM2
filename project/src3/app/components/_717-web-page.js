/*!
 * module 717
 * deps: []
 */
export default function __module_717__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    s = t(r(d[6])),
    f = t(r(d[7])),
    p = A(r(d[8])),
    h = r(d[9]),
    y = t(r(d[10])),
    w = A(r(d[11])),
    v = r(d[12]),
    x = t(r(d[13])),
    _ = r(d[14]),
    k = r(d[15]),
    S = A(r(d[16])),
    b = r(d[17]),
    T = r(d[18]),
    E = r(d[19]),
    I = t(r(d[20])),
    D = r(d[21]);
  function L(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (L = function (B) {
      return B ? z : q;
    })(j);
  }
  function A(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = L(q);
    if (z && z.has(j)) return z.get(j);
    var B = {},
      F = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var G in j)
      if ("default" !== G && Object.prototype.hasOwnProperty.call(j, G)) {
        var H = F ? Object.getOwnPropertyDescriptor(j, G) : null;
        H && (H.get || H.set) ? Object.defineProperty(B, G, H) : (B[G] = j[G]);
      }
    return (B.default = j), z && z.set(j, B), B;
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
  var R = 80,
    P = (function (j) {
      u.default(F, j);
      var q,
        z,
        B =
          ((q = F),
          (z = O()),
          function () {
            var G,
              H = f.default(q);
            if (z) {
              var J = f.default(this).constructor;
              G = Reflect.construct(H, arguments, J);
            } else G = H.apply(this, arguments);
            return s.default(this, G);
          });
      function F() {
        var G;
        l.default(this, F);
        for (var H = arguments.length, J = new Array(H), K = 0; K < H; K++)
          J[K] = arguments[K];
        return (
          ((G = B.call.apply(B, [this].concat(J))).state = {
            activeTab: 0,
            webViewHeight: 0,
            bannerData: [],
            exchange_link: [],
            randomSix: [],
            splashTopData: [],
          }),
          (G.flowBackgroundRef = {}),
          (G.fetchLocalAdData = function (N, Q) {
            h.AsyncStorage.getItem(N).then(function (U) {
              var V = U ? JSON.parse(U) : [];
              (null == V ? void 0 : V.ad_version) === g.ad_cache_version
                ? ("pop1_list" === N &&
                    V.ad_data.sort(function () {
                      return Math.random() - 0.5;
                    }),
                  G.setState(o.default({}, Q, V.ad_data)))
                : I.default.fetchSkipEc(
                    S.API_ADVERTISE,
                    {
                      type: "img",
                      group: N,
                      v: g.ad_cache_version,
                      lang: D.getLanguage(),
                      ipcountry: D.getIpCountry(),
                    },
                    function (W) {
                      var X,
                        Y = (null == (X = W.data) ? void 0 : X.adv) || [];
                      Y.length > 0 &&
                        (G.setState(o.default({}, Q, Y)),
                        h.AsyncStorage.setItem(
                          N,
                          JSON.stringify({
                            ad_version: g.ad_cache_version,
                            ad_data: Y,
                          })
                        ));
                    }
                  );
            });
          }),
          (G.getAdData = function () {
            G.fetchLocalAdData("pop1_list", "bannerData"),
              G.fetchLocalAdData("splash_top", "splashTopData"),
              g.exchange_link ||
                I.default.fetchSkipEc(
                  S.API_ADVERTISE,
                  {
                    type: "link",
                    group: "exchange_link",
                    v: g.ad_cache_version,
                    lang: D.getLanguage(),
                    ipcountry: D.getIpCountry(),
                  },
                  function (N) {
                    var Q, U, V, W;
                    N.data &&
                      ((null == (Q = N.data)
                        ? void 0
                        : null == (U = Q.adv)
                        ? void 0
                        : U.length) > 0 ||
                        N.data.content) &&
                      ((null == (V = N.data)
                        ? void 0
                        : null == (W = V.adv)
                        ? void 0
                        : W.length) > 0 &&
                        G.setState({
                          exchange_link: N.data.adv,
                        }),
                      N.data.content &&
                        G.setState({
                          exchange_link: N.data.content,
                        }));
                  }
                );
          }),
          (G.getInitialURL = function () {
            "android" === h.Platform.OS ||
              h.Linking.getInitialURL().then(function (N) {
                return N && G.redirectToScreen(N);
              });
          }),
          (G.checkLogin = function () {
            var N, Q, U, V, W, X;
            return n.default.async(
              function (Y) {
                for (;;)
                  switch ((Y.prev = Y.next)) {
                    case 0:
                      return (
                        (Y.prev = 0),
                        (Y.next = 3),
                        n.default.awrap(h.AsyncStorage.getItem("loginInfo"))
                      );
                    case 3:
                      if (
                        ((N = Y.sent),
                        (Q = G.props),
                        (U = Q.login),
                        (V = Q.notifications),
                        !((W = N ? JSON.parse(N) : {}) && W.username && W.password))
                      ) {
                        Y.next = 16;
                        break;
                      }
                      return (
                        (Y.next = 9), n.default.awrap(U(S.API_MEMBER_LOGIN, W, true))
                      );
                    case 9:
                      if (!(X = Y.sent) || 200 !== X.code) {
                        Y.next = 15;
                        break;
                      }
                      return (
                        (Y.next = 13),
                        n.default.awrap(V(S.API_API_NOTIFICATIONS_UNREAD, {}, true))
                      );
                    case 13:
                      Y.next = 16;
                      break;
                    case 15:
                      console.warn("Login failed, skipping notifications.");
                    case 16:
                      Y.next = 21;
                      break;
                    case 18:
                      (Y.prev = 18),
                        (Y.t0 = Y.catch(0)),
                        console.error("checkLogin error:", Y.t0);
                    case 21:
                    case "end":
                      return Y.stop();
                  }
              },
              null,
              null,
              [[0, 18]],
              Promise
            );
          }),
          (G.openURL = function (N) {
            h.Linking.openURL(N);
          }),
          (G._renderBannerItem = function (N) {
            var Q = N.item;
            return (
              N.index,
              p.default.createElement(
                h.TouchableOpacity,
                {
                  style: {
                    padding: 10,
                  },
                  onPress: function () {
                    return h.Linking.openURL(Q.link);
                  },
                },
                1 === parseInt(Q.adv_type, 10) &&
                  p.default.createElement(
                    h.View,
                    {
                      style: {
                        backgroundColor: v.colors.secondary,
                        padding: 5,
                        position: "absolute",
                        zIndex: 1,
                        opacity: 0.6,
                        borderRadius: 50,
                        top: 10,
                        left: 10,
                      },
                    },
                    p.default.createElement(
                      h.Text,
                      {
                        style: {
                          color: "white",
                          fontSize: 16,
                        },
                      },
                      "AD"
                    )
                  ),
                p.default.createElement(x.default, {
                  style: {
                    width: y.default.window.width - 20,
                    borderRadius: 5,
                    height: R,
                  },
                  resizeMode: "stretch",
                  resizeMethod: "auto",
                  source: {
                    uri: Q.image,
                  },
                })
              )
            );
          }),
          G
        );
      }
      return (
        c.default(F, [
          {
            key: "componentDidUpdate",
            value: function (G, H) {
              var J = this.state.exchange_link;
              if (0 === H.exchange_link.length && J.length > 0) {
                var K = J.length;
                this.setState({
                  randomSix: J.slice(0, K),
                });
              }
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var G = this.props.Setting;
              this.checkLogin(),
                this.getInitialURL(),
                this.getAdData(),
                setTimeout(function () {
                  0 === G.info.length &&
                    alert(E.lang("獲取數據失敗，請退回重新選擇線路"));
                }, 3000),
                g.exchange_link &&
                  this.setState({
                    exchange_link: g.exchange_link,
                  });
            },
          },
          {
            key: "render",
            value: function () {
              var G,
                H,
                J = this,
                K = this.state,
                N = K.activeTab,
                Q = K.bannerData,
                U = K.randomSix,
                V = K.splashTopData,
                W = this.props.Setting,
                X = new Date(),
                Y = function () {
                  return p.default.createElement(
                    h.View,
                    {
                      style: {
                        alignItems: "center",
                        paddingBottom: 40,
                      },
                    },
                    Q &&
                      p.default.createElement(w.Pagination, {
                        dotsLength: Q.length,
                        activeDotIndex: N,
                        containerStyle: M.paginationContainer,
                        inactiveDotColor: "white",
                        dotColor: "" + v.colors.secondary,
                        inactiveDotOpacity: 1,
                        inactiveDotScale: 1,
                        animatedDuration: 10,
                        animatedTension: 10,
                      }),
                    p.default.createElement(
                      h.TouchableOpacity,
                      {
                        disabled: W.isLoading,
                        onPress: function () {
                          return J.props.navigation.navigate("Main");
                        },
                        style: M.enterButton,
                      },
                      W.isLoading &&
                        p.default.createElement(h.ActivityIndicator, {
                          size: "small",
                          style: {
                            justifyContent: "center",
                          },
                          color: v.colors.primary,
                        }),
                      p.default.createElement(
                        h.Text,
                        {
                          style: [
                            M.enterButtonText,
                            W.isLoading && {
                              opacity: 0.6,
                            },
                          ],
                        },
                        E.lang("我保證我已滿18歲！確定進入！")
                      )
                    ),
                    p.default.createElement(
                      h.View,
                      {
                        style: M.exchangeLinkContainer,
                      },
                      U.reduce(function (Z, aa, ab) {
                        return ab % 3 == 0 && Z.push([]), Z[Z.length - 1].push(aa), Z;
                      }, []).map(function (Z, aa) {
                        return p.default.createElement(
                          h.View,
                          {
                            key: aa,
                            style: M.rowContainer,
                          },
                          Z.map(function (ab, ac) {
                            return p.default.createElement(
                              h.TouchableOpacity,
                              {
                                key: ac,
                                onPress: function () {
                                  return J.openURL(ab.link);
                                },
                                style: M.exchangeLinkText,
                              },
                              p.default.createElement(
                                h.Text,
                                {
                                  style: {
                                    color: v.colors.secondary,
                                    alignSelf: "center",
                                  },
                                },
                                ab.title
                              )
                            );
                          })
                        );
                      })
                    )
                  );
                };
              return p.default.createElement(
                h.SafeAreaView,
                {
                  style: M.AndroidSafeArea,
                },
                p.default.createElement(
                  h.TouchableOpacity,
                  {
                    style: {
                      marginLeft: "auto",
                      marginRight: "auto",
                      marginTop: 40,
                    },
                    disabled: !(null != (G = V[0]) && G.link),
                    onPress: function () {
                      var Z;
                      return J.openURL(null == (Z = V[0]) ? void 0 : Z.link);
                    },
                  },
                  1 === parseInt(null == (H = V[0]) ? void 0 : H.adv_type, 10) &&
                    p.default.createElement(
                      h.View,
                      {
                        style: M.adTag,
                      },
                      p.default.createElement(
                        h.Text,
                        {
                          style: M.adTagText,
                        },
                        "AD"
                      )
                    ),
                  p.default.createElement(h.Image, {
                    style: M.mainPhoto,
                    resizeMode: "contain",
                    source:
                      V.length > 0
                        ? {
                            uri: V[0].image,
                          }
                        : r(d[22]),
                  })
                ),
                p.default.createElement(
                  h.View,
                  {
                    style: {
                      height: 100,
                    },
                  },
                  Q &&
                    p.default.createElement(w.default, {
                      layout: "default",
                      ref: function (Z) {
                        J._carousel = Z;
                      },
                      data: Q,
                      renderItem: this._renderBannerItem,
                      sliderWidth: y.default.window.width,
                      itemWidth: y.default.window.width,
                      onSnapToItem: function (Z) {
                        return J.setState({
                          activeTab: Z,
                        });
                      },
                      inactiveSlideScale: 0.5,
                      autoplay: false,
                      autoplayInterval: 2000,
                      autoplayDelay: 0,
                    })
                ),
                y.default.window.height / y.default.window.width > 1.8
                  ? p.default.createElement(Y, null)
                  : p.default.createElement(
                      h.ScrollView,
                      null,
                      p.default.createElement(Y, null)
                    ),
                p.default.createElement(
                  h.View,
                  {
                    style: {
                      position: "absolute",
                      bottom: 5,
                      padding: 10,
                      width: y.default.window.width,
                      flexDirection: "row",
                      justifyContent: "space-between",
                    },
                  },
                  p.default.createElement(
                    h.Text,
                    {
                      style: {
                        alignSelf: "flex-start",
                        color: "white",
                      },
                    },
                    "© 2008-",
                    X.getFullYear(),
                    "\x20",
                    E.lang("禁漫天堂")
                  ),
                  p.default.createElement(
                    h.Text,
                    {
                      style: {
                        alignSelf: "flex-end",
                        color: "white",
                      },
                    },
                    "JM V",
                    k.version,
                    g.api_source ? "(" + g.api_source + g.api_line_index + ")" : ""
                  )
                )
              );
            },
          },
        ]),
        F
      );
    })(p.Component),
    C = _.connect(
      function (j) {
        return {
          Setting: j.Setting,
          Member: j.Member,
        };
      },
      {
        login: b.login,
        notifications: T.notifications,
      }
    )(P);
  e.default = C;
  var M = h.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: v.colors.tertiary,
      paddingTop: (h.Platform.OS, 0),
    },
    mainPhoto: {
      width:
        0.4 * y.default.window.height < y.default.window.width
          ? 0.4 * y.default.window.height
          : y.default.window.width,
      height:
        0.4 * y.default.window.height < y.default.window.width
          ? 0.4 * y.default.window.height
          : y.default.window.width,
    },
    paginationContainer: {
      marginTop: -30,
      marginBottom: -10,
    },
    enterButton: {
      width: 0.8 * y.default.window.width,
    },
    enterButtonText: {
      fontSize: 12,
      textAlign: "center",
      backgroundColor: v.colors.secondary,
      opacity: 1,
      color: "white",
      padding: 15,
    },
    exchangeLinkContainer: {
      flexDirection: "row",
      justifyContent: "space-evenly",
      marginTop: 30,
      flexWrap: "wrap",
    },
    rowContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
    },
    exchangeLinkText: {
      marginBottom: 10,
      width: "30%",
      backgroundColor: "white",
      paddingVertical: 5,
      borderRadius: 5,
      alignSelf: "center",
    },
    adTag: {
      backgroundColor: v.colors.secondary,
      padding: 10,
      position: "absolute",
      zIndex: 1,
      opacity: 0.6,
      borderRadius: 50,
    },
    adTagText: {
      color: "white",
      fontSize: 20,
    },
  });
}
