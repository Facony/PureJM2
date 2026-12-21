/*!
 * module 2047
 * deps: [1,155,156,157,159,162,55,2,2048,410,650,804,805,809,1424,810,729,582,1600,1620,1621,1628]
 */
export default function __module_2047__(g, r, i, a, m, e, d) {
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
    c = P(r(d[6])),
    f = r(d[7]),
    h = t(r(d[8])),
    p = r(d[9]),
    y = P(r(d[10])),
    S = r(d[11]),
    v = t(r(d[12])),
    L = r(d[13]),
    w = t(r(d[14])),
    _ = t(r(d[15])),
    M = r(d[16]),
    b = (r(d[17]), r(d[18])),
    k = r(d[19]),
    C = r(d[20]),
    B = t(r(d[21]));
  function O(q) {
    if ("function" != typeof WeakMap) return null;
    var z = new WeakMap(),
      G = new WeakMap();
    return (O = function (H) {
      return H ? G : z;
    })(q);
  }
  function P(q, z) {
    if (!z && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var G = O(z);
    if (G && G.has(q)) return G.get(q);
    var H = {},
      J = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var K in q)
      if ("default" !== K && Object.prototype.hasOwnProperty.call(q, K)) {
        var N = J ? Object.getOwnPropertyDescriptor(q, K) : null;
        N && (N.get || N.set) ? Object.defineProperty(H, K, N) : (H[K] = q[K]);
      }
    return (H.default = q), G && G.set(q, H), H;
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
    } catch (q) {
      return false;
    }
  }
  var E = f.Animated.createAnimatedComponent(f.StatusBar),
    A = true,
    D = false,
    I = false,
    F = {
      page: 0,
    },
    V = (function (q) {
      l.default(J, q);
      var z,
        G,
        H =
          ((z = J),
          (G = R()),
          function () {
            var K,
              N = s.default(z);
            if (G) {
              var Q = s.default(this).constructor;
              K = Reflect.construct(N, arguments, Q);
            } else K = N.apply(this, arguments);
            return u.default(this, K);
          });
      function J(K) {
        var N;
        return (
          n.default(this, J),
          ((N = H.call(this, K)).scroll = new f.Animated.Value(0)),
          (N.initData = function () {
            var Q = N.props,
              T = Q.moreList,
              U = Q.route;
            T(
              y.API_COMBIC_PROMOTE_LIST,
              {
                id: U.params.id,
                page: 0,
              },
              A,
              D,
              I
            );
          }),
          (N._renderIndexPath = function (Q) {
            var T = Q.row,
              U = N.props.Main,
              W = B.default.modifyData(U.moreList.list),
              X =
                W &&
                W[T] &&
                W[T].map(function (Y, Z) {
                  return c.default.createElement(w.default, {
                    key: Z,
                    item: Y,
                    categoryStyle: k.comicVerticalListStyle.listCategory,
                    containerStyle: k.comicVerticalListStyle.listCardContainer,
                  });
                });
            return c.default.createElement(
              f.View,
              {
                style:
                  "1" === g.darkMode
                    ? L.mainStyle.newestColumnDark
                    : L.mainStyle.newestColumn,
              },
              X
            );
          }),
          (N._renderFloatButtons = function () {
            var Q = N.scroll.interpolate({
              inputRange: [200, 300],
              outputRange: [0, 1],
            });
            return c.default.createElement(
              f.Animated.View,
              {
                style: {
                  position: "absolute",
                  right: 10,
                  bottom: 70,
                  width: 50,
                  height: 50,
                  opacity: Q,
                  zIndex: Q,
                },
              },
              c.default.createElement(
                f.View,
                {
                  style: {
                    width: 50,
                    height: 50,
                    borderRadius: 25,
                    backgroundColor: M.colors.secondary,
                    justifyContent: "center",
                    alignItems: "center",
                  },
                },
                c.default.createElement(_.default, {
                  name: "angle-double-up",
                  onPress: function () {
                    return N.FlatListRef.scrollTo({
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
          (N._onEndReach = function () {
            var Q,
              T,
              U = N.props,
              W = U.Main,
              X = U.route;
            if (
              (null == (Q = W.moreList) ? void 0 : Q.list.length) >=
              parseInt(null == (T = W.moreList) ? void 0 : T.total)
            )
              return (
                N.setState({
                  isAllLoaded: true,
                }),
                false
              );
            setTimeout(function () {
              N.FlatListRef.endLoading(),
                (D = true),
                (A = false),
                (I = false),
                (F.page += 1),
                (F.id = X.params.id),
                N.props.moreList(y.API_COMBIC_PROMOTE_LIST, F, A, D, I);
            }, 1000);
          }),
          (N.state = {
            showStatusBar: true,
            isAllLoaded: false,
            showBanner: true,
          }),
          (N.FlatListRef = c.default.createRef()),
          N
        );
      }
      return (
        o.default(J, [
          {
            key: "componentDidMount",
            value: function () {
              var K = this,
                N = this.props.navigation;
              (this._isMounted = true),
                (this._unsubscribe = N.addListener("focus", function () {
                  K._isMounted &&
                    K.setState(
                      {
                        showStatusBar: !K.state.showStatusBar,
                        showBanner: false,
                      },
                      function () {
                        setTimeout(function () {
                          K._isMounted &&
                            K.setState({
                              showStatusBar: !K.state.showStatusBar,
                              showBanner: true,
                            });
                        }, 1);
                      }
                    );
                })),
                this.initData();
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              (this._isMounted = false), this._unsubscribe();
            },
          },
          {
            key: "render",
            value: function () {
              var K = this,
                N = this.props,
                Q = N.Main,
                T = N.route,
                U = this.state.isAllLoaded,
                W = Q ? Q.moreList.list : [],
                X = [
                  {
                    items: B.default.modifyData(W),
                  },
                ];
              return c.default.createElement(
                f.SafeAreaView,
                {
                  style: x.AndroidSafeArea,
                },
                c.default.createElement(
                  f.View,
                  {
                    style: [
                      L.mainStyle.container,
                      "1" === g.darkMode
                        ? {
                            backgroundColor: M.colors.backgroundDark,
                          }
                        : {},
                    ],
                  },
                  Q.isMoreListLoading
                    ? c.default.createElement(v.default, null)
                    : c.default.createElement(
                        f.View,
                        {
                          style:
                            "1" === g.darkMode
                              ? L.mainStyle.contentContainerDark
                              : L.mainStyle.contentContainer,
                        },
                        c.default.createElement(E, {
                          backgroundColor: M.colors.main,
                          translucent: true,
                          barStyle: "light-content",
                          hidden: false,
                        }),
                        c.default.createElement(h.default, {
                          handleBackButtonClick: this.handleBackButtonClick,
                          headerStyle: {
                            marginBottom: 10,
                          },
                          title: T.params.title,
                        }),
                        c.default.createElement(b.LargeList, {
                          ref: function (Y) {
                            K.FlatListRef = Y;
                          },
                          data: X,
                          heightForSection: function () {
                            return "ios" === f.Platform.OS ? 60 : 0;
                          },
                          heightForIndexPath: function () {
                            return 255;
                          },
                          renderIndexPath: this._renderIndexPath,
                          loadingFooter: C.ChineseWithLastDateFooter,
                          allLoaded: U,
                          onLoading: this._onEndReach,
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
        J
      );
    })(c.Component),
    j = p.connect(
      function (q) {
        return {
          Main: q.Main,
          Setting: q.Setting,
        };
      },
      {
        moreList: S.moreList,
      }
    )(V);
  e.default = j;
  var x = f.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: M.colors.main,
      paddingTop: "android" === f.Platform.OS ? f.StatusBar.currentHeight : 0,
    },
  });
}
