/*!
 * module 2104
 * deps: []
 */
export default function __module_2104__(g, r, i, a, m, e, d) {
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
    s = t(r(d[6])),
    f = P(r(d[7])),
    p = r(d[8]),
    y = r(d[9]),
    h = (r(d[10]), r(d[11]), P(r(d[12]))),
    v = P(r(d[13])),
    b = (r(d[14]), r(d[15]));
  function w(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (w = function (A) {
      return A ? z : q;
    })(j);
  }
  function P(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = w(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var C in j)
      if ("default" !== C && Object.prototype.hasOwnProperty.call(j, C)) {
        var D = B ? Object.getOwnPropertyDescriptor(j, C) : null;
        D && (D.get || D.set) ? Object.defineProperty(A, C, D) : (A[C] = j[C]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  function S() {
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
  var x = (function (j) {
    u.default(B, j);
    var q,
      z,
      A =
        ((q = B),
        (z = S()),
        function () {
          var C,
            D = s.default(q);
          if (z) {
            var E = s.default(this).constructor;
            C = Reflect.construct(D, arguments, E);
          } else C = D.apply(this, arguments);
          return c.default(this, C);
        });
    function B() {
      var C;
      o.default(this, B);
      for (var D = arguments.length, E = new Array(D), F = 0; F < D; F++)
        E[F] = arguments[F];
      return (
        ((C = A.call.apply(A, [this].concat(E))).state = {
          selectedGroup: 0,
          firstLoad: true,
          currentStorage: [],
          menus: [],
          groups: [],
        }),
        (C.setSelectedGroup = function (G) {
          C.setState({
            selectedGroup: G,
          });
        }),
        (C.getHistoryData = function () {
          var G, H, I;
          return n.default.async(
            function (J) {
              for (;;)
                switch ((J.prev = J.next)) {
                  case 0:
                    return (
                      (G = C.props.data),
                      (H = "series_history_" + G.series_id),
                      (J.next = 4),
                      n.default.awrap(p.AsyncStorage.getItem(H))
                    );
                  case 4:
                    (I = J.sent) &&
                      ((I = JSON.parse(I)),
                      C._isMounted &&
                        C.setState({
                          currentStorage: I[0],
                        }));
                  case 6:
                  case "end":
                    return J.stop();
                }
            },
            null,
            null,
            null,
            Promise
          );
        }),
        (C.initData = function () {
          var G = C.props,
            H = G.data,
            I = G.currentChapterId,
            J = G.showDefault,
            K = C.state,
            L = K.selectedGroup,
            M = K.firstLoad,
            N = H && H.series ? H.series : [],
            O = new Array(Math.ceil(N.length / 10)).fill({}),
            Q = [];
          O.length > 0 &&
            O.map(function (T, U) {
              var V = [],
                W = 10;
              U === O.length - 1 &&
                (W = N.length <= 10 ? N.length : N.length % 10 == 0 ? 10 : N.length % 10);
              for (var X = 0; X < W; X++) {
                var Y = N[X + 10 * U] && N[X + 10 * U].id;
                M &&
                  I &&
                  parseInt(Y) === parseInt(I) &&
                  L !== U &&
                  C.setState({
                    selectedGroup: U,
                    firstLoad: false,
                  }),
                  V.push({
                    id: Y,
                    title: b.lang(
                      "第" +
                        (X + 1 + 10 * U) +
                        "話  " +
                        (N[X + 10 * U] ? N[X + 10 * U].name : "")
                    ),
                  });
              }
              Q.push({
                title: b.lang("第" + (10 * U + 1) + "話 ~ 第" + 10 * (U + 1) + "話"),
                content: V,
              });
            });
          var R = {
            menus: Q,
            groups: O,
          };
          J && (R.selectedGroup = Q.length - 1), C._isMounted && C.setState(R);
        }),
        C
      );
    }
    return (
      l.default(B, [
        {
          key: "componentDidMount",
          value: function () {
            (this._isMounted = true), this.initData(), this.getHistoryData();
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
            var C = this,
              D = this.state,
              E = D.menus,
              F = (D.groups, D.selectedGroup);
            return (
              this.props.currentChapterId,
              f.default.createElement(
                p.View,
                {
                  style: {
                    flex: 1,
                    flexDirection: "column-reverse",
                  },
                },
                E.map(function (G, H) {
                  return f.default.createElement(
                    p.View,
                    {
                      key: H,
                      style: k.groupPanel,
                    },
                    f.default.createElement(
                      p.TouchableOpacity,
                      {
                        onPress: function () {
                          return C.setSelectedGroup(H);
                        },
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: [k.groupPanelTitle, H === F ? k.activeStyle : {}],
                        },
                        G.title
                      )
                    ),
                    f.default.createElement(
                      h.View,
                      {
                        animation: "zoomInUp",
                        useNativeDriver: true,
                        style: [
                          k.groupPanelContent,
                          {
                            display: H === F ? "flex" : "none",
                          },
                        ],
                      },
                      G.content &&
                        G.content.map(function (I, J) {
                          return f.default.createElement(
                            p.TouchableWithoutFeedback,
                            {
                              key: J,
                              onPress: function () {
                                return v.navigate("DownloadPage", {
                                  id: I.id,
                                });
                              },
                            },
                            f.default.createElement(
                              p.Text,
                              {
                                onPress: function () {
                                  return C.props.setModalState(false);
                                },
                                numberOfLines: 1,
                                style: [k.groupPanelItem],
                              },
                              I.title
                            )
                          );
                        })
                    )
                  );
                })
              )
            );
          },
        },
      ]),
      B
    );
  })(f.Component);
  e.default = x;
  var k = p.StyleSheet.create({
    viewedStyle: {
      backgroundColor: "white",
      color: y.colors.secondary,
    },
    activeStyle: {
      backgroundColor: y.colors.secondary,
      color: "white",
      borderColor: y.colors.secondary,
    },
    groupPanel: {
      flex: 1,
      flexDirection: "column",
      padding: 10,
    },
    groupPanelTitle: {
      backgroundColor: y.colors.primary,
      color: "#333333",
      borderRadius: 5,
      padding: 10,
      borderWidth: 0.5,
      borderColor: "rgba(200,200,200, 1)",
    },
    groupPanelContent: {
      flex: 1,
      flexDirection: "row",
      paddingTop: 10,
      flexWrap: "wrap",
      flexGrow: 2,
      justifyContent: "space-between",
    },
    groupPanelItem: {
      width: "49%",
      paddingLeft: 15,
      paddingRight: 15,
      paddingTop: 10,
      paddingBottom: 10,
      marginBottom: 10,
      borderRadius: 3,
      borderWidth: 0.8,
      borderColor: "rgba(200,200,200, 1)",
    },
    activeItem: {
      backgroundColor: y.colors.secondary,
      color: "white",
    },
  });
}
