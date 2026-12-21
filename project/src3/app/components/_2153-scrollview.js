/*!
 * module 2153
 * deps: []
 */
export default function __module_2153__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    f = t(r(d[5])),
    c = T(r(d[6])),
    s = r(d[7]),
    h = t(r(d[8])),
    w = r(d[9]),
    p = r(d[10]),
    y = r(d[11]),
    b = t(r(d[12])),
    v = t(r(d[13])),
    C = T(r(d[14])),
    x = t(r(d[15])),
    E = t(r(d[16])),
    O = T(r(d[17]));
  function S(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (S = function (B) {
      return B ? z : q;
    })(j);
  }
  function T(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = S(q);
    if (z && z.has(j)) return z.get(j);
    var B = {},
      D = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = D ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(B, F, G) : (B[F] = j[F]);
      }
    return (B.default = j), z && z.set(j, B), B;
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
    } catch (j) {
      return false;
    }
  }
  var k = (function (j) {
      l.default(D, j);
      var q,
        z,
        B =
          ((q = D),
          (z = R()),
          function () {
            var F,
              G = f.default(q);
            if (z) {
              var H = f.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return u.default(this, F);
          });
      function D(F) {
        var G;
        return (
          n.default(this, D),
          ((G = B.call(this, F)).initData = function () {
            x.default.fetchGet(
              C.API_ALBUM_DOWNLOAD + "/" + G.props.route.params.id,
              {},
              function (H) {
                var I = H.data;
                G.setState({
                  dataList: I,
                }),
                  "0" === I.status &&
                    s.Alert.alert(I.msg, void 0, [
                      {
                        text: w.lang("返回"),
                        onPress: function () {
                          O.goBack();
                        },
                      },
                    ]);
              }
            );
          }),
          (G.generateCaptcha = function () {
            var H = Math.floor(100 * Math.random()) + 1,
              I = Math.floor(100 * Math.random()) + 1,
              J = H + I;
            G.setState({
              randomNumberOne: H,
              randomNumberTwo: I,
            }),
              G.setState({
                sumHolder: J,
              });
          }),
          (G.validateCaptchaCode = function () {
            var H = G.state.randomNumberOne + G.state.randomNumberTwo,
              I = G.state.dataList;
            G.state.textInputHolder == H
              ? s.Linking.openURL(null == I ? void 0 : I.download_url)
              : s.Alert.alert(w.lang("驗證碼錯誤")),
              G.generateCaptcha();
          }),
          (G.web = c.default.createRef({})),
          (G.state = {
            textInputHolder: 0,
            sumHolder: 0,
            randomNumberOne: 0,
            randomNumberTwo: 0,
          }),
          G
        );
      }
      return (
        o.default(D, [
          {
            key: "componentDidMount",
            value: function () {
              this.generateCaptcha(), this.initData();
            },
          },
          {
            key: "render",
            value: function () {
              var F = this,
                G = this.state.dataList;
              return c.default.createElement(
                s.SafeAreaView,
                {
                  style: P.AndroidSafeArea,
                },
                c.default.createElement(h.default, {
                  title: w.lang("下載頁"),
                }),
                c.default.createElement(E.default, {
                  width: b.default.window.width,
                  height: (b.default.window.width / 300) * 250,
                  group: "download1",
                }),
                c.default.createElement(
                  s.ScrollView,
                  {
                    style: {
                      marginHorizontal: 15,
                      backgroundColor: "white",
                    },
                  },
                  c.default.createElement(
                    s.View,
                    {
                      style: {
                        flex: 1,
                        backgroundColor: "#f9f9f9",
                        padding: 15,
                        borderBottomColor: "#efefef",
                        borderBottomWidth: 1,
                        flexDirection: "row",
                        justifyContent: "space-between",
                      },
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: {
                          flex: 4,
                        },
                      },
                      null == G ? void 0 : G.title
                    ),
                    c.default.createElement(
                      s.Text,
                      {
                        style: {
                          flex: 1,
                        },
                      },
                      null == G ? void 0 : G.fileSize
                    )
                  ),
                  c.default.createElement(
                    s.View,
                    {
                      style: {
                        padding: 15,
                      },
                    },
                    c.default.createElement(s.Image, {
                      style: {
                        width: 0.8 * b.default.window.width,
                        height: 0.8 * b.default.window.width,
                        marginLeft: "auto",
                        marginRight: "auto",
                      },
                      resizeMode: "contain",
                      source: {
                        uri: null == G ? void 0 : G.img_url,
                      },
                    }),
                    c.default.createElement(
                      s.View,
                      {
                        style: {
                          flexDirection: "row",
                          height: 40,
                          marginVertical: 20,
                          marginLeft: "auto",
                          marginRight: "auto",
                          alignItems: "center",
                        },
                      },
                      c.default.createElement(
                        s.Text,
                        {
                          style: {
                            fontSize: 22,
                            textAlign: "center",
                            color: "#000",
                          },
                        },
                        this.state.randomNumberOne,
                        "\x20",
                        "+",
                        "\x20",
                        this.state.randomNumberTwo,
                        "\x20",
                        "=\x20"
                      ),
                      c.default.createElement(s.TextInput, {
                        placeholder: w.lang("請輸入答案"),
                        onChangeText: function (H) {
                          return F.setState({
                            textInputHolder: H,
                          });
                        },
                        style: {
                          borderColor: "#efefef",
                          borderWidth: 1,
                          paddingHorizontal: 10,
                        },
                      }),
                      c.default.createElement(
                        s.TouchableOpacity,
                        {
                          onPress: this.validateCaptchaCode,
                          style: {
                            height: "100%",
                            backgroundColor: p.colors.secondary,
                            justifyContent: "center",
                            borderTopRightRadius: 5,
                            borderBottomRightRadius: 5,
                          },
                        },
                        c.default.createElement(
                          s.Text,
                          {
                            style: {
                              margin: 10,
                              color: "white",
                            },
                          },
                          w.lang("下載")
                        )
                      ),
                      c.default.createElement(
                        s.TouchableOpacity,
                        {
                          style: {
                            marginHorizontal: 10,
                          },
                          onPress: this.generateCaptcha,
                        },
                        c.default.createElement(v.default, {
                          name: "redo-alt",
                          size: 20,
                        })
                      )
                    ),
                    c.default.createElement(
                      s.View,
                      {
                        style: {
                          marginLeft: "auto",
                          marginRight: "auto",
                          flexDirection: "row",
                          flex: 1,
                          justifyContent: "space-between",
                        },
                      },
                      c.default.createElement(
                        s.View,
                        {
                          style: {
                            width: 0.4 * b.default.window.width - 5,
                          },
                        },
                        c.default.createElement(E.default, {
                          width: 0.4 * b.default.window.width - 5,
                          height: ((0.4 * b.default.window.width - 5) / 300) * 250,
                          group: "download2",
                        })
                      ),
                      c.default.createElement(s.View, {
                        style: {
                          width: 10,
                        },
                      }),
                      c.default.createElement(
                        s.View,
                        {
                          style: {
                            width: 0.4 * b.default.window.width - 5,
                          },
                        },
                        c.default.createElement(E.default, {
                          width: 0.4 * b.default.window.width - 5,
                          height: ((0.4 * b.default.window.width - 5) / 300) * 250,
                          group: "download3",
                        })
                      )
                    ),
                    c.default.createElement(
                      s.Text,
                      {
                        style: {
                          color: "red",
                          marginTop: 20,
                        },
                      },
                      w.lang(
                        "※下載須知※ \n1.請先確認網路環境是否正常\n2.下載只有10多kb代表下載失敗\n3.建議掛美/港VPN並使用Chrome搭配Wifi下載\n4.若為.txt但檔案大小正確的話副檔名改.zip開啟"
                      )
                    )
                  )
                )
              );
            },
          },
        ]),
        D
      );
    })(c.Component),
    A = y.connect(function (j) {
      return {
        Setting: j.Setting,
      };
    }, {})(k);
  e.default = A;
  var P = s.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: p.colors.primary,
      paddingTop: "android" === s.Platform.OS ? s.StatusBar.currentHeight : 0,
    },
    Container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    text: {
      color: "#FFF",
      fontSize: 24,
      textAlign: "center",
      padding: 5,
    },
    captchaContainerView: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      margin: 10,
      borderColor: "#01579b",
      width: "90%",
      height: 100,
      borderWidth: 1,
      padding: 5,
      backgroundColor: "#e1f5fe",
    },
    textInputStyle: {
      textAlign: "center",
      height: 40,
      width: 150,
      borderWidth: 1,
      borderColor: "#4CAF50",
      borderRadius: 7,
    },
    button: {
      width: "80%",
      paddingTop: 2,
      paddingBottom: 2,
      backgroundColor: "#ec407a",
      borderRadius: 3,
      marginTop: 20,
    },
  });
}
