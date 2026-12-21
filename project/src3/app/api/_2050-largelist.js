/*!
 * module 2050
 * deps: []
 */
export default function __module_2050__(g, r, i, a, m, e, d) {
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
    s = T(r(d[6])),
    f = r(d[7]),
    y = t(r(d[8])),
    h = T(r(d[9])),
    p = t(r(d[10])),
    v = r(d[11]),
    w = t(r(d[12])),
    k = t(r(d[13])),
    E = r(d[14]),
    S = r(d[15]),
    b = r(d[16]),
    C = r(d[17]),
    _ = t(r(d[18])),
    L = r(d[19]),
    P = r(d[20]),
    x = t(r(d[21])),
    I = t(r(d[22]));
  function A(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (A = function (F) {
      return F ? z : q;
    })(j);
  }
  function T(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = A(q);
    if (z && z.has(j)) return z.get(j);
    var F = {},
      G = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var H in j)
      if ("default" !== H && Object.prototype.hasOwnProperty.call(j, H)) {
        var J = G ? Object.getOwnPropertyDescriptor(j, H) : null;
        J && (J.get || J.set) ? Object.defineProperty(F, H, J) : (F[H] = j[H]);
      }
    return (F.default = j), z && z.set(j, F), F;
  }
  function V() {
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
  var R = f.Animated.createAnimatedComponent(f.StatusBar),
    B = {
      page: 0,
    },
    D = (function (j) {
      l.default(G, j);
      var q,
        z,
        F =
          ((q = G),
          (z = V()),
          function () {
            var H,
              J = u.default(q);
            if (z) {
              var K = u.default(this).constructor;
              H = Reflect.construct(J, arguments, K);
            } else H = J.apply(this, arguments);
            return c.default(this, H);
          });
      function G(H) {
        var J;
        return (
          n.default(this, G),
          ((J = F.call(this, H)).scroll = new f.Animated.Value(0)),
          (J.getWeekData = function () {
            x.default.fetchGet(h.API_WEEK, B, function (K) {
              var M = K.data;
              J.setState({
                week: M,
                selected: M.categories[0].id,
              }),
                (B.id = M.categories[0].id);
            }),
              x.default.fetchGet(h.API_WEEK__FILTER_LIST, B, function (K) {
                var M = K.data.list;
                J.setState({
                  weekList: M,
                });
              });
          }),
          (J.onTypeChange = function () {
            (B.type = J.state.type),
              x.default.fetchGet(h.API_WEEK__FILTER_LIST, B, function (K) {
                var M = K.data.list;
                J.setState({
                  weekList: M,
                });
              });
          }),
          (J._renderIndexPath = function (K) {
            var M = K.row,
              N = J.state.weekList,
              Q = _.default.modifyData(N),
              U =
                Q &&
                Q[M] &&
                Q[M].map(function (W, X) {
                  return s.default.createElement(w.default, {
                    key: X,
                    item: W,
                    categoryStyle: b.comicVerticalListStyle.listCategory,
                    containerStyle: b.comicVerticalListStyle.listCardContainer,
                  });
                });
            return s.default.createElement(
              f.View,
              {
                style:
                  "1" === g.darkMode
                    ? v.mainStyle.newestColumnDark
                    : v.mainStyle.newestColumn,
              },
              U
            );
          }),
          (J._renderFloatButtons = function () {
            var K = J.scroll.interpolate({
              inputRange: [200, 300],
              outputRange: [0, 1],
            });
            return s.default.createElement(
              f.Animated.View,
              {
                style: {
                  position: "absolute",
                  right: 10,
                  bottom: 70,
                  width: 50,
                  height: 50,
                  opacity: K,
                  zIndex: K,
                },
              },
              s.default.createElement(
                f.View,
                {
                  style: {
                    width: 50,
                    height: 50,
                    borderRadius: 25,
                    backgroundColor: E.colors.secondary,
                    justifyContent: "center",
                    alignItems: "center",
                  },
                },
                s.default.createElement(k.default, {
                  name: "angle-double-up",
                  onPress: function () {
                    return J.FlatListRef.scrollTo({
                      x: 0,
                      y: 0,
                    });
                  },
                  color: "white",
                  size: 22,
                  style: {
                    padding: 13,
                    paddingHorizontal: 18,
                    borderRadius: 25,
                  },
                })
              )
            );
          }),
          (J.state = {
            selected: 0,
            type: "manga",
          }),
          (J.FlatListRef = s.default.createRef()),
          J
        );
      }
      return (
        o.default(G, [
          {
            key: "componentDidMount",
            value: function () {
              this.getWeekData();
            },
          },
          {
            key: "onValueChange",
            value: function (H) {
              var J = this;
              this.setState({
                selected: H,
              }),
                (B.id = H),
                (B.type = this.state.type),
                x.default.fetchGet(h.API_WEEK__FILTER_LIST, B, function (K) {
                  var M = K.data.list;
                  J.setState({
                    weekList: M,
                  });
                });
            },
          },
          {
            key: "render",
            value: function () {
              var H = this,
                J = this.state,
                K = J.week,
                M = J.weekList,
                N = [
                  {
                    items: _.default.modifyData(M),
                  },
                ];
              return s.default.createElement(
                f.SafeAreaView,
                {
                  style: O.AndroidSafeArea,
                },
                s.default.createElement(
                  f.View,
                  {
                    style: [
                      v.mainStyle.container,
                      "1" === g.darkMode
                        ? {
                            backgroundColor: E.colors.backgroundDark,
                          }
                        : {},
                    ],
                  },
                  void 0 === M
                    ? s.default.createElement(p.default, null)
                    : s.default.createElement(
                        f.View,
                        {
                          style:
                            "1" === g.darkMode
                              ? v.mainStyle.contentContainerDark
                              : v.mainStyle.contentContainer,
                        },
                        s.default.createElement(R, {
                          backgroundColor: E.colors.main,
                          translucent: true,
                          barStyle: "light-content",
                          hidden: false,
                        }),
                        s.default.createElement(y.default, {
                          handleBackButtonClick: this.handleBackButtonClick,
                          title: s.default.createElement(
                            f.View,
                            {
                              style: {
                                flexDirection: "row",
                                alignItems: "flex-end",
                              },
                            },
                            s.default.createElement(
                              f.Text,
                              {
                                style: O.headerTitle,
                              },
                              L.lang("每週必看A漫")
                            ),
                            s.default.createElement(
                              f.Text,
                              {
                                style: O.headerSubtitle,
                              },
                              L.lang("每週五18:00更新")
                            )
                          ),
                        }),
                        s.default.createElement(
                          P.Form,
                          {
                            style: {
                              height: 50,
                            },
                          },
                          s.default.createElement(
                            f.View,
                            {
                              style: {
                                flex: 1,
                              },
                            },
                            s.default.createElement(
                              P.Picker,
                              {
                                note: true,
                                mode: "dropdown",
                                style: {
                                  width: I.default.window.width,
                                },
                                selectedValue: this.state.selected,
                                onValueChange: this.onValueChange.bind(this),
                                itemStyle: {
                                  padding: 5,
                                },
                              },
                              null == K
                                ? void 0
                                : K.categories.map(function (Q, U) {
                                    return s.default.createElement(P.Picker.Item, {
                                      key: U,
                                      label: Q.time + " - " + Q.title,
                                      value: Q.id,
                                    });
                                  })
                            ),
                            "android" === f.Platform.OS &&
                              s.default.createElement(
                                f.Text,
                                {
                                  style: {
                                    width: "100%",
                                    height: 50,
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                  },
                                },
                                "\x20"
                              )
                          )
                        ),
                        s.default.createElement(
                          f.View,
                          {
                            style: O.typeBox,
                          },
                          null == K
                            ? void 0
                            : K.type.map(function (Q, U) {
                                return s.default.createElement(
                                  f.TouchableOpacity,
                                  {
                                    style: Q.id === H.state.type && O.typeActive,
                                    key: U,
                                    onPress: function () {
                                      H.setState(
                                        {
                                          type: Q.id,
                                        },
                                        function () {
                                          return H.onTypeChange();
                                        }
                                      );
                                    },
                                  },
                                  s.default.createElement(
                                    f.Text,
                                    {
                                      style: [
                                        O.type,
                                        Q.id === H.state.type
                                          ? {
                                              color: E.colors.secondary,
                                            }
                                          : "1" === g.darkMode
                                          ? {
                                              color: "white",
                                            }
                                          : {
                                              color: "black",
                                            },
                                      ],
                                    },
                                    Q.title
                                  )
                                );
                              })
                        ),
                        s.default.createElement(S.LargeList, {
                          ref: function (Q) {
                            H.FlatListRef = Q;
                          },
                          data: N,
                          heightForSection: function () {
                            return 0;
                          },
                          heightForIndexPath: function () {
                            return 255;
                          },
                          renderIndexPath: this._renderIndexPath,
                          loadingFooter: C.ChineseWithLastDateFooter,
                          refreshHeader: C.ChineseWithLastDateHeader,
                          onScroll: f.Animated.event(
                            [
                              {
                                nativeEvent: {
                                  contentOffset: {
                                    y: this.scroll,
                                  },
                                },
                              },
                            ],
                            {
                              useNativeDriver: false,
                            }
                          ),
                        }),
                        this._renderFloatButtons()
                      )
                )
              );
            },
          },
        ]),
        G
      );
    })(s.Component);
  e.default = D;
  var O = f.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: E.colors.main,
      paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
    },
    headerTitle: {
      color: E.colors.secondary,
      fontSize: 20,
    },
    headerSubtitle: {
      color: "white",
      marginLeft: 20,
    },
    typeBox: {
      flexDirection: "row",
      marginHorizontal: 10,
      marginBottom: 5,
    },
    type: {
      marginHorizontal: 20,
      paddingVertical: 5,
    },
    typeActive: {
      color: E.colors.secondary,
      borderBottomWidth: 2,
      borderBottomColor: E.colors.secondary,
    },
  });
}
