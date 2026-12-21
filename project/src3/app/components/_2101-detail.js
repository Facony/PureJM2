/*!
 * module 2101
 * deps: []
 */
export default function __module_2101__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    s = t(r(d[6])),
    f = A(r(d[7])),
    p = r(d[8]),
    h = t(r(d[9])),
    b = r(d[10]),
    w = A(r(d[11])),
    y = r(d[12]),
    v = t(r(d[13])),
    k = t(r(d[14])),
    S = t(r(d[15])),
    E = t(r(d[16])),
    x = t(r(d[17])),
    _ = t(r(d[18])),
    T = t(r(d[19])),
    D = t(r(d[20])),
    C = r(d[21]),
    M = r(d[22]),
    O = A(r(d[23])),
    P = t(r(d[24]));
  function V(q) {
    if ("function" != typeof WeakMap) return null;
    var z = new WeakMap(),
      F = new WeakMap();
    return (V = function (G) {
      return G ? F : z;
    })(q);
  }
  function A(q, z) {
    if (!z && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var F = V(z);
    if (F && F.has(q)) return F.get(q);
    var G = {},
      H = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var J in q)
      if ("default" !== J && Object.prototype.hasOwnProperty.call(q, J)) {
        var K = H ? Object.getOwnPropertyDescriptor(q, J) : null;
        K && (K.get || K.set) ? Object.defineProperty(G, J, K) : (G[J] = q[J]);
      }
    return (G.default = q), F && F.set(q, G), G;
  }
  function L() {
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
  var R = {
      id: 0,
    },
    B = (function (q) {
      u.default(H, q);
      var z,
        F,
        G =
          ((z = H),
          (F = L()),
          function () {
            var J,
              K = s.default(z);
            if (F) {
              var N = s.default(this).constructor;
              J = Reflect.construct(K, arguments, N);
            } else J = K.apply(this, arguments);
            return c.default(this, J);
          });
      function H(J) {
        var K;
        return (
          o.default(this, H),
          ((K = G.call(this, J)).addEvent = function () {
            var N, Q, U;
            return n.default.async(
              function (W) {
                for (;;)
                  switch ((W.prev = W.next)) {
                    case 0:
                      return (
                        (N = K.props),
                        (Q = N.route),
                        (U = N.Detail),
                        (W.next = 3),
                        n.default.awrap(
                          T.default().logEvent("ComicDetail", {
                            id: Q.params.id,
                            name: U.detailList.name,
                          })
                        )
                      );
                    case 3:
                    case "end":
                      return W.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (K.renderIntro = function () {
            var N = K.props.Detail.detailList;
            return f.default.createElement(
              p.View,
              {
                style: j.container,
              },
              f.default.createElement(D.default, {
                width: _.default.window.width,
                height: (_.default.window.width / 728) * 90,
                group: "app_detail_tab_bottom",
              }),
              f.default.createElement(k.default, {
                goToPage: function () {
                  return K.parallax.goToPage(2);
                },
                data: N || [],
                handleModal: K.handleModal,
              }),
              f.default.createElement(D.default, {
                width: _.default.window.width,
                height: (_.default.window.width / 728) * 90,
                group: "app_detail_introduction_bottom",
              })
            );
          }),
          (K.renderList = function () {
            var N = K.props.Detail.detailList,
              Q = K.state.reload;
            return f.default.createElement(
              p.View,
              {
                style: [j.container, "1" === g.darkMode ? j.darkBackground : {}],
              },
              f.default.createElement(D.default, {
                width: _.default.window.width,
                height: (_.default.window.width / 728) * 90,
                group: "app_detail_tab_bottom",
              }),
              !Q &&
                f.default.createElement(S.default, {
                  navigation: K.props.navigation,
                  data: N,
                  showDefault: true,
                }),
              f.default.createElement(D.default, {
                width: _.default.window.width,
                height: (_.default.window.width / 728) * 90,
                group: "app_detail_introduction_bottom",
              })
            );
          }),
          (K.renderComment = function () {
            var N = K.props.Detail,
              Q = K.state.commentOnEnd,
              U = N.detailList;
            return f.default.createElement(
              p.View,
              {
                style: j.container,
              },
              f.default.createElement(D.default, {
                width: _.default.window.width,
                height: (_.default.window.width / 728) * 90,
                group: "app_detail_tab_bottom",
              }),
              f.default.createElement(
                p.View,
                {
                  style: [j.commentContainer, "1" === g.darkMode ? j.darkBackground : {}],
                },
                f.default.createElement(
                  p.Text,
                  {
                    style: "1" === g.darkMode ? j.darkText : {},
                  },
                  C.lang("請遵守"),
                  f.default.createElement(
                    p.Text,
                    {
                      style: j.secondaryText,
                    },
                    C.lang("《社群規範》")
                  ),
                  C.lang(
                    "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
                  )
                )
              ),
              f.default.createElement(E.default, {
                commentOnEnd: Q,
                bounces: false,
                mode: "manhua",
                aid: U.id,
                scrollEnabled: false,
                footerInputContainerStyle: j.footerInputContainerStyle,
              }),
              f.default.createElement(D.default, {
                width: _.default.window.width,
                height: (_.default.window.width / 728) * 90,
                group: "app_detail_introduction_bottom",
              })
            );
          }),
          (K.renderForeground = function () {
            var N,
              Q = K.props,
              U = Q.Detail,
              W = Q.Setting,
              X = Q.Member,
              Y = K.state.reload,
              Z = U.detailList,
              aa = Math.floor(0.45 * _.default.window.height),
              ab = W.info.img_host + "/media/albums/" + Z.id + ".jpg?v=" + Z.addtime;
            return (
              !Y &&
              f.default.createElement(x.default, {
                navigation: K.props.navigation,
                backgroundHeight: aa,
                preview_image: ab,
                data: Z,
                Setting: W,
                refreshData: K.initData,
                memberCoin:
                  null == X ? void 0 : null == (N = X.memberInfo) ? void 0 : N.coin,
                handleModal: K.handleModal,
              })
            );
          }),
          (K.renderHeader = function () {
            return f.default.createElement(f.default.Fragment, null);
          }),
          (K.handleModal = function () {
            K.setState({
              modalVisible: !K.state.modalVisible,
            });
          }),
          (K.initData = function () {
            var N = K.props.detail;
            (R.id = K.props.route.params.id), N(w.API_COMBIC_DETAIL, R, true);
          }),
          (K.state = {
            dataSource: {},
            positionY: 0,
            reload: false,
            scroll: new p.Animated.Value(0),
            commentOnEnd: false,
            isReady: false,
            modalVisible: false,
          }),
          (K.scrollTabViewRef = f.default.createRef({})),
          K
        );
      }
      return (
        l.default(H, [
          {
            key: "componentDidMount",
            value: function () {
              var J = this;
              this.state.scroll.addListener(function (N) {
                var Q = N.value;
                return (J._value = Q);
              });
              var K = this.props.navigation;
              (R.id = this.props.route.params.id),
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
                        });
                      }, 100);
                    }
                  );
                })),
                setTimeout(function () {
                  return J.setState({
                    isReady: true,
                  });
                }, 1000);
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe && this._unsubscribe();
            },
          },
          {
            key: "componentDidUpdate",
            value: function (J, K) {
              var N,
                Q,
                U,
                W = this,
                X = this.props.Detail,
                Y = this.state.isReady;
              J.route.params.id !== this.props.route.params.id &&
                (this.initData(), this.addEvent()),
                (null == (N = J.Detail)
                  ? void 0
                  : null == (Q = N.detailList)
                  ? void 0
                  : Q.id) !==
                  (null == X ? void 0 : null == (U = X.detailList) ? void 0 : U.id) &&
                  this.setState(
                    {
                      reload: true,
                    },
                    function () {
                      setTimeout(function () {
                        W.setState({
                          reload: false,
                        });
                      }, 100);
                    }
                  ),
                K.isReady ||
                  !Y ||
                  X.detailList ||
                  p.Alert.alert(
                    C.lang("提示"),
                    C.lang("查無此漫畫"),
                    [
                      {
                        text: "OK",
                        onPress: function () {
                          return O.goBack();
                        },
                      },
                    ],
                    {
                      cancelable: false,
                    }
                  );
            },
          },
          {
            key: "render",
            value: function () {
              var J,
                K = this,
                N = this.props,
                Q = N.Detail,
                U = N.Member,
                W = this.state,
                X = W.scroll,
                Y = W.commentOnEnd,
                Z = W.isReady,
                aa = W.modalVisible,
                ab = Math.floor(0.35 * _.default.window.height);
              return f.default.createElement(
                p.SafeAreaView,
                {
                  style: j.AndroidSafeArea,
                },
                f.default.createElement(P.default, {
                  modalVisible: aa,
                  data: Q.detailList,
                  memberCoin:
                    null == U ? void 0 : null == (J = U.memberInfo) ? void 0 : J.coin,
                  handleModal: this.handleModal,
                  refreshData: this.initData,
                }),
                f.default.createElement(
                  p.View,
                  {
                    style: [j.flex, "1" === g.darkMode ? j.darkBackground : {}],
                  },
                  f.default.createElement(p.StatusBar, {
                    backgroundColor:
                      this.state.positionY >= ab
                        ? "rgba(35, 35, 35, 1)"
                        : "rgba(35, 35, 35, 0)",
                    translucent: true,
                    barStyle: "light-content",
                    hidden: false,
                  }),
                  !Z || Q.isLoading
                    ? f.default.createElement(v.default, null)
                    : f.default.createElement(h.default, {
                        onRef: function (ac) {
                          K.parallax = ac;
                        },
                        scrollRef: function (ac) {
                          K.parallax = ac;
                        },
                        foreground: this.renderForeground(),
                        header: this.renderHeader(),
                        parallaxHeight: 0.45 * _.default.window.height,
                        headerHeight: 0,
                        headerSize: function () {},
                        onEndReached: function () {
                          return K.setState({
                            commentOnEnd: !Y,
                          });
                        },
                        bounces: false,
                        snapToEdge: false,
                        disableScroll: "android" === p.Platform.OS,
                        scrollEvent: p.Animated.event(
                          [
                            {
                              nativeEvent: {
                                contentOffset: {
                                  y: X,
                                },
                              },
                            },
                          ],
                          {
                            useNativeDriver: false,
                          }
                        ),
                        tabs: [
                          {
                            title: C.lang("漫畫介紹"),
                            content: this.renderIntro(),
                          },
                          {
                            title: C.lang("目錄"),
                            content: this.renderList(),
                          },
                          {
                            title: C.lang("評論"),
                            content: this.renderComment(),
                          },
                        ],
                        contentContainerStyles:
                          "1" === g.darkMode
                            ? {
                                backgroundColor: M.colors.primaryDark,
                              }
                            : {},
                        tabTextContainerStyle: j.tabTextContainerStyle,
                        tabTextContainerActiveStyle: j.tabTextContainerActiveStyle,
                        tabTextStyle: "1" === g.darkMode ? j.darkTabText : j.lightTabText,
                        tabsContainerBackgroundColor:
                          "1" === g.darkMode ? M.colors.primaryDark : M.colors.primary,
                        tabsWrapperStyle: j.tabWrapperStyle,
                        tabTextActiveStyle:
                          "1" === g.darkMode
                            ? {
                                color: M.colors.textPrimaryDark,
                              }
                            : {
                                color: "black",
                              },
                      })
                )
              );
            },
          },
        ]),
        H
      );
    })(f.Component),
    I = b.connect(
      function (q) {
        return {
          Detail: q.Detail,
          Setting: q.Setting,
          Member: q.Member,
        };
      },
      {
        detail: y.detail,
      }
    )(B);
  e.default = I;
  var j = p.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: M.colors.main,
      paddingTop: "android" === p.Platform.OS ? p.StatusBar.currentHeight : 0,
    },
    container: {
      backgroundColor: "#ececec",
      flex: 1,
    },
    darkBackground: {
      backgroundColor: M.colors.backgroundDark,
    },
    commentContainer: {
      padding: 10,
    },
    darkText: {
      color: M.colors.textPrimaryDark,
    },
    secondaryText: {
      color: M.colors.secondary,
    },
    footerInputContainerStyle: {
      position: "relative",
      top: 0,
    },
    flex: {
      flex: 1,
      backgroundColor: M.colors.primary,
    },
    tabWrapperStyle: {
      paddingVertical: 10,
    },
    tabTextContainerStyle: {
      width: 0.3 * _.default.window.width,
    },
    tabTextContainerActiveStyle: {
      borderBottomWidth: 3,
      borderBottomColor: M.colors.secondary,
      borderStyle: "solid",
    },
    darkTabText: {
      color: M.colors.primary,
      fontSize: 14,
      lineHeight: 18,
      paddingVertical: 8,
    },
    lightTabText: {
      color: M.colors.tertiary,
      fontSize: 14,
      lineHeight: 18,
      paddingVertical: 8,
    },
  });
}
