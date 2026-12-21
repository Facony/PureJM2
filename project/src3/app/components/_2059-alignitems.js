/*!
 * module 2059
 * deps: []
 */
export default function __module_2059__(g, r, i, a, m, e, d) {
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
    f = w(r(d[7])),
    p = r(d[8]),
    y = r(d[9]),
    h = (r(d[10]), r(d[11]), w(r(d[12]))),
    v = w(r(d[13])),
    b = (r(d[14]), r(d[15]));
  function k(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (k = function (A) {
      return A ? z : q;
    })(j);
  }
  function w(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = k(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var C in j)
      if ("default" !== C && Object.prototype.hasOwnProperty.call(j, C)) {
        var E = B ? Object.getOwnPropertyDescriptor(j, C) : null;
        E && (E.get || E.set) ? Object.defineProperty(A, C, E) : (A[C] = j[C]);
      }
    return (A.default = j), z && z.set(j, A), A;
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
  var P = (function (j) {
    u.default(B, j);
    var q,
      z,
      A =
        ((q = B),
        (z = x()),
        function () {
          var C,
            E = s.default(q);
          if (z) {
            var F = s.default(this).constructor;
            C = Reflect.construct(E, arguments, F);
          } else C = E.apply(this, arguments);
          return c.default(this, C);
        });
    function B() {
      var C;
      o.default(this, B);
      for (var E = arguments.length, F = new Array(E), G = 0; G < E; G++)
        F[G] = arguments[G];
      return (
        ((C = A.call.apply(A, [this].concat(F))).state = {
          selectedGroup: 0,
          firstLoad: true,
          currentStorage: [],
          menus: [],
          groups: [],
        }),
        (C.setSelectedGroup = function (H) {
          C.setState({
            selectedGroup: H,
          });
        }),
        (C.getHistoryData = function () {
          var H, I, J;
          return n.default.async(
            function (K) {
              for (;;)
                switch ((K.prev = K.next)) {
                  case 0:
                    return (
                      (H = C.props.data),
                      (I = "series_history_" + H.series_id),
                      (K.next = 4),
                      n.default.awrap(p.AsyncStorage.getItem(I))
                    );
                  case 4:
                    (J = K.sent) &&
                      ((J = JSON.parse(J)),
                      C._isMounted &&
                        C.setState({
                          currentStorage: J[0],
                        }));
                  case 6:
                  case "end":
                    return K.stop();
                }
            },
            null,
            null,
            null,
            Promise
          );
        }),
        (C.initData = function () {
          var H = C.props,
            I = H.data,
            J = H.currentChapterId,
            K = H.showDefault,
            L = C.state,
            M = L.selectedGroup,
            N = L.firstLoad,
            O = I && I.series ? I.series : [],
            Q = new Array(Math.ceil(O.length / 10)).fill({}),
            R = [];
          Q.length > 0 &&
            Q.map(function (T, U) {
              var V = [],
                W = 10;
              U === Q.length - 1 &&
                (W = O.length <= 10 ? O.length : O.length % 10 == 0 ? 10 : O.length % 10);
              for (var X = 0; X < W; X++) {
                var Y = "";
                function aa(ab, ac) {
                  return ab.length <= ac ? ab : ab.substring(0, ac);
                }
                O[X + 10 * U] && O[X + 10 * U].name && (Y = aa(O[X + 10 * U].name, 4));
                var Z = O[X + 10 * U] && O[X + 10 * U].id;
                N &&
                  J &&
                  parseInt(Z) === parseInt(J) &&
                  M !== U &&
                  C.setState({
                    selectedGroup: U,
                    firstLoad: false,
                  }),
                  V.push({
                    id: Z,
                    title: b.lang(
                      "第" +
                        (X + 1 + 10 * U) +
                        "話  " +
                        (O[X + 10 * U] ? O[X + 10 * U].name : "")
                    ),
                    episode: Y || b.lang("第" + (X + 1 + 10 * U) + "話"),
                  });
              }
              R.push({
                title: b.lang("第" + (10 * U + 1) + "話 ~ 第" + 10 * (U + 1) + "話"),
                content: V,
              });
            });
          var S = {
            menus: R,
            groups: Q,
          };
          K && (S.selectedGroup = R.length - 1), C._isMounted && C.setState(S);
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
              E = this.state,
              F = E.menus,
              G = (E.groups, E.selectedGroup),
              H = this.props.currentChapterId;
            return f.default.createElement(
              p.View,
              {
                style: {
                  flex: 1,
                  flexDirection: "column-reverse",
                },
              },
              0 === F.length &&
                f.default.createElement(
                  p.View,
                  {
                    style: {
                      flex: 1,
                      justifyContent: "center",
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  f.default.createElement(
                    p.Text,
                    {
                      style: [
                        {
                          marginTop: 30,
                          marginBottom: 30,
                        },
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    b.lang("目前沒有其他章節唷"),
                    "！"
                  )
                ),
              F.map(function (I, J) {
                return f.default.createElement(
                  p.View,
                  {
                    key: J,
                    style: D.groupPanel,
                  },
                  f.default.createElement(
                    p.TouchableOpacity,
                    {
                      onPress: function () {
                        return C.setSelectedGroup(J);
                      },
                    },
                    f.default.createElement(
                      p.Text,
                      {
                        style: [
                          D.groupPanelTitle,
                          J === G
                            ? D.activeStyle
                            : "1" === g.darkMode
                            ? {
                                color: y.colors.textPrimaryDark,
                                backgroundColor: y.colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      I.title
                    )
                  ),
                  f.default.createElement(
                    h.View,
                    {
                      animation: "zoomInUp",
                      useNativeDriver: true,
                      style: [
                        D.groupPanelContent,
                        {
                          display: J === G ? "flex" : "none",
                        },
                      ],
                    },
                    I.content &&
                      I.content.map(function (K, L) {
                        var M = H && H === parseInt(K.id),
                          N = C.state.currentStorage.indexOf(parseInt(K.id)) > -1;
                        return f.default.createElement(
                          p.TouchableWithoutFeedback,
                          {
                            key: L,
                            onPress: function () {
                              v.navigate("Chapter", {
                                id: K.id,
                                episode: K.episode,
                              });
                            },
                          },
                          f.default.createElement(
                            p.Text,
                            {
                              numberOfLines: 1,
                              style: [
                                D.groupPanelItem,
                                N
                                  ? [
                                      D.viewedStyle,
                                      "1" === g.darkMode
                                        ? {
                                            backgroundColor: y.colors.primaryDark,
                                          }
                                        : {},
                                    ]
                                  : "1" === g.darkMode
                                  ? {
                                      color: y.colors.textPrimaryDark,
                                    }
                                  : {},
                                M ? D.activeStyle : {},
                              ],
                            },
                            K.title
                          )
                        );
                      })
                  )
                );
              })
            );
          },
        },
      ]),
      B
    );
  })(f.Component);
  e.default = P;
  var D = p.StyleSheet.create({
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
