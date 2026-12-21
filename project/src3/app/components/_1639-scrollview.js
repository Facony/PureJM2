/*!
 * module 1639
 * deps: []
 */
export default function __module_1639__(g, r, i, a, m, e, d) {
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
    y = t(r(d[8])),
    p = S(r(d[9])),
    h = r(d[10]),
    b = t(r(d[11])),
    w = t(r(d[12])),
    E = r(d[13]),
    x = r(d[14]),
    T = r(d[15]),
    M = S(r(d[16])),
    v = t(r(d[17])),
    I = r(d[18]),
    k = t(r(d[19])),
    C = r(d[20]);
  function R(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (R = function (A) {
      return A ? z : q;
    })(j);
  }
  function S(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = R(q);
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
  function P() {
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
  var O = {},
    V = (function (j) {
      c.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = P()),
          function () {
            var D,
              F = y.default(q);
            if (z) {
              var G = y.default(this).constructor;
              D = Reflect.construct(F, arguments, G);
            } else D = F.apply(this, arguments);
            return f.default(this, D);
          });
      function B(D) {
        var F;
        return (
          s.default(this, B),
          ((F = A.call(this, D)).saveAccount = function () {
            return n.default.async(
              function (G) {
                for (;;)
                  switch ((G.prev = G.next)) {
                    case 0:
                      return (
                        (G.next = 2),
                        n.default.awrap(
                          h.AsyncStorage.setItem(
                            "loginInfo",
                            JSON.stringify({
                              username: F.state.username,
                              password: F.state.password,
                            }),
                            function () {
                              F.props.toggleModal();
                            }
                          )
                        )
                      );
                    case 2:
                    case "end":
                      return G.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (F.submitLogin = function () {
            var G = F.state,
              H = G.username,
              J = G.password;
            (O = {
              username: H,
              password: J,
            }),
              F.props.login(M.API_MEMBER_LOGIN, O, true);
          }),
          (F.submitLost = function () {
            var G = F.state.lostMail;
            (O = {
              email: G,
            }),
              k.default.fetchPost(M.API_MEMBER_FORGOT, O, function (H) {
                var J = H.data.msg,
                  K = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: "ok" === H.data.status ? "success" : "danger",
                  };
                F.toast.show(J, K),
                  "ok" === H.data.status &&
                    F.setState({
                      lostMail: "",
                    });
              });
          }),
          (F.submitRegister = function () {
            var G = F.state,
              H = G.registerUsername,
              J = G.registerPassword,
              K = G.password_confirm,
              N = G.email,
              Q = G.gender,
              U = G.age,
              W = G.terms;
            O = {
              username: H,
              password: J,
              password_confirm: K,
              email: N,
              gender: Q,
            };
            var X = {
              duration: 3000,
              style: {
                padding: 0,
                zIndex: 9999,
              },
              textStyle: {
                fontSize: 16,
              },
            };
            U
              ? W
                ? k.default.fetchPost(M.API_MEMBER_REGISTER, O, function (Y) {
                    var Z = Y.data.msg;
                    F.toast.show(
                      Z,
                      l.default({}, X, {
                        type: "ok" === Y.data.status ? "success" : "danger",
                      })
                    ),
                      "ok" === Y.data.status &&
                        F.setState({
                          registerMode: false,
                          registerUsername: "",
                          registerPassword: "",
                          password_confirm: "",
                          email: "",
                          gender: "",
                          age: false,
                          terms: false,
                        });
                  })
                : F.toast.show(
                    I.lang("請確認同意使用條款和隱私政策"),
                    l.default({}, X, {
                      type: "danger",
                    })
                  )
              : F.toast.show(
                  I.lang("請確認已滿１８歲"),
                  l.default({}, X, {
                    type: "danger",
                  })
                );
          }),
          (F.toast = p.default.createRef({})),
          (F.state = {
            username: "",
            password: "",
            registerMode: false,
            lostMode: false,
            lostMail: "",
            registerUsername: "",
            registerPassword: "",
            password_confirm: "",
            email: "",
            gender: "",
            age: false,
            terms: false,
          }),
          F
        );
      }
      return (
        u.default(B, [
          {
            key: "componentDidMount",
            value: function () {},
          },
          {
            key: "componentDidUpdate",
            value: function (D) {
              var F = this.props,
                G = F.Member,
                H = F.notifications;
              if (
                this.props.isModalVisible &&
                true === D.Member.isLoading &&
                false === G.isLoading
              ) {
                var J,
                  K = null != (J = G.memberInfo.errorMsg) ? J : I.lang("登入成功!"),
                  N = {
                    duration: G.memberInfo.errorMsg ? 5000 : 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: G.memberInfo.errorMsg ? "danger" : "success",
                    placement: "top",
                  };
                G.memberInfo.errorMsg
                  ? this.toast.show(K, N)
                  : (this.toast.show(K, N),
                    g.toastTop.show(K, N),
                    this.saveAccount(),
                    H(M.API_API_NOTIFICATIONS_UNREAD, {}, true));
              }
            },
          },
          {
            key: "render",
            value: function () {
              var D = this,
                F = this.props,
                G = F.isModalVisible,
                H = F.toggleModal,
                J = F.Member,
                K = this.state,
                N = K.registerMode,
                Q = K.lostMode,
                U = K.lostMail,
                W = K.gender,
                X = K.age,
                Y = K.terms,
                Z = [
                  {
                    key: I.lang("用戶名"),
                    value: "username",
                    registerModeOnly: false,
                  },
                  {
                    key: I.lang("密碼"),
                    value: "password",
                    registerModeOnly: false,
                  },
                  {
                    key: I.lang("用戶名"),
                    value: "registerUsername",
                    registerModeOnly: true,
                  },
                  {
                    key: I.lang("密碼"),
                    value: "registerPassword",
                    registerModeOnly: true,
                  },
                  {
                    key: I.lang("重新輸入密碼"),
                    value: "password_confirm",
                    registerModeOnly: true,
                  },
                  {
                    key: I.lang("EMAIL"),
                    value: "email",
                    registerModeOnly: true,
                  },
                ],
                aa = [
                  {
                    key: I.lang("男"),
                    value: "Male",
                  },
                  {
                    key: I.lang("女"),
                    value: "Female",
                  },
                ];
              return p.default.createElement(
                w.default,
                {
                  isVisible: G,
                  onSwipeComplete: this.close,
                  swipeDirection: ["up", "left", "right", "down"],
                  useNativeDriver: true,
                },
                p.default.createElement(v.default, {
                  ref: function (ab) {
                    return (D.toast = ab);
                  },
                  placement: "top",
                }),
                p.default.createElement(
                  h.View,
                  {
                    style: [
                      _.mainContainer,
                      {
                        opacity: J.isLoading ? 0.9 : 1,
                      },
                    ],
                  },
                  p.default.createElement(
                    h.TouchableHighlight,
                    {
                      onPress: H,
                      style: _.rightClose,
                    },
                    p.default.createElement(b.default, {
                      name: "times",
                      size: 20,
                      color: "white",
                    })
                  ),
                  J.isLoading &&
                    p.default.createElement(h.ActivityIndicator, {
                      size: "large",
                      style: {
                        position: "absolute",
                        justifyContent: "center",
                        zIndex: 11,
                      },
                      color: E.colors.primary,
                    }),
                  p.default.createElement(
                    h.View,
                    {
                      style: _.mainContent,
                    },
                    p.default.createElement(
                      h.Text,
                      {
                        style: _.mainTitle,
                      },
                      N
                        ? I.lang("註冊")
                        : Q
                        ? I.lang("忘記用戶名或密碼")
                        : I.lang("會員登入")
                    ),
                    p.default.createElement(
                      h.ScrollView,
                      null,
                      !Q &&
                        Z.map(function (ab, ac) {
                          var ad = D.state.registerMode,
                            ae = "" + ab.value;
                          return ad === ab.registerModeOnly
                            ? p.default.createElement(
                                h.View,
                                {
                                  key: ac,
                                  style: {
                                    width: "100%",
                                    marginBottom: 5,
                                  },
                                },
                                p.default.createElement(
                                  h.Text,
                                  {
                                    style: [
                                      {
                                        paddingBottom: 8,
                                      },
                                      _.itemText,
                                    ],
                                  },
                                  ab.key
                                ),
                                p.default.createElement(h.TextInput, {
                                  onChangeText: function (af) {
                                    return D.setState(o.default({}, ae, af));
                                  },
                                  style: _.textInput,
                                  placeholder: ab.key,
                                })
                              )
                            : null;
                        }),
                      Q &&
                        p.default.createElement(
                          h.View,
                          {
                            style: {
                              width: "100%",
                              marginBottom: 5,
                            },
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: [
                                {
                                  paddingBottom: 8,
                                },
                                _.itemText,
                              ],
                            },
                            I.lang("請輸入註冊時的EMAIL")
                          ),
                          p.default.createElement(h.TextInput, {
                            onChangeText: function (ab) {
                              return D.setState({
                                lostMail: ab,
                              });
                            },
                            style: _.textInput,
                            placeholder: "EMAIL",
                            value: U,
                          })
                        ),
                      N &&
                        p.default.createElement(
                          h.View,
                          {
                            style: {
                              width: "100%",
                              marginBottom: 5,
                            },
                          },
                          p.default.createElement(
                            h.View,
                            {
                              style: {
                                paddingBottom: 0,
                                flexDirection: "row",
                                alignItems: "center",
                              },
                            },
                            p.default.createElement(
                              h.Text,
                              {
                                style: [_.itemText],
                              },
                              I.lang("性別")
                            ),
                            p.default.createElement(
                              h.View,
                              {
                                style: {
                                  marginLeft: 10,
                                  flexDirection: "row",
                                },
                              },
                              aa.map(function (ab, ac) {
                                return p.default.createElement(
                                  h.TouchableOpacity,
                                  {
                                    key: ac,
                                    onPress: function () {
                                      return D.setState({
                                        gender: ab.value,
                                      });
                                    },
                                    style: {
                                      padding: 5,
                                      marginRight: 10,
                                      marginVertical: 3,
                                      borderRadius: 3,
                                      flexDirection: "row",
                                      alignItems: "center",
                                    },
                                  },
                                  p.default.createElement(
                                    h.View,
                                    {
                                      style: {
                                        height: 10,
                                        width: 10,
                                        borderRadius: 10,
                                        backgroundColor: "white",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        marginRight: 8,
                                      },
                                    },
                                    W === ab.value &&
                                      p.default.createElement(h.View, {
                                        style: {
                                          height: 5,
                                          width: 5,
                                          borderRadius: 10,
                                          backgroundColor: "black",
                                        },
                                      })
                                  ),
                                  p.default.createElement(
                                    h.Text,
                                    {
                                      style: [_.itemText],
                                    },
                                    ab.key
                                  )
                                );
                              })
                            )
                          ),
                          p.default.createElement(
                            h.TouchableOpacity,
                            {
                              onPress: function () {
                                return D.setState({
                                  age: !X,
                                });
                              },
                              style: {
                                padding: 5,
                                paddingLeft: 0,
                                marginVertical: 3,
                                borderRadius: 3,
                                flexDirection: "row",
                                alignItems: "center",
                              },
                            },
                            p.default.createElement(
                              h.View,
                              {
                                style: {
                                  height: 10,
                                  width: 10,
                                  backgroundColor: "white",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  marginRight: 8,
                                },
                              },
                              X &&
                                p.default.createElement(h.View, {
                                  style: {
                                    height: 6,
                                    width: 6,
                                    backgroundColor: "black",
                                  },
                                })
                            ),
                            p.default.createElement(
                              h.Text,
                              {
                                style: _.itemText,
                              },
                              I.lang("我保證我已滿１８歲")
                            )
                          ),
                          p.default.createElement(
                            h.TouchableOpacity,
                            {
                              onPress: function () {
                                return D.setState({
                                  terms: !Y,
                                });
                              },
                              style: {
                                padding: 5,
                                paddingLeft: 0,
                                marginVertical: 3,
                                borderRadius: 3,
                                flexDirection: "row",
                                alignItems: "center",
                              },
                            },
                            p.default.createElement(
                              h.View,
                              {
                                style: {
                                  height: 10,
                                  width: 10,
                                  backgroundColor: "white",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  marginRight: 8,
                                },
                              },
                              Y &&
                                p.default.createElement(h.View, {
                                  style: {
                                    height: 6,
                                    width: 6,
                                    backgroundColor: "black",
                                  },
                                })
                            ),
                            p.default.createElement(
                              h.Text,
                              {
                                style: _.itemText,
                              },
                              I.lang("我同意使用條款和隱私政策。")
                            )
                          )
                        )
                    ),
                    !N &&
                      p.default.createElement(
                        h.View,
                        {
                          style: {
                            width: "100%",
                            marginBottom: 0,
                          },
                        },
                        p.default.createElement(
                          h.TouchableOpacity,
                          {
                            onPress: function () {
                              return D.setState({
                                lostMode: !Q,
                              });
                            },
                            style: {
                              marginVertical: 8,
                              borderRadius: 3,
                              flexDirection: "row",
                              alignItems: "center",
                            },
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: [_.itemText],
                            },
                            Q ? I.lang("返回") : I.lang("忘記密碼?")
                          )
                        )
                      ),
                    Q &&
                      p.default.createElement(
                        h.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginTop: 50,
                            marginBottom: 0,
                            marginLeft: "auto",
                          },
                        },
                        p.default.createElement(
                          h.TouchableHighlight,
                          {
                            onPress: function () {
                              return D.submitLost();
                            },
                            style: _.btn,
                            disabled: J.isLoading,
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: _.btnText,
                            },
                            I.lang("恢復密碼")
                          )
                        )
                      ),
                    !N &&
                      !Q &&
                      p.default.createElement(
                        h.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginTop: 50,
                            marginBottom: 0,
                            marginLeft: "auto",
                          },
                        },
                        p.default.createElement(
                          h.TouchableHighlight,
                          {
                            onPress: function () {
                              return D.setState({
                                registerMode: true,
                              });
                            },
                            style: [
                              _.btn,
                              {
                                marginRight: 10,
                                backgroundColor: "transparent",
                              },
                            ],
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: _.btnText,
                            },
                            I.lang("註冊會員")
                          )
                        ),
                        p.default.createElement(
                          h.TouchableHighlight,
                          {
                            onPress: function () {
                              return D.submitLogin();
                            },
                            style: _.btn,
                            disabled: J.isLoading,
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: _.btnText,
                            },
                            I.lang("會員登入")
                          )
                        )
                      ),
                    N &&
                      p.default.createElement(
                        h.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginTop: 50,
                            marginBottom: 0,
                            marginLeft: "auto",
                          },
                        },
                        p.default.createElement(
                          h.TouchableHighlight,
                          {
                            onPress: function () {
                              return D.setState({
                                registerMode: false,
                              });
                            },
                            style: [
                              _.btn,
                              {
                                marginRight: 10,
                                backgroundColor: "transparent",
                              },
                            ],
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: _.btnText,
                            },
                            I.lang("會員登入")
                          )
                        ),
                        p.default.createElement(
                          h.TouchableHighlight,
                          {
                            onPress: function () {
                              return D.submitRegister();
                            },
                            style: _.btn,
                            disabled: J.isLoading,
                          },
                          p.default.createElement(
                            h.Text,
                            {
                              style: _.btnText,
                            },
                            I.lang("註冊會員")
                          )
                        )
                      )
                  )
                )
              );
            },
          },
        ]),
        B
      );
    })(p.Component),
    L = x.connect(
      function (j) {
        return {
          Member: j.Member,
          Setting: j.Setting,
        };
      },
      {
        login: T.login,
        notifications: C.notifications,
      }
    )(V);
  e.default = L;
  var _ = h.StyleSheet.create({
    mainContainer: {
      backgroundColor: "rgba(50, 50, 50, 1)",
      padding: 10,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      borderColor: "rgba(0, 0, 0, 0.1)",
    },
    rightClose: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 20,
      zIndex: 9,
    },
    mainContent: {
      justifyContent: "center",
      width: "100%",
      padding: 20,
    },
    mainTitle: {
      color: "white",
      paddingTop: 10,
      paddingBottom: 15,
      fontSize: 14,
      justifyContent: "center",
      textAlign: "center",
    },
    btn: {
      backgroundColor: E.colors.secondary,
      borderColor: E.colors.secondary,
      borderRadius: 5,
      borderWidth: 1,
      paddingHorizontal: 20,
      paddingVertical: 5,
    },
    btnText: {
      color: "white",
      fontSize: 12,
    },
    textInput: {
      paddingVertical: 0,
      paddingLeft: 10,
      borderRadius: 5,
      fontSize: 11,
      backgroundColor: "white",
      height: 30,
      width: "100%",
    },
    itemText: {
      fontSize: 12,
      color: "white",
    },
  });
}
