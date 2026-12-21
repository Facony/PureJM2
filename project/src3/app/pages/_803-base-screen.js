/*!
 * module 803
 * deps: []
 */
export default function __module_803__(g, r, i, a, m, e, d) {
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
    f = z(r(d[7])),
    h = r(d[8]),
    p = r(d[9]),
    y = z(r(d[10])),
    w = r(d[11]),
    b = t(r(d[12])),
    v = t(r(d[13])),
    E = r(d[14]),
    S = t(r(d[15])),
    k = t(r(d[16])),
    L = t(r(d[17])),
    C = t(r(d[18])),
    _ = t(r(d[19])),
    M = t(r(d[20])),
    R = t(r(d[21])),
    D = r(d[22]),
    P = r(d[23]),
    I = z(r(d[24])),
    T = t(r(d[25])),
    x = r(d[26]),
    O = r(d[27]),
    B = r(d[28]),
    V = t(r(d[29])),
    F = t(r(d[30])),
    j = r(d[31]),
    A = t(r(d[32])),
    W = t(r(d[33]));
  function H(aa) {
    if ("function" != typeof WeakMap) return null;
    var ab = new WeakMap(),
      ac = new WeakMap();
    return (H = function (ad) {
      return ad ? ac : ab;
    })(aa);
  }
  function z(aa, ab) {
    if (!ab && aa && aa.__esModule) return aa;
    if (null === aa || ("object" != typeof aa && "function" != typeof aa))
      return {
        default: aa,
      };
    var ac = H(ab);
    if (ac && ac.has(aa)) return ac.get(aa);
    var ad = {},
      ae = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var af in aa)
      if ("default" !== af && Object.prototype.hasOwnProperty.call(aa, af)) {
        var ag = ae ? Object.getOwnPropertyDescriptor(aa, af) : null;
        ag && (ag.get || ag.set) ? Object.defineProperty(ad, af, ag) : (ad[af] = aa[af]);
      }
    return (ad.default = aa), ac && ac.set(aa, ad), ad;
  }
  function N() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (aa) {
      return false;
    }
  }
  var U = h.Animated.createAnimatedComponent(h.StatusBar),
    Y = true,
    q = true,
    G = false,
    J = false,
    K = false,
    Q = {
      page: 0,
    },
    X = (function (aa) {
      s.default(ae, aa);
      var ab,
        ac,
        ad =
          ((ab = ae),
          (ac = N()),
          function () {
            var af,
              ag = c.default(ab);
            if (ac) {
              var ah = c.default(this).constructor;
              af = Reflect.construct(ag, arguments, ah);
            } else af = ag.apply(this, arguments);
            return u.default(this, af);
          });
      function ae(af) {
        var ag;
        return (
          o.default(this, ae),
          ((ag = ad.call(this, af)).scroll = new h.Animated.Value(0)),
          (ag.toggleModal = function () {
            ag.setState({
              signListVisible: !ag.state.signListVisible,
            });
          }),
          (ag.checkIfComponentShown = function () {
            var ah, ai, aj, ak;
            return n.default.async(
              function (al) {
                for (;;)
                  switch ((al.prev = al.next)) {
                    case 0:
                      if (
                        ((al.prev = 0),
                        (ah = new Date()).setHours(ah.getHours() + 8),
                        (ai = new Date(2024, 3, 1)),
                        !(ah < ai))
                      ) {
                        al.next = 12;
                        break;
                      }
                      return (
                        (al.next = 7),
                        n.default.awrap(h.AsyncStorage.getItem("lastOpenedDate"))
                      );
                    case 7:
                      (aj = al.sent),
                        (ak = ah.toLocaleDateString()),
                        (aj && aj === ak) ||
                          setTimeout(function () {
                            return n.default.async(
                              function (am) {
                                for (;;)
                                  switch ((am.prev = am.next)) {
                                    case 0:
                                      return (
                                        ag.setState({
                                          signListVisible: true,
                                        }),
                                        (am.next = 3),
                                        n.default.awrap(
                                          h.AsyncStorage.setItem("lastOpenedDate", ak)
                                        )
                                      );
                                    case 3:
                                    case "end":
                                      return am.stop();
                                  }
                              },
                              null,
                              null,
                              null,
                              Promise
                            );
                          }, 5000),
                        (al.next = 12);
                      break;
                    case 12:
                      al.next = 17;
                      break;
                    case 14:
                      (al.prev = 14),
                        (al.t0 = al.catch(0)),
                        console.error(
                          "Error checking if component should be shown:",
                          al.t0
                        );
                    case 17:
                    case "end":
                      return al.stop();
                  }
              },
              null,
              null,
              [[0, 14]],
              Promise
            );
          }),
          (ag.initData = function (ah) {
            var ai = ag.props,
              aj = ai.main,
              ak = ai.latest;
            ah && (K = true),
              aj(y.API_COMBIC_PROMOTE, Q, Y, J, K),
              ak(y.API_COMBIC_LATEST, Q, q, J, K);
          }),
          (ag._renderIndexPath = function (ah) {
            var ai = ah.row,
              aj = ag.props.Main,
              ak = V.default.modifyData(aj.latestList),
              al =
                ak &&
                ak[ai] &&
                ak[ai].map(function (am, an) {
                  return f.default.createElement(_.default, {
                    key: an,
                    item: am,
                    categoryStyle: O.comicVerticalListStyle.listCategory,
                    containerStyle: O.comicVerticalListStyle.listCardContainer,
                  });
                });
            return f.default.createElement(
              f.default.Fragment,
              null,
              0 === ai &&
                f.default.createElement(
                  h.View,
                  {
                    style:
                      "1" === g.darkMode ? E.mainStyle.newestDark : E.mainStyle.newest,
                  },
                  f.default.createElement(
                    h.Text,
                    {
                      style:
                        "1" === g.darkMode
                          ? E.mainStyle.newestTitleDark
                          : E.mainStyle.newestTitle,
                    },
                    j.lang("最新上傳")
                  )
                ),
              f.default.createElement(
                h.View,
                {
                  style:
                    "1" === g.darkMode
                      ? E.mainStyle.newestColumnDark
                      : E.mainStyle.newestColumn,
                },
                al
              )
            );
          }),
          (ag._renderHeader = function () {
            var ah = ag.props.Main,
              ai = ah && ah.mainList;
            return f.default.createElement(
              h.View,
              null,
              f.default.createElement(h.View, {
                style: {
                  height: 50,
                  backgroundColor: "#ffffff",
                },
              }),
              f.default.createElement(k.default, null),
              f.default.createElement(
                P.TouchableOpacity,
                {
                  style: {
                    marginBottom: 10,
                  },
                  onPress: function () {
                    I.navigate("Week");
                  },
                },
                f.default.createElement(A.default, {
                  source: r(d[34]),
                  style: {
                    width: M.default.window.width,
                    height: 0.123 * M.default.window.width,
                  },
                })
              ),
              ai &&
                ai.map(function (aj, ak) {
                  return "library" === aj.type
                    ? f.default.createElement(C.default, {
                        key: ak,
                        item: aj,
                      })
                    : f.default.createElement(L.default, {
                        key: ak,
                        item: aj,
                      });
                })
            );
          }),
          (ag._renderFloatButtons = function () {
            var ah,
              ai = ag.scroll.interpolate({
                inputRange: [0, 400],
                outputRange: [1, 0],
              }),
              aj = ag.scroll.interpolate({
                inputRange: [400, 500],
                outputRange: [0, 1],
              }),
              ak = ag.props,
              al = ak.Setting,
              am = ak.Main,
              an = ag.state.visible,
              ao =
                am.latestList && am.latestList.length > 0
                  ? null ==
                    (ah = am.latestList[T.default.getRandom(0, am.latestList.length)])
                    ? void 0
                    : ah.id
                  : 10000,
              ap = al.info.float_ad;
            return f.default.createElement(
              h.View,
              {
                style: {
                  position: "absolute",
                  right: 10,
                  bottom: 70,
                },
              },
              ap &&
                f.default.createElement(
                  h.View,
                  {
                    style: [
                      {
                        top: 50,
                        width: 50,
                      },
                      an
                        ? {}
                        : {
                            display: "none",
                          },
                    ],
                  },
                  f.default.createElement(F.default, {
                    width: 50,
                    height: 50,
                    group: "app_home_float",
                  })
                ),
              f.default.createElement(
                h.Animated.View,
                {
                  style: {
                    flexDirection: "column",
                    justifyContent: "center",
                    opacity: ai,
                    zIndex: ai,
                    top: 60,
                  },
                },
                f.default.createElement(
                  P.TouchableWithoutFeedback,
                  {
                    style: {
                      width: 51,
                      height: 51,
                      borderRadius: 25,
                      backgroundColor: D.colors.secondary,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                    onPress: function () {
                      var aq;
                      return h.Linking.openURL(
                        (null == (aq = al.info) ? void 0 : aq.donate_url) ||
                          "https://payment.tianyijulebu.com/payments/order/6aa86c8520484331b19d9e7dfd1078cb"
                      );
                    },
                  },
                  f.default.createElement(R.default, {
                    name: "coffee",
                    color: "white",
                    size: 24,
                  })
                ),
                al.info.newYearEvent &&
                  f.default.createElement(
                    P.TouchableWithoutFeedback,
                    {
                      style: {
                        marginTop: 10,
                        width: 51,
                        height: 51,
                        borderRadius: 25,
                        backgroundColor: D.colors.secondary,
                        alignItems: "center",
                        justifyContent: "center",
                      },
                      onPress: function () {
                        return ag.setState({
                          signListVisible: true,
                        });
                      },
                    },
                    f.default.createElement(R.default, {
                      name: "calendar",
                      color: "white",
                      size: 24,
                    })
                  )
              ),
              f.default.createElement(
                h.Animated.View,
                {
                  style: {
                    flexDirection: "column",
                    justifyContent: "center",
                    opacity: aj,
                    zIndex: aj,
                  },
                },
                f.default.createElement(
                  P.TouchableWithoutFeedback,
                  {
                    onPress: function () {
                      return ag.FlatListRef.scrollTo({
                        x: 0,
                        y: 0,
                      });
                    },
                    style: {
                      marginTop: 10,
                      width: 51,
                      height: 51,
                      borderRadius: 25,
                      backgroundColor: D.colors.main,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                  },
                  f.default.createElement(R.default, {
                    name: "angle-double-up",
                    color: D.colors.primary,
                    size: 22,
                  })
                ),
                f.default.createElement(
                  P.TouchableWithoutFeedback,
                  {
                    disabled: !an,
                    onPress: function () {
                      return I.navigate("Detail", {
                        id: ao,
                      });
                    },
                    style: {
                      marginTop: 10,
                      width: 51,
                      height: 51,
                      borderRadius: 25,
                      backgroundColor: D.colors.main,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                  },
                  f.default.createElement(R.default, {
                    name: "dice",
                    color: D.colors.primary,
                    size: 22,
                  })
                )
              )
            );
          }),
          (ag._onEndReach = function () {
            ag.props.Main.isLastLoadMoreLoading ||
              setTimeout(function () {
                ag.FlatListRef.endLoading(),
                  (G = true),
                  (q = false),
                  (K = false),
                  (Q.page += 10),
                  ag.props.latest(y.API_COMBIC_LATEST, Q, q, G, K);
              }, 2000);
          }),
          (ag.state = {
            isNavBarHidden: false,
            showStatusBar: true,
            isAllLoaded: false,
            showBanner: true,
            visible: true,
            signListVisible: false,
          }),
          (ag.FlatListRef = f.default.createRef()),
          ag
        );
      }
      return (
        l.default(ae, [
          {
            key: "componentDidMount",
            value: function () {
              var af = this,
                ag = this.props.navigation;
              (this._isMounted = true),
                (this._unsubscribe = ag.addListener("focus", function () {
                  af._isMounted &&
                    af.setState(
                      {
                        showStatusBar: !af.state.showStatusBar,
                        showBanner: false,
                      },
                      function () {
                        setTimeout(function () {
                          af._isMounted &&
                            af.setState({
                              showStatusBar: !af.state.showStatusBar,
                              showBanner: true,
                            });
                        }, 1);
                      }
                    );
                })),
                this.initData(),
                this.checkIfComponentShown();
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              (this._isMounted = false), this._unsubscribe();
            },
          },
          {
            key: "render",
            value: function () {
              var af = this,
                ag = this.props,
                ah = ag.Main,
                ai = ag.Setting,
                aj = this.state.signListVisible,
                ak = this.scroll.interpolate({
                  inputRange: [0, 200],
                  outputRange: ["rgba(35,35,35,1)", "rgba(35,35,35,1)"],
                  extrapolate: "clamp",
                }),
                al = ah ? ah.latestList : [],
                am = [
                  {
                    items: V.default.modifyData(al),
                  },
                ];
              return f.default.createElement(
                h.View,
                {
                  style: [
                    E.mainStyle.container,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: D.colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                f.default.createElement(
                  h.View,
                  {
                    style: [
                      {
                        marginTop: 0,
                        flex: 1,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: D.colors.primary,
                      },
                      "1" === g.darkMode
                        ? {
                            backgroundColor: D.colors.primaryDark,
                          }
                        : {},
                    ],
                  },
                  f.default.createElement(U, {
                    backgroundColor: D.colors.main,
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                  !aj &&
                    f.default.createElement(v.default, {
                      backgroundOpacity: ak,
                    }),
                  ah.isRefreshing ||
                    (ah.isLoading &&
                      f.default.createElement(b.default, {
                        customStyle: {
                          top: 0,
                          left: 0,
                          width: M.default.window.width,
                          height: M.default.window.height,
                          backgroundColor: "rgba(0,0,0,0.3)",
                          zIndex: 100,
                        },
                      })),
                  f.default.createElement(x.LargeList, {
                    ref: function (an) {
                      af.FlatListRef = an;
                    },
                    data: am,
                    heightForSection: function () {
                      return "ios" === h.Platform.OS ? 60 : 20;
                    },
                    renderHeader: this._renderHeader,
                    heightForIndexPath: function () {
                      return 255;
                    },
                    renderIndexPath: this._renderIndexPath,
                    loadingFooter: B.ChineseWithLastDateFooter,
                    allLoaded: false,
                    onLoading: this._onEndReach,
                    refreshHeader: B.ChineseWithLastDateHeader,
                    onRefresh: function () {
                      setTimeout(function () {
                        af.initData({
                          onRefresh: true,
                        }),
                          af.FlatListRef.endRefresh();
                      }, 200);
                    },
                    onScroll: h.Animated.event(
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
                    onMomentumScrollBegin: function () {
                      return af.setState({
                        visible: false,
                      });
                    },
                    onMomentumScrollEnd: function () {
                      return af.setState({
                        visible: true,
                      });
                    },
                  }),
                  this._renderFloatButtons(),
                  ai.info.newYearEvent &&
                    f.default.createElement(W.default, {
                      isVisible: aj,
                      toggleModal: this.toggleModal,
                    }),
                  this.state.showBanner &&
                    f.default.createElement(F.default, {
                      width: M.default.window.width,
                      height: (M.default.window.width / 728) * 90,
                      group: "app_bottom_bar",
                      isCanClose: true,
                    })
                )
              );
            },
          },
        ]),
        ae
      );
    })(f.Component),
    Z = p.connect(
      function (aa) {
        return {
          Main: aa.Main,
          Setting: aa.Setting,
          Member: aa.Member,
        };
      },
      {
        main: w.main,
        latest: w.latest,
      }
    )(X);
  e.default = Z;
}
