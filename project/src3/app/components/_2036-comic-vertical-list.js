/*!
 * module 2036
 * deps: [1,155,156,157,159,162,55,2,1620,730,1424,1628,729,651,718,807]
 */
export default function __module_2036__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    f = (function (b, j) {
      if (!j && b && b.__esModule) return b;
      if (null === b || ("object" != typeof b && "function" != typeof b))
        return {
          default: b,
        };
      var q = x(j);
      if (q && q.has(b)) return q.get(b);
      var z = {},
        A = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var B in b)
        if ("default" !== B && Object.prototype.hasOwnProperty.call(b, B)) {
          var D = A ? Object.getOwnPropertyDescriptor(b, B) : null;
          D && (D.get || D.set) ? Object.defineProperty(z, B, D) : (z[B] = b[B]);
        }
      (z.default = b), q && q.set(b, z);
      return z;
    })(r(d[6])),
    s = r(d[7]),
    y = r(d[8]),
    p = t(r(d[9])),
    h = t(r(d[10])),
    E = t(r(d[11])),
    w = r(d[12]),
    k = r(d[13]),
    v = t(r(d[14]));
  function x(b) {
    if ("function" != typeof WeakMap) return null;
    var j = new WeakMap(),
      q = new WeakMap();
    return (x = function (z) {
      return z ? q : j;
    })(b);
  }
  function C() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (b) {
      return false;
    }
  }
  var R = (function (b) {
    o.default(A, b);
    var j,
      q,
      z =
        ((j = A),
        (q = C()),
        function () {
          var B,
            D = u.default(j);
          if (q) {
            var F = u.default(this).constructor;
            B = Reflect.construct(D, arguments, F);
          } else B = D.apply(this, arguments);
          return c.default(this, B);
        });
    function A() {
      var B;
      n.default(this, A);
      for (var D = arguments.length, F = new Array(D), G = 0; G < D; G++)
        F[G] = arguments[G];
      return (
        ((B = z.call.apply(z, [this].concat(F))).FlatListRef = f.default.createRef({})),
        (B._renderLoadMore = function () {
          return f.default.createElement(
            s.View,
            {
              style: {
                flex: 1,
                paddingBottom: 20,
              },
            },
            B.props.isAllLoaded
              ? f.default.createElement(
                  s.Text,
                  {
                    style: [
                      {
                        flex: 1,
                        alignSelf: "center",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: 20,
                      },
                      "1" === g.darkMode
                        ? {
                            color: w.colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  k.lang("已經到底啦")
                )
              : f.default.createElement(p.default, {
                  source: r(d[15]),
                  style: {
                    width: 50,
                    height: 50,
                    alignSelf: "center",
                    marginTop: 20,
                  },
                })
          );
        }),
        (B._renderIndexPath = function (H) {
          var I = H.row,
            J = B.props.list,
            K = E.default.modifyData(J),
            L =
              K &&
              K[I] &&
              K[I].map(function (M, N) {
                return f.default.createElement(h.default, {
                  key: N,
                  item: M,
                  categoryStyle: y.comicVerticalListStyle.listCategory,
                  containerStyle: y.comicVerticalListStyle.listCardContainer,
                });
              });
          return f.default.createElement(
            f.default.Fragment,
            null,
            f.default.createElement(
              s.View,
              {
                style: {
                  flex: 1,
                  flexDirection: "row",
                  justifyContent: "flex-start",
                  alignItems: "center",
                  padding: 6,
                  backgroundColor: "white",
                },
              },
              L
            )
          );
        }),
        (B._renderItem = function (H) {
          var I,
            J = H.item,
            K = H.index;
          return f.default.createElement(h.default, {
            key: K,
            item: J,
            cardActionType: null != (I = B.props.cardActionType) ? I : null,
            categoryStyle: y.comicVerticalListStyle.listCategory,
            containerStyle: y.comicVerticalListStyle.listCardContainer,
          });
        }),
        (B._onEndReach = function () {
          setTimeout(function () {
            B.props.onEndReached();
          }, 2000);
        }),
        B
      );
    }
    return (
      l.default(A, [
        {
          key: "render",
          value: function () {
            var B = this,
              D = this.props,
              F = D.list,
              G = D.onEndReachedCalledDuringMomentum,
              H = D.onEndReached,
              I = D.title,
              J = D.rightButton,
              K = D.rightButtonFunction;
            return f.default.createElement(
              s.View,
              {
                style: [
                  y.comicVerticalListStyle.listBlock,
                  "1" === g.darkMode
                    ? {
                        backgroundColor: w.colors.backgroundDark,
                      }
                    : {},
                ],
              },
              I &&
                f.default.createElement(
                  s.View,
                  null,
                  f.default.createElement(
                    s.Text,
                    {
                      style: [
                        {
                          marginVertical: 10,
                          marginLeft: 15,
                        },
                        "1" === g.darkMode
                          ? {
                              color: w.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    I
                  )
                ),
              J &&
                K &&
                f.default.createElement(
                  s.View,
                  {
                    style: {
                      flex: 1,
                      justifyContent: "flex-end",
                      flexDirection: "row",
                      paddingRight: 5,
                    },
                  },
                  f.default.createElement(
                    s.TouchableHighlight,
                    {
                      onPress: function () {
                        return K();
                      },
                    },
                    f.default.createElement(
                      s.Text,
                      {
                        style: {
                          color: "#333333",
                        },
                      },
                      J
                    )
                  )
                ),
              f.default.createElement(
                s.View,
                {
                  style: y.comicVerticalListStyle.list,
                },
                f.default.createElement(s.FlatList, {
                  style: [
                    {
                      paddingLeft: (0.040000000000000036 * v.default.window.width) / 2,
                    },
                    "1" === g.darkMode
                      ? {
                          backgroundColor: w.colors.backgroundDark,
                        }
                      : {},
                  ],
                  scrollEnabled: false,
                  ref: function (L) {
                    return (B.FlatListRef = L);
                  },
                  data: F,
                  numColumns: 3,
                  renderItem: this._renderItem,
                  keyExtractor: function (L) {
                    return L.id;
                  },
                  onEndReached: function () {
                    H && H();
                  },
                  onEndReachedThreshold: 1,
                  onEndReachedCalledDuringMomentum: function () {
                    return (G && G(false)) || null;
                  },
                  maxToRenderPerBatchprop: 6,
                  windowSize: 10,
                  ListFooterComponent: function () {
                    return B._renderLoadMore();
                  },
                })
              )
            );
          },
        },
      ]),
      A
    );
  })(f.Component);
  e.default = R;
}
