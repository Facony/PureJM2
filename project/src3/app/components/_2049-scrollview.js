/*!
 * module 2049
 * deps: [1,448,459,55,2,2048,650,805,809,1424,729,1620,651,648,718,655]
 */
export default function __module_2049__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = C(r(d[3])),
    c = r(d[4]),
    u = t(r(d[5])),
    f = C(r(d[6])),
    s = t(r(d[7])),
    y = r(d[8]),
    p = t(r(d[9])),
    v = r(d[10]),
    S = r(d[11]),
    w = r(d[12]),
    E = t(r(d[13])),
    b = t(r(d[14])),
    h = r(d[15]);
  function k(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (k = function (A) {
      return A ? z : q;
    })(j);
  }
  function C(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = k(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = B ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(A, F, G) : (A[F] = j[F]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  var x = function () {
    var j,
      q = o.useState(0 === (j = new Date().getDay()) ? "7" : j.toString()),
      z = l.default(q, 2),
      A = z[0],
      B = z[1],
      F = o.useState("all"),
      G = l.default(F, 2),
      H = G[0],
      I = G[1],
      J = o.useState([]),
      K = l.default(J, 2),
      L = K[0],
      M = K[1],
      N = o.useState(true),
      O = l.default(N, 2),
      P = O[0],
      Q = O[1],
      R = o.useState(false),
      T = l.default(R, 2),
      U = T[0],
      V = T[1],
      W = o.useState(true),
      X = l.default(W, 2),
      Y = X[0],
      Z = X[1],
      aa = o.useState(false),
      ab = l.default(aa, 2),
      ac = ab[0],
      ad = ab[1],
      ae = o.useRef([
        {
          id: "1",
          title: w.lang("週一"),
        },
        {
          id: "2",
          title: w.lang("週二"),
        },
        {
          id: "3",
          title: w.lang("週三"),
        },
        {
          id: "4",
          title: w.lang("週四"),
        },
        {
          id: "5",
          title: w.lang("週五"),
        },
        {
          id: "6",
          title: w.lang("週六"),
        },
        {
          id: "7",
          title: w.lang("週日"),
        },
        {
          id: "0",
          title: w.lang("已完結"),
        },
      ]),
      af = o.useRef([
        {
          id: "all",
          title: w.lang("全部"),
        },
        {
          id: "manga",
          title: w.lang("日漫"),
        },
        {
          id: "hanman",
          title: w.lang("韓漫"),
        },
      ]),
      ag = o.useRef(1),
      ah = o.useRef({}),
      ai = o.useRef({}),
      aj = o.useCallback(
        function () {
          var al = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            am = A + "_" + H;
          if (!al && ah.current[am])
            return (
              M(ah.current[am]),
              Q(false),
              V(false),
              Z(true),
              void (ag.current = ai.current[am] || 1)
            );
          al ? ad(true) : (Q(true), (ag.current = 1), Z(true));
          var an = {
            date: A,
            type: H,
            page: al ? ag.current + 1 : 1,
          };
          E.default.fetchGet(f.API_SERIALIZATION, an, function (ao) {
            var ap,
              aq =
                (null == ao ? void 0 : null == (ap = ao.data) ? void 0 : ap.list) || [];
            al
              ? M(function (ar) {
                  var as = [].concat(n.default(ar), n.default(aq));
                  return (
                    (ah.current[am] = as),
                    aq.length > 0
                      ? ((ag.current += 1), (ai.current[am] = ag.current))
                      : Z(false),
                    as
                  );
                })
              : (M(aq), (ah.current[am] = aq), (ai.current[am] = 1)),
              Q(false),
              V(false),
              ad(false);
          });
        },
        [A, H]
      ),
      ak = function () {
        P || ac || !Y || aj(true);
      };
    return (
      o.useEffect(
        function () {
          aj();
        },
        [aj]
      ),
      o.default.createElement(
        c.SafeAreaView,
        {
          style: D.AndroidSafeArea,
        },
        o.default.createElement(
          c.View,
          {
            style: [
              y.mainStyle.container,
              h.isDarkMode() && {
                backgroundColor: v.colors.backgroundDark,
              },
            ],
          },
          o.default.createElement(
            c.View,
            {
              style: h.isDarkMode()
                ? y.mainStyle.contentContainerDark
                : y.mainStyle.contentContainer,
            },
            o.default.createElement(u.default, {
              title: o.default.createElement(
                c.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "flex-end",
                  },
                },
                o.default.createElement(
                  c.Text,
                  {
                    style: D.headerTitle,
                  },
                  w.lang("每週連載更新")
                )
              ),
            }),
            o.default.createElement(
              c.View,
              {
                style: [
                  D.typeBox,
                  {
                    justifyContent: "space-between",
                  },
                ],
              },
              ae.current.map(function (al) {
                return o.default.createElement(
                  c.TouchableOpacity,
                  {
                    key: al.id,
                    onPress: function () {
                      return (am = al.id), void B(am);
                      var am;
                    },
                  },
                  o.default.createElement(
                    c.Text,
                    {
                      style: [
                        D.type,
                        al.id === A
                          ? {
                              color: v.colors.secondary,
                            }
                          : {
                              color: "white",
                            },
                      ],
                    },
                    al.title
                  )
                );
              })
            ),
            o.default.createElement(
              c.View,
              {
                style: D.typeBox,
              },
              af.current.map(function (al) {
                return o.default.createElement(
                  c.TouchableOpacity,
                  {
                    key: al.id,
                    onPress: function () {
                      return (am = al.id), void I(am);
                      var am;
                    },
                  },
                  o.default.createElement(
                    c.Text,
                    {
                      style: [
                        D.type,
                        al.id === H
                          ? {
                              color: v.colors.secondary,
                            }
                          : {
                              color: "white",
                            },
                      ],
                    },
                    al.title
                  )
                );
              })
            ),
            P && !U
              ? o.default.createElement(s.default, null)
              : o.default.createElement(c.FlatList, {
                  data: L,
                  style: [
                    {
                      paddingLeft: (0.040000000000000036 * b.default.window.width) / 2,
                    },
                    h.isDarkMode() && {
                      backgroundColor: v.colors.backgroundDark,
                    },
                  ],
                  keyExtractor: function (al) {
                    return al.id.toString();
                  },
                  numColumns: 3,
                  renderItem: function (al) {
                    var am = al.item;
                    return o.default.createElement(p.default, {
                      showUpdate: true,
                      item: am,
                      categoryStyle: S.comicVerticalListStyle.listCategory,
                      containerStyle: S.comicVerticalListStyle.listCardContainer,
                    });
                  },
                  ListEmptyComponent: function () {
                    return o.default.createElement(
                      c.View,
                      {
                        style: {
                          padding: 20,
                          alignItems: "center",
                        },
                      },
                      o.default.createElement(
                        c.Text,
                        {
                          style: {
                            color: "gray",
                          },
                        },
                        w.lang("暫無內容")
                      )
                    );
                  },
                  ListFooterComponent: function () {
                    return Y
                      ? o.default.createElement(
                          c.TouchableOpacity,
                          {
                            onPress: ak,
                            disabled: ac,
                            style: [
                              D.loadMoreButton,
                              ac && {
                                opacity: 0.5,
                              },
                            ],
                          },
                          ac
                            ? o.default.createElement(c.ActivityIndicator, {
                                color: v.colors.secondary,
                              })
                            : o.default.createElement(
                                c.Text,
                                {
                                  style: {
                                    color: "white",
                                  },
                                },
                                w.lang("加載更多")
                              )
                        )
                      : o.default.createElement(
                          c.View,
                          {
                            style: {
                              padding: 15,
                              alignItems: "center",
                            },
                          },
                          o.default.createElement(
                            c.Text,
                            {
                              style: {
                                color: "gray",
                              },
                            },
                            w.lang("已經到底啦")
                          )
                        );
                  },
                  refreshControl: o.default.createElement(c.RefreshControl, {
                    refreshing: U,
                    onRefresh: function () {
                      var al = A + "_" + H;
                      V(true), delete ah.current[al], delete ai.current[al], aj();
                    },
                    colors: [v.colors.secondary],
                  }),
                  contentContainerStyle: [
                    D.scrollViewContainer,
                    h.isDarkMode() && {
                      backgroundColor: v.colors.primaryDark,
                    },
                  ],
                  removeClippedSubviews: true,
                })
          )
        )
      )
    );
  };
  e.default = x;
  var D = c.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: v.colors.main,
      paddingTop: "android" === c.Platform.OS ? c.StatusBar.currentHeight : 0,
    },
    headerTitle: {
      color: v.colors.secondary,
      fontSize: 20,
    },
    scrollViewContainer: {
      backgroundColor: v.colors.primary,
      paddingBottom: 20,
    },
    typeBox: {
      backgroundColor: "#323232",
      flexDirection: "row",
      borderBottomColor: v.colors.main,
      borderBottomWidth: 0.2,
      height: 35,
      alignItems: "center",
    },
    type: {
      color: "white",
      paddingHorizontal: 10,
      fontSize: 12,
    },
    loadMoreButton: {
      padding: 10,
      backgroundColor: v.colors.secondary,
      borderRadius: 8,
      margin: 10,
      alignSelf: "center",
    },
  });
}
