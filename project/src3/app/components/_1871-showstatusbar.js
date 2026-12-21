/*!
 * module 1871
 * deps: []
 */
export default function __module_1871__(g, r, i, a, m, e, d) {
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
    f = A(r(d[6])),
    c = r(d[7]),
    h = t(r(d[8])),
    p = r(d[9]),
    b = r(d[10]),
    y = r(d[11]),
    v = r(d[12]),
    S = r(d[13]),
    w = t(r(d[14])),
    C = t(r(d[15])),
    x = t(r(d[16])),
    E = t(r(d[17])),
    R = t(r(d[18])),
    T = t(r(d[19])),
    k = t(r(d[20])),
    _ = t(r(d[21])),
    B = t(r(d[22])),
    M = t(r(d[23])),
    D = t(r(d[24])),
    V = t(r(d[25])),
    L = t(r(d[26])),
    I = t(r(d[27])),
    O = A(r(d[28])),
    P = t(r(d[29])),
    W = r(d[30]),
    z = t(r(d[31]));
  function j(q) {
    if ("function" != typeof WeakMap) return null;
    var G = new WeakMap(),
      J = new WeakMap();
    return (j = function (K) {
      return K ? J : G;
    })(q);
  }
  function A(q, G) {
    if (!G && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var J = j(G);
    if (J && J.has(q)) return J.get(q);
    var K = {},
      Q = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var X in q)
      if ("default" !== X && Object.prototype.hasOwnProperty.call(q, X)) {
        var Y = Q ? Object.getOwnPropertyDescriptor(q, X) : null;
        Y && (Y.get || Y.set) ? Object.defineProperty(K, X, Y) : (K[X] = q[X]);
      }
    return (K.default = q), J && J.set(q, K), K;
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
    } catch (q) {
      return false;
    }
  }
  var N = (function (q) {
      l.default(Q, q);
      var G,
        J,
        K =
          ((G = Q),
          (J = H()),
          function () {
            var X,
              Y = u.default(G);
            if (J) {
              var Z = u.default(this).constructor;
              X = Reflect.construct(Y, arguments, Z);
            } else X = Y.apply(this, arguments);
            return s.default(this, X);
          });
      function Q(X) {
        var Y;
        return (
          n.default(this, Q),
          ((Y = K.call(this, X)).toggleStatusBar = function () {
            Y.setState(
              {
                showStatusBar: !Y.state.showStatusBar,
              },
              function () {
                setTimeout(function () {
                  Y.setState({
                    showStatusBar: !Y.state.showStatusBar,
                  });
                }, 50);
              }
            );
          }),
          (Y._setIsDragging = function (Z) {
            Y.setState({
              isDragging: Z,
            });
          }),
          (Y.openSignList = function () {
            Y.setState({
              signListVisible: true,
            });
          }),
          (Y.toggleModal = function () {
            Y.setState({
              signListVisible: !Y.state.signListVisible,
            });
          }),
          (Y.initData = function () {
            var Z = Y.props.login;
            c.AsyncStorage.getItem("loginInfo").then(function (aa) {
              if (aa) {
                var ab = JSON.parse(aa);
                Z(O.API_MEMBER_LOGIN, ab, true);
              }
            });
          }),
          (Y.onRefresh = function () {
            Y.setState(
              {
                isRefreshing: true,
              },
              function () {
                Y.initData(),
                  setTimeout(function () {
                    return Y.setState({
                      isRefreshing: false,
                    });
                  }, 500);
              }
            );
          }),
          (Y.logoutRefresh = function () {
            Y.setState(
              {
                logoutRefreshing: true,
              },
              function () {
                setTimeout(function () {
                  Y.setState({
                    logoutRefreshing: false,
                  });
                }, 500);
              }
            );
          }),
          (Y.renderContent = function (Z) {
            var aa = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              ab =
                "1" === g.darkMode
                  ? {
                      backgroundColor: S.colors.backgroundDark,
                    }
                  : {
                      backgroundColor: "#ececec",
                    };
            return f.default.createElement(
              c.View,
              {
                style: [
                  ab,
                  {
                    flex: 1,
                  },
                ],
              },
              f.default.createElement(Z, aa)
            );
          }),
          (Y.renderHeader = function () {
            var Z = Y.props,
              aa = Z.Member,
              ab = Z.Setting,
              ac = Y.state.scroll.interpolate({
                inputRange: [0, 50, 100],
                outputRange: [0, 0, 1],
                extrapolate: "clamp",
                useNativeDriver: false,
              });
            return f.default.createElement(
              c.View,
              {
                style: U.headerWrapper,
              },
              f.default.createElement(
                c.Animated.View,
                {
                  style: {
                    opacity: ac,
                  },
                },
                aa.isLogin
                  ? f.default.createElement(
                      c.View,
                      {
                        style: v.memberStyle.headerPersonRow,
                      },
                      f.default.createElement(c.Image, {
                        source: {
                          uri: ab.info.img_host + "/media/users/" + aa.memberInfo.photo,
                        },
                        style: v.memberStyle.headerPersonRowAvatar,
                        resizeMode: "cover",
                      }),
                      f.default.createElement(
                        c.View,
                        null,
                        f.default.createElement(
                          c.View,
                          {
                            style: U.headerTextContainer,
                          },
                          f.default.createElement(
                            c.Text,
                            {
                              style: U.headerText,
                            },
                            W.lang("Hi！")
                          ),
                          f.default.createElement(
                            c.Text,
                            {
                              style: U.headerTextBold,
                            },
                            aa.memberInfo.username + " · "
                          ),
                          f.default.createElement(
                            c.Text,
                            {
                              style: U.headerTextSecondary,
                            },
                            aa.memberInfo.level_name
                          )
                        ),
                        f.default.createElement(
                          c.View,
                          {
                            style: U.headerBadgeContainer,
                          },
                          aa.memberInfo.badges &&
                            aa.memberInfo.badges.map(function (ad, ae) {
                              return f.default.createElement(I.default, {
                                key: ae,
                                source: {
                                  uri: ab.info.img_host + ad.content,
                                },
                                style: U.headerBadge,
                              });
                            })
                        )
                      )
                    )
                  : f.default.createElement(
                      c.Text,
                      {
                        style: {
                          color: "white",
                        },
                      },
                      W.lang("請先登入")
                    )
              )
            );
          }),
          (Y.state = {
            showStatusBar: true,
            isRefreshing: false,
            scroll: new c.Animated.Value(0),
            favOnEnd: false,
            isDragging: false,
            signListVisible: false,
            logoutRefreshing: false,
          }),
          (Y.parallax = f.default.createRef()),
          Y
        );
      }
      return (
        o.default(Q, [
          {
            key: "componentDidMount",
            value: function () {
              var X,
                Y,
                Z = this;
              this.state.scroll.addListener(function (ad) {
                var ae = ad.value;
                return (Z._value = ae);
              });
              var aa = this.props.navigation;
              (this._unsubscribe = aa.addListener("focus", this.toggleStatusBar)),
                this.props.Member.isLogin || this.initData();
              var ab = this.props.Notifications,
                ac =
                  (null == ab
                    ? void 0
                    : null == (X = ab.notifications)
                    ? void 0
                    : X.comic_follow) +
                    (null == ab
                      ? void 0
                      : null == (Y = ab.notifications)
                      ? void 0
                      : Y.site_notice) || 0;
              setTimeout(function () {
                ac > 0 && Z.stickyParallax.goToPage(2);
              }, 1000);
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe();
            },
          },
          {
            key: "componentDidUpdate",
            value: function (X) {
              var Y;
              null == (Y = this.parallax) ||
                Y.setNativeProps({
                  scrollEnabled: !this.state.isDragging,
                });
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
                ac = aa.scroll,
                ad = aa.isDragging,
                ae = aa.signListVisible,
                af = aa.isRefreshing,
                ag = aa.logoutRefreshing,
                ah = this.props,
                ai = ah.Member,
                aj = ah.Setting,
                ak = ah.Logout,
                al = ah.Notifications,
                am =
                  (null == al
                    ? void 0
                    : null == (X = al.notifications)
                    ? void 0
                    : X.comic_follow) +
                    (null == al
                      ? void 0
                      : null == (Y = al.notifications)
                      ? void 0
                      : Y.site_notice) || 0;
              return f.default.createElement(
                c.View,
                {
                  style: {
                    flex: 1,
                  },
                },
                f.default.createElement(
                  c.View,
                  {
                    style: {
                      flex: 1,
                      backgroundColor: S.colors.primary,
                    },
                  },
                  ab &&
                    f.default.createElement(c.StatusBar, {
                      backgroundColor: "#323232",
                      translucent: true,
                      barStyle: "light-content",
                      hidden: false,
                    }),
                  ag
                    ? f.default.createElement(P.default, null)
                    : f.default.createElement(h.default, {
                        snapToEdge: false,
                        onRef: function (an) {
                          Z.stickyParallax = an;
                        },
                        scrollRef: function (an) {
                          Z.parallax = an;
                        },
                        foreground: f.default.createElement(C.default, {
                          Member: ai,
                          Setting: aj,
                          Logout: ak,
                          isRefreshing: af,
                          refreshData: this.onRefresh,
                        }),
                        header: this.renderHeader(),
                        parallaxHeight: 300,
                        headerHeight: 79,
                        headerSize: function () {},
                        disableScroll: ad,
                        bounces: false,
                        scrollEvent: c.Animated.event(
                          [
                            {
                              nativeEvent: {
                                contentOffset: {
                                  y: ac,
                                },
                              },
                            },
                          ],
                          {
                            useNativeDriver: false,
                          }
                        ),
                        refreshControl:
                          "android" === c.Platform.OS
                            ? f.default.createElement(c.RefreshControl, {
                                refreshing: af,
                                onRefresh: this.onRefresh,
                                progressViewOffset: 10,
                              })
                            : null,
                        tabs: [
                          {
                            title: W.lang("我的收藏"),
                            content: this.renderContent(x.default, {
                              favOnEnd: this.state.favOnEnd,
                            }),
                          },
                          {
                            title: W.lang("標籤收藏"),
                            content: this.renderContent(E.default),
                          },
                          {
                            content: this.renderContent(R.default),
                            icon: f.default.createElement(
                              c.View,
                              {
                                style: {
                                  flexDirection: "row",
                                  alignItems: "center",
                                  paddingHorizontal: 12,
                                  paddingVertical: 4,
                                },
                              },
                              f.default.createElement(
                                c.Text,
                                {
                                  style: {
                                    fontSize: 14,
                                    lineHeight: 18,
                                    color: "white",
                                  },
                                },
                                W.lang("信箱")
                              ),
                              am > 0 &&
                                ai.isLogin &&
                                f.default.createElement(
                                  c.View,
                                  {
                                    style: U.unreadBadge,
                                  },
                                  f.default.createElement(
                                    c.Text,
                                    {
                                      style: U.unreadText,
                                    },
                                    am > 99 ? "99+" : am
                                  )
                                )
                            ),
                          },
                          {
                            title: W.lang("追蹤連載"),
                            content: this.renderContent(T.default),
                          },
                          {
                            title: W.lang("成就任務"),
                            content: this.renderContent(k.default, {
                              _setIsDragging: this._setIsDragging,
                            }),
                          },
                          {
                            title: W.lang("簽到活動"),
                            content: this.renderContent(_.default, {
                              openSignList: this.openSignList,
                            }),
                          },
                          {
                            title: W.lang("觀看紀錄"),
                            content: this.renderContent(B.default),
                          },
                          {
                            title: W.lang("留言紀錄"),
                            content: this.renderContent(M.default),
                          },
                          {
                            title: W.lang("個人資料"),
                            content: this.renderContent(D.default, {
                              Member: ai,
                              Setting: aj,
                            }),
                          },
                          {
                            title: W.lang("設定"),
                            content: this.renderContent(V.default, {
                              onRefresh: this.logoutRefresh,
                              Setting: aj,
                            }),
                          },
                        ],
                        contentContainerStyles:
                          "1" === g.darkMode
                            ? {
                                backgroundColor: S.colors.primaryDark,
                              }
                            : {},
                        tabTextStyle: U.tabText,
                        tabTextContainerStyle: U.tabTextContainerStyle,
                        tabTextContainerActiveStyle: U.tabTextContainerActiveStyle,
                        tabsContainerBackgroundColor: "#323232",
                        tabsWrapperStyle: U.tabsWrapper,
                      }),
                  f.default.createElement(z.default, {
                    isVisible: ae,
                    toggleModal: this.toggleModal,
                  }),
                  !af &&
                    f.default.createElement(L.default, {
                      width: w.default.window.width,
                      height: (w.default.window.width / 728) * 90,
                      group: "app_member_tab_top",
                      isCanClose: true,
                    })
                )
              );
            },
          },
        ]),
        Q
      );
    })(f.Component),
    F = p.connect(
      function (q) {
        return {
          Member: q.Member,
          Setting: q.Setting,
          Favorite: q.Favorite,
          Notifications: q.Notifications,
        };
      },
      function (q) {
        return {
          login: function (G, J, K) {
            return q(b.login(G, J, K));
          },
          favorite: function (G, J) {
            return q(y.favorite(G, J));
          },
          setMemberInfo: function (G) {
            return q(b.setMemberInfo(G));
          },
        };
      }
    )(N);
  e.default = F;
  var U = c.StyleSheet.create({
    headerWrapper: {
      width: w.default.window.width,
      height: 79,
      backgroundColor: "#323232",
      justifyContent: "center",
      alignItems: "center",
    },
    headerTextContainer: {
      flexDirection: "row",
      marginLeft: 15,
      marginTop: 10,
    },
    headerText: {
      fontSize: 13,
      color: "white",
    },
    headerTextBold: {
      fontSize: 13,
      color: "white",
      fontWeight: "bold",
    },
    headerTextSecondary: {
      fontSize: 13,
      color: S.colors.secondary,
    },
    headerBadgeContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginTop: 5,
    },
    headerBadge: {
      width: 20,
      height: 20,
      alignSelf: "center",
      marginRight: 7,
    },
    tabText: {
      fontSize: 14,
      lineHeight: 18,
      paddingHorizontal: 12,
      paddingVertical: 8,
      color: "white",
    },
    tabTextContainerStyle: {
      backgroundColor: "transparent",
      borderTopLeftRadius: 7,
      borderTopRightRadius: 7,
    },
    tabTextContainerActiveStyle: {
      backgroundColor: "#232323",
      borderBottomWidth: 3,
      borderBottomColor: S.colors.secondary,
      borderStyle: "solid",
    },
    tabsWrapper: {
      paddingVertical: 10,
    },
    unreadBadge: {
      backgroundColor: "red",
      width: 25,
      height: 25,
      borderRadius: 15,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 5,
    },
    unreadText: {
      color: "white",
      fontSize: 12,
      fontWeight: "bold",
    },
  });
}
