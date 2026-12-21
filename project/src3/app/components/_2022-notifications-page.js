/*!
 * module 2022
 * deps: [1,440,448,481,58,459,55,2,729,655,651,730,810,410,648,650,852,718,825,732,1629,2023]
 */
export default function __module_2022__(g, r, i, a, m, e, d) {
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
    f = S(r(d[6])),
    s = r(d[7]),
    p = r(d[8]),
    y = r(d[9]),
    b = r(d[10]),
    h = t(r(d[11])),
    w = t(r(d[12])),
    k = r(d[13]),
    v = t(r(d[14])),
    E = S(r(d[15])),
    x = t(r(d[16])),
    T = t(r(d[17])),
    I = S(r(d[18])),
    P = r(d[19]),
    M = t(r(d[20]));
  function C(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (C = function (A) {
      return A ? z : q;
    })(j);
  }
  function S(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = C(q);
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
  var D = [
      {
        key: "all",
        label: "全部",
      },
      {
        key: "comic_follow",
        label: "漫畫追蹤通知",
      },
      {
        key: "site_notice",
        label: "站內通知",
      },
    ],
    O = s.StyleSheet.create({
      container: {
        flex: 1,
        paddingBottom: 50,
      },
      filterContainer: {
        flexDirection: "row",
        marginBottom: 10,
        backgroundColor: "white",
        padding: 10,
      },
      filterButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 5,
      },
      selectedButton: {
        borderBottomWidth: 2,
        borderBottomColor: p.colors.secondary,
      },
      filterText: {
        fontWeight: "bold",
      },
      notificationItem: {
        flexDirection: "row",
        padding: 15,
        marginBottom: 10,
        backgroundColor: "white",
      },
      date: {
        fontSize: 14,
      },
      title: {
        marginTop: 5,
        fontSize: 16,
        fontWeight: "bold",
      },
      details: {
        marginTop: 5,
        color: "#999",
      },
      markBtn: {
        flexDirection: "row",
        marginTop: 20,
        marginBottom: 10,
      },
      followBtn: {
        marginRight: 10,
      },
      flexRow: {
        flexDirection: "row",
        alignItems: "center",
      },
      readBtn: {
        color: "#999",
      },
      brightFont: {
        color: "black",
      },
      darkFont: {
        color: "white",
      },
      typeActive: {
        color: p.colors.secondary,
      },
      unreadBadge: {
        backgroundColor: "red",
        width: 25,
        height: 25,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 5,
      },
      unreadText: {
        color: "white",
        fontSize: 12,
        fontWeight: "bold",
      },
      loadMoreButton: {
        padding: 10,
        backgroundColor: p.colors.secondary,
        borderRadius: 8,
        margin: 10,
      },
      loadMoreText: {
        color: "#fff",
      },
    }),
    _ = k.connect(
      function (j) {
        return {
          Notifications: j.Notifications,
          Member: j.Member,
        };
      },
      {
        notifications: P.notifications,
      }
    )(function (j) {
      var q = j.Notifications,
        z = j.Member,
        A = j.notifications,
        B = f.useState("all"),
        F = c.default(B, 2),
        G = F[0],
        H = F[1],
        J = f.useState([]),
        K = c.default(J, 2),
        L = K[0],
        N = K[1],
        Q = f.useState({}),
        R = c.default(Q, 2),
        U = R[0],
        V = R[1],
        W = f.useState({}),
        X = c.default(W, 2),
        Y = X[0],
        Z = X[1],
        aa = (null == q ? void 0 : q.notifications) || {},
        ab = f.useState({}),
        ac = c.default(ab, 2),
        ad = ac[0],
        ae = ac[1],
        af = f.useState(false),
        ag = c.default(af, 2),
        ah = ag[0],
        ai = ag[1],
        aj = f.useState(1),
        ak = c.default(aj, 2),
        al = ak[0],
        am = ak[1],
        an = f.useState(true),
        ao = c.default(an, 2),
        ap = ao[0],
        aq = ao[1],
        ar = f.useState(false),
        as = c.default(ar, 2),
        at = as[0],
        au = as[1],
        av = f.useState(false),
        aw = c.default(av, 2),
        ax = aw[0],
        ay = aw[1],
        az = function (aG) {
          ae(function (aH) {
            return u.default({}, aH, l.default({}, aG, true));
          });
        };
      f.useEffect(
        function () {
          if (at) {
            ay(false);
            var aG = setTimeout(function () {
              ay(true);
            }, 3000);
            return function () {
              return clearTimeout(aG);
            };
          }
        },
        [at]
      ),
        f.useEffect(
          function () {
            if (null != z && z.isLogin) return aA(G).then(function () {}), function () {};
          },
          [G, null == z ? void 0 : z.isLogin]
        ),
        f.useEffect(
          function () {
            var aG = {};
            Array.isArray(L) &&
              L.forEach(function (aH) {
                aG[aH.id] = aH.read;
              }),
              Z(aG);
          },
          [L]
        );
      var aA = function (aG) {
          return n.default.async(
            function (aH) {
              for (;;)
                switch ((aH.prev = aH.next)) {
                  case 0:
                    v.default.fetchGet(
                      E.API_NOTIFICATIONS,
                      {
                        type: aG,
                      },
                      function (aI) {
                        aI && Array.isArray(aI.data) && N(aI.data);
                      }
                    );
                  case 1:
                  case "end":
                    return aH.stop();
                }
            },
            null,
            null,
            null,
            Promise
          );
        },
        aB = function (aG) {
          V(function (aH) {
            var aI = !aH[aG];
            return (
              aI &&
                (aD(aG),
                au(false),
                setTimeout(function () {
                  au(true);
                }, 0)),
              u.default({}, aH, l.default({}, aG, aI))
            );
          });
        },
        aC = function (aG) {
          Z(function (aH) {
            var aI = aH[aG] ? 0 : 1;
            return aE(aG, aI), u.default({}, aH, l.default({}, aG, aI));
          });
        },
        aD = function (aG) {
          Z(function (aH) {
            return u.default({}, aH, l.default({}, aG, true));
          });
        },
        aE = function (aG, aH) {
          return n.default.async(
            function (aI) {
              for (;;)
                switch ((aI.prev = aI.next)) {
                  case 0:
                    return (
                      (aI.prev = 0),
                      (aI.next = 3),
                      n.default.awrap(
                        v.default.fetchPost(
                          E.API_NOTIFICATIONS,
                          {
                            id: aG,
                            read: aH,
                          },
                          function () {
                            A(E.API_API_NOTIFICATIONS_UNREAD, {}, true);
                          }
                        )
                      )
                    );
                  case 3:
                    aI.next = 8;
                    break;
                  case 5:
                    (aI.prev = 5),
                      (aI.t0 = aI.catch(0)),
                      console.error("更新通知已讀狀態失敗:", aI.t0);
                  case 8:
                  case "end":
                    return aI.stop();
                }
            },
            null,
            null,
            [[0, 5]],
            Promise
          );
        },
        aF = function (aG) {
          var aH = aG.item,
            aI = U[aH.id],
            aJ = {
              comic_follow: b.lang("漫畫追蹤通知．"),
              site_notice: b.lang("站內通知．"),
            },
            aK =
              "comic_follow" === aH.type
                ? b.lang("[連載更新]你追蹤的漫畫有" + aH.content.length + "本更新")
                : aH.title || "";
          return f.default.createElement(
            s.TouchableOpacity,
            {
              onPress: function () {
                return aB(aH.id);
              },
              style: [
                O.notificationItem,
                y.isDarkMode() && {
                  backgroundColor: p.colors.backgroundDark,
                },
              ],
            },
            f.default.createElement(h.default, {
              source: r(d[21]),
              style: {
                width: 50,
                height: 50,
                borderRadius: 50,
                marginRight: 15,
              },
            }),
            f.default.createElement(
              s.View,
              {
                style: {
                  flex: 1,
                },
              },
              f.default.createElement(
                s.View,
                {
                  style: O.flexRow,
                },
                f.default.createElement(
                  s.Text,
                  {
                    style: [O.date, y.isDarkMode() && O.darkFont],
                  },
                  aJ[aH.type] + aH.date
                ),
                f.default.createElement(
                  s.Pressable,
                  {
                    onPress: function () {
                      return aC(aH.id);
                    },
                  },
                  f.default.createElement(w.default, {
                    name: Y[aH.id] ? "envelope-open" : "envelope",
                    size: 20,
                    color: p.colors.secondary,
                    style: {
                      marginLeft: 10,
                    },
                  })
                )
              ),
              f.default.createElement(
                s.Text,
                {
                  style: [O.title, y.isDarkMode() && O.darkFont],
                },
                aK
              ),
              (function () {
                if ("comic_follow" === aH.type)
                  return (
                    aI &&
                    f.default.createElement(
                      s.View,
                      null,
                      aH.content.map(function (aN) {
                        return f.default.createElement(
                          s.Pressable,
                          {
                            key: aN.comicId,
                            onPress: function () {
                              return (
                                (aO = aN.comicId),
                                void I.navigate("Detail", {
                                  id: aO,
                                })
                              );
                              var aO;
                            },
                          },
                          f.default.createElement(
                            s.Text,
                            {
                              style: O.details,
                            },
                            "．\x20",
                            aN.updateDate
                          ),
                          f.default.createElement(
                            s.Text,
                            {
                              style: {
                                marginTop: 5,
                                color: p.colors.secondary,
                              },
                            },
                            aN.comicTitle
                          )
                        );
                      })
                    )
                  );
                if ("site_notice" === aH.type) {
                  var aL = aH.content,
                    aM = {
                      img: function (aN) {
                        var aO,
                          aP,
                          aQ,
                          aR,
                          aS,
                          aT = aN.tnode,
                          aU =
                            null == (aO = aT.domNode)
                              ? void 0
                              : null == (aP = aO.attribs)
                              ? void 0
                              : aP.src,
                          aV = (aS =
                            null == (aQ = aT.domNode)
                              ? void 0
                              : null == (aR = aQ.attribs)
                              ? void 0
                              : aR.style)
                            ? aS.split(";").reduce(function (aW, aX) {
                                var aY = aX.split(":").map(function (be) {
                                    return be.trim();
                                  }),
                                  aZ = c.default(aY, 2),
                                  ba = aZ[0],
                                  bb = aZ[1];
                                if (!ba || !bb) return aW;
                                var bc = ba.replace(/-./g, function (be) {
                                    return be[1].toUpperCase();
                                  }),
                                  bd = bb.endsWith("px") ? parseInt(bb, 10) : bb;
                                return (aW[bc] = bd), aW;
                              }, {})
                            : {};
                        return !aU || ad[aU]
                          ? null
                          : f.default.createElement(h.default, {
                              source: {
                                uri: aU,
                              },
                              style: u.default({}, aV, {
                                maxWidth: T.default.window.width - 100,
                                aspectRatio: aV.width / aV.height,
                              }),
                              resizeMode: "contain",
                              onError: function () {
                                return az(aU);
                              },
                            });
                      },
                    };
                  return (
                    aI &&
                    f.default.createElement(x.default, {
                      contentWidth: T.default.window.width,
                      source: {
                        html: "<p>" + aL + "</p>",
                      },
                      tagsStyles: {
                        strong: {
                          color: "#999",
                        },
                        p: {
                          color: "#999",
                        },
                      },
                      renderers: aM,
                    })
                  );
                }
                return null;
              })(),
              f.default.createElement(
                s.View,
                {
                  style: O.markBtn,
                },
                f.default.createElement(
                  s.Pressable,
                  {
                    onPress: function () {
                      return aC(aH.id);
                    },
                  },
                  f.default.createElement(
                    s.Text,
                    {
                      style: [y.isDarkMode() && O.darkFont],
                    },
                    Y[aH.id] ? b.lang("標記未讀．") : b.lang("標記已讀．")
                  )
                ),
                f.default.createElement(
                  s.Text,
                  {
                    style: O.readBtn,
                  },
                  aI ? b.lang("縮小訊息") : b.lang("查看更多")
                )
              )
            )
          );
        };
      return z.isLogin
        ? f.default.createElement(
            s.View,
            {
              style: [
                O.container,
                y.isDarkMode() && {
                  backgroundColor: "black",
                },
              ],
            },
            f.default.createElement(
              s.View,
              {
                style: [
                  O.filterContainer,
                  y.isDarkMode() && {
                    backgroundColor: p.colors.backgroundDark,
                  },
                ],
              },
              D.map(function (aG) {
                var aH = aG.key,
                  aI = aG.label,
                  aJ =
                    "all" === aH
                      ? Object.values(aa).reduce(function (aK, aL) {
                          return aK + aL;
                        }, 0)
                      : aa[aH];
                return f.default.createElement(
                  s.TouchableOpacity,
                  {
                    style: [O.filterButton, G === aH && O.selectedButton],
                    key: aH,
                    onPress: function () {
                      return H(aH);
                    },
                  },
                  f.default.createElement(
                    s.Text,
                    {
                      style: [
                        {
                          lineHeight: 24,
                        },
                        G === aH
                          ? O.typeActive
                          : y.isDarkMode()
                          ? O.darkFont
                          : O.brightFont,
                      ],
                    },
                    aI
                  ),
                  aJ > 0 &&
                    f.default.createElement(
                      s.View,
                      {
                        style: O.unreadBadge,
                      },
                      f.default.createElement(
                        s.Text,
                        {
                          style: O.unreadText,
                        },
                        aJ > 99 ? "99+" : aJ
                      )
                    )
                );
              })
            ),
            f.default.createElement(s.FlatList, {
              data: L,
              keyExtractor: function (aG) {
                return aG.id;
              },
              renderItem: function (aG) {
                var aH = aG.item;
                return f.default.createElement(aF, {
                  item: aH,
                  toggleExpand: aB,
                  readStatus: Y,
                  expandedItems: U,
                });
              },
              scrollEnabled: false,
              ListFooterComponent: ap
                ? f.default.createElement(
                    s.View,
                    {
                      style: {
                        paddingVertical: 10,
                        alignItems: "center",
                      },
                    },
                    ah
                      ? f.default.createElement(s.ActivityIndicator, {
                          size: "small",
                          color: y.isDarkMode() ? p.colors.primary : p.colors.main,
                        })
                      : f.default.createElement(
                          s.TouchableOpacity,
                          {
                            onPress: function () {
                              var aG, aH;
                              return n.default.async(
                                function (aI) {
                                  for (;;)
                                    switch ((aI.prev = aI.next)) {
                                      case 0:
                                        if (!ah && ap) {
                                          aI.next = 2;
                                          break;
                                        }
                                        return aI.abrupt("return");
                                      case 2:
                                        return (
                                          ai(true),
                                          (aI.prev = 3),
                                          (aI.next = 6),
                                          n.default.awrap(
                                            v.default.fetchGet(E.API_NOTIFICATIONS, {
                                              type: G,
                                              page: al + 1,
                                            })
                                          )
                                        );
                                      case 6:
                                        (null == (aH = aI.sent)
                                          ? void 0
                                          : null == (aG = aH.data)
                                          ? void 0
                                          : aG.length) > 0
                                          ? (N(function (aJ) {
                                              return [].concat(
                                                o.default(aJ),
                                                o.default(aH.data)
                                              );
                                            }),
                                            am(function (aJ) {
                                              return aJ + 1;
                                            }))
                                          : aq(false),
                                          (aI.next = 13);
                                        break;
                                      case 10:
                                        (aI.prev = 10),
                                          (aI.t0 = aI.catch(3)),
                                          console.error("載入更多通知失敗:", aI.t0);
                                      case 13:
                                        return (aI.prev = 13), ai(false), aI.finish(13);
                                      case 16:
                                      case "end":
                                        return aI.stop();
                                    }
                                },
                                null,
                                null,
                                [[3, 10, 13, 16]],
                                Promise
                              );
                            },
                            style: O.loadMoreButton,
                          },
                          f.default.createElement(
                            s.Text,
                            {
                              style: O.loadMoreText,
                            },
                            b.lang("加載更多")
                          )
                        )
                  )
                : f.default.createElement(
                    s.Text,
                    {
                      style: {
                        textAlign: "center",
                        paddingVertical: 10,
                        color: "gray",
                      },
                    },
                    b.lang("沒有更多通知了")
                  ),
            }),
            f.default.createElement(
              s.Modal,
              {
                visible: at,
                transparent: true,
                animationType: "slide",
              },
              f.default.createElement(
                s.View,
                {
                  style: {
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "rgba(0,0,0,0.5)",
                  },
                },
                f.default.createElement(
                  s.View,
                  {
                    style: {
                      width: "80%",
                      borderRadius: 10,
                      padding: 20,
                    },
                  },
                  f.default.createElement(M.default, {
                    width: 0.8 * T.default.window.width - 40,
                    height: ((0.8 * T.default.window.width - 40) / 300) * 250,
                    group: "app_user_notice",
                  }),
                  f.default.createElement(
                    s.TouchableOpacity,
                    {
                      disabled: !ax,
                      onPress: function () {
                        ax && au(false);
                      },
                      style: {
                        marginTop: 20,
                        backgroundColor: ax ? p.colors.secondary : "#ccc",
                        padding: 10,
                        borderRadius: 5,
                        alignSelf: "center",
                      },
                    },
                    f.default.createElement(
                      s.Text,
                      {
                        style: {
                          color: "white",
                        },
                      },
                      ax ? b.lang("關閉廣告") : b.lang("請稍候...")
                    )
                  )
                )
              )
            )
          )
        : f.default.createElement(
            s.View,
            {
              style: [
                {
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                  height: 0.4 * T.default.window.height,
                  backgroundColor: "white",
                },
                "1" === g.darkMode
                  ? {
                      backgroundColor: p.colors.backgroundDark,
                    }
                  : {},
              ],
            },
            f.default.createElement(
              s.Text,
              {
                style: [
                  {
                    fontSize: 16,
                  },
                  "1" === g.darkMode
                    ? {
                        color: p.colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              b.lang("請先登入")
            )
          );
    });
  e.default = _;
}
