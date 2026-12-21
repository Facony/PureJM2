/*!
 * module 2125
 * deps: [1,440,155,156,157,159,162,55,2,718,729,651,410,1629,650,647,648,655]
 */
export default function __module_2125__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    s = t(r(d[6])),
    f = E(r(d[7])),
    h = r(d[8]),
    p = t(r(d[9])),
    v = r(d[10]),
    y = r(d[11]),
    _ = r(d[12]),
    w = t(r(d[13])),
    S = E(r(d[14])),
    A = r(d[15]),
    b = t(r(d[16])),
    k = r(d[17]);
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (P = function (B) {
      return B ? z : q;
    })(j);
  }
  function E(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = P(q);
    if (z && z.has(j)) return z.get(j);
    var B = {},
      C = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var D in j)
      if ("default" !== D && Object.prototype.hasOwnProperty.call(j, D)) {
        var F = C ? Object.getOwnPropertyDescriptor(j, D) : null;
        F && (F.get || F.set) ? Object.defineProperty(B, D, F) : (B[D] = j[D]);
      }
    return (B.default = j), z && z.set(j, B), B;
  }
  function x() {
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
  var T = (function (j) {
      c.default(C, j);
      var q,
        z,
        B =
          ((q = C),
          (z = x()),
          function () {
            var D,
              F = s.default(q);
            if (z) {
              var G = s.default(this).constructor;
              D = Reflect.construct(F, arguments, G);
            } else D = F.apply(this, arguments);
            return u.default(this, D);
          });
      function C(D) {
        var F, G;
        o.default(this, C),
          ((G = B.call(this, D)).getExchangeLink = function () {
            b.default.fetchSkipEc(
              S.API_ADVERTISE,
              {
                type: "link",
                group: "exchange_link",
                v: g.ad_cache_version,
                lang: k.getLanguage(),
                ipcountry: k.getIpCountry(),
              },
              function (J) {
                var K, L, M, N;
                J.data &&
                  ((null == (K = J.data)
                    ? void 0
                    : null == (L = K.adv)
                    ? void 0
                    : L.length) > 0 ||
                    J.data.content) &&
                  ((null == (M = J.data)
                    ? void 0
                    : null == (N = M.adv)
                    ? void 0
                    : N.length) > 0 && (g.exchange_link = J.data.adv),
                  J.data.content && (g.exchange_link = J.data.content));
              }
            );
          }),
          (G.handlePress = function (J, K) {
            var L = G.props,
              M = L.Setting,
              N = L.setting;
            G.setState({
              pressStatus: K,
            }),
              (g.api_host = J),
              (g.api_line_index = K + 1),
              G.choiceApi(),
              0 === M.info.length && N(S.API_APP_SETTING, {}, true);
          }),
          (G.choiceApi = function () {
            var J = G.props.navigation;
            J.navigate("Main");
          });
        var H = (null == (F = g.api_data) ? void 0 : F.Server) || [];
        return (
          (G.state = {
            pressStatus: 0,
            loading: new Array(H.length).fill(true),
            API_DATA: H,
            waiting_info: {
              range: [3000, 6000, 10000],
              status: [y.lang("順暢"), y.lang("普通"), y.lang("緩慢"), y.lang("雍塞")],
              color: ["green", "yellow", "red", "gray"],
            },
          }),
          G
        );
      }
      return (
        l.default(C, [
          {
            key: "componentDidUpdate",
            value: function (D, F) {
              var G = this,
                H = this.props.Setting;
              0 === Object.keys(D.Setting.info).length &&
                0 !== Object.keys(H.info).length &&
                this.getExchangeLink();
              var J = this.state.API_DATA;
              if (
                (void 0 !== g.api_data &&
                  0 === Object.keys(J).length &&
                  this.setState({
                    API_DATA: g.api_data.Server,
                  }),
                0 === F.API_DATA.length && J.length > 0)
              ) {
                var K = this.state.loading,
                  L = J,
                  M = [];
                this.setState({
                  result: M,
                });
                var N = function (Q, R) {
                  var U, V;
                  return n.default.async(
                    function (W) {
                      for (;;)
                        switch ((W.prev = W.next)) {
                          case 0:
                            (U = Date.now()),
                              (V = Math.floor(U)),
                              fetch("https://" + Q)
                                .then(function (X) {
                                  return X.text();
                                })
                                .then(function () {
                                  U = Date.now();
                                  var X = Math.floor(U) - V;
                                  (M[R] = X),
                                    (K[R] = false),
                                    G.setState({
                                      result: M,
                                      loading: K,
                                    });
                                })
                                .catch(function (X) {
                                  throw X;
                                });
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
                };
                L.map(function (Q, R) {
                  N(Q, R);
                });
              }
            },
          },
          {
            key: "render",
            value: function () {
              var D = this,
                F = this.props.Setting,
                G = this.state,
                H = G.result,
                J = G.loading,
                K = G.API_DATA,
                L = G.waiting_info;
              function M(N, Q) {
                if (Q < Math.min.apply(null, N)) return 0;
                if (Q >= Math.max.apply(null, N)) return N.length;
                for (var R = 0, U = 0, V = N.length; U < V; U++)
                  if (N[U] > Q) {
                    R = U;
                    break;
                  }
                return R;
              }
              return f.default.createElement(
                h.SafeAreaView,
                {
                  style: O.AndroidSafeArea,
                },
                f.default.createElement(
                  h.ScrollView,
                  {
                    showsVerticalScrollIndicator: false,
                    contentContainerStyle: {
                      alignItems: "center",
                      paddingVertical:
                        "android" === h.Platform.OS ? h.StatusBar.currentHeight + 50 : 50,
                    },
                  },
                  f.default.createElement(
                    h.Text,
                    {
                      style: [
                        O.title,
                        {
                          marginVertical: 20,
                        },
                      ],
                    },
                    y.lang("請選擇線路")
                  ),
                  f.default.createElement(
                    h.Text,
                    {
                      style: O.subTitle,
                    },
                    y.lang("＊如果不能連接或不能載圖，請嘗試切換線路")
                  ),
                  0 === K.length &&
                    f.default.createElement(
                      h.View,
                      {
                        style: {
                          marginTop: 50,
                        },
                      },
                      f.default.createElement(h.ActivityIndicator, {
                        size: "large",
                        style: {},
                        color: v.colors.primary,
                      }),
                      f.default.createElement(
                        h.Text,
                        {
                          style: [
                            O.title,
                            {
                              marginTop: 20,
                            },
                          ],
                        },
                        y.lang("線路讀取中...")
                      )
                    ),
                  K.map(function (N, Q) {
                    var R, U, V;
                    return 4 !== Q ||
                      (1 === F.info.is_cn && ((V = new Date().getHours()) >= 22 || V < 4))
                      ? f.default.createElement(
                          h.TouchableOpacity,
                          {
                            key: Q,
                            onPress: function () {
                              D.handlePress(N, Q);
                            },
                            style: [
                              O.btn,
                              g.api_host === N
                                ? {
                                    backgroundColor: v.colors.secondary,
                                  }
                                : {},
                            ],
                          },
                          f.default.createElement(
                            h.Text,
                            {
                              style: [
                                O.btnContent,
                                g.api_host === N
                                  ? {
                                      color: "white",
                                    }
                                  : {},
                              ],
                            },
                            y.lang("線路" + (Q + 1))
                          ),
                          f.default.createElement(
                            h.View,
                            {
                              style: {
                                flexDirection: "row",
                                alignItems: "center",
                                marginLeft: 10,
                              },
                            },
                            J[Q]
                              ? f.default.createElement(h.ActivityIndicator, {
                                  size: "small",
                                  color: v.colors.primary,
                                })
                              : f.default.createElement(
                                  f.default.Fragment,
                                  null,
                                  f.default.createElement(h.View, {
                                    style: {
                                      width: 10,
                                      height: 10,
                                      borderRadius: 5,
                                      backgroundColor:
                                        L.color[
                                          M(
                                            L.range,
                                            null != (R = null == H ? void 0 : H[Q])
                                              ? R
                                              : -1
                                          )
                                        ],
                                    },
                                  }),
                                  f.default.createElement(
                                    h.Text,
                                    {
                                      style: {
                                        fontSize: 10,
                                        marginLeft: 3,
                                        color: "white",
                                      },
                                    },
                                    y.lang(
                                      L.status[
                                        M(
                                          L.range,
                                          null != (U = null == H ? void 0 : H[Q]) ? U : -1
                                        )
                                      ]
                                    )
                                  )
                                )
                          )
                        )
                      : null;
                  })
                )
              );
            },
          },
        ]),
        C
      );
    })(f.Component),
    I = _.connect(
      function (j) {
        return {
          Setting: j.Setting,
        };
      },
      {
        setting: A.setting,
      }
    )(T);
  e.default = I;
  var O = h.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: v.colors.tertiary,
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      fontSize: 16,
      fontWeight: "bold",
      color: "white",
      marginHorizontal: 40,
    },
    subTitle: {
      fontSize: 12,
      fontWeight: "bold",
      lineHeight: 20,
      color: "white",
    },
    btn: {
      width: 0.4 * p.default.window.width,
      marginTop: 15,
      borderRadius: 30,
      borderColor: v.colors.secondary,
      borderWidth: 3,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
      padding: 10,
    },
    btnContent: {
      fontSize: 16,
      textAlign: "center",
      borderRadius: 25,
      color: v.colors.secondary,
    },
  });
}
