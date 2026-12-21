/*!
 * module 2106
 * deps: []
 */
export default function __module_2106__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    s = t(r(d[5])),
    c = t(r(d[6])),
    f = C(r(d[7])),
    p = r(d[8]),
    h = t(r(d[9])),
    y = t(r(d[10])),
    w = C(r(d[11])),
    b = t(r(d[12])),
    v = r(d[13]),
    _ = r(d[14]),
    S = t(r(d[15])),
    B = t(r(d[16])),
    x = C(r(d[17]));
  function V(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (V = function (A) {
      return A ? z : q;
    })(j);
  }
  function C(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = V(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      D = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = D ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(A, F, G) : (A[F] = j[F]);
      }
    return (A.default = j), z && z.set(j, A), A;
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
    } catch (j) {
      return false;
    }
  }
  var k = (function (j) {
      u.default(D, j);
      var q,
        z,
        A =
          ((q = D),
          (z = O()),
          function () {
            var F,
              G = c.default(q);
            if (z) {
              var H = c.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return s.default(this, F);
          });
      function D() {
        var F;
        o.default(this, D);
        for (var G = arguments.length, H = new Array(G), J = 0; J < G; J++)
          H[J] = arguments[J];
        return (
          ((F = A.call.apply(A, [this].concat(H))).state = {
            currentStorage: [],
            latestViewId: 0,
            modalVisible: false,
          }),
          (F.getHistoryData = function () {
            var K, L, M, N, P;
            return n.default.async(
              function (Q) {
                for (;;)
                  switch ((Q.prev = Q.next)) {
                    case 0:
                      if (!((K = F.props.data).series_id > 0)) {
                        Q.next = 12;
                        break;
                      }
                      return (
                        (L = "series_history_" + K.series_id),
                        (M = "series_latest_view_" + K.series_id),
                        (Q.next = 6),
                        n.default.awrap(p.AsyncStorage.getItem(L))
                      );
                    case 6:
                      return (
                        (N = Q.sent),
                        (Q.next = 9),
                        n.default.awrap(p.AsyncStorage.getItem(M))
                      );
                    case 9:
                      (P = Q.sent),
                        N &&
                          ((N = JSON.parse(N)),
                          F._isMounted &&
                            F.setState({
                              currentStorage: N[0],
                            })),
                        P
                          ? F._isMounted &&
                            F.setState({
                              latestViewId: parseInt(P, 10),
                            })
                          : F._isMounted &&
                            F.setState({
                              latestViewId: 0,
                            });
                    case 12:
                    case "end":
                      return Q.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (F.handleModal = function () {
            F.props.handleModal();
          }),
          (F.coinBuyComics = function () {
            var K = F.props.data;
            B.default.fetchPost(
              x.API_COIN_BUY_COMICS,
              {
                id: K.id,
              },
              function (L) {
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
                "fail" === L.data.status && F.toast.show(M, N),
                  "ok" === L.data.status &&
                    (F.setState({
                      modalVisible: !F.state.modalVisible,
                    }),
                    g.toastTop.show(M, N),
                    setTimeout(function () {
                      return F.props.refreshData();
                    }, 1000));
              }
            );
          }),
          F
        );
      }
      return (
        l.default(D, [
          {
            key: "componentDidMount",
            value: function () {
              (this._isMounted = true), this.getHistoryData();
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._isMounted = false;
            },
          },
          {
            key: "render",
            value: function () {
              var F = this,
                G = this.props,
                H = G.data,
                J = G.preview_image,
                K = G.Setting,
                L = G.backgroundHeight,
                M = this.state.latestViewId;
              return f.default.createElement(
                p.ImageBackground,
                {
                  style: [
                    I.imageBackground,
                    {
                      height: L,
                    },
                  ],
                  source: {
                    uri: J,
                  },
                },
                f.default.createElement(
                  S.default,
                  {
                    style: I.linearGradientTop,
                    colors: ["rgba(0, 0, 0, 0.8)", "rgba(35, 35, 35, 0)"],
                  },
                  f.default.createElement(
                    p.TouchableOpacity,
                    {
                      style: I.iconButton,
                      onPress: function () {
                        return w.goBack();
                      },
                    },
                    f.default.createElement(h.default, {
                      name: "arrow-left",
                      size: 24,
                      color: "white",
                    })
                  ),
                  f.default.createElement(
                    p.TouchableOpacity,
                    {
                      style: I.iconButton,
                      onPress: function () {
                        b.default.open({
                          title: H.name,
                          url: "https://" + K.info.main_web_host + "/album/" + H.id,
                        });
                      },
                    },
                    f.default.createElement(h.default, {
                      name: "share-alt",
                      size: 24,
                      color: "white",
                    })
                  )
                ),
                f.default.createElement(
                  p.View,
                  {
                    style: {
                      width: "100%",
                      height: 0.7 * L,
                    },
                  },
                  f.default.createElement(
                    S.default,
                    {
                      style: I.linearGradientBottom,
                      colors: [
                        "rgba(35, 35, 35, 0)",
                        "rgba(0, 0, 0, 0.6)",
                        "rgba(0, 0, 0, 1)",
                      ],
                    },
                    f.default.createElement(
                      p.View,
                      {
                        style: I.infoContainer,
                      },
                      H.is_aids &&
                        f.default.createElement(
                          p.Text,
                          {
                            style: I.title,
                            numberOfLines: 1,
                          },
                          v.lang("[禁漫去碼]")
                        ),
                      f.default.createElement(
                        p.Text,
                        {
                          style: I.title,
                          numberOfLines: 2,
                        },
                        H.name
                      ),
                      f.default.createElement(
                        p.View,
                        {
                          style: I.authorContainer,
                        },
                        f.default.createElement(
                          p.Text,
                          {
                            style: I.author,
                          },
                          H.author
                        )
                      )
                    ),
                    f.default.createElement(
                      p.TouchableHighlight,
                      {
                        onPress: function () {
                          H.is_aids && !H.purchased
                            ? F.handleModal()
                            : w.navigate("Chapter", {
                                id: M > 0 ? M : H.id,
                              });
                        },
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: I.readButton,
                        },
                        M > 0 ? v.lang("繼續閱讀") : v.lang("開始閱讀")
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
    })(f.Component),
    I = p.StyleSheet.create({
      imageBackground: {
        width: "100%",
        justifyContent: "space-between",
      },
      modalContainer: {
        paddingVertical: 10,
        backgroundColor: "white",
        alignItems: "center",
      },
      modalTitle: {
        color: _.colors.secondary,
        fontWeight: "bold",
        fontSize: 24,
        marginVertical: 10,
      },
      coinInfo: {
        flexDirection: "row",
        marginVertical: 5,
      },
      coinImage: {
        width: 15,
        height: 15,
        alignSelf: "center",
        marginRight: 5,
      },
      modalText: {
        marginVertical: 5,
      },
      modalSubText: {
        color: _.colors.tertiary,
        fontSize: 11,
        marginBottom: 20,
      },
      confirmButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        backgroundColor: _.colors.secondary,
        marginVertical: 5,
        borderRadius: 5,
      },
      confirmButtonText: {
        color: "white",
      },
      cancelButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        color: _.colors.tertiary,
        borderRadius: 5,
      },
      linearGradientTop: {
        width: y.default.window.width,
        padding: 10,
        flexDirection: "row",
        justifyContent: "space-between",
      },
      iconButton: {
        margin: 5,
      },
      linearGradientBottom: {
        height: "100%",
        justifyContent: "flex-end",
      },
      infoContainer: {
        paddingHorizontal: 20,
        marginVertical: 10,
      },
      title: {
        color: "white",
        marginBottom: 10,
        fontSize: 15,
        fontWeight: "bold",
      },
      authorContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "baseline",
      },
      author: {
        color: _.colors.secondary,
        fontSize: 13,
      },
      readButton: {
        fontSize: 16,
        fontWeight: "bold",
        color: "white",
        backgroundColor: _.colors.secondary,
        textAlign: "center",
        paddingVertical: 15,
      },
    }),
    E = k;
  e.default = E;
}
