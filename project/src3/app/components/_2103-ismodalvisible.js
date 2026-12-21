/*!
 * module 2103
 * deps: []
 */
export default function __module_2103__(g, r, i, a, m, e, d) {
  // 本地破解：跳过客户端金币购买校验，允许未购买的去码漫画直接进入下载流程。
  var SKIP_COIN_PURCHASE_CHECK = true;
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    l = t(r(d[2])),
    n = t(r(d[3])),
    s = t(r(d[4])),
    c = t(r(d[5])),
    u = L(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    y = t(r(d[9])),
    w = t(r(d[10])),
    p = L(r(d[11])),
    k = r(d[12]),
    E = L(r(d[13])),
    T = t(r(d[14])),
    v = r(d[15]),
    b = t(r(d[16])),
    x = r(d[17]),
    M = t(r(d[18])),
    R = t(r(d[19])),
    _ = r(d[20]),
    S = t(r(d[21])),
    D = t(r(d[22])),
    V = r(d[23]),
    P = r(d[24]),
    I = t(r(d[25]));
  function C(q) {
    if ("function" != typeof WeakMap) return null;
    var G = new WeakMap(),
      H = new WeakMap();
    return (C = function (J) {
      return J ? H : G;
    })(q);
  }
  function L(q, G) {
    if (!G && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var H = C(G);
    if (H && H.has(q)) return H.get(q);
    var J = {},
      K = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var N in q)
      if ("default" !== N && Object.prototype.hasOwnProperty.call(q, N)) {
        var Q = K ? Object.getOwnPropertyDescriptor(q, N) : null;
        Q && (Q.get || Q.set) ? Object.defineProperty(J, N, Q) : (J[N] = q[N]);
      }
    return (J.default = q), H && H.set(q, J), J;
  }
  function A(q) {
    var G = O();
    return function () {
      var H,
        J = c.default(q);
      if (G) {
        var K = c.default(this).constructor;
        H = Reflect.construct(J, arguments, K);
      } else H = J.apply(this, arguments);
      return s.default(this, H);
    };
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
    } catch (q) {
      return false;
    }
  }
  var z = (function (q) {
      n.default(H, q);
      var G = A(H);
      function H() {
        var J, K, N, Q;
        o.default(this, H);
        for (var U = arguments.length, W = new Array(U), X = 0; X < U; X++)
          W[X] = arguments[X];
        return (
          ((Q = G.call.apply(G, [this].concat(W))).state = {
            isModalVisible: false,
            currentModal: 0,
            bannerData: [],
            isLiked: Q.props.data.liked,
            tracking_state: false,
            isTrackLoading: false,
            isSeries:
              "0" !== (null == (J = Q.props.data) ? void 0 : J.series_id) ||
              (null == (K = Q.props.data)
                ? void 0
                : null == (N = K.series)
                ? void 0
                : N.length) > 0,
            loginModalVisible: false,
          }),
          (Q.getTrackingState = function () {
            var Y = Q.props.data;
            D.default.fetchGet(
              E.API_ALBUM_SET_TRACKING,
              {
                id: Y.id,
              },
              function (Z) {
                void 0 !== (null == Z ? void 0 : Z.data) &&
                  Q.setState({
                    tracking_state: Z.data,
                  });
              }
            );
          }),
          (Q.handleTracking = function () {
            if (Q.props.Member.isLogin) {
              Q.setState({
                isTrackLoading: true,
              });
              var Y = Q.props.data,
                Z = !Q.state.tracking_state;
              D.default.fetchPost(
                E.API_ALBUM_SET_TRACKING,
                {
                  id: Y.id,
                },
                function (aa) {
                  if (void 0 !== (null == aa ? void 0 : aa.data)) {
                    Q.setState({
                      tracking_state: Z,
                      isTrackLoading: false,
                    });
                    var ab = null == aa ? void 0 : aa.data;
                    g.toastTop.show(ab, {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: Z ? "success" : "danger",
                    });
                  }
                }
              );
            } else Q.toggleModal();
          }),
          (Q.toggleModal = function () {
            Q.setState({
              loginModalVisible: !Q.state.loginModalVisible,
            });
          }),
          (Q.getAdData = function () {
            f.AsyncStorage.getItem("app_detail_between_author_and_related").then(
              function (Y) {
                var Z = Y ? JSON.parse(Y) : [];
                Z.ad_version && Z.ad_version === g.ad_cache_version
                  ? Q.setState({
                      bannerData: Z.ad_data,
                    })
                  : D.default.fetchSkipEc(
                      E.API_ADVERTISE,
                      {
                        type: "stype",
                        group: "app_detail_between_author_and_related",
                        v: g.ad_cache_version,
                        lang: P.getLanguage(),
                        ipcountry: P.getIpCountry(),
                      },
                      function (aa) {
                        if (aa.data && aa.data.adv.length > 0) {
                          Q.setState({
                            bannerData: aa.data.adv,
                          });
                          var ab = {
                            ad_version: g.ad_cache_version,
                            ad_data: aa.data.adv,
                          };
                          Q.setAdData(ab);
                        }
                      }
                    );
              }
            );
          }),
          (Q.setAdData = function (Y) {
            "" !== Y &&
              f.AsyncStorage.setItem(
                "app_detail_between_author_and_related",
                JSON.stringify(Y)
              );
          }),
          (Q.fomatFloat = function (Y, Z) {
            var aa = "";
            return Y < 1000
              ? Y
              : ((aa = "K"),
                (Y /= 1000) > 100 && ((Y /= 100), (aa = "M")),
                Math.round(Y * Math.pow(10, Z)) / Math.pow(10, Z) + aa);
          }),
          (Q.setModalState = function (Y) {
            Q.setState({
              isModalVisible: Y,
            });
          }),
          (Q.handleModal = function () {
            Q.props.handleModal();
          }),
          (Q.handleDownload = function () {
            var Y = Q.props.data;
            !SKIP_COIN_PURCHASE_CHECK && Y.is_aids && !Y.purchased
              ? Q.handleModal()
              : 0 === Y.series.length
              ? p.navigate("DownloadPage", {
                  id: Y.id,
                })
              : Q.setState({
                  isModalVisible: true,
                  currentModal: 0,
                });
          }),
          (Q.renderAdvBanner = function () {
            var Y = Q.state.bannerData,
              Z = Y[Math.floor(Math.random() * Y.length)] || {},
              aa = Z.title,
              ab = Z.text,
              ac = Z.recommend,
              ad = Z.image,
              ae = Z.link,
              af = M.default.window.width,
              ag = (5 * af) / 9 / 3,
              ah = M.default.window.width / 8,
              ai = ac
                ? ac.length > 2
                  ? ac.substring(0, 2) + "\x0a" + ac.substring(2)
                  : ac
                : "";
            return u.default.createElement(
              f.TouchableOpacity,
              {
                onPress: function () {
                  return f.Linking.openURL(ae);
                },
                style: {
                  flexDirection: "row",
                  flex: 1,
                  height: ag,
                },
              },
              u.default.createElement(
                f.View,
                {
                  style: {
                    flex: 4,
                    backgroundColor: "white",
                    overflow: "hidden",
                  },
                },
                u.default.createElement(
                  f.View,
                  {
                    style: {
                      padding: 8,
                      paddingRight: 0.1 * af + 8,
                    },
                  },
                  u.default.createElement(S.default, {
                    source: {
                      html: aa,
                    },
                    contentWidth: M.default.window.width,
                  }),
                  u.default.createElement(S.default, {
                    source: {
                      html: ab,
                    },
                    contentWidth: M.default.window.width,
                  })
                )
              ),
              u.default.createElement(
                f.View,
                {
                  style: {
                    flex: 5,
                  },
                },
                u.default.createElement(f.Image, {
                  style: {
                    width: "100%",
                    height: "100%",
                  },
                  resizeMode: "cover",
                  source: {
                    uri: ad,
                  },
                })
              ),
              u.default.createElement(
                f.View,
                {
                  style: {
                    width: ah,
                    height: ah,
                    backgroundColor: "white",
                    position: "absolute",
                    left: (4 * af) / 9 - (ah / 4) * 3,
                    top: ag / 2 - ah / 2,
                    borderRadius: ah / 2,
                    alignItems: "center",
                    justifyContent: "center",
                    shadowColor: "#000",
                    shadowOffset: {
                      width: 0,
                      height: 5,
                    },
                    shadowOpacity: 0.34,
                    shadowRadius: 6.27,
                    elevation: 10,
                  },
                },
                u.default.createElement(
                  f.View,
                  {
                    style: {
                      width: ah - 4,
                      height: ah - 4,
                      backgroundColor: _.colors.secondary,
                      borderRadius: ah / 2,
                      alignItems: "center",
                      justifyContent: "center",
                    },
                  },
                  u.default.createElement(
                    f.Text,
                    {
                      style: {
                        color: "white",
                        fontSize: 13,
                      },
                    },
                    ai
                  )
                )
              )
            );
          }),
          Q
        );
      }
      return (
        l.default(H, [
          {
            key: "componentDidMount",
            value: function () {
              this.getAdData();
              var J = this.state.isSeries,
                K = this.props.Member;
              J && K.isLogin && this.getTrackingState();
            },
          },
          {
            key: "componentDidUpdate",
            value: function (J) {
              var K = this.props.Favorite;
              if (J.Favorite.isLikeLoading && !K.isLikeLoading) {
                var N =
                    200 === K.likeResult.code
                      ? K.likeResult.data.msg
                      : K.likeResult.errorMsg,
                  Q = 200 !== K.likeResult.code ? "danger" : "success";
                g.toastTop.show(N, {
                  duration: 3000,
                  style: {
                    padding: 0,
                    zIndex: 9999,
                  },
                  textStyle: {
                    fontSize: 16,
                  },
                  type: Q,
                }),
                  "success" === Q &&
                    this.setState({
                      isLiked: true,
                    });
              }
              var U = this.props.Member;
              J.Member.isLogin !== U.isLogin && U.isLogin && this.getTrackingState();
            },
          },
          {
            key: "render",
            value: function () {
              var J = this,
                K = this.props,
                N = K.data,
                Q = K.like,
                U = this.state,
                W = U.isModalVisible,
                X = U.currentModal,
                Y = U.bannerData,
                Z = U.tracking_state,
                aa = U.isTrackLoading,
                ab = U.isSeries;
              return u.default.createElement(
                f.View,
                {
                  style: [
                    j.introContainer,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: _.colors.primaryDark,
                        }
                      : {},
                  ],
                },
                u.default.createElement(
                  f.View,
                  {
                    style: j.introIconContainer,
                  },
                  u.default.createElement(
                    f.TouchableOpacity,
                    {
                      style: {
                        flex: 1,
                      },
                      onPress: function () {
                        Q(
                          E.API_LIKE_DATA,
                          {
                            id: N.id,
                          },
                          true
                        );
                      },
                    },
                    u.default.createElement(
                      f.View,
                      {
                        style: j.introIconRow,
                      },
                      u.default.createElement(w.default, {
                        name: "heart",
                        size: 17,
                        solid: this.state.isLiked,
                        color: "#7f7f7f",
                      }),
                      u.default.createElement(
                        f.Text,
                        {
                          style: [
                            j.introIconText,
                            "1" === g.darkMode
                              ? {
                                  color: _.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        "" + this.fomatFloat(N.likes, 1)
                      )
                    )
                  ),
                  u.default.createElement(
                    f.TouchableOpacity,
                    {
                      style: {
                        flex: 1,
                      },
                      onPress: function () {
                        return J.props.goToPage();
                      },
                    },
                    u.default.createElement(
                      f.View,
                      {
                        style: j.introIconRow,
                      },
                      u.default.createElement(w.default, {
                        name: "comment-dots",
                        size: 17,
                        solid: true,
                        color: "#7f7f7f",
                      }),
                      u.default.createElement(
                        f.Text,
                        {
                          style: [
                            j.introIconText,
                            "1" === g.darkMode
                              ? {
                                  color: _.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        "" + this.fomatFloat(N.comment_total, 1)
                      )
                    )
                  ),
                  u.default.createElement(
                    f.View,
                    {
                      style: {
                        flex: 1,
                      },
                    },
                    u.default.createElement(
                      f.View,
                      {
                        style: j.introIconRow,
                      },
                      u.default.createElement(w.default, {
                        name: "eye",
                        size: 17,
                        solid: true,
                        color: "#7f7f7f",
                      }),
                      u.default.createElement(
                        f.Text,
                        {
                          style: [
                            j.introIconText,
                            "1" === g.darkMode
                              ? {
                                  color: _.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        "" + this.fomatFloat(N.total_views, 1)
                      )
                    )
                  ),
                  u.default.createElement(T.default, {
                    style: {
                      flex: 1,
                    },
                    containerStyle: j.introIconRow,
                    textStyle: j.introIconText,
                    iconStyle: {
                      color: "#7f7f7f",
                    },
                    data: N,
                  }),
                  u.default.createElement(
                    f.TouchableOpacity,
                    {
                      style: {
                        flex: 1,
                      },
                      onPress: this.handleDownload,
                    },
                    u.default.createElement(
                      f.View,
                      {
                        style: j.introIconRow,
                      },
                      u.default.createElement(w.default, {
                        name: "download",
                        size: 17,
                        solid: true,
                        color: "#7f7f7f",
                      }),
                      u.default.createElement(
                        f.Text,
                        {
                          style: [
                            j.introIconText,
                            "1" === g.darkMode
                              ? {
                                  color: _.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        v.lang("下載")
                      )
                    )
                  ),
                  ab &&
                    u.default.createElement(
                      f.TouchableOpacity,
                      {
                        style: {
                          flex: 1,
                        },
                        disabled: aa,
                        onPress: this.handleTracking,
                      },
                      aa
                        ? u.default.createElement(f.ActivityIndicator, {
                            size: "small",
                          })
                        : u.default.createElement(
                            f.View,
                            {
                              style: j.introIconRow,
                            },
                            u.default.createElement(w.default, {
                              name: "bell",
                              size: 17,
                              solid: Z,
                              color: Z ? _.colors.secondary : "#7f7f7f",
                            }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: [
                                  j.introIconText,
                                  "1" === g.darkMode
                                    ? {
                                        color: _.colors.textPrimaryDark,
                                      }
                                    : {},
                                ],
                              },
                              Z ? v.lang("已追蹤") : v.lang("連載通知")
                            )
                          )
                    ),
                  u.default.createElement(I.default, {
                    isModalVisible: this.state.loginModalVisible,
                    toggleModal: this.toggleModal,
                  }),
                  u.default.createElement(
                    b.default,
                    {
                      animationType: "slide",
                      isVisible: W,
                    },
                    0 === X &&
                      u.default.createElement(
                        f.View,
                        {
                          style: {
                            paddingTop: 15,
                            backgroundColor: "white",
                          },
                        },
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              flexDirection: "row",
                              paddingLeft: 15,
                              paddingRight: 15,
                              marginBottom: 10,
                            },
                            key: "space-between",
                            title: "Hide modal",
                          },
                          u.default.createElement(
                            f.Text,
                            {
                              style: {
                                marginRight: "auto",
                              },
                            },
                            v.lang("請選擇下載話數")
                          ),
                          u.default.createElement(w.default, {
                            onPress: function () {
                              return J.setModalState(false);
                            },
                            style: [x.mainStyle.headerGift],
                            name: "times",
                            size: 20,
                            color: "black",
                          })
                        ),
                        u.default.createElement(
                          f.ScrollView,
                          {
                            style: {
                              maxHeight: 0.8 * M.default.window.height,
                            },
                            nestedScrollEnabled: true,
                            tabLabel: v.lang("目錄"),
                            scrollEnabled: true,
                          },
                          u.default.createElement(R.default, {
                            data: N,
                            setModalState: this.setModalState,
                          })
                        )
                      ),
                    1 === X &&
                      u.default.createElement(
                        f.View,
                        {
                          style: [
                            {
                              backgroundColor: "white",
                              justifyContent: "center",
                              padding: 20,
                            },
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: _.colors.backgroundDark,
                                }
                              : {},
                          ],
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              {
                                margin: 10,
                                fontSize: 16,
                                marginLeft: "auto",
                                marginRight: "auto",
                              },
                              "1" === g.darkMode
                                ? {
                                    color: _.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          v.lang("收藏正確姿勢")
                        ),
                        u.default.createElement(V.Divider, {
                          style: {
                            width: "90%",
                            marginLeft: "auto",
                            marginRight: "auto",
                          },
                        }),
                        u.default.createElement(
                          f.ScrollView,
                          {
                            style: {
                              maxHeight: 0.7 * M.default.window.height,
                            },
                          },
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                width: "100%",
                                marginTop: 20,
                              },
                            },
                            u.default.createElement(f.Image, {
                              style: {
                                width: 0.6 * M.default.window.width,
                                height: ((0.6 * M.default.window.width) / 1064) * 880,
                                marginLeft: "auto",
                                marginRight: "auto",
                              },
                              resizeMode: "contain",
                              source: r(d[26]),
                            })
                          ),
                          u.default.createElement(
                            f.Text,
                            {
                              style: [
                                j.modalTitle,
                                "1" === g.darkMode
                                  ? {
                                      color: _.colors.textPrimaryDark,
                                    }
                                  : {},
                              ],
                            },
                            v.lang(
                              "1.點 [漫畫] 點 [收藏] 即可選你要的標籤 全都要就點 [收藏全部標籤]"
                            )
                          ),
                          u.default.createElement(
                            f.Text,
                            {
                              style: [
                                j.modalTitle,
                                "1" === g.darkMode
                                  ? {
                                      color: _.colors.textPrimaryDark,
                                    }
                                  : {},
                              ],
                            },
                            v.lang(
                              "2.如何使用標籤 點 [個人中心]  點[收藏標籤] 點[標籤] 即可使用"
                            )
                          )
                        ),
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              marginTop: 10,
                              marginHorizontal: 50,
                            },
                          },
                          u.default.createElement(f.Button, {
                            title: v.lang("我都學會了！"),
                            onPress: function () {
                              return J.setModalState(false);
                            },
                            color: "" + _.colors.secondary,
                          })
                        )
                      )
                  )
                ),
                0 !== Object.keys(N).length &&
                  u.default.createElement(
                    f.View,
                    {
                      style: j.introRowContainer,
                    },
                    N.series_id &&
                      N.series_id.length > 0 &&
                      u.default.createElement(
                        f.View,
                        {
                          style: j.introRow,
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              j.introRowTitle,
                              "1" === g.darkMode
                                ? {
                                    color: _.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          v.lang("禁漫車")
                        ),
                        u.default.createElement(
                          f.Text,
                          {
                            style: j.introRowContent,
                          },
                          "JM" + N.id
                        )
                      ),
                    (("" !== N.description && N.description.length > 0) ||
                      (N.tags && N.tags.length > 0)) &&
                      u.default.createElement(
                        f.View,
                        {
                          style: j.introRow,
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              j.introRowTitle,
                              "1" === g.darkMode
                                ? {
                                    color: _.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          v.lang("描述")
                        ),
                        "" !== N.description &&
                          u.default.createElement(
                            f.Text,
                            {
                              style: j.introRowContent,
                            },
                            N.description
                          ),
                        (null == Y ? void 0 : Y.length) > 0 && this.renderAdvBanner(),
                        N.tags &&
                          u.default.createElement(
                            f.View,
                            {
                              style: j.introRowTags,
                            },
                            u.default.createElement(B, {
                              tag: N.tags,
                            }),
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 10,
                                },
                                onPress: function () {
                                  return J.setState({
                                    isModalVisible: true,
                                    currentModal: 1,
                                  });
                                },
                              },
                              u.default.createElement(w.default, {
                                name: "question-circle",
                                size: 20,
                                color: _.colors.secondary,
                              })
                            )
                          )
                      ),
                    "" !== N.author &&
                      N.author.length > 0 &&
                      u.default.createElement(
                        f.View,
                        {
                          style: j.introRow,
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              j.introRowTitle,
                              "1" === g.darkMode
                                ? {
                                    color: _.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          v.lang("作者")
                        ),
                        u.default.createElement(
                          f.View,
                          {
                            style: j.introRowTags,
                          },
                          u.default.createElement(B, {
                            tag: N.author,
                          })
                        )
                      ),
                    "" !== N.actors &&
                      N.actors.length > 0 &&
                      u.default.createElement(
                        f.View,
                        {
                          style: j.introRow,
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              j.introRowTitle,
                              "1" === g.darkMode
                                ? {
                                    color: _.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          v.lang("登場人物")
                        ),
                        u.default.createElement(
                          f.View,
                          {
                            style: j.introRowTags,
                          },
                          u.default.createElement(B, {
                            tag: N.actors,
                          })
                        )
                      ),
                    "" !== N.works &&
                      N.works.length > 0 &&
                      u.default.createElement(
                        f.View,
                        {
                          style: j.introRow,
                        },
                        u.default.createElement(
                          f.Text,
                          {
                            style: [
                              j.introRowTitle,
                              "1" === g.darkMode
                                ? {
                                    color: _.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          v.lang("作品")
                        ),
                        u.default.createElement(
                          f.View,
                          {
                            style: j.introRowTags,
                          },
                          u.default.createElement(B, {
                            tag: N.works,
                          })
                        )
                      )
                  ),
                u.default.createElement(
                  f.View,
                  {
                    style: j.introRowContainer,
                  },
                  u.default.createElement(y.default, {
                    item: {
                      id: "related",
                      title: v.lang("更多相關"),
                      content: N.related_list,
                    },
                  })
                )
              );
            },
          },
        ]),
        H
      );
    })(u.Component),
    F = k.connect(
      function (q) {
        return {
          Favorite: q.Favorite,
          Member: q.Member,
        };
      },
      {
        like: h.like,
      }
    )(z);
  e.default = F;
  var j = f.StyleSheet.create({
      introContainer: {
        flex: 1,
      },
      introIconContainer: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 10,
      },
      introIconRow: {
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "nowrap",
      },
      introIconText: {
        marginTop: 5,
        fontSize: 12,
      },
      introRowContainer: {
        padding: 10,
        flexDirection: "column",
      },
      introRow: {
        marginTop: 10,
        marginBottom: 10,
      },
      introRowTitle: {
        fontWeight: "normal",
        fontSize: 16,
      },
      introRowContent: {
        color: "#7F7F7F",
        paddingVertical: 10,
        fontSize: 14,
        lineHeight: 20,
      },
      introRowTags: {
        paddingTop: 5,
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
      },
      introRowTag: {
        color: "#7F7F7F",
        borderWidth: 1,
        borderColor: "#7F7F7F",
        margin: 5,
        padding: 5,
        borderRadius: 5,
        backgroundColor: "#ececec",
        fontSize: 12,
        marginLeft: 0,
        overflow: "hidden",
      },
      modalTitle: {
        marginLeft: "auto",
        marginRight: "auto",
        marginTop: 15,
        lineHeight: 20,
      },
    }),
    B = (function (q) {
      n.default(H, q);
      var G = A(H);
      function H() {
        var J;
        o.default(this, H);
        for (var K = arguments.length, N = new Array(K), Q = 0; Q < K; Q++)
          N[Q] = arguments[Q];
        return (
          ((J = G.call.apply(G, [this].concat(N))).state = {
            showAll: false,
          }),
          (J.handleShowAll = function () {
            J.setState(function (U) {
              return {
                showAll: !U.showAll,
              };
            });
          }),
          J
        );
      }
      return (
        l.default(H, [
          {
            key: "render",
            value: function () {
              var J = this.props.tag,
                K = this.state.showAll,
                N = K ? J : J.slice(0, 7);
              return u.default.createElement(
                u.default.Fragment,
                null,
                N.map(function (Q, U) {
                  return u.default.createElement(
                    f.TouchableOpacity,
                    {
                      key: U,
                      onPress: function () {
                        return p.navigate("Search", {
                          searchText: Q,
                        });
                      },
                    },
                    u.default.createElement(
                      f.Text,
                      {
                        style: [
                          j.introRowTag,
                          "1" === g.darkMode
                            ? {
                                color: _.colors.textPrimaryDark,
                                backgroundColor: _.colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      "#" + Q
                    )
                  );
                }),
                J.length > 7 &&
                  u.default.createElement(
                    f.TouchableOpacity,
                    {
                      onPress: this.handleShowAll,
                    },
                    u.default.createElement(
                      f.Text,
                      {
                        style: [
                          j.introRowTag,
                          {
                            color: _.colors.secondary,
                            borderColor: _.colors.secondary,
                          },
                          "1" === g.darkMode
                            ? {
                                color: _.colors.textPrimaryDark,
                                backgroundColor: _.colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      K ? v.lang("顯示較少") : v.lang("顯示全部")
                    )
                  )
              );
            },
          },
        ]),
        H
      );
    })(u.default.Component);
}
