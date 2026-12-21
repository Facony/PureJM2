/*!
 * module 2033
 * deps: [1,155,156,157,159,162,55,2,410,650,651,805,718,729,1429,730,648,2034]
 */
export default function __module_2033__(g, r, i, a, m, e, d) {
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
    s = S(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    p = S(r(d[9])),
    y = r(d[10]),
    b = t(r(d[11])),
    k = t(r(d[12])),
    v = r(d[13]),
    w = r(d[14]),
    L = t(r(d[15])),
    E = t(r(d[16]));
  function I(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (I = function (z) {
      return z ? x : q;
    })(j);
  }
  function S(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = I(q);
    if (x && x.has(j)) return x.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var D = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        D && (D.get || D.set) ? Object.defineProperty(z, B, D) : (z[B] = j[B]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function M() {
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
  var P = (function (j) {
      l.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = M()),
          function () {
            var B,
              D = c.default(q);
            if (x) {
              var F = c.default(this).constructor;
              B = Reflect.construct(D, arguments, F);
            } else B = D.apply(this, arguments);
            return u.default(this, B);
          });
      function A(B) {
        var D;
        return (
          n.default(this, A),
          ((D = z.call(this, B)).initData = function () {
            var F = D.props.Member;
            E.default.fetchGet(
              p.API_DAILY_LIST,
              {
                user_id: F.memberInfo.uid,
              },
              function (G) {
                G.data.list = G.data.list.reverse();
                var H = G.data.list;
                E.default.fetchPost(
                  p.API_DAILY_LIST_FILTER,
                  {
                    data: G.data.list[0].title,
                  },
                  function (J) {
                    D.setState({
                      pickerItem: H,
                      selected: H[0].title,
                      giftList: J.data.list,
                    });
                  }
                );
              }
            );
          }),
          (D.openSignList = function () {
            D.props.openSignList();
          }),
          (D.openLink = function (F) {
            f.Linking.openURL(F);
          }),
          (D.SignGift = function () {
            var F = D.state,
              G = F.height,
              H = F.giftList,
              J = function (K) {
                var N = K.month,
                  O = K.img;
                return s.default.createElement(
                  f.TouchableOpacity,
                  {
                    disabled: !O,
                    onPress: function () {
                      return D.openLink(O);
                    },
                    style: {
                      width: "100%",
                      borderRadius: 5,
                      height: G,
                      overflow: "hidden",
                      marginVertical: 10,
                      justifyContent: "center",
                      alignItems: "center",
                      borderWidth: 1,
                      borderColor: "rgb(187,187,187)",
                    },
                  },
                  s.default.createElement(f.View, {
                    style: {
                      position: "absolute",
                      left: 0.4 * -G,
                      top: 0.4 * -G,
                      transform: [
                        {
                          rotate: "-45deg",
                        },
                      ],
                      width: 0.7 * G,
                      height: 0.7 * G,
                      backgroundColor: "red",
                      justifyContent: "center",
                      alignItems: "center",
                    },
                  }),
                  s.default.createElement(
                    f.Text,
                    {
                      style: {
                        margin: 12,
                        color: "white",
                        fontSize: 18,
                        fontWeight: "bold",
                        position: "absolute",
                        top: 0,
                        left: 0,
                      },
                    },
                    y.lang(N + "月")
                  ),
                  s.default.createElement(L.default, {
                    resizeMode: O ? "cover" : "contain",
                    style: {
                      width: "100%",
                      height: "100%",
                      zIndex: -1,
                    },
                    source: O
                      ? {
                          uri: O,
                        }
                      : r(d[17]),
                  })
                );
              };
            return s.default.createElement(
              f.View,
              {
                style: {
                  paddingVertical: 10,
                },
              },
              H.map(function (K) {
                return s.default.createElement(J, {
                  key: K.id,
                  month: K.month,
                  img: K.img,
                });
              })
            );
          }),
          (D.state = {
            selected: "",
            pickerItem: [],
            giftList: [],
            height: 0,
          }),
          D
        );
      }
      return (
        o.default(A, [
          {
            key: "componentDidUpdate",
            value: function (B, D) {
              var F = this,
                G = this.props.Member;
              !B.Member.isLogin && G.isLogin && this.initData(),
                D.selected !== this.state.selected &&
                  E.default.fetchPost(
                    p.API_DAILY_LIST_FILTER,
                    {
                      data: this.state.selected,
                    },
                    function (H) {
                      F.setState({
                        giftList: H.data.list,
                      });
                    }
                  );
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var B = 0.6 * (k.default.window.width - 40);
              this.setState({
                height: B,
              }),
                this.props.Member.isLogin && this.initData();
            },
          },
          {
            key: "onValueChange",
            value: function (B) {
              this.setState({
                selected: B,
                isSorting: false,
              });
            },
          },
          {
            key: "render",
            value: function () {
              var B = this.props.Member,
                D = this.state,
                F = D.selected,
                G = D.pickerItem,
                H = D.giftList;
              return B.isLogin
                ? 0 === H.length
                  ? s.default.createElement(b.default, {
                      customStyle: {
                        top: 200,
                      },
                    })
                  : s.default.createElement(
                      f.View,
                      {
                        style: [
                          C.listBlock,
                          "1" === g.darkMode
                            ? {
                                backgroundColor: v.colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        s.default.createElement(
                          f.Text,
                          {
                            style: [
                              {
                                fontSize: 20,
                                fontWeight: "bold",
                              },
                              "1" === g.darkMode && {
                                color: "white",
                              },
                            ],
                          },
                          y.lang("歷年全簽禮")
                        ),
                        s.default.createElement(
                          w.Form,
                          null,
                          s.default.createElement(
                            w.Picker,
                            {
                              note: true,
                              mode: "dropdown",
                              style: {
                                width: 120,
                              },
                              selectedValue: F,
                              onValueChange: this.onValueChange.bind(this),
                            },
                            G.map(function (J) {
                              return s.default.createElement(w.Picker.Item, {
                                label: J.title + y.lang("年"),
                                value: J.title,
                                key: J.title,
                              });
                            })
                          ),
                          "android" === f.Platform.OS &&
                            s.default.createElement(
                              f.Text,
                              {
                                style: {
                                  width: "100%",
                                  height: 60,
                                  position: "absolute",
                                  bottom: 0,
                                  left: 0,
                                },
                              },
                              "\x20"
                            )
                        ),
                        s.default.createElement(
                          f.TouchableOpacity,
                          {
                            onPress: this.openSignList,
                            style: [
                              C.button,
                              {
                                backgroundColor: v.colors.secondary,
                              },
                            ],
                          },
                          s.default.createElement(
                            f.Text,
                            {
                              style: {
                                color: "white",
                                fontWeight: "600",
                              },
                            },
                            y.lang("開啟本月簽到")
                          )
                        )
                      ),
                      s.default.createElement(this.SignGift, null)
                    )
                : s.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center",
                          height: 0.4 * k.default.window.height,
                          backgroundColor: "white",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: v.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    s.default.createElement(
                      f.Text,
                      {
                        style: [
                          {
                            fontSize: 16,
                          },
                          "1" === g.darkMode
                            ? {
                                color: v.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      y.lang("請先登入")
                    )
                  );
            },
          },
        ]),
        A
      );
    })(s.Component),
    _ = h.connect(function (j) {
      return {
        Member: j.Member,
      };
    })(P);
  e.default = _;
  var C = f.StyleSheet.create({
    listBlock: {
      backgroundColor: "white",
      padding: 20,
    },
    button: {
      padding: 10,
      paddingHorizontal: 12,
      borderRadius: 5,
      marginLeft: "auto",
    },
  });
}
