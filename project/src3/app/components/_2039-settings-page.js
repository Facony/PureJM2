/*!
 * module 2039
 * deps: [1,440,481,155,156,157,159,162,55,2,810,827,729,826,2040,647,731,410,650,1629,651,825,648,655]
 */
export default function __module_2039__(g, r, i, a, m, e, d) {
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
    f = t(r(d[7])),
    p = I(r(d[8])),
    h = r(d[9]),
    y = t(r(d[10])),
    k = t(r(d[11])),
    M = r(d[12]),
    b = t(r(d[13])),
    v = r(d[14]),
    w = r(d[15]),
    S = r(d[16]),
    _ = r(d[17]),
    R = I(r(d[18])),
    V = t(r(d[19])),
    L = r(d[20]),
    E = I(r(d[21])),
    P = t(r(d[22])),
    D = r(d[23]);
  function A(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (A = function (F) {
      return F ? z : q;
    })(j);
  }
  function I(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = A(q);
    if (z && z.has(j)) return z.get(j);
    var F = {},
      G = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var H in j)
      if ("default" !== H && Object.prototype.hasOwnProperty.call(j, H)) {
        var J = G ? Object.getOwnPropertyDescriptor(j, H) : null;
        J && (J.get || J.set) ? Object.defineProperty(F, H, J) : (F[H] = j[H]);
      }
    return (F.default = j), z && z.set(j, F), F;
  }
  function C() {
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
  var x = (function (j) {
      u.default(G, j);
      var q,
        z,
        F =
          ((q = G),
          (z = C()),
          function () {
            var H,
              J = f.default(q);
            if (z) {
              var K = f.default(this).constructor;
              H = Reflect.construct(J, arguments, K);
            } else H = J.apply(this, arguments);
            return c.default(this, H);
          });
      function G() {
        var H;
        l.default(this, G);
        for (var J = arguments.length, K = new Array(J), N = 0; N < J; N++)
          K[N] = arguments[N];
        return (
          ((H = F.call.apply(F, [this].concat(K))).state = {
            isLangsModalVisible: false,
            isShuntVisible: false,
            isLogoutVisible: false,
            isBulletinVisible: false,
            isDarkModeVisible: false,
            isAdShow: false,
            currentShunt: 1,
            currentDarkMode: "0",
            exchange_link: [],
            bulletin: L.lang("加載中..."),
          }),
          (H.getAdData = function (O) {
            h.AsyncStorage.getItem(O.group).then(function (Q) {
              var U = Q ? JSON.parse(Q) : [];
              if (U.ad_version && U.ad_version === g.ad_cache_version)
                H.setState(o.default({}, O.group, U.ad_data));
              else {
                var W = O.type,
                  X = O.group;
                P.default.fetchSkipEc(
                  R.API_ADVERTISE,
                  {
                    type: W,
                    group: X,
                    v: g.ad_cache_version,
                    lang: D.getLanguage(),
                    ipcountry: D.getIpCountry(),
                  },
                  function (Y) {
                    var Z, aa;
                    if (
                      Y.data &&
                      ((null == (Z = Y.data)
                        ? void 0
                        : null == (aa = Z.adv)
                        ? void 0
                        : aa.length) > 0 ||
                        Y.data.content)
                    ) {
                      var ab, ac;
                      if (
                        (null == (ab = Y.data)
                          ? void 0
                          : null == (ac = ab.adv)
                          ? void 0
                          : ac.length) > 0
                      ) {
                        H.setState(o.default({}, X, Y.data.adv));
                        var ad = {
                          ad_version: g.ad_cache_version,
                          ad_data: Y.data.adv,
                          group: X,
                        };
                        H.setAdData(ad);
                      }
                      if (Y.data.content) {
                        H.setState(o.default({}, X, Y.data.content));
                        var ae = {
                          ad_version: g.ad_cache_version,
                          ad_data: Y.data.content,
                          group: X,
                        };
                        H.setAdData(ae);
                      }
                    }
                  }
                );
              }
            });
          }),
          (H.setAdData = function (O) {
            "" !== O && h.AsyncStorage.setItem(O.group, JSON.stringify(O));
          }),
          (H.toggleModal = function (O) {
            "isBulletinVisible" !== O ||
              H.state.isBulletinVisible ||
              H.getAdData({
                type: "text",
                group: "bulletin",
                v: g.ad_cache_version,
              }),
              H.setState(function (Q) {
                return o.default({}, O, !Q[O]);
              });
          }),
          (H.confirmLangs = function (O) {
            h.AsyncStorage.setItem("lang", O).then(function () {
              (g.currentLang = O),
                H.forceUpdate(),
                H.props.onRefresh(),
                E.navigate("Member");
              var Q = H.props.setLang,
                U = "zh_CN" === O ? "cn_CS" : "cn_CT";
              Q(
                R.API_APP_SETTING,
                {
                  language: U,
                },
                O
              );
            });
          }),
          (H.getShunt = function () {
            h.AsyncStorage.getItem("shunt").then(function (O) {
              H._isMounted &&
                H.setState({
                  currentShunt: parseInt(null != O ? O : 1),
                });
            });
          }),
          (H.confirmShunt = function (O) {
            h.AsyncStorage.setItem("shunt", String(O)).then(function () {
              var Q = H.props.setting;
              H._isMounted &&
                H.setState({
                  currentShunt: parseInt(O),
                }),
                Q(
                  R.API_APP_SETTING,
                  {
                    app_img_shunt: O,
                  },
                  true
                );
            });
          }),
          (H.getDarkMode = function () {
            h.AsyncStorage.getItem("dark_mode").then(function (O) {
              H._isMounted &&
                H.setState({
                  currentDarkMode: null != O ? O : "0",
                });
            });
          }),
          (H.confirmDarkMode = function (O) {
            (g.darkMode = O),
              H.forceUpdate(),
              H.props.onRefresh(),
              E.navigate("Splash"),
              h.AsyncStorage.setItem("dark_mode", String(O)).then(function () {
                H._isMounted &&
                  H.setState({
                    currentDarkMode: O,
                  }),
                  H.props.setDark(
                    R.API_APP_SETTING,
                    {
                      darkMode: O,
                    },
                    O
                  );
              });
          }),
          (H.confirmLogout = function () {
            var O = H.props,
              Q = O.logout,
              U = O.setMemberInfo;
            Q(R.API_MEMBER_LOOUT, {}, true), H.removeAccount(H.props.onRefresh()), U({});
          }),
          (H.removeAccount = function () {
            return n.default.async(
              function (O) {
                for (;;)
                  switch ((O.prev = O.next)) {
                    case 0:
                      return (
                        (O.next = 2),
                        n.default.awrap(h.AsyncStorage.removeItem("loginInfo"))
                      );
                    case 2:
                    case "end":
                      return O.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (H.closePopBanner = function () {
            H.setState({
              isAdShow: false,
            });
          }),
          H
        );
      }
      return (
        s.default(G, [
          {
            key: "componentDidMount",
            value: function () {
              (this._isMounted = true),
                this.getShunt(),
                this.getAdData({
                  type: "link",
                  group: "exchange_link",
                  v: g.ad_cache_version,
                });
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._isMounted = false;
            },
          },
          {
            key: "componentDidUpdate",
            value: function (H) {
              var J = this.props,
                K = J.Logout,
                N = J.setMemberInfo;
              true === H.Logout.isLoading && K.isLoading && N({});
            },
          },
          {
            key: "render",
            value: function () {
              var H = this,
                J = this.state,
                K = J.isLangsModalVisible,
                N = J.isShuntVisible,
                O = J.isLogoutVisible,
                Q = J.isBulletinVisible,
                U = J.isAdShow,
                W = J.isDarkModeVisible,
                X = J.exchange_link,
                Y = J.bulletin,
                Z = this.props,
                aa = Z.Member,
                ab = Z.Setting,
                ac = [
                  {
                    title: L.lang("繁體中文"),
                    key: "zh_TW",
                  },
                  {
                    title: L.lang("簡體中文"),
                    key: "zh_CN",
                  },
                ],
                ad = ab.info.app_shunts,
                ae = aa.isLogin,
                af = [
                  {
                    title: L.lang("查看進版文章"),
                    onPress: function () {
                      H.toggleModal("isBulletinVisible");
                    },
                  },
                  {
                    title: L.lang("查看JM公告"),
                    onPress: function () {
                      return h.Linking.openURL("https://trello.com/b/McDZAm8C/");
                    },
                  },
                  {
                    title: L.lang("查看網址發布頁"),
                    onPress: function () {
                      return h.Linking.openURL("https://jm365.work/AwNzE2");
                    },
                  },
                ],
                ag = function (ah) {
                  var ai = ah.title,
                    aj = ah.onPress,
                    ak = ah.content,
                    al = ah.icon;
                  return p.default.createElement(
                    h.View,
                    {
                      style: [
                        B.infoRow,
                        "1" === g.darkMode
                          ? {
                              backgroundColor: M.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    p.default.createElement(
                      h.Text,
                      {
                        style: [
                          B.infoRowLeft,
                          "1" === g.darkMode
                            ? {
                                color: M.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      ai
                    ),
                    p.default.createElement(
                      h.TouchableHighlight,
                      {
                        style: B.infoRowRightButton,
                        onPress: aj,
                      },
                      p.default.createElement(
                        h.View,
                        {
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        p.default.createElement(
                          h.Text,
                          {
                            style: al ? B.infoRowRightButtonText : B.settingRowRightText,
                          },
                          ak
                        ),
                        al &&
                          p.default.createElement(y.default, {
                            style: {
                              marginHorizontal: 5,
                            },
                            color: "1" === g.darkMode ? "white" : "black",
                            name: "chevron-right",
                            size: 12,
                          })
                      )
                    )
                  );
                };
              return p.default.createElement(
                h.View,
                {
                  style: [
                    B.infoPanel,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: M.colors.primaryDark,
                        }
                      : {},
                  ],
                },
                p.default.createElement(b.default, {
                  title: "" + L.lang("使用語言"),
                  currentValue: "" + g.currentLang,
                  isModalVisible: K,
                  options: ac,
                  toggleModal: function () {
                    H.toggleModal("isLangsModalVisible");
                  },
                  confirmCallback: this.confirmLangs,
                }),
                p.default.createElement(b.default, {
                  title: "" + L.lang("切換圖源，加速你的體驗"),
                  currentValue: this.state.currentShunt,
                  cancelText: L.lang("我覺得現在很快了"),
                  ignoreConfirm: true,
                  isModalVisible: N,
                  options: ad,
                  toggleModal: function () {
                    H.toggleModal("isShuntVisible");
                  },
                  confirmCallback: this.confirmShunt,
                }),
                p.default.createElement(b.default, {
                  title: "" + L.lang("夜間模式"),
                  currentValue: "" + g.darkMode,
                  isModalVisible: W,
                  options: [
                    {
                      key: "0",
                      title: L.lang("關閉"),
                    },
                    {
                      key: "1",
                      title: L.lang("開啟"),
                    },
                  ],
                  toggleModal: function () {
                    return H.toggleModal("isDarkModeVisible");
                  },
                  confirmCallback: this.confirmDarkMode,
                }),
                p.default.createElement(b.default, {
                  cancelText: "" + L.lang("沒事"),
                  isModalVisible: O,
                  content: "" + L.lang("確認要登出帳號嗎?"),
                  toggleModal: function () {
                    H.toggleModal("isLogoutVisible");
                  },
                  confirmCallback: this.confirmLogout,
                }),
                p.default.createElement(b.default, {
                  titleStyle: {
                    color: "black",
                  },
                  rightCloseColor: "black",
                  containerStyle: {
                    backgroundColor: "white",
                  },
                  isModalVisible: Q,
                  title: L.lang("公告"),
                  type: "html",
                  content: {
                    html: Y,
                  },
                  toggleModal: function () {
                    H.toggleModal("isBulletinVisible");
                  },
                }),
                p.default.createElement(
                  k.default,
                  {
                    isVisible: U,
                    swipeDirection: ["up", "left", "right", "down"],
                    useNativeDriver: true,
                  },
                  p.default.createElement(
                    h.View,
                    {
                      style: {
                        padding: 10,
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    },
                    p.default.createElement(V.default, {
                      width: 300,
                      height: 250,
                      group: "setting-ad",
                      closeCallBack: this.closePopBanner,
                      isCanClose: true,
                    })
                  )
                ),
                p.default.createElement(
                  h.View,
                  {
                    style: B.settingRow,
                  },
                  af.map(function (ah, ai) {
                    return p.default.createElement(ag, {
                      key: ai,
                      title: 0 === ai && L.lang("最新消息"),
                      onPress: ah.onPress,
                      content: L.lang("" + ah.title),
                    });
                  })
                ),
                X.length > 0 &&
                  p.default.createElement(
                    h.View,
                    {
                      style: B.settingRow,
                    },
                    X.map(function (ah, ai) {
                      return p.default.createElement(ag, {
                        key: ai,
                        title: 0 === ai && L.lang("友站連結"),
                        onPress: function () {
                          return h.Linking.openURL(ah.link);
                        },
                        content: L.lang("" + ah.title),
                      });
                    })
                  ),
                p.default.createElement(
                  h.View,
                  {
                    style: B.settingRow,
                  },
                  p.default.createElement(ag, {
                    title: L.lang("使用語言"),
                    onPress: function () {
                      H.toggleModal("isLangsModalVisible");
                    },
                    content:
                      "zh_CN" === g.currentLang ? L.lang("簡體中文") : L.lang("繁體中文"),
                    icon: true,
                  }),
                  p.default.createElement(ag, {
                    title: L.lang("切換圖源"),
                    onPress: function () {
                      H.toggleModal("isShuntVisible");
                    },
                    content: L.lang("切換圖源"),
                    icon: true,
                  }),
                  p.default.createElement(ag, {
                    title: L.lang("夜間模式"),
                    onPress: function () {
                      H.toggleModal("isDarkModeVisible");
                    },
                    content: "0" === g.darkMode ? L.lang("關閉") : L.lang("開啟"),
                    icon: true,
                  })
                ),
                p.default.createElement(
                  h.View,
                  {
                    style: B.settingRow,
                  },
                  p.default.createElement(ag, {
                    title: L.lang("贊助禁漫"),
                    onPress: function () {
                      return h.Linking.openURL("https://jm365.work/dFTN82");
                    },
                    content: L.lang("打賞禁漫"),
                  }),
                  p.default.createElement(ag, {
                    title: L.lang(""),
                    onPress: function () {
                      return H.setState({
                        isAdShow: true,
                      });
                    },
                    content: L.lang("觀看廣告"),
                  })
                ),
                p.default.createElement(
                  h.View,
                  {
                    style: B.settingRow,
                  },
                  p.default.createElement(ag, {
                    title: L.lang("聯絡禁漫"),
                    onPress: function () {
                      return h.Linking.openURL("mailto:www18comic@gmail.com");
                    },
                    content: L.lang("廣告洽詢"),
                  })
                ),
                ae &&
                  p.default.createElement(
                    h.View,
                    {
                      style: [
                        B.logoutRow,
                        "1" === g.darkMode
                          ? {
                              backgroundColor: M.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    p.default.createElement(
                      h.TouchableHighlight,
                      {
                        style: B.logoutItem,
                        onPress: function () {
                          H.toggleModal("isLogoutVisible");
                        },
                      },
                      p.default.createElement(
                        h.Text,
                        {
                          style: B.logoutText,
                        },
                        L.lang("會員登出")
                      )
                    )
                  )
              );
            },
          },
        ]),
        G
      );
    })(p.Component),
    T = _.connect(
      function (j) {
        return {
          Logout: j.Logout,
          Member: j.Member,
          Setting: j.Setting,
        };
      },
      {
        logout: v.logout,
        setMemberInfo: S.setMemberInfo,
        setLang: w.setLang,
        setting: w.setting,
        setDark: w.setDark,
      }
    )(x);
  e.default = T;
  var B = h.StyleSheet.create({
    infoPanel: {
      backgroundColor: "#ececec",
      flex: 1,
      paddingTop: 15,
      paddingBottom: 40,
    },
    infoRow: {
      flexDirection: "row",
      marginBottom: 1,
      backgroundColor: "white",
      paddingLeft: 5,
      paddingRight: 5,
      justifyContent: "space-between",
    },
    infoRowLeft: {
      padding: 10,
      fontSize: 14,
    },
    infoRowRight: {
      padding: 10,
      fontSize: 14,
    },
    infoRowRightButton: {
      marginLeft: 10,
    },
    infoRowRightButtonText: {
      fontSize: 14,
      padding: 10,
      color: M.colors.secondary,
    },
    settingRowRightText: {
      fontSize: 14,
      padding: 10,
      color: "#7F7F7F",
    },
    settingRow: {
      marginBottom: 15,
    },
    logoutRow: {
      backgroundColor: "white",
      justifyContent: "center",
      flexDirection: "row",
    },
    logoutItem: {
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
      flex: 1,
    },
    logoutText: {
      color: M.colors.secondary,
      textAlign: "center",
      padding: 15,
    },
  });
}
