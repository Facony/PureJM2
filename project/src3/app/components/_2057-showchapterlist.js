/*!
 * module 2057
 * deps: []
 */
export default function __module_2057__(g, r, i, a, m, e, d) {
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
    p = t(r(d[9])),
    y = t(r(d[10])),
    w = r(d[11]),
    b = t(r(d[12])),
    E = t(r(d[13])),
    x = t(r(d[14])),
    C = z(r(d[15])),
    k = t(r(d[16])),
    S = r(d[17]),
    T = t(r(d[18])),
    v = r(d[19]),
    I = r(d[20]),
    P = r(d[21]),
    B = z(r(d[22])),
    V = t(r(d[23])),
    L = r(d[24]),
    R = t(r(d[25]));
  function O(q) {
    if ("function" != typeof WeakMap) return null;
    var A = new WeakMap(),
      F = new WeakMap();
    return (O = function (G) {
      return G ? F : A;
    })(q);
  }
  function z(q, A) {
    if (!A && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var F = O(A);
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
  function _() {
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
  C.initializeRegistryWithDefinitions({
    slideInBottomTab: {
      from: {
        translateY: 0,
        opacity: 0,
        zIndex: -1,
      },
      to: {
        translateY: -y.default.window.height + h.StatusBar.currentHeight + 150,
        opacity: 1,
        zIndex: 99,
      },
    },
    slideOutBottomTab: {
      from: {
        translateY: -y.default.window.height + h.StatusBar.currentHeight + 150,
        opacity: 1,
        zIndex: 99,
      },
      to: {
        translateY: 0,
        opacity: 0,
        zIndex: -1,
      },
    },
  });
  var D = (function (q) {
      s.default(H, q);
      var A,
        F,
        G =
          ((A = H),
          (F = _()),
          function () {
            var J,
              K = c.default(A);
            if (F) {
              var N = c.default(this).constructor;
              J = Reflect.construct(K, arguments, N);
            } else J = K.apply(this, arguments);
            return u.default(this, J);
          });
      function H(J) {
        var K;
        return (
          o.default(this, H),
          ((K = G.call(this, J)).handleChapterListRef = {}),
          (K.handleCommentListRef = {}),
          (K.CurrentPageTimeoutId = null),
          (K.getShunt = function () {
            h.AsyncStorage.getItem("shunt").then(function (N) {
              K._isMounted &&
                K.setState({
                  currentShunt: parseInt(null != N ? N : 1, 10),
                });
            });
          }),
          (K.confirmShunt = function (N) {
            K.setState({
              isVisible: false,
            }),
              h.AsyncStorage.setItem("shunt", String(N)).then(function () {
                var Q = K.props.setting;
                K._isMounted &&
                  K.setState({
                    currentShunt: parseInt(N, 10),
                  }),
                  Q(
                    v.API_APP_SETTING,
                    {
                      app_img_shunt: N,
                    },
                    true
                  );
              }),
              K.props.refresh(N);
          }),
          (K.expressWay = function () {
            "off" === K.state.express && K.props.expressWayOn("on"),
              K.setState({
                express: "on",
                isVisible: false,
              }),
              K.addEvent("express");
          }),
          (K.onChangeValue = function (N) {
            K.setState(
              {
                currentShunt: N,
              },
              function () {
                return K.addEvent(N);
              }
            ),
              K.props.expressWayOn("off"),
              K.setState({
                express: "off",
              }),
              K.confirmShunt(N);
          }),
          (K.addEvent = function (N) {
            var Q;
            return n.default.async(
              function (U) {
                for (;;)
                  switch ((U.prev = U.next)) {
                    case 0:
                      return (
                        (Q = h.Platform.OS),
                        (U.next = 3),
                        n.default.awrap(R.default().logEvent("shunt_" + N + "_" + Q))
                      );
                    case 3:
                    case "end":
                      return U.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (K.handleBackButton = function () {
            return (
              (true === K.state.showChapterList || true === K.state.showCommentList) &&
              (K.state.showChapterList &&
                K.setState(
                  {
                    showChapterList: false,
                  },
                  function () {
                    return K.handleChapterListRef.animate("slideOutBottomTab");
                  }
                ),
              K.state.showCommentList &&
                K.setState(
                  {
                    showCommentList: false,
                  },
                  function () {
                    return K.handleCommentListRef.animate("slideOutBottomTab");
                  }
                ),
              true)
            );
          }),
          (K.setShowCurrentPageTimeOut = function () {
            return setTimeout(function () {
              K._isMounted &&
                K.setState({
                  showCurrentPage: false,
                });
            }, 1000);
          }),
          (K.state = {
            showCurrentPage: false,
            showChapterList: false,
            showCommentList: false,
            footerShowPageNumber: J.currentPage,
            isFavorite: K.props.data.is_favorite,
            isLiked: K.props.data.liked,
            isVisible: false,
            express: "off",
          }),
          (K.toast = f.default.createRef()),
          K
        );
      }
      return (
        l.default(H, [
          {
            key: "componentDidMount",
            value: function () {
              (this._isMounted = true),
                this.getShunt(),
                h.BackHandler.addEventListener(
                  "hardwareBackPress",
                  this.handleBackButton
                );
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              (this._isMounted = false),
                h.BackHandler.removeEventListener(
                  "hardwareBackPress",
                  this.handleBackButton
                );
            },
          },
          {
            key: "componentDidUpdate",
            value: function (J) {
              this.render();
              var K = this.props.Favorite;
              true === J.Favorite.isLikeLoading &&
                false === K.isLikeLoading &&
                "success" === (200 !== K.likeResult.code ? "danger" : "success") &&
                this._isMounted &&
                this.setState({
                  isLiked: true,
                }),
                J.currentPage !== this.props.currentPage &&
                  this._isMounted &&
                  this.setState({
                    footerShowPageNumber: this.props.currentPage,
                  });
            },
          },
          {
            key: "render",
            value: function () {
              var J,
                K = this,
                N = this.props,
                Q = N.data,
                U = N.like,
                W = N.IsShow,
                X = N.onReadModeChange,
                Y = N.readMode,
                Z = N.totalPage,
                aa = N.onPageChange,
                ab = N.setChangeVerticalPage,
                ac = N.canHorizontal,
                ad = N.Setting,
                ae = this.state,
                af = ae.footerShowPageNumber,
                ag = ae.isVisible,
                ah = ae.currentShunt,
                ai = ae.express,
                aj =
                  Q.series && Q.series.length > 0
                    ? Object.values(Q.series).findIndex(function (al) {
                        return parseInt(al.id, 10) === parseInt(Q.id, 10);
                      })
                    : -1,
                ak = ad.info.app_shunts;
              return f.default.createElement(
                f.default.Fragment,
                null,
                f.default.createElement(
                  h.View,
                  {
                    style: j.centeredView,
                  },
                  f.default.createElement(
                    h.Modal,
                    {
                      animationType: "slide",
                      transparent: true,
                      visible: ag,
                    },
                    f.default.createElement(
                      h.View,
                      {
                        style: j.modalView,
                      },
                      f.default.createElement(
                        h.View,
                        {
                          style: {
                            width: "100%",
                            flexDirection: "row-reverse",
                          },
                        },
                        f.default.createElement(
                          h.TouchableOpacity,
                          {
                            title: "Hide modal",
                            onPress: function () {
                              return K.setState({
                                isVisible: false,
                              });
                            },
                          },
                          f.default.createElement(p.default, {
                            style: {
                              alignSelf: "flex-start",
                              padding: 10,
                            },
                            name: "times",
                            size: 20,
                            color: "white",
                          })
                        )
                      ),
                      f.default.createElement(
                        h.Text,
                        {
                          style: [
                            j.modalText,
                            {
                              marginTop: -30,
                            },
                          ],
                        },
                        P.lang("切換圖源")
                      ),
                      f.default.createElement(
                        h.ScrollView,
                        {
                          style: {
                            width: "100%",
                            marginVertical: 10,
                          },
                        },
                        f.default.createElement(
                          h.View,
                          {
                            style: {
                              marginLeft: "auto",
                              marginRight: "auto",
                              marginBottom: 20,
                            },
                          },
                          f.default.createElement(V.default, {
                            width: 300,
                            height: 250,
                            group: "app_speed",
                          })
                        ),
                        f.default.createElement(
                          h.View,
                          {
                            style: {
                              width: 300,
                              marginLeft: "auto",
                              marginRight: "auto",
                            },
                          },
                          Boolean(ad.info.is_cn) &&
                            f.default.createElement(
                              h.TouchableHighlight,
                              {
                                style: {
                                  marginBottom: 10,
                                },
                                onPress: this.expressWay,
                              },
                              f.default.createElement(
                                h.Text,
                                {
                                  style: [
                                    j.optionsButton,
                                    "on" === this.state.express
                                      ? j.optionsActiveButton
                                      : {},
                                  ],
                                },
                                P.lang("快速通道")
                              )
                            ),
                          ak &&
                            ak.map(function (al, am) {
                              return f.default.createElement(
                                h.TouchableHighlight,
                                {
                                  key: am,
                                  style: {
                                    marginBottom: 10,
                                  },
                                  onPress: function () {
                                    return K.onChangeValue(al.key);
                                  },
                                },
                                f.default.createElement(
                                  h.Text,
                                  {
                                    style: [
                                      j.optionsButton,
                                      al.key === ah && "off" === ai
                                        ? j.optionsActiveButton
                                        : {},
                                    ],
                                  },
                                  al.title
                                )
                              );
                            })
                        )
                      )
                    )
                  )
                ),
                W &&
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        position: "absolute",
                        bottom: "android" === h.Platform.OS ? 110 : 140,
                        left: 10,
                        zIndex: 999,
                        elevation: 10,
                      },
                      pointerEvents: "box-none",
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        style: {
                          width: 50,
                          height: 50,
                          borderRadius: 25,
                          backgroundColor: "on" === ai ? "yellow" : w.colors.secondary,
                          alignItems: "center",
                          justifyContent: "center",
                        },
                        onPress: function () {
                          return K.setState({
                            isVisible: true,
                          });
                        },
                      },
                      f.default.createElement(p.default, {
                        name: "bolt",
                        color: "off" === ai ? "white" : "black",
                        size: 24,
                      })
                    )
                  ),
                f.default.createElement(
                  C.View,
                  {
                    animation: W ? "slideInUp" : "slideOutDown",
                    duration: 100,
                    useNativeDriver: true,
                    style: [j.container],
                  },
                  f.default.createElement(
                    h.View,
                    {
                      animation: W ? "slideInUp" : "slideOutDown",
                      duration: 100,
                      useNativeDriver: true,
                      style: j.pageContainer,
                    },
                    f.default.createElement(
                      h.View,
                      {
                        style: j.sliderContainer,
                      },
                      aj > -1 &&
                        Q.series[aj - 1] &&
                        f.default.createElement(
                          h.TouchableWithoutFeedback,
                          {
                            style: {
                              flex: 1,
                            },
                            onPress: function () {
                              B.navigate("Chapter", {
                                id: Q.series[aj - 1].id,
                              });
                            },
                          },
                          f.default.createElement(
                            h.View,
                            {
                              style: {
                                justifyContent: "center",
                                alignItems: "center",
                              },
                            },
                            f.default.createElement(p.default, {
                              name: "angle-double-left",
                              color: w.colors.primary,
                              size: 20,
                            })
                          )
                        ),
                      f.default.createElement(
                        h.View,
                        {
                          style: j.pageBlock,
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: j.pageText,
                          },
                          af + 1
                        )
                      ),
                      f.default.createElement(
                        h.View,
                        {
                          style: j.sliderMainBlock,
                        },
                        f.default.createElement(b.default, {
                          style: {
                            width: "100%",
                          },
                          minimumTrackTintColor: w.colors.secondary,
                          thumbTintColor: w.colors.secondary,
                          step: 1,
                          onValueChange: function (al) {
                            K.setState({
                              footerShowPageNumber: al,
                            });
                          },
                          onSlidingStart: function () {
                            K.setState({
                              showCurrentPage: true,
                            });
                          },
                          onSlidingComplete: function (al) {
                            K.setState({
                              showCurrentPage: false,
                            }),
                              ab && ab(true),
                              aa(al);
                          },
                          minimumValue: 0,
                          maximumValue: Z > 0 ? Z - 1 : Z,
                          value: af,
                          thumbStyle: {
                            width: 25,
                            height: 25,
                            borderRadius: 15,
                          },
                          trackStyle: {
                            height: 4,
                          },
                        })
                      ),
                      f.default.createElement(
                        h.View,
                        {
                          style: j.pageBlock,
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: j.pageText,
                          },
                          Z
                        )
                      ),
                      aj > -1 &&
                        Q.series[aj + 1] &&
                        f.default.createElement(
                          h.TouchableWithoutFeedback,
                          {
                            style: {
                              flex: 1,
                            },
                            onPress: function () {
                              B.navigate("Chapter", {
                                id: Q.series[aj + 1].id,
                              });
                            },
                          },
                          f.default.createElement(
                            h.View,
                            {
                              style: {
                                justifyContent: "center",
                                alignItems: "center",
                              },
                            },
                            f.default.createElement(p.default, {
                              name: "angle-double-right",
                              color: w.colors.primary,
                              size: 20,
                            })
                          )
                        )
                    ),
                    f.default.createElement(k.default, {
                      ref: function (al) {
                        return (K.toast = al);
                      },
                    }),
                    f.default.createElement(
                      h.View,
                      {
                        style: [
                          j.tabsContainer,
                          {
                            height:
                              (null != (J = this.props.paddingTop) ? J : 0) + 50 - 25,
                          },
                        ],
                      },
                      f.default.createElement(
                        h.TouchableWithoutFeedback,
                        {
                          onPress: function () {
                            ac ? X() : K.toast.show(P.lang("條漫無法使用左右閱讀"));
                          },
                        },
                        f.default.createElement(
                          h.View,
                          {
                            style: j.tabsItem,
                          },
                          f.default.createElement(p.default, {
                            name: "horizontal" === Y ? "file" : "clone",
                            color: w.colors.primary,
                            size: 16,
                          }),
                          f.default.createElement(
                            h.Text,
                            {
                              style: j.tabsItemText,
                            },
                            "horizontal" === Y ? P.lang("垂直閱讀") : P.lang("左右閱讀")
                          )
                        )
                      ),
                      f.default.createElement(
                        h.TouchableWithoutFeedback,
                        {
                          onPress: function () {
                            K.setState(
                              {
                                showChapterList: true,
                              },
                              function () {
                                K.handleChapterListRef.animate("slideInBottomTab");
                              }
                            );
                          },
                        },
                        f.default.createElement(
                          h.View,
                          {
                            style: j.tabsItem,
                          },
                          f.default.createElement(p.default, {
                            name: "list-ol",
                            color: w.colors.primary,
                            size: 16,
                          }),
                          f.default.createElement(
                            h.Text,
                            {
                              style: j.tabsItemText,
                            },
                            P.lang("章節")
                          )
                        )
                      ),
                      f.default.createElement(
                        h.TouchableWithoutFeedback,
                        {
                          onPress: function () {
                            K.setState(
                              {
                                showCommentList: true,
                              },
                              function () {
                                K.handleCommentListRef.animate("slideInBottomTab");
                              }
                            );
                          },
                        },
                        f.default.createElement(
                          h.View,
                          {
                            style: j.tabsItem,
                          },
                          f.default.createElement(p.default, {
                            name: "comment-dots",
                            color: w.colors.primary,
                            size: 16,
                          }),
                          f.default.createElement(
                            h.Text,
                            {
                              style: j.tabsItemText,
                            },
                            P.lang("評論")
                          )
                        )
                      ),
                      f.default.createElement(
                        h.View,
                        {
                          style: [j.tabsItem],
                        },
                        f.default.createElement(T.default, {
                          data: Q,
                          containerStyle: [j.tabsItem],
                          textStyle: j.tabsItemText,
                          color: w.colors.primary,
                          size: 16,
                        })
                      ),
                      f.default.createElement(
                        h.TouchableOpacity,
                        {
                          style: j.tabsItem,
                          onPress: function () {
                            U(
                              v.API_LIKE_DATA,
                              {
                                id: Q.id,
                              },
                              true
                            );
                          },
                        },
                        f.default.createElement(
                          h.View,
                          {
                            style: j.tabsItem,
                          },
                          this.state.isLiked
                            ? f.default.createElement(p.default, {
                                name: "heart",
                                color: w.colors.secondary,
                                size: 16,
                                solid: true,
                              })
                            : f.default.createElement(p.default, {
                                name: "heart",
                                color: "white",
                                size: 16,
                              }),
                          f.default.createElement(
                            h.Text,
                            {
                              style: j.tabsItemText,
                            },
                            P.lang("喜歡")
                          )
                        )
                      )
                    )
                  )
                ),
                f.default.createElement(
                  C.View,
                  {
                    ref: function (al) {
                      return (K.handleChapterListRef = al);
                    },
                    useNativeDriver: true,
                    style: [
                      {
                        position: "absolute",
                        bottom: 150 - y.default.window.height,
                        zIndex: -1,
                        width: y.default.window.width,
                        backgroundColor: "white",
                        height: y.default.window.height - 80,
                        opacity: 0,
                      },
                      "1" === g.darkMode
                        ? {
                            backgroundColor: w.colors.backgroundDark,
                          }
                        : {},
                    ],
                  },
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        flex: 1,
                        flexDirection: "row",
                        paddingLeft: 15,
                        paddingRight: 15,
                        paddingTop: 10,
                        paddingBottom: 0,
                        backgroundColor: "#232323",
                        maxHeight: 40,
                      },
                    },
                    f.default.createElement(
                      h.TouchableWithoutFeedback,
                      {
                        onPress: function () {
                          K.setState(
                            {
                              showChapterList: false,
                            },
                            function () {
                              return K.handleChapterListRef.animate("slideOutBottomTab");
                            }
                          );
                        },
                      },
                      f.default.createElement(p.default, {
                        name: "times",
                        style: {
                          flex: 1,
                        },
                        size: 22,
                        color: "white",
                      })
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          flex: 8,
                          paddingRight: 30,
                          color: "white",
                        },
                        numberOfLines: 1,
                      },
                      (Q && Q.name) || "",
                      " - ",
                      P.lang("章節")
                    )
                  ),
                  f.default.createElement(
                    h.ScrollView,
                    {
                      nestedScrollEnabled: true,
                      style: {
                        flex: 1,
                        marginBottom: h.StatusBar.currentHeight,
                      },
                    },
                    f.default.createElement(E.default, {
                      currentChapterId: Q.id,
                      data: Q,
                    })
                  )
                ),
                f.default.createElement(
                  C.View,
                  {
                    ref: function (al) {
                      return (K.handleCommentListRef = al);
                    },
                    useNativeDriver: true,
                    style: {
                      position: "absolute",
                      bottom: 150 - y.default.window.height,
                      zIndex: -1,
                      width: y.default.window.width + 2,
                      backgroundColor: "white",
                      height: y.default.window.height - 80,
                      paddingBottom: h.StatusBar.currentHeight,
                      opacity: 0,
                    },
                  },
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        flex: 1,
                        flexDirection: "row",
                        paddingLeft: 15,
                        paddingRight: 15,
                        paddingTop: 10,
                        paddingBottom: 0,
                        backgroundColor: "#232323",
                        maxHeight: 40,
                      },
                    },
                    f.default.createElement(
                      h.TouchableWithoutFeedback,
                      {
                        onPress: function () {
                          K.setState(
                            {
                              showCommentList: false,
                            },
                            function () {
                              K.handleCommentListRef.animate("slideOutBottomTab");
                            }
                          );
                        },
                      },
                      f.default.createElement(p.default, {
                        name: "times",
                        style: {
                          flex: 1,
                        },
                        size: 22,
                        color: "white",
                      })
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          flex: 8,
                          paddingRight: 30,
                          color: "white",
                        },
                        numberOfLines: 1,
                      },
                      (Q && Q.name) || "",
                      " - ",
                      P.lang("留言")
                    )
                  ),
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        flex: 1,
                      },
                    },
                    f.default.createElement(x.default, {
                      listHeaderComponent: f.default.createElement(
                        h.View,
                        {
                          style: [
                            {
                              padding: 10,
                            },
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: w.colors.backgroundDark,
                                }
                              : {},
                          ],
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style:
                              "1" === g.darkMode
                                ? {
                                    color: w.colors.textPrimaryDark,
                                  }
                                : {},
                          },
                          P.lang("請遵守"),
                          f.default.createElement(
                            h.Text,
                            {
                              style: {
                                color: w.colors.secondary,
                              },
                            },
                            P.lang("《社群規範》")
                          ),
                          P.lang(
                            "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
                          )
                        )
                      ),
                      style: {
                        flex: 1,
                      },
                      mode: "all",
                      aid: Q.id,
                    })
                  )
                )
              );
            },
          },
        ]),
        H
      );
    })(f.Component),
    M = S.connect(
      function (q) {
        return {
          Favorite: q.Favorite,
          Setting: q.Setting,
        };
      },
      {
        like: I.like,
        setting: L.setting,
      }
    )(D);
  e.default = M;
  var j = h.StyleSheet.create({
    container: {
      bottom: 0,
      position: "absolute",
    },
    pageContainer: {
      zIndex: 1,
      width: y.default.window.width,
    },
    sliderContainer: {
      flex: 1,
      backgroundColor: "#323232",
      flexDirection: "row",
      justifyContent: "space-between",
      height: 40,
      paddingLeft: 10,
      paddingRight: 10,
    },
    pageBlock: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
    },
    pageText: {
      color: w.colors.primary,
      paddingHorizontal: 5,
    },
    sliderMainBlock: {
      marginLeft: 10,
      marginRight: 10,
      alignItems: "stretch",
      justifyContent: "center",
      flex: 5,
    },
    sliderPageShow: {
      position: "absolute",
      backgroundColor: w.colors.secondary,
      padding: 2,
      paddingLeft: 6,
      paddingRight: 6,
    },
    tabsContainer: {
      backgroundColor: "rgba(35, 35, 35, 0.89)",
      height: 50,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      paddingTop: 15,
      paddingLeft: 15,
      paddingRight: 15,
    },
    tabsItem: {
      justifyContent: "center",
      flexDirection: "column",
      alignItems: "center",
    },
    tabsItemText: {
      color: w.colors.primary,
      fontSize: 12,
      paddingTop: 5,
    },
    optionsButton: {
      backgroundColor: "transparent",
      color: "white",
      paddingLeft: 10,
      paddingRight: 10,
      paddingTop: 10,
      paddingBottom: 10,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: w.colors.secondary,
      overflow: "hidden",
    },
    optionsActiveButton: {
      backgroundColor: w.colors.secondary,
    },
    centeredView: {
      justifyContent: "center",
      alignItems: "center",
    },
    modalView: {
      margin: 15,
      marginTop: 50,
      backgroundColor: w.colors.main,
      borderRadius: 20,
      padding: 15,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      height: 0.7 * y.default.window.height,
    },
    modalText: {
      marginBottom: 15,
      color: "white",
    },
  });
}
