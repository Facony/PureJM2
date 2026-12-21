/*!
 * module 1635
 * deps: []
 */
export default function __module_1635__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    c = t(r(d[5])),
    u = _(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    y = r(d[9]),
    b = _(r(d[10])),
    p = t(r(d[11])),
    w = r(d[12]),
    E = t(r(d[13])),
    x = t(r(d[14])),
    v = t(r(d[15])),
    k = t(r(d[16]));
  function C(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (C = function (A) {
      return A ? z : q;
    })(j);
  }
  function _(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = C(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var D in j)
      if ("default" !== D && Object.prototype.hasOwnProperty.call(j, D)) {
        var F = B ? Object.getOwnPropertyDescriptor(j, D) : null;
        F && (F.get || F.set) ? Object.defineProperty(A, D, F) : (A[D] = j[D]);
      }
    return (A.default = j), z && z.set(j, A), A;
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
    } catch (j) {
      return false;
    }
  }
  var V = (function (j) {
      l.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = L()),
          function () {
            var D,
              F = c.default(q);
            if (z) {
              var G = c.default(this).constructor;
              D = Reflect.construct(F, arguments, G);
            } else D = F.apply(this, arguments);
            return s.default(this, D);
          });
      function B(D) {
        var F;
        return (
          n.default(this, B),
          ((F = A.call(this, D)).getSignList = function () {
            var G = F.props.Member;
            p.default.fetchGet(
              b.API_DAILY,
              {
                user_id: G.memberInfo.uid,
              },
              function (H) {
                var I = H.data;
                F.setState({
                  signList: I,
                });
              }
            );
          }),
          (F.sign = function () {
            var G = F.props.Member,
              H = F.state.signList.daily_id;
            G.isLogin
              ? p.default.fetchPost(
                  b.API_DAILY_CHECK,
                  {
                    user_id: G.memberInfo.uid,
                    daily_id: H,
                  },
                  function (I) {
                    if (200 === I.code) {
                      var J = I.data.msg;
                      g.toastTop.show(J, {
                        duration: 3000,
                        style: {
                          padding: 0,
                          zIndex: 9999,
                        },
                        textStyle: {
                          fontSize: 16,
                        },
                        type: "success",
                      }),
                        F.getSignList();
                    }
                  }
                )
              : F.toggleModal();
          }),
          (F.openLink = function () {
            var G = F.props.Setting,
              H = F.state.signList,
              I = "https://" + G.info.main_web_host + H.bonus;
            f.Linking.openURL(I);
          }),
          (F.onLayout = function (G) {
            var H = G.nativeEvent.layout,
              I = H.width,
              J = H.height;
            F.setState({
              width: I,
              calendarHeight: J,
            });
          }),
          (F.toggleModal = function () {
            F.setState({
              isModalVisible: !F.state.isModalVisible,
            });
          }),
          (F.state = {
            signList: [],
            calendarHeight: 0,
          }),
          F
        );
      }
      return (
        o.default(B, [
          {
            key: "componentDidUpdate",
            value: function (D, F) {
              var G = this.props.Member;
              D.Member.isLogin !== G.isLogin && this.getSignList();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var D = this.props.Member,
                F = this.state.signList;
              D.isLogin && 0 === F.length && this.getSignList();
            },
          },
          {
            key: "render",
            value: function () {
              var D = this.props,
                F = D.isVisible,
                G = D.Member,
                H = D.Setting,
                I = this.state,
                J = I.signList,
                K = I.isModalVisible,
                N = new Date(),
                O = J,
                P = O.record || [],
                Q = {
                  uri: H.info.img_host + O.background_phone,
                };
              return F
                ? u.default.createElement(
                    f.ImageBackground,
                    {
                      source: Q,
                      style: [T.mainContainer],
                    },
                    u.default.createElement(k.default, {
                      isModalVisible: K,
                      toggleModal: this.toggleModal,
                    }),
                    u.default.createElement(
                      f.View,
                      {
                        style: T.mainContent,
                      },
                      u.default.createElement(
                        f.View,
                        {
                          onLayout: this.onLayout,
                          style: {
                            backgroundColor: y.colors.secondary,
                            borderColor: "black",
                            borderWidth: 3,
                            paddingVertical: 10,
                            borderTopLeftRadius: 5,
                            borderTopRightRadius: 5,
                            alignItems: "center",
                            zIndex: 15,
                          },
                        },
                        u.default.createElement(E.default, {
                          source: r(d[17]),
                          style: {
                            width: 17.25,
                            height: 39.5,
                            position: "absolute",
                            top: -20,
                            left: 30,
                          },
                        }),
                        u.default.createElement(E.default, {
                          source: r(d[17]),
                          style: {
                            width: 17.25,
                            height: 39.5,
                            position: "absolute",
                            top: -20,
                            right: 30,
                          },
                        }),
                        "ios" === f.Platform.OS &&
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                width: ((this.state.calendarHeight + 10) / 375) * 294,
                                height: this.state.calendarHeight + 10,
                                position: "absolute",
                                left: 50,
                                top: -5,
                                justifyContent: "center",
                                alignItems: "center",
                                zIndex: 5,
                              },
                            },
                            u.default.createElement(E.default, {
                              source: r(d[18]),
                              style: {
                                width: "100%",
                                height: "100%",
                                position: "absolute",
                              },
                            }),
                            u.default.createElement(
                              f.Text,
                              {
                                style: {
                                  color: "white",
                                  fontWeight: "bold",
                                  fontSize: 14,
                                },
                              },
                              N.getMonth() + 1 + w.lang("月")
                            )
                          ),
                        "android" === f.Platform.OS &&
                          u.default.createElement(
                            f.ImageBackground,
                            {
                              source: r(d[18]),
                              style: {
                                width: ((this.state.calendarHeight + 10) / 375) * 294,
                                height: this.state.calendarHeight + 10,
                                position: "absolute",
                                left: 50,
                                top: -5,
                                justifyContent: "center",
                                alignItems: "center",
                              },
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                style: {
                                  color: "white",
                                  fontWeight: "bold",
                                  fontSize: 14,
                                },
                              },
                              N.getMonth() + 1 + w.lang("月")
                            )
                          ),
                        u.default.createElement(
                          f.View,
                          {
                            style: {
                              width: "50%",
                              marginLeft: ((this.state.calendarHeight + 10) / 375) * 294,
                            },
                          },
                          u.default.createElement(
                            f.Text,
                            {
                              style: {
                                fontSize: 20,
                                color: "white",
                                fontWeight: "bold",
                                textAlign: "center",
                              },
                            },
                            O.event_name ? O.event_name : w.lang("每日簽到")
                          )
                        )
                      ),
                      u.default.createElement(
                        f.View,
                        {
                          style: {
                            backgroundColor: "white",
                            borderColor: "black",
                            borderWidth: 3,
                            padding: 30,
                            paddingVertical: 20,
                            borderTopWidth: 0,
                            borderBottomLeftRadius: 5,
                            borderBottomRightRadius: 5,
                            zIndex: 10,
                          },
                        },
                        u.default.createElement(
                          f.ImageBackground,
                          {
                            source: v.default,
                            resizeMode: "contain",
                            style: {
                              width: "100%",
                            },
                            opacity: 0.5,
                          },
                          P.map(function (R, S) {
                            if (R.length < 7) {
                              for (var U = R.length; U < 7; U++)
                                R.push({
                                  date: "00",
                                  signed: null,
                                });
                            }
                            return u.default.createElement(
                              f.View,
                              {
                                key: S,
                                style: {
                                  flexDirection: "row",
                                  marginTop: 6,
                                  justifyContent: "space-between",
                                },
                              },
                              R.map(function (W, X) {
                                var Y = {},
                                  Z = {},
                                  aa = null,
                                  ab = {
                                    borderWidth: 2,
                                    borderRadius: 8,
                                  },
                                  ac =
                                    "00" === W.date
                                      ? {
                                          opacity: 0,
                                        }
                                      : {};
                                return (
                                  true === W.signed && true === W.bonus
                                    ? ((Y = {
                                        backgroundColor: "#fbb3b3",
                                        borderColor: "#933334",
                                      }),
                                      (Z = {
                                        color: "white",
                                      }),
                                      (aa = r(d[19])))
                                    : true === W.signed && false === W.bonus
                                    ? ((Y = {
                                        backgroundColor: "#933334",
                                        borderColor: "#933334",
                                      }),
                                      (Z = {
                                        color: "white",
                                      }),
                                      (aa = r(d[20])))
                                    : null === W.signed && true === W.bonus
                                    ? ((Y = {
                                        backgroundColor: "#fbb3b3",
                                        borderColor: "#ef475d",
                                      }),
                                      (Z = {
                                        color: "white",
                                      }),
                                      (aa = r(d[19])))
                                    : null !== W.signed ||
                                      (false !== W.bonus && null !== W.bonus)
                                    ? ((Y = {
                                        backgroundColor: "#eaeaea",
                                        borderColor: "#c8c8c8",
                                        borderStyle: "dashed",
                                      }),
                                      (Z = {
                                        color: "#c8c8c8",
                                      }))
                                    : ((Y = {
                                        backgroundColor: "white",
                                        borderColor: "#8c8c8c",
                                      }),
                                      (Z = {
                                        color: "#777",
                                      })),
                                  true === W.signed && true === W.bonus
                                    ? u.default.createElement(
                                        x.default,
                                        {
                                          key: X,
                                          style: [
                                            ab,
                                            Y,
                                            ac,
                                            {
                                              marginRight: X + 1 === R.length ? 0 : 6,
                                            },
                                          ],
                                          colors: ["#9a2534", "#ef475d"],
                                        },
                                        u.default.createElement(
                                          f.ImageBackground,
                                          {
                                            source: aa,
                                            imageStyle: {
                                              opacity: 0.5,
                                            },
                                            style: {
                                              width: "100%",
                                            },
                                          },
                                          u.default.createElement(
                                            f.View,
                                            {
                                              style: {
                                                padding: 3,
                                              },
                                            },
                                            u.default.createElement(
                                              f.Text,
                                              {
                                                style: [
                                                  {
                                                    fontSize: 16,
                                                    fontWeight: "bold",
                                                    fontFamily: "Helvetica Neue",
                                                  },
                                                  Z,
                                                ],
                                              },
                                              W.date
                                            )
                                          )
                                        )
                                      )
                                    : u.default.createElement(
                                        f.ImageBackground,
                                        {
                                          key: X,
                                          source: aa,
                                          style: [
                                            ab,
                                            Y,
                                            ac,
                                            {
                                              marginRight: X + 1 === R.length ? 0 : 6,
                                            },
                                          ],
                                        },
                                        u.default.createElement(
                                          f.View,
                                          {
                                            style: {
                                              padding: 3,
                                            },
                                          },
                                          u.default.createElement(
                                            f.Text,
                                            {
                                              style: [
                                                {
                                                  fontSize: 16,
                                                  fontWeight: "bold",
                                                  fontFamily: "Helvetica Neue",
                                                },
                                                Z,
                                              ],
                                            },
                                            W.date
                                          )
                                        )
                                      )
                                );
                              })
                            );
                          }),
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                flexDirection: "row",
                                marginTop: 5,
                                alignItems: "center",
                              },
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                style: {
                                  marginRight: 20,
                                },
                              },
                              w.lang("連續簽到")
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
                                  style: {
                                    flexDirection: "row",
                                  },
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: {
                                      flex: 1,
                                      textAlign: "center",
                                    },
                                  },
                                  w.lang("3天")
                                ),
                                u.default.createElement(f.Text, null, w.lang("7天"))
                              ),
                              u.default.createElement(
                                f.View,
                                {
                                  style: {
                                    height: 12,
                                    backgroundColor: "white",
                                    borderColor: "black",
                                    borderWidth: 2,
                                    borderRadius: 10,
                                    overflow: "hidden",
                                    marginVertical: 5,
                                  },
                                },
                                u.default.createElement(f.View, {
                                  style: {
                                    width: G.isLogin ? O.currentProgress : "0%",
                                    height: "100%",
                                    backgroundColor: y.colors.secondary,
                                  },
                                })
                              ),
                              u.default.createElement(
                                f.View,
                                {
                                  style: {
                                    flexDirection: "row",
                                  },
                                },
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: {
                                      flex: 1,
                                      alignItems: "center",
                                    },
                                  },
                                  O.three_days_coin &&
                                    u.default.createElement(
                                      f.View,
                                      {
                                        style: {
                                          flexDirection: "row",
                                        },
                                      },
                                      u.default.createElement(
                                        f.Text,
                                        null,
                                        "+" + O.three_days_coin
                                      ),
                                      u.default.createElement(E.default, {
                                        source: r(d[21]),
                                        style: {
                                          width: 15,
                                          height: 15,
                                          alignSelf: "center",
                                          marginLeft: 3,
                                        },
                                      })
                                    ),
                                  O.three_days_exp &&
                                    u.default.createElement(
                                      f.Text,
                                      null,
                                      "+" + O.three_days_exp + "exp"
                                    )
                                ),
                                u.default.createElement(
                                  f.View,
                                  {
                                    style: {
                                      alignItems: "flex-end",
                                    },
                                  },
                                  O.seven_days_coin &&
                                    u.default.createElement(
                                      f.View,
                                      {
                                        style: {
                                          flexDirection: "row",
                                        },
                                      },
                                      u.default.createElement(
                                        f.Text,
                                        null,
                                        "+" + O.seven_days_coin
                                      ),
                                      u.default.createElement(E.default, {
                                        source: r(d[21]),
                                        style: {
                                          width: 15,
                                          height: 15,
                                          alignSelf: "center",
                                          marginLeft: 3,
                                        },
                                      })
                                    ),
                                  O.seven_days_exp &&
                                    u.default.createElement(
                                      f.Text,
                                      null,
                                      "+" + O.seven_days_exp + "exp"
                                    )
                                )
                              )
                            )
                          ),
                          u.default.createElement(
                            f.View,
                            {
                              style: {
                                flexDirection: "row",
                                justifyContent: "space-between",
                                marginVertical: 5,
                              },
                            },
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                onPress: this.sign,
                                style: [
                                  T.button,
                                  {
                                    backgroundColor: y.colors.secondary,
                                  },
                                ],
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: {
                                    color: "white",
                                    fontWeight: "600",
                                  },
                                },
                                G.isLogin ? w.lang("立即簽到") : w.lang("登入")
                              )
                            ),
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                onPress: this.props.toggleModal,
                                style: [
                                  T.button,
                                  {
                                    backgroundColor: y.colors.tertiary,
                                  },
                                ],
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style: {
                                    color: "white",
                                    fontWeight: "600",
                                  },
                                },
                                w.lang("關閉")
                              )
                            )
                          ),
                          J.bonus
                            ? u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  onPress: this.openLink,
                                  style: [
                                    T.button,
                                    {
                                      backgroundColor: "#E64B4B",
                                      marginLeft: "auto",
                                      marginRight: "auto",
                                      marginVertical: 5,
                                    },
                                  ],
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: {
                                      color: "white",
                                      fontWeight: "600",
                                    },
                                  },
                                  w.lang("Bonus!馬上欣賞")
                                )
                              )
                            : u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  disabled: true,
                                  style: [
                                    T.button,
                                    {
                                      backgroundColor: "#eaeaea",
                                      borderColor: "#c8c8c8",
                                      borderStyle: "dashed",
                                      marginLeft: "auto",
                                      marginRight: "auto",
                                      marginVertical: 5,
                                      borderWidth: 2,
                                    },
                                  ],
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: {
                                      color: "#c8c8c8",
                                      fontWeight: "600",
                                    },
                                  },
                                  w.lang("全簽獎勵")
                                )
                              ),
                          u.default.createElement(
                            f.Text,
                            {
                              style: {
                                color: "red",
                                marginLeft: "auto",
                                marginRight: "auto",
                                marginTop: 5,
                              },
                            },
                            w.lang("※整月簽滿，可額外獲得色圖")
                          )
                        )
                      )
                    )
                  )
                : null;
            },
          },
        ]),
        B
      );
    })(u.Component),
    M = h.connect(function (j) {
      return {
        Main: j.Main,
        Setting: j.Setting,
        Member: j.Member,
      };
    })(V);
  e.default = M;
  var T = f.StyleSheet.create({
    mainContainer: {
      width: "100%",
      height: "100%",
      zIndex: 10,
      backgroundColor: y.colors.main,
      padding: 20,
      borderRadius: 8,
      overflow: "hidden",
      position: "absolute",
      display: "flex",
    },
    mainContent: {
      flex: 1,
      justifyContent: "center",
    },
    button: {
      padding: 6,
      paddingHorizontal: 35,
      borderRadius: 5,
    },
  });
}
