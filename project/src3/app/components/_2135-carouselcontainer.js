/*!
 * module 2135
 * deps: []
 */
export default function __module_2135__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = v(r(d[2])),
    o = r(d[3]),
    c = r(d[4]),
    u = r(d[5]),
    f = r(d[6]),
    s = t(r(d[7])),
    h = t(r(d[8])),
    y = t(r(d[9])),
    w = t(r(d[10])),
    E = r(d[11]),
    b = t(r(d[12])),
    x = t(r(d[13])),
    T = r(d[14]),
    p = t(r(d[15])),
    C = t(r(d[16])),
    I = v(r(d[17])),
    S = r(d[18]);
  function V(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      A = new WeakMap();
    return (V = function (D) {
      return D ? A : q;
    })(j);
  }
  function v(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var A = V(q);
    if (A && A.has(j)) return A.get(j);
    var D = {},
      F = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var G in j)
      if ("default" !== G && Object.prototype.hasOwnProperty.call(j, G)) {
        var H = F ? Object.getOwnPropertyDescriptor(j, G) : null;
        H && (H.get || H.set) ? Object.defineProperty(D, G, H) : (D[G] = j[G]);
      }
    return (D.default = j), A && A.set(j, D), D;
  }
  var B = function (j, q) {
      return l.default.createElement(
        o.View,
        {
          style: R.headContainer,
        },
        j.title(),
        l.default.createElement(h.default, {
          name: q ? "angle-up" : "angle-down",
          size: 16,
          color: "white",
        })
      );
    },
    k = function (j) {
      return l.default.createElement(
        o.View,
        {
          style: R.body,
        },
        l.default.createElement(
          o.Text,
          {
            style: R.bodyText,
          },
          j.body
        )
      );
    },
    z = function (j) {
      var q = j.item;
      return l.default.createElement(
        o.View,
        {
          style: R.slide,
        },
        l.default.createElement(
          o.View,
          {
            style: R.slideTitleContainer,
          },
          l.default.createElement(
            o.Text,
            {
              style: R.slideTitle,
            },
            q.title
          )
        ),
        l.default.createElement(
          o.View,
          {
            style: R.slideImageContainer,
          },
          l.default.createElement(o.ImageBackground, {
            source: q.imgUrl,
            imageStyle: R.imageStyle,
            style: R.imageBackground,
          })
        )
      );
    },
    R = o.StyleSheet.create({
      AndroidSafeArea: {
        flex: 1,
        backgroundColor: u.colors.main,
        paddingTop: "android" === o.Platform.OS ? o.StatusBar.currentHeight : 0,
      },
      mainImageBackground: {
        backgroundColor: "#58c3e0",
      },
      carouselContainer: {
        marginVertical: 50,
        alignItems: "center",
      },
      exchangeButton: {
        paddingVertical: 10,
        paddingHorizontal: 30,
        backgroundColor: u.colors.secondary,
        borderRadius: 50,
        position: "absolute",
        bottom: -25,
      },
      exchangeButtonText: {
        color: "white",
        fontSize: 26,
        fontWeight: "bold",
      },
      navigationButtonsContainer: {
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-evenly",
      },
      navigationButton: {
        padding: 10,
        backgroundColor: u.colors.secondary,
        borderRadius: 50,
      },
      decorativeBackground: {
        backgroundColor: "#ffb36d",
        width: 0.5 * b.default.window.width,
        height: 140,
        borderTopLeftRadius: 0.3 * b.default.window.width,
        borderTopRightRadius: 0.3 * b.default.window.width,
        transform: [
          {
            scaleX: 2,
          },
        ],
        marginLeft: "auto",
        marginRight: "auto",
      },
      infoSection: {
        backgroundColor: "#ffb36d",
      },
      infoContainer: {
        paddingHorizontal: 40,
        paddingVertical: 30,
        marginHorizontal: 20,
        marginBottom: 100,
        backgroundColor: "white",
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
      },
      infoTitle: {
        fontSize: 30,
        color: u.colors.secondary,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
      },
      infoText: {
        fontSize: 20,
      },
      infoTextHighlight: {
        fontSize: 20,
        color: u.colors.secondary,
        fontWeight: "bold",
      },
      faqSection: {
        backgroundColor: "#ffdba1",
      },
      faqContainer: {
        paddingHorizontal: 40,
        paddingVertical: 30,
        marginHorizontal: 20,
        marginVertical: 100,
        backgroundColor: "white",
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
      },
      faqTitle: {
        fontSize: 36,
        color: u.colors.secondary,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
      },
      headContainer: {
        backgroundColor: u.colors.secondary,
        marginTop: 10,
        paddingVertical: 10,
        paddingHorizontal: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopLeftRadius: 5,
        borderTopRightRadius: 5,
      },
      headText: {
        fontSize: 18,
        color: "white",
        fontWeight: "bold",
      },
      headChargeIcon: {
        width: 15,
        height: 25,
      },
      headJarIcon: {
        width: 21.25,
        height: 25,
      },
      body: {
        padding: 10,
        borderWidth: 1,
        borderColor: "rgb(187,187,187)",
      },
      bodyText: {
        textAlign: "center",
      },
      modalContent: {
        paddingTop: 40,
        paddingBottom: 5,
        backgroundColor: "white",
        alignItems: "center",
      },
      modalCloseButton: {
        position: "absolute",
        right: 0,
        top: 0,
        padding: 20,
      },
      modalRow: {
        flexDirection: "row",
        alignItems: "center",
      },
      modalIcon: {
        width: 30,
        height: 30,
        marginRight: 10,
      },
      modalText: {
        fontSize: 26,
        marginRight: 5,
        fontWeight: "bold",
      },
      modalArrow: {
        width: 30,
        height: 30,
        margin: 15,
      },
      modalChargeIcon: {
        width: 18,
        height: 30,
        marginRight: 10,
      },
      modalDivider: {
        width: "90%",
        height: 1,
        marginVertical: 20,
      },
      confirmButton: {
        paddingVertical: 5,
        paddingHorizontal: 30,
        backgroundColor: u.colors.secondary,
        marginVertical: 5,
        borderRadius: 50,
      },
      confirmButtonText: {
        color: "white",
        fontSize: 26,
        fontWeight: "bold",
      },
      slide: {
        width: "100%",
        height: 0.85 * b.default.window.width * 1.5,
        borderRadius: 20,
      },
      slideTitleContainer: {
        width: "100%",
        padding: 10,
        backgroundColor: "rgba(0,0,0,0.5)",
        position: "absolute",
        zIndex: 1,
        alignItems: "center",
        bottom: "15%",
      },
      slideTitle: {
        color: "white",
        fontSize: 26,
        fontWeight: "bold",
      },
      slideImageContainer: {
        padding: 12,
      },
      imageStyle: {
        borderRadius: 20,
      },
      imageBackground: {
        width: "100%",
        height: "100%",
      },
    }),
    O = c.connect(
      function (j) {
        return {
          Member: j.Member,
        };
      },
      {
        login: S.login,
      }
    )(function (j) {
      var q = j.Member,
        A = j.login,
        D = l.useState(false),
        F = n.default(D, 2),
        G = F[0],
        H = F[1],
        J = l.useState(0),
        K = n.default(J, 2),
        L = K[0],
        M = K[1],
        N = l.useRef(null),
        P = l.useRef(null),
        Q = q.memberInfo.charge,
        U = q.memberInfo.jar,
        W = l.useCallback(function () {
          H(function (aa) {
            return !aa;
          });
        }, []),
        X = function () {
          o.AsyncStorage.getItem("loginInfo").then(function (aa) {
            if (aa) {
              var ab = JSON.parse(aa);
              A(I.API_MEMBER_LOGIN, ab, true);
            }
          });
        },
        Y = [
          {
            title: f.lang("全站無廣告\n1J罐/30天"),
            imgUrl: r(d[19]),
          },
          {
            title: f.lang("全站無廣告\n3充能/1天"),
            imgUrl: r(d[20]),
          },
        ],
        Z = [
          {
            id: 1,
            title: function () {
              return l.default.createElement(
                o.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                l.default.createElement(
                  o.Text,
                  {
                    style: R.headText,
                  },
                  f.lang("什麼是J罐")
                ),
                l.default.createElement(y.default, {
                  source: r(d[21]),
                  style: R.headJarIcon,
                }),
                l.default.createElement(
                  o.Text,
                  {
                    style: R.headText,
                  },
                  f.lang("?什麼是充能")
                ),
                l.default.createElement(y.default, {
                  source: r(d[22]),
                  style: R.headChargeIcon,
                }),
                l.default.createElement(
                  o.Text,
                  {
                    style: R.headText,
                  },
                  f.lang("?")
                )
              );
            },
            body: f.lang(
              "J罐是一種禁漫天堂專屬的能源道具，只要將J罐充能至滿後使用就能長時間隱蔽站內所有廣告"
            ),
          },
          {
            id: 2,
            title: function () {
              return l.default.createElement(
                o.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                l.default.createElement(
                  o.Text,
                  {
                    style: R.headText,
                  },
                  f.lang("如何賺取J罐")
                ),
                l.default.createElement(y.default, {
                  source: r(d[21]),
                  style: R.headJarIcon,
                }),
                l.default.createElement(
                  o.Text,
                  {
                    style: R.headText,
                  },
                  f.lang("or充能")
                ),
                l.default.createElement(y.default, {
                  source: r(d[22]),
                  style: R.headChargeIcon,
                }),
                l.default.createElement(
                  o.Text,
                  {
                    style: R.headText,
                  },
                  f.lang("?")
                )
              );
            },
            body: f.lang(
              "1.觀看漫畫10分鐘\n2.10000 J幣 換1充能 (無限制)\n3.邀請碼 (邀請1人 / +3充能)"
            ),
          },
          {
            id: 3,
            title: function () {
              return l.default.createElement(
                o.Text,
                {
                  style: R.headText,
                },
                f.lang("未到期再兌換是否累加?")
              );
            },
            body: f.lang("未到期的能量都可以進行累加，但一旦到期便作廢，請注意使用期限"),
          },
          {
            id: 4,
            title: function () {
              return l.default.createElement(
                o.Text,
                {
                  style: R.headText,
                },
                f.lang("APP和網頁是否需要分開兌換?")
              );
            },
            body: f.lang("APP和網頁可以合併使用喔"),
          },
        ];
      return l.default.createElement(
        o.SafeAreaView,
        {
          style: R.AndroidSafeArea,
        },
        l.default.createElement(s.default, {
          title: f.lang("開啟無敵"),
        }),
        l.default.createElement(
          o.ScrollView,
          null,
          l.default.createElement(
            o.ImageBackground,
            {
              resizeMode: "cover",
              source: r(d[23]),
              style: R.mainImageBackground,
            },
            l.default.createElement(
              o.View,
              {
                style: R.carouselContainer,
              },
              l.default.createElement(x.default, {
                onScrollIndexChanged: function (aa) {
                  M(aa);
                },
                ref: N,
                data: Y,
                renderItem: z,
                sliderWidth: b.default.window.width,
                itemWidth: 0.85 * b.default.window.width,
              }),
              l.default.createElement(
                o.TouchableOpacity,
                {
                  disabled: false,
                  style: [R.exchangeButton, false],
                  onPress: W,
                },
                l.default.createElement(
                  o.Text,
                  {
                    style: R.exchangeButtonText,
                  },
                  f.lang("立即兌換")
                )
              )
            ),
            l.default.createElement(
              o.View,
              {
                style: R.navigationButtonsContainer,
              },
              l.default.createElement(
                o.TouchableOpacity,
                {
                  style: R.navigationButton,
                  onPress: function () {
                    return N.current.snapToPrev();
                  },
                },
                l.default.createElement(h.default, {
                  name: "arrow-left",
                  size: 16,
                  color: "white",
                })
              ),
              l.default.createElement(
                o.TouchableOpacity,
                {
                  style: R.navigationButton,
                  onPress: function () {
                    return N.current.snapToNext();
                  },
                },
                l.default.createElement(h.default, {
                  name: "arrow-right",
                  size: 16,
                  color: "white",
                })
              )
            ),
            l.default.createElement(o.View, {
              style: R.decorativeBackground,
            })
          ),
          l.default.createElement(
            o.View,
            {
              style: R.infoSection,
            },
            l.default.createElement(
              o.View,
              {
                style: R.infoContainer,
              },
              l.default.createElement(
                o.Text,
                {
                  style: R.infoTitle,
                },
                f.lang("兌換說明&規則")
              ),
              l.default.createElement(
                o.Text,
                {
                  style: R.infoText,
                },
                f.lang("全站無廣告 "),
                l.default.createElement(
                  o.Text,
                  {
                    style: R.infoTextHighlight,
                  },
                  f.lang("每月兌換數量有限")
                ),
                f.lang("，當月兌換完畢後 "),
                l.default.createElement(
                  o.Text,
                  {
                    style: R.infoTextHighlight,
                  },
                  f.lang("每月1號重置數量")
                ),
                f.lang(
                  "。兌換後即開始享有無廣告服務。\n\n例：03/27 09:44分兌換一日，就會計算到隔日 03/28  09:44截止。"
                )
              )
            )
          ),
          l.default.createElement(
            o.View,
            {
              style: R.faqSection,
            },
            l.default.createElement(
              o.View,
              {
                style: R.faqContainer,
              },
              l.default.createElement(
                o.Text,
                {
                  style: R.faqTitle,
                },
                f.lang("常見問題")
              ),
              l.default.createElement(T.AccordionList, {
                list: Z,
                header: B,
                body: k,
                keyExtractor: function (aa) {
                  return "" + aa.id;
                },
              })
            )
          ),
          l.default.createElement(
            w.default,
            {
              animationType: "slide",
              isVisible: G,
            },
            l.default.createElement(p.default, {
              ref: function (aa) {
                return (P.current = aa);
              },
              placement: "top",
            }),
            l.default.createElement(
              o.View,
              {
                style: R.modalContent,
              },
              l.default.createElement(
                o.TouchableOpacity,
                {
                  onPress: W,
                  style: R.modalCloseButton,
                },
                l.default.createElement(h.default, {
                  name: "times",
                  size: 16,
                  color: u.colors.tertiary,
                })
              ),
              l.default.createElement(
                o.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                l.default.createElement(o.ImageBackground, {
                  source: Y[L].imgUrl,
                  imageStyle: R.imageStyle,
                  style: {
                    width: 120,
                    height: 180,
                  },
                }),
                l.default.createElement(
                  o.View,
                  {
                    style: {
                      padding: 15,
                    },
                  },
                  l.default.createElement(
                    o.View,
                    {
                      style: {
                        flexDirection: "row",
                        justifyContent: "space-between",
                      },
                    },
                    l.default.createElement(
                      o.Text,
                      {
                        style: {
                          fontSize: 26,
                        },
                      },
                      f.lang("使用")
                    ),
                    0 === L
                      ? l.default.createElement(
                          o.View,
                          {
                            style: {
                              flexDirection: "row",
                              alignItems: "center",
                            },
                          },
                          l.default.createElement(y.default, {
                            source: r(d[21]),
                            style: R.headJarIcon,
                          }),
                          l.default.createElement(
                            o.Text,
                            {
                              style: {
                                fontSize: 26,
                                color: u.colors.secondary,
                                fontWeight: "bold",
                              },
                            },
                            f.lang("1J罐")
                          )
                        )
                      : l.default.createElement(
                          o.View,
                          {
                            style: {
                              flexDirection: "row",
                              alignItems: "center",
                            },
                          },
                          l.default.createElement(y.default, {
                            source: r(d[22]),
                            style: R.headChargeIcon,
                          }),
                          l.default.createElement(
                            o.Text,
                            {
                              style: {
                                fontSize: 26,
                                color: u.colors.secondary,
                                fontWeight: "bold",
                              },
                            },
                            f.lang("3充能")
                          )
                        )
                  ),
                  l.default.createElement(
                    o.View,
                    {
                      style: {
                        flexDirection: "row",
                      },
                    },
                    l.default.createElement(
                      o.Text,
                      {
                        style: {
                          fontSize: 26,
                        },
                      },
                      f.lang("兌換 ")
                    ),
                    l.default.createElement(
                      o.Text,
                      {
                        style: {
                          fontSize: 26,
                        },
                      },
                      0 === L ? f.lang("本月無敵") : f.lang("本日無敵")
                    )
                  )
                )
              ),
              l.default.createElement(E.Divider, {
                style: R.modalDivider,
              }),
              l.default.createElement(
                o.TouchableOpacity,
                {
                  style: R.confirmButton,
                  onPress: function () {
                    var aa = {};
                    (aa =
                      0 === L
                        ? {
                            type: "month",
                          }
                        : {
                            type: "day",
                          }),
                      C.default.fetchPost(I.API_AD_FREE, aa, function (ab) {
                        var ac = ab.data.msg,
                          ad = {
                            duration: 3000,
                            style: {
                              top: 0,
                              zIndex: 9999,
                            },
                            textStyle: {
                              fontSize: 16,
                            },
                            type: "ok" === ab.data.status ? "success" : "danger",
                          };
                        "fail" === ab.data.status && P.current.show(ac, ad),
                          "ok" === ab.data.status &&
                            (g.toastTop.show(ac, ad),
                            setTimeout(function () {
                              return W();
                            }, 500),
                            X());
                      });
                  },
                },
                l.default.createElement(
                  o.Text,
                  {
                    style: R.confirmButtonText,
                  },
                  f.lang("確認兌換")
                )
              ),
              l.default.createElement(
                o.View,
                {
                  style: {
                    width: "90%",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: 20,
                  },
                },
                l.default.createElement(o.Text, null, f.lang("現有:")),
                l.default.createElement(
                  o.View,
                  {
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  l.default.createElement(y.default, {
                    source: r(d[22]),
                    style: R.headJarIcon,
                  }),
                  l.default.createElement(o.Text, null, Q)
                ),
                l.default.createElement(
                  o.View,
                  {
                    style: {
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  l.default.createElement(y.default, {
                    source: r(d[21]),
                    style: R.headChargeIcon,
                  }),
                  l.default.createElement(o.Text, null, U)
                )
              )
            )
          )
        )
      );
    });
  e.default = O;
}
