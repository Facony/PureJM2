/*!
 * module 2024
 * deps: [1,448,459,55,2,729,655,651,730,810,410,648,650,825,718]
 */
export default function __module_2024__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = M(r(d[3])),
    u = r(d[4]),
    c = r(d[5]),
    f = r(d[6]),
    s = r(d[7]),
    y = t(r(d[8])),
    p = t(r(d[9])),
    b = r(d[10]),
    v = t(r(d[11])),
    E = M(r(d[12])),
    x = M(r(d[13])),
    k = t(r(d[14]));
  function w(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (w = function (A) {
      return A ? z : q;
    })(j);
  }
  function M(j, q) {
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
  var h = u.StyleSheet.create({
      container: {
        flex: 1,
        paddingBottom: 50,
      },
      itemContainer: {
        flex: 1,
        margin: 8,
      },
      loadMoreButton: {
        padding: 10,
        backgroundColor: c.colors.secondary,
        borderRadius: 8,
        margin: 10,
      },
      loadMoreText: {
        color: "#fff",
      },
    }),
    P = b.connect(function (j) {
      return {
        Member: j.Member,
        Setting: j.Setting,
      };
    })(function (j) {
      var q = j.Member,
        z = (j.Setting, l.useState([])),
        A = o.default(z, 2),
        B = A[0],
        C = A[1],
        D = l.useState(0),
        F = o.default(D, 2),
        G = F[0],
        H = F[1],
        I = l.useState(true),
        J = o.default(I, 2),
        K = J[0],
        L = J[1],
        N = l.useState(false),
        O = o.default(N, 2),
        Q = O[0],
        R = O[1],
        S = l.useState(1),
        T = o.default(S, 2),
        U = T[0],
        V = T[1],
        W = l.useState(true),
        X = o.default(W, 2),
        Y = X[0],
        Z = X[1];
      l.useEffect(
        function () {
          q && true === q.isLogin && aa(1, true);
        },
        [null == q ? void 0 : q.isLogin]
      );
      var aa = function (ab) {
        var ac = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Q ||
          (ac ? (L(true), V(1)) : R(true),
          v.default.fetchGet(
            E.API_ALBUM_TRACKING,
            {
              page: ab,
            },
            function (ad) {
              var ae, af, ag, ah, ai, aj;
              null != ad &&
                ad.data &&
                (null != (ae = ad.data) &&
                  ae.item &&
                  C(
                    ac
                      ? null == (ai = ad.data)
                        ? void 0
                        : ai.item
                      : [].concat(
                          n.default(B),
                          n.default(null == (aj = ad.data) ? void 0 : aj.item)
                        )
                  ),
                H(null == (af = ad.data) ? void 0 : af.totalCnt),
                Z(
                  20 ===
                    (null == (ag = ad.data)
                      ? void 0
                      : null == (ah = ag.item)
                      ? void 0
                      : ah.length)
                )),
                L(false),
                R(false);
            }
          ));
      };
      return q.isLogin
        ? l.default.createElement(
            u.View,
            {
              style: [
                h.container,
                f.isDarkMode() && {
                  backgroundColor: c.colors.backgroundDark,
                },
              ],
            },
            l.default.createElement(u.FlatList, {
              data: B,
              keyExtractor: function (ab) {
                return ab.id.toString();
              },
              numColumns: 2,
              renderItem: function (ab) {
                var ac = ab.item,
                  ad = ac.image,
                  ae = new Date(1000 * ac.update_at),
                  af = new Date(),
                  ag = ae > new Date(af.getTime() - 259200000);
                return l.default.createElement(
                  u.Pressable,
                  {
                    onPress: function () {
                      return x.navigate("Detail", {
                        id: ac.id,
                      });
                    },
                    style: h.itemContainer,
                  },
                  ag &&
                    l.default.createElement(
                      u.View,
                      {
                        style: {
                          position: "absolute",
                          left: 5,
                          top: 5,
                          zIndex: 1,
                          paddingHorizontal: 8,
                          paddingVertical: 4,
                          backgroundColor: "red",
                          borderRadius: 4,
                        },
                      },
                      l.default.createElement(
                        u.Text,
                        {
                          numberOfLines: 1,
                          style: {
                            color: "white",
                            fontSize: 16,
                          },
                        },
                        s.lang("更新")
                      )
                    ),
                  l.default.createElement(
                    u.Pressable,
                    {
                      style: {
                        position: "absolute",
                        right: 5,
                        top: 5,
                        zIndex: 1,
                        paddingHorizontal: 10,
                        paddingVertical: 6,
                        backgroundColor: c.colors.tertiary,
                        borderRadius: 20,
                      },
                      onPress: function () {
                        return (
                          (ah = ac.id),
                          void v.default.fetchPost(
                            E.API_ALBUM_SET_TRACKING,
                            {
                              id: ah,
                            },
                            function (ai) {
                              if (void 0 !== (null == ai ? void 0 : ai.data)) {
                                C(function (ak) {
                                  return ak.filter(function (al) {
                                    return al.id !== ah;
                                  });
                                }),
                                  H(function (ak) {
                                    return ak - 1;
                                  });
                                var aj = null == ai ? void 0 : ai.data;
                                g.toastTop.show(aj, {
                                  duration: 3000,
                                  style: {
                                    padding: 0,
                                    zIndex: 9999,
                                  },
                                  textStyle: {
                                    fontSize: 16,
                                  },
                                  type: "danger",
                                });
                              }
                            }
                          )
                        );
                        var ah;
                      },
                    },
                    l.default.createElement(
                      u.Text,
                      {
                        numberOfLines: 1,
                        style: {
                          color: "white",
                        },
                      },
                      s.lang("取消追蹤")
                    )
                  ),
                  l.default.createElement(y.default, {
                    source: {
                      uri: ad,
                    },
                    style: {
                      aspectRatio: 0.75,
                    },
                  }),
                  l.default.createElement(
                    u.Text,
                    {
                      numberOfLines: 1,
                      style: {
                        color: c.colors.secondary,
                      },
                    },
                    ac.name
                  )
                );
              },
              scrollEnabled: false,
              ListHeaderComponent: function () {
                return l.default.createElement(
                  u.View,
                  {
                    style: {
                      padding: 10,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginHorizontal: 10,
                      marginTop: 10,
                    },
                  },
                  l.default.createElement(
                    u.Text,
                    {
                      style: f.isDarkMode() && {
                        color: c.colors.textPrimaryDark,
                      },
                    },
                    s.lang("總數：" + G + "／" + q.memberInfo.album_favorites_max)
                  ),
                  l.default.createElement(
                    u.TouchableOpacity,
                    {
                      onPress: function () {
                        aa(1, true);
                      },
                      disabled: K,
                    },
                    K
                      ? l.default.createElement(u.ActivityIndicator, {
                          color: "#999999",
                        })
                      : l.default.createElement(p.default, {
                          name: "redo-alt",
                          size: 20,
                          color: c.colors.secondary,
                        })
                  )
                );
              },
              ListFooterComponent: Y
                ? l.default.createElement(
                    u.View,
                    {
                      style: {
                        paddingVertical: 10,
                        alignItems: "center",
                      },
                    },
                    Q
                      ? l.default.createElement(u.ActivityIndicator, {
                          size: "small",
                          color: f.isDarkMode() ? c.colors.primary : c.colors.main,
                        })
                      : l.default.createElement(
                          u.TouchableOpacity,
                          {
                            onPress: function () {
                              if (Y && !Q) {
                                var ab = U + 1;
                                V(ab), aa(ab);
                              }
                            },
                            style: h.loadMoreButton,
                          },
                          l.default.createElement(
                            u.Text,
                            {
                              style: h.loadMoreText,
                            },
                            s.lang("加載更多")
                          )
                        )
                  )
                : l.default.createElement(
                    u.Text,
                    {
                      style: {
                        textAlign: "center",
                        paddingVertical: 10,
                        color: "gray",
                      },
                    },
                    s.lang("沒有更多追蹤了")
                  ),
            })
          )
        : l.default.createElement(
            u.View,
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
                      backgroundColor: c.colors.backgroundDark,
                    }
                  : {},
              ],
            },
            l.default.createElement(
              u.Text,
              {
                style: [
                  {
                    fontSize: 16,
                  },
                  "1" === g.darkMode
                    ? {
                        color: c.colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              s.lang("請先登入")
            )
          );
    });
  e.default = P;
}
