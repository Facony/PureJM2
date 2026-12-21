/*!
 * module 1919
 * deps: []
 */
export default function __module_1919__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    s = t(r(d[6])),
    f = B(r(d[7])),
    h = r(d[8]),
    y = r(d[9]),
    p = t(r(d[10])),
    x = r(d[11]),
    E = t(r(d[12])),
    b = t(r(d[13])),
    w = t(r(d[14])),
    T = r(d[15]),
    I = B(r(d[16])),
    C = r(d[17]),
    V = t(r(d[18])),
    v = t(r(d[19])),
    P = B(r(d[20]));
  function z(k) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      A = new WeakMap();
    return (z = function (D) {
      return D ? A : q;
    })(k);
  }
  function B(k, q) {
    if (!q && k && k.__esModule) return k;
    if (null === k || ("object" != typeof k && "function" != typeof k))
      return {
        default: k,
      };
    var A = z(q);
    if (A && A.has(k)) return A.get(k);
    var D = {},
      F = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var G in k)
      if ("default" !== G && Object.prototype.hasOwnProperty.call(k, G)) {
        var H = F ? Object.getOwnPropertyDescriptor(k, G) : null;
        H && (H.get || H.set) ? Object.defineProperty(D, G, H) : (D[G] = k[G]);
      }
    return (D.default = k), A && A.set(k, D), D;
  }
  function R() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (k) {
      return false;
    }
  }
  var S = (function (k) {
    c.default(F, k);
    var q,
      A,
      D =
        ((q = F),
        (A = R()),
        function () {
          var G,
            H = s.default(q);
          if (A) {
            var J = s.default(this).constructor;
            G = Reflect.construct(H, arguments, J);
          } else G = H.apply(this, arguments);
          return u.default(this, G);
        });
    function F() {
      var G;
      l.default(this, F);
      for (var H = arguments.length, J = new Array(H), K = 0; K < H; K++)
        J[K] = arguments[K];
      return (
        ((G = D.call.apply(D, [this].concat(J))).state = {
          modalVisible: false,
          currentModal: 0,
        }),
        (G.toggleModal = function (L) {
          G.setState(function (M) {
            return {
              modalVisible: !M.modalVisible,
              currentModal: void 0 !== L ? L : M.currentModal,
            };
          });
        }),
        (G.onPressCopy = function () {
          var L,
            M = G.props.Member;
          h.Clipboard.setString(null == (L = M.memberInfo) ? void 0 : L.invitation_url),
            G.toast.show("已複製到剪貼板", {
              duration: 1000,
              type: "normal",
            });
        }),
        (G.getNextQuarter = function () {
          var L = new Date().getMonth() + 1;
          return (
            ["1月", "4月", "7月", "10月"][(Math.floor((L - 1) / 3) + 1) % 4] + "重新計算"
          );
        }),
        (G.renderHeader = function (L, M, N) {
          return f.default.createElement(
            h.View,
            {
              style: j.headContainer,
            },
            L.title(),
            f.default.createElement(b.default, {
              name: N ? "angle-up" : "angle-down",
              size: 16,
              color: "white",
            })
          );
        }),
        (G.renderBody = function (L) {
          return f.default.createElement(
            h.View,
            {
              style: j.body,
            },
            f.default.createElement(
              h.Text,
              {
                style: j.bodyText,
              },
              L.body
            )
          );
        }),
        (G.coinBuyCharge = function () {
          v.default.fetchPost(P.API_COIN_BUY_CHARGE, {}, function (L) {
            var M = L.data.msg,
              N = {
                duration: 3000,
                style: {
                  padding: 0,
                  zIndex: 9999,
                },
                textStyle: {
                  fontSize: 16,
                },
                type: "fail" === L.data.status ? "danger" : "success",
              };
            "fail" === L.data.status && G.toast.show(M, N),
              "ok" === L.data.status &&
                (G.toggleModal(),
                g.toastTop.show(M, N),
                setTimeout(function () {
                  return G.props.refreshData();
                }, 1000));
          });
        }),
        G
      );
    }
    return (
      o.default(F, [
        {
          key: "render",
          value: function () {
            var G = this,
              H = [
                {
                  id: 1,
                  title: function () {
                    return f.default.createElement(
                      h.View,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                        },
                      },
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.headText,
                        },
                        x.lang("什麼是J罐")
                      ),
                      f.default.createElement(E.default, {
                        source: r(d[21]),
                        style: j.headJarIcon,
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.headText,
                        },
                        x.lang("?什麼是充能")
                      ),
                      f.default.createElement(E.default, {
                        source: r(d[22]),
                        style: j.headChargeIcon,
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.headText,
                        },
                        x.lang("?")
                      )
                    );
                  },
                  body: x.lang(
                    "J罐是一種禁漫天堂專屬的能源道具，只要將J罐充能至滿後使用就能長時間隱蔽站內所有廣告"
                  ),
                },
                {
                  id: 2,
                  title: function () {
                    return f.default.createElement(
                      h.View,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                        },
                      },
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.headText,
                        },
                        x.lang("如何賺取J罐")
                      ),
                      f.default.createElement(E.default, {
                        source: r(d[21]),
                        style: j.headJarIcon,
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.headText,
                        },
                        x.lang("or充能")
                      ),
                      f.default.createElement(E.default, {
                        source: r(d[22]),
                        style: j.headChargeIcon,
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.headText,
                        },
                        x.lang("?")
                      )
                    );
                  },
                  body: x.lang("能量能藉由完成站內任務獲得後進行充能"),
                },
                {
                  id: 3,
                  title: function () {
                    return f.default.createElement(
                      h.Text,
                      {
                        style: j.headText,
                      },
                      x.lang("未到期再兌換是否累加?")
                    );
                  },
                  body: x.lang(
                    "未到期的能量都可以進行累加，但一旦到期便作廢，請注意使用期限"
                  ),
                },
                {
                  id: 4,
                  title: function () {
                    return f.default.createElement(
                      h.Text,
                      {
                        style: j.headText,
                      },
                      x.lang("APP和網頁是否需要分開兌換?")
                    );
                  },
                  body: x.lang("APP和網頁可以合併使用喔"),
                },
              ],
              J = this.props,
              K = J.Setting,
              L = J.Member,
              M = J.isRefreshing,
              N = this.state,
              O = N.modalVisible,
              Q = N.currentModal,
              U = L.isLogin,
              W = L.memberInfo,
              X = null == W ? void 0 : W.ad_free,
              Y = null == W ? void 0 : W.ad_free_before,
              Z = null == W ? void 0 : W.jar,
              aa = null == W ? void 0 : W.charge,
              ab = null == W ? void 0 : W.invitation_qrcode,
              ac = null == W ? void 0 : W.invitation_url,
              ad = null == W ? void 0 : W.invited_cnt;
            return f.default.createElement(
              h.View,
              null,
              f.default.createElement(
                h.View,
                {
                  style: j.headerPerson,
                },
                f.default.createElement(p.default, null),
                U &&
                  f.default.createElement(
                    h.View,
                    {
                      style: j.headerPersonRow,
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        onPress: function () {
                          G.toggleModal(2);
                        },
                      },
                      f.default.createElement(h.Image, {
                        source: {
                          uri: K.info.img_host + "/media/users/" + W.photo,
                        },
                        style: j.headerPersonRowAvatar,
                        resizeMode: "cover",
                      }),
                      f.default.createElement(
                        h.View,
                        {
                          style: {
                            position: "absolute",
                            right: 0,
                            bottom: 20,
                          },
                        },
                        f.default.createElement(b.default, {
                          name: "qrcode",
                          size: 20,
                          color: "white",
                        })
                      )
                    ),
                    f.default.createElement(
                      h.View,
                      null,
                      f.default.createElement(
                        h.View,
                        {
                          style: j.memberInfoContainer,
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: j.memberInfoText,
                          },
                          "Hi！"
                        ),
                        f.default.createElement(
                          h.Text,
                          {
                            style: [j.memberInfoText, j.boldText],
                          },
                          W.username + " · "
                        ),
                        f.default.createElement(
                          h.Text,
                          {
                            style: [j.memberInfoText, j.secondaryText],
                          },
                          W.level_name
                        )
                      ),
                      f.default.createElement(
                        h.View,
                        {
                          style: j.badgesContainer,
                        },
                        L.memberInfo.badges &&
                          L.memberInfo.badges.map(function (ae, af) {
                            return f.default.createElement(E.default, {
                              key: af,
                              source: {
                                uri: K.info.img_host + ae.content,
                              },
                              style: j.badge,
                            });
                          })
                      ),
                      f.default.createElement(
                        h.View,
                        {
                          style: j.statusContainer,
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: [j.memberInfoText, j.boldText],
                          },
                          x.lang("狀態：")
                        ),
                        f.default.createElement(
                          h.Text,
                          {
                            style: [j.memberInfoText, j.secondaryText, j.boldText],
                          },
                          X ? x.lang("超級JM人") : x.lang("普通JM人")
                        ),
                        f.default.createElement(
                          h.View,
                          {
                            style: [
                              j.statusTimeContainer,
                              !X && {
                                backgroundColor: "none",
                              },
                            ],
                          },
                          f.default.createElement(
                            h.Text,
                            {
                              style: j.statusTimeText,
                            },
                            X ? Y : ""
                          )
                        )
                      )
                    )
                  )
              ),
              f.default.createElement(
                h.View,
                {
                  style: j.headerInfoContainer,
                },
                f.default.createElement(
                  h.View,
                  {
                    style: j.headerInfo,
                  },
                  f.default.createElement(
                    h.View,
                    {
                      style: [
                        j.headerInfoItem,
                        {
                          flex: 2,
                        },
                      ],
                    },
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemContent,
                      },
                      x.lang("經驗值")
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemTitle,
                      },
                      !U || M ? "----" : W.exp + "/" + W.nextLevelExp
                    )
                  ),
                  f.default.createElement(
                    h.View,
                    {
                      style: [
                        j.headerInfoItem,
                        {
                          flex: 1,
                        },
                      ],
                    },
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemContent,
                      },
                      x.lang("LV")
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemTitle,
                      },
                      !U || M ? "----" : W.level
                    )
                  ),
                  f.default.createElement(
                    h.View,
                    {
                      style: [
                        j.headerInfoItem,
                        {
                          flex: 1,
                        },
                      ],
                    },
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemContent,
                      },
                      x.lang("J Coins")
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemTitle,
                      },
                      !U || M ? "----" : W.coin
                    )
                  ),
                  f.default.createElement(
                    h.View,
                    {
                      style: [
                        j.headerInfoItem,
                        {
                          flex: 2,
                        },
                      ],
                    },
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemContent,
                      },
                      x.lang("可收藏數量")
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.headerInfoItemTitle,
                      },
                      !U || M ? "----" : W.album_favorites + "/" + W.album_favorites_max
                    )
                  )
                ),
                f.default.createElement(
                  h.View,
                  {
                    style: j.headerInfo,
                  },
                  f.default.createElement(
                    h.View,
                    {
                      style: j.chargeAndJarWrapper,
                    },
                    (function () {
                      var ae = 0;
                      if (aa && "string" == typeof aa) {
                        var af = aa.split("/").map(Number),
                          ag = n.default(af, 2);
                        ae = (ag[0] / ag[1]) * 100;
                      }
                      var ah = ae.toFixed(2) + "%";
                      return f.default.createElement(
                        h.View,
                        {
                          style: j.chargeProgressContainer,
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: j.chargeInfoText,
                          },
                          x.lang("充能")
                        ),
                        f.default.createElement(
                          h.View,
                          {
                            style: j.chargeProgressInnerContainer,
                          },
                          f.default.createElement(
                            h.Text,
                            {
                              style: j.chargeProgressText,
                            },
                            !U || M ? x.lang("????") : aa
                          ),
                          f.default.createElement(
                            h.View,
                            {
                              style: j.chargeProgressIconContainer,
                            },
                            f.default.createElement(E.default, {
                              style: j.chargeProgressIcon,
                              source: r(d[22]),
                            })
                          ),
                          f.default.createElement(
                            h.View,
                            {
                              style: j.chargeProgressBarWrapper,
                            },
                            f.default.createElement(
                              h.View,
                              {
                                style: j.chargeProgressBarBackground,
                              },
                              f.default.createElement(
                                h.View,
                                {
                                  style: {
                                    width: "100%",
                                    backgroundColor: "white",
                                    height: 12,
                                    borderRadius: 16,
                                  },
                                },
                                f.default.createElement(h.View, {
                                  style: [
                                    j.chargeProgressBar,
                                    {
                                      width: ah,
                                    },
                                  ],
                                })
                              )
                            )
                          )
                        )
                      );
                    })(),
                    f.default.createElement(
                      h.View,
                      {
                        style: j.jarInfoContainer,
                      },
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.chargeInfoText,
                        },
                        x.lang("J罐")
                      ),
                      f.default.createElement(
                        h.View,
                        {
                          style: j.jarIconContainer,
                        },
                        f.default.createElement(E.default, {
                          style: j.jarIcon,
                          source: r(d[21]),
                        }),
                        f.default.createElement(
                          h.Text,
                          {
                            style: j.jarInfoCount,
                          },
                          !U || M ? x.lang("??/??") : Z
                        )
                      )
                    )
                  )
                ),
                f.default.createElement(
                  h.View,
                  {
                    style: j.headerInfo,
                  },
                  f.default.createElement(
                    h.View,
                    {
                      style: j.actionButtonWrapper,
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        disabled: !U || M,
                        onPress: function () {
                          return G.toggleModal(0);
                        },
                        style: j.actionButton,
                      },
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.actionButtonText,
                        },
                        x.lang("兌換充能")
                      )
                    ),
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        disabled: !U || M,
                        onPress: function () {
                          return I.navigate("RedeemJCharge");
                        },
                        style: j.actionButton,
                      },
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.actionButtonText,
                        },
                        x.lang("開啟無敵")
                      )
                    )
                  ),
                  f.default.createElement(
                    h.View,
                    {
                      style: j.helpButtonWrapper,
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        style: j.helpButton,
                        onPress: function () {
                          return G.toggleModal(1);
                        },
                      },
                      f.default.createElement(b.default, {
                        name: "question-circle",
                        size: 16,
                        color: y.colors.secondary,
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: j.helpButtonText,
                        },
                        x.lang("充能和J罐?")
                      )
                    )
                  )
                )
              ),
              f.default.createElement(
                w.default,
                {
                  animationType: "slide",
                  isVisible: O,
                },
                f.default.createElement(V.default, {
                  ref: function (ae) {
                    return (G.toast = ae);
                  },
                  placement: "top",
                }),
                2 === Q &&
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        padding: 40,
                        paddingBottom: 5,
                        backgroundColor: "white",
                        margin: 20,
                      },
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        onPress: function () {
                          return G.toggleModal();
                        },
                        style: j.modalCloseButton,
                      },
                      f.default.createElement(b.default, {
                        name: "times",
                        size: 16,
                        color: y.colors.tertiary,
                      })
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          fontSize: 20,
                          fontWeight: "bold",
                          alignSelf: "center",
                        },
                      },
                      W.username
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          fontSize: 18,
                          fontWeight: "bold",
                          alignSelf: "center",
                        },
                      },
                      x.lang("邀請碼")
                    ),
                    f.default.createElement(E.default, {
                      source: {
                        uri: ab,
                      },
                      style: {
                        width: 120,
                        height: 120,
                        marginBottom: 10,
                        alignSelf: "center",
                      },
                    }),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          fontSize: 14,
                        },
                      },
                      x.lang("邀請連結：")
                    ),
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
                            backgroundColor: y.colors.main,
                            paddingVertical: 5,
                            paddingHorizontal: 10,
                            flex: 1,
                            borderTopLeftRadius: 3,
                            borderBottomLeftRadius: 3,
                          },
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: {
                              fontSize: 12,
                              color: "white",
                            },
                          },
                          ac
                        )
                      ),
                      f.default.createElement(
                        h.TouchableOpacity,
                        {
                          onPress: this.onPressCopy,
                          style: {
                            backgroundColor: y.colors.secondary,
                            padding: 5,
                            borderTopRightRadius: 3,
                            borderBottomRightRadius: 3,
                            justifyContent: "center",
                          },
                        },
                        f.default.createElement(
                          h.Text,
                          {
                            style: {
                              fontSize: 12,
                              color: "white",
                            },
                          },
                          x.lang("複製")
                        )
                      )
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          fontSize: 12,
                          color: y.colors.secondary,
                          alignSelf: "center",
                          marginTop: 3,
                        },
                      },
                      "已邀請人數：" + ad + "/10"
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          fontSize: 12,
                          color: y.colors.secondary,
                          alignSelf: "center",
                          marginTop: 3,
                        },
                      },
                      this.getNextQuarter()
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: {
                          fontSize: 14,
                          alignSelf: "center",
                          marginTop: 10,
                        },
                      },
                      x.lang("＊每季重置邀請人數，邀請1人+3充能")
                    )
                  ),
                1 === Q &&
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        padding: 20,
                        backgroundColor: "white",
                        alignItems: "center",
                      },
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        onPress: function () {
                          return G.toggleModal();
                        },
                        style: j.modalCloseButton,
                      },
                      f.default.createElement(b.default, {
                        name: "times",
                        size: 16,
                        color: y.colors.tertiary,
                      })
                    ),
                    f.default.createElement(
                      h.Text,
                      {
                        style: j.faqTitle,
                      },
                      x.lang("常見問題")
                    ),
                    f.default.createElement(C.AccordionList, {
                      list: H,
                      header: this.renderHeader,
                      body: this.renderBody,
                      keyExtractor: function (ae) {
                        return "" + ae.id;
                      },
                    })
                  ),
                0 === Q &&
                  f.default.createElement(
                    h.View,
                    {
                      style: {
                        paddingTop: 40,
                        paddingBottom: 20,
                        backgroundColor: "white",
                        alignItems: "center",
                      },
                    },
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        onPress: function () {
                          return G.toggleModal();
                        },
                        style: j.modalCloseButton,
                      },
                      f.default.createElement(b.default, {
                        name: "times",
                        size: 16,
                        color: y.colors.tertiary,
                      })
                    ),
                    f.default.createElement(
                      h.View,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                        },
                      },
                      f.default.createElement(E.default, {
                        source: r(d[23]),
                        style: {
                          width: 30,
                          height: 30,
                          marginRight: 10,
                        },
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: {
                            fontSize: 26,
                            marginRight: 5,
                            fontWeight: "bold",
                          },
                        },
                        x.lang("10,000")
                      ),
                      f.default.createElement(h.Text, null, x.lang("JCoin"))
                    ),
                    f.default.createElement(E.default, {
                      source: r(d[24]),
                      style: {
                        width: 30,
                        height: 30,
                        margin: 15,
                      },
                    }),
                    f.default.createElement(
                      h.View,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                        },
                      },
                      f.default.createElement(E.default, {
                        source: r(d[22]),
                        style: {
                          width: 18,
                          height: 30,
                          marginRight: 10,
                        },
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: {
                            fontSize: 26,
                            marginRight: 5,
                            fontWeight: "bold",
                          },
                        },
                        x.lang("1")
                      ),
                      f.default.createElement(h.Text, null, x.lang("充能"))
                    ),
                    f.default.createElement(T.Divider, {
                      style: {
                        width: "90%",
                        height: 1,
                        marginVertical: 20,
                      },
                    }),
                    f.default.createElement(
                      h.TouchableOpacity,
                      {
                        style: {
                          paddingVertical: 5,
                          paddingHorizontal: 30,
                          backgroundColor: y.colors.secondary,
                          marginVertical: 5,
                          borderRadius: 50,
                        },
                        onPress: this.coinBuyCharge,
                      },
                      f.default.createElement(
                        h.Text,
                        {
                          style: {
                            color: "white",
                            fontSize: 26,
                            fontWeight: "bold",
                          },
                        },
                        x.lang("確認兌換")
                      )
                    )
                  )
              )
            );
          },
        },
      ]),
      F
    );
  })(f.Component);
  e.default = S;
  var j = h.StyleSheet.create({
    headerPerson: {
      flex: 1,
      flexDirection: "row",
      padding: 15,
      position: "absolute",
      zIndex: 3,
    },
    headerPersonRow: {
      flexDirection: "row",
      marginLeft: 10,
    },
    headerPersonRowAvatar: {
      width: 60,
      height: 60,
      borderRadius: 40,
      marginTop: 10,
    },
    memberInfoContainer: {
      marginLeft: 15,
      flexDirection: "row",
      marginVertical: 5,
    },
    memberInfoText: {
      fontSize: 13,
      color: "white",
    },
    boldText: {
      fontWeight: "bold",
    },
    secondaryText: {
      color: y.colors.secondary,
    },
    badgesContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginVertical: 5,
    },
    badge: {
      width: 25,
      height: 25,
      alignSelf: "center",
      marginRight: 10,
    },
    statusContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginVertical: 5,
      alignItems: "center",
    },
    statusTimeContainer: {
      backgroundColor: "#232323",
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 20,
      marginLeft: 10,
    },
    statusTimeText: {
      fontSize: 11,
      color: "white",
      fontWeight: "bold",
    },
    headerInfoContainer: {
      top: 100,
      margin: 15,
      backgroundColor: "#232323",
      borderRadius: 7,
    },
    headerInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    headerInfoItem: {
      alignItems: "center",
      justifyContent: "center",
      padding: 10,
    },
    headerInfoItemTitle: {
      color: y.colors.secondary,
      fontSize: 12,
    },
    headerInfoItemContent: {
      color: "white",
      marginVertical: 3,
      fontSize: 12,
    },
    chargeAndJarWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: "100%",
      flexDirection: "row",
    },
    chargeProgressContainer: {
      width: "70%",
      alignItems: "center",
      justifyContent: "center",
    },
    chargeProgressInnerContainer: {
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
    },
    chargeProgressText: {
      zIndex: 1,
      fontSize: 10,
    },
    chargeProgressIconContainer: {
      backgroundColor: "white",
      zIndex: 1,
      position: "absolute",
      left: 0,
      width: 16,
      height: 16,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 16,
    },
    chargeProgressIcon: {
      width: 9,
      height: 15,
    },
    chargeProgressBarWrapper: {
      width: "100%",
      position: "absolute",
    },
    chargeProgressBarBackground: {
      width: "100%",
      backgroundColor: y.colors.secondary,
      height: 16,
      borderRadius: 16,
      padding: 2,
    },
    chargeProgressBar: {
      backgroundColor: y.colors.secondary,
      height: 12,
      borderRadius: 16,
    },
    jarInfoContainer: {
      width: "30%",
      alignItems: "center",
      justifyContent: "center",
    },
    chargeInfoText: {
      color: "white",
      marginBottom: 5,
      fontSize: 12,
    },
    jarIconContainer: {
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
    },
    jarIcon: {
      width: 10,
      height: 16,
    },
    jarInfoCount: {
      color: y.colors.secondary,
      fontSize: 12,
      marginLeft: 3,
    },
    actionButtonWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: "60%",
      flexDirection: "row",
    },
    actionButton: {
      backgroundColor: y.colors.secondary,
      padding: 5,
      borderRadius: 5,
      marginRight: 20,
      alignSelf: "center",
    },
    actionButtonText: {
      fontSize: 12,
      color: "white",
    },
    helpButtonWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: "40%",
      flexDirection: "row",
    },
    helpButton: {
      padding: 5,
      borderRadius: 5,
      flexDirection: "row",
      alignItems: "center",
      marginLeft: "auto",
    },
    helpButtonText: {
      fontSize: 12,
      color: y.colors.secondary,
    },
    faqTitle: {
      fontSize: 36,
      color: y.colors.secondary,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 10,
    },
    headContainer: {
      backgroundColor: y.colors.secondary,
      marginTop: 10,
      paddingVertical: 10,
      paddingHorizontal: 15,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderTopLeftRadius: 5,
      borderTopRightRadius: 5,
    },
    headChargeIcon: {
      width: 15,
      height: 25,
    },
    headJarIcon: {
      width: 21.25,
      height: 25,
    },
    headText: {
      fontSize: 18,
      color: "white",
      fontWeight: "bold",
    },
    body: {
      padding: 10,
      borderWidth: 1,
      borderColor: "rgb(187,187,187)",
    },
    bodyText: {
      textAlign: "center",
    },
    modalCloseButton: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 20,
    },
  });
}
