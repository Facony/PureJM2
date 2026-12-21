/*!
 * module 2051
 * deps: []
 */
export default function __module_2051__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    c = D(r(d[5])),
    s = r(d[6]),
    f = t(r(d[7])),
    h = r(d[8]),
    k = r(d[9]),
    p = t(r(d[10])),
    y = r(d[11]),
    b = D(r(d[12])),
    w = t(r(d[13])),
    C = r(d[14]),
    v = t(r(d[15])),
    x = t(r(d[16])),
    E = r(d[17]),
    S = r(d[18]);
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (P = function (A) {
      return A ? z : q;
    })(j);
  }
  function D(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = P(q);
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
  var T = C.connect(function (j) {
    return {
      Setting: j.Setting,
    };
  })(function (j) {
    var q = j.Setting,
      z = j.navigation,
      A = c.useState(0),
      B = u.default(A, 2),
      F = B[0],
      G = B[1],
      H = c.useState(true),
      J = u.default(H, 2),
      K = J[0],
      L = J[1],
      M = c.useState(false),
      N = u.default(M, 2),
      O = N[0],
      Q = N[1],
      R = c.useState(false),
      U = u.default(R, 2),
      V = U[0],
      W = U[1],
      X = c.useState(1),
      Y = u.default(X, 2),
      Z = Y[0],
      aa = Y[1],
      ab = c.useState([]),
      ac = u.default(ab, 2),
      ad = ac[0],
      ae = ac[1],
      af = c.useState(""),
      ag = u.default(af, 2),
      ah = ag[0],
      ai = ag[1],
      aj = c.useState(false),
      ak = u.default(aj, 2),
      al = ak[0],
      am = ak[1],
      an = c.useState(1),
      ao = u.default(an, 2),
      ap = ao[0],
      aq = ao[1],
      ar = c.useState([]),
      as = u.default(ar, 2),
      at = as[0],
      au = as[1],
      av = c.useState("all"),
      aw = u.default(av, 2),
      ax = aw[0],
      ay = aw[1],
      az = c.useState("all"),
      aA = u.default(az, 2),
      aB = aA[0],
      aC = aA[1],
      aD = c.useState(""),
      aE = u.default(aD, 2),
      aF = aE[0],
      aG = aE[1],
      aH = c.useState(""),
      aI = u.default(aH, 2),
      aJ = aI[0],
      aK = aI[1],
      aL = null == at ? void 0 : at.filters,
      aM = [],
      aN = [];
    null != aL && aL.language && (aM = aL.language),
      null != aL && aL.source && (aN = aL.source);
    var aO = function (ba, bb) {
        Q(true);
        var bc = {
          page: null != ba ? ba : 1,
        };
        return (
          bb && (bc.search_query = bb),
          new Promise(function (bd, be) {
            p.default.fetchGet(b.API_CREATOR_AUTHOR, bc, function (bf) {
              200 === bf.code
                ? (bd(bf.data.data), Q(false))
                : (be("Failed to fetch authors data"), Q(false));
            });
          })
        );
      },
      aP = c.useCallback(
        function (ba, bb) {
          Q(true);
          var bc = {
            page: null != ba ? ba : 1,
          };
          return (
            aJ && (bc.search_value = aJ),
            bb && (bc.search_value = bb),
            "" === bb &&
              (bc = {
                page: null != ba ? ba : 1,
              }),
            "all" !== ax && (bc.lang = ax),
            "all" !== aB && (bc.source = aB),
            new Promise(function (bd, be) {
              p.default.fetchGet(b.API_CREATOR_WORK, bc, function (bf) {
                200 === bf.code
                  ? (bd(bf.data.data),
                    Q(false),
                    401 === bf.data.status &&
                      s.Alert.alert(k.lang("提示"), k.lang("沒有找到相關作品")))
                  : (be("Failed to fetch works data"), Q(false));
              });
            })
          );
        },
        [ax, aB]
      );
    c.useEffect(
      function () {
        var ba;
        n.default.async(
          function (bb) {
            for (;;)
              switch ((bb.prev = bb.next)) {
                case 0:
                  return (bb.prev = 0), (bb.next = 3), n.default.awrap(aP(ap));
                case 3:
                  (ba = bb.sent), au(ba), (bb.next = 10);
                  break;
                case 7:
                  (bb.prev = 7),
                    (bb.t0 = bb.catch(0)),
                    console.error("Failed to fetch initial data:", bb.t0);
                case 10:
                  return (bb.prev = 10), L(false), bb.finish(10);
                case 13:
                case "end":
                  return bb.stop();
              }
          },
          null,
          null,
          [[0, 7, 10, 13]],
          Promise
        );
      },
      [aB, aP]
    ),
      c.useEffect(function () {
        var ba;
        n.default.async(
          function (bb) {
            for (;;)
              switch ((bb.prev = bb.next)) {
                case 0:
                  return (bb.prev = 0), (bb.next = 3), n.default.awrap(aO(Z, ""));
                case 3:
                  (ba = bb.sent), ae(ba), (bb.next = 10);
                  break;
                case 7:
                  (bb.prev = 7),
                    (bb.t0 = bb.catch(0)),
                    console.error("Failed to fetch initial data:", bb.t0);
                case 10:
                  return (bb.prev = 10), L(false), bb.finish(10);
                case 13:
                case "end":
                  return bb.stop();
              }
          },
          null,
          null,
          [[0, 7, 10, 13]],
          Promise
        );
      }, []);
    var aQ = function () {
        var ba, bb;
        return n.default.async(
          function (bc) {
            for (;;)
              switch ((bc.prev = bc.next)) {
                case 0:
                  if (
                    (W(true), (bc.prev = 1), (ba = 0 === F ? Z + 1 : ap + 1), 0 !== F)
                  ) {
                    bc.next = 9;
                    break;
                  }
                  return (bc.next = 6), n.default.awrap(aO(ba, ah));
                case 6:
                  (bc.t0 = bc.sent), (bc.next = 12);
                  break;
                case 9:
                  return (bc.next = 11), n.default.awrap(aP(ba, aJ));
                case 11:
                  bc.t0 = bc.sent;
                case 12:
                  (bb = bc.t0) &&
                    (0 === F
                      ? (ae(function (bd) {
                          return l.default({}, bd, {
                            content: [].concat(
                              o.default(bd.content),
                              o.default(bb.content)
                            ),
                          });
                        }),
                        aa(ba))
                      : (au(function (bd) {
                          return l.default({}, bd, {
                            content: [].concat(
                              o.default(bd.content),
                              o.default(bb.content)
                            ),
                          });
                        }),
                        aq(ba))),
                    (bc.next = 19);
                  break;
                case 16:
                  (bc.prev = 16),
                    (bc.t1 = bc.catch(1)),
                    console.error("Failed to load more data:", bc.t1);
                case 19:
                  return (bc.prev = 19), W(false), bc.finish(19);
                case 22:
                case "end":
                  return bc.stop();
              }
          },
          null,
          null,
          [[1, 16, 19, 22]],
          Promise
        );
      },
      aR = function (ba) {
        return c.default.createElement(
          s.View,
          {
            style: I.footer,
          },
          ba
            ? c.default.createElement(s.Text, null, k.lang("已經到底啦"))
            : V
            ? c.default.createElement(v.default, {
                source: r(d[19]),
                style: {
                  width: 50,
                  height: 50,
                  alignSelf: "center",
                  marginTop: 20,
                },
              })
            : c.default.createElement(
                s.Pressable,
                {
                  onPress: aQ,
                  style: I.loadMoreButton,
                },
                c.default.createElement(
                  s.Text,
                  {
                    style: I.loadMoreText,
                  },
                  k.lang("加載更多")
                )
              )
        );
      },
      aS = [
        {
          label: k.lang("創作者"),
          index: 0,
        },
        {
          label: k.lang("作品"),
          index: 1,
        },
      ],
      aT = function (ba) {
        return l.default({}, I.switchButton, {
          backgroundColor: ba
            ? S.isDarkMode()
              ? h.colors.backgroundDark
              : "white"
            : S.isDarkMode()
            ? h.colors.primaryDark
            : h.colors.primary,
          borderBottomColor: ba
            ? h.colors.secondary
            : S.isDarkMode()
            ? h.colors.primaryDark
            : h.colors.primary,
        });
      },
      aU = function (ba) {
        return l.default({}, I.switchText, {
          color: ba ? h.colors.secondary : h.colors.tertiary,
        });
      },
      aV = {
        patreon: "#c53e2c",
        fanbox: "#59bde8",
        fantia: "#3f751c",
        boosty: "#b27d0a",
        dlsite: "#0f1883",
        gumroad: "#ff90e8",
        subscribestar: "#56b8ae",
      },
      aW = function (ba) {
        z.navigate("CreatorWork", {
          authorId: ba,
        });
      };
    if (K && O) return c.default.createElement(x.default, null);
    var aX,
      aY,
      aZ = false;
    return (
      1 === F &&
        (aZ =
          parseInt(null == at ? void 0 : at.total, 10) <=
          (null == at ? void 0 : null == (aX = at.content) ? void 0 : aX.length)),
      0 === F &&
        (aZ =
          parseInt(null == ad ? void 0 : ad.total, 10) <=
          (null == ad ? void 0 : null == (aY = ad.content) ? void 0 : aY.length)),
      c.default.createElement(
        s.SafeAreaView,
        {
          style: I.AndroidSafeArea,
        },
        c.default.createElement(f.default, {
          handleBackButtonClick: function () {},
          title: c.default.createElement(
            s.Text,
            {
              style: I.headerTitle,
            },
            k.lang("禁漫書庫")
          ),
        }),
        1 === F
          ? c.default.createElement(s.FlatList, {
              key: 1,
              data: (null == at ? void 0 : at.content) || [],
              keyExtractor: function (ba, bb) {
                return ba.id.toString() + bb;
              },
              ListFooterComponent:
                null != at && at.content
                  ? function () {
                      return aR(aZ);
                    }
                  : c.default.createElement(
                      s.Text,
                      {
                        style: {
                          textAlign: "center",
                        },
                      },
                      k.lang("目前沒有資料")
                    ),
              ListHeaderComponent: c.default.createElement(
                c.default.Fragment,
                null,
                c.default.createElement(y.SearchBar, {
                  value: aF,
                  onChangeText: function (ba) {
                    return aG(ba);
                  },
                  onSubmitEditing: function () {
                    aF.trim() &&
                      (aK(aF),
                      aP(1, aF).then(function (ba) {
                        au(ba);
                      }));
                  },
                  onClear: function () {
                    aq(1),
                      aG(""),
                      aK(""),
                      aP(1, "").then(function (ba) {
                        au(ba);
                      });
                  },
                  placeholder: k.lang("搜索作品關鍵字"),
                  containerStyle: [
                    I.searchBarContainer,
                    S.isDarkMode() && {
                      backgroundColor: h.colors.primaryDark,
                    },
                  ],
                  inputContainerStyle: [
                    I.searchInputContainer,
                    S.isDarkMode() && {
                      backgroundColor: h.colors.backgroundDark,
                    },
                  ],
                  inputStyle: {
                    fontSize: 14,
                  },
                }),
                c.default.createElement(
                  s.View,
                  {
                    style: I.switchButtonsRow,
                  },
                  aS.map(function (ba) {
                    var bb = ba.label,
                      bc = ba.index;
                    return c.default.createElement(
                      s.Pressable,
                      {
                        key: bc,
                        style: aT(F === bc),
                        onPress: function () {
                          return G(bc);
                        },
                      },
                      c.default.createElement(
                        s.Text,
                        {
                          style: aU(F === bc),
                        },
                        k.lang(bb)
                      )
                    );
                  })
                ),
                c.default.createElement(
                  E.Form,
                  {
                    style: I.pickerContainer,
                  },
                  c.default.createElement(
                    E.Form,
                    {
                      style: I.form,
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: [
                          I.label,
                          S.isDarkMode() && {
                            color: h.colors.textPrimaryDark,
                          },
                        ],
                      },
                      k.lang("語系:")
                    ),
                    c.default.createElement(
                      E.Picker,
                      {
                        note: true,
                        mode: "dropdown",
                        selectedValue: ax,
                        onValueChange: function (ba) {
                          ba && (ay(ba), aq(1)),
                            "" !== aF && "" === aJ && aG(""),
                            aF !== aJ && "" !== aJ && aG(aJ);
                        },
                      },
                      c.default.createElement(E.Picker.Item, {
                        key: "all",
                        label: "All",
                        value: "all",
                      }),
                      aM.map(function (ba) {
                        return c.default.createElement(E.Picker.Item, {
                          key: ba.code,
                          label: ba.name,
                          value: ba.code,
                        });
                      })
                    )
                  ),
                  c.default.createElement(
                    E.Form,
                    {
                      style: I.form,
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: [
                          I.label,
                          S.isDarkMode() && {
                            color: h.colors.textPrimaryDark,
                          },
                        ],
                      },
                      k.lang("來源:")
                    ),
                    c.default.createElement(
                      E.Picker,
                      {
                        note: true,
                        mode: "dropdown",
                        selectedValue: aB,
                        onValueChange: function (ba) {
                          aC(ba),
                            aq(1),
                            "" !== aF && "" === aJ && aG(""),
                            aF !== aJ && "" !== aJ && aG(aJ);
                        },
                      },
                      c.default.createElement(E.Picker.Item, {
                        key: "all",
                        label: "All",
                        value: "all",
                      }),
                      aN.map(function (ba) {
                        return c.default.createElement(E.Picker.Item, {
                          key: ba.service,
                          label: ba.name,
                          value: ba.service,
                        });
                      })
                    )
                  )
                )
              ),
              numColumns: 2,
              renderItem: function (ba) {
                var bb = ba.item,
                  bc = aV[bb.platform_name] || "transparent";
                return c.default.createElement(
                  s.Pressable,
                  {
                    onPress: function () {
                      return (
                        (bd = bb.id),
                        void z.navigate("CreatorView", {
                          workId: bd,
                        })
                      );
                      var bd;
                    },
                    key: bb.id,
                    style: [
                      I.workCard,
                      S.isDarkMode() && {
                        backgroundColor: h.colors.backgroundDark,
                      },
                    ],
                  },
                  c.default.createElement(v.default, {
                    source: {
                      uri: q.info.img_host + "" + bb.work_image,
                    },
                    style: I.workImage,
                  }),
                  c.default.createElement(
                    s.View,
                    {
                      style: [
                        I.workPlatformName,
                        {
                          backgroundColor: bc,
                        },
                      ],
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: I.workPlatformNameText,
                      },
                      bb.platform_name
                    )
                  ),
                  c.default.createElement(
                    s.Text,
                    {
                      numberOfLines: 1,
                      style: [
                        I.workTitle,
                        S.isDarkMode() && {
                          color: h.colors.textPrimaryDark,
                        },
                      ],
                    },
                    bb.work_title
                  ),
                  c.default.createElement(
                    s.Pressable,
                    {
                      onPress: function () {
                        return aW(bb.author_id);
                      },
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: I.workAuthorName,
                      },
                      bb.author_name
                    )
                  )
                );
              },
              contentContainerStyle: [
                I.scrollViewContainer,
                S.isDarkMode() && {
                  backgroundColor: h.colors.primaryDark,
                },
              ],
            })
          : c.default.createElement(s.FlatList, {
              key: 0,
              data: ad.content || [],
              keyExtractor: function (ba, bb) {
                return ba.id.toString() + bb;
              },
              ListFooterComponent: ad
                ? function () {
                    return aR(aZ);
                  }
                : c.default.createElement(
                    s.Text,
                    {
                      style: {
                        textAlign: "center",
                      },
                    },
                    k.lang("目前沒有資料")
                  ),
              ListHeaderComponent: c.default.createElement(
                c.default.Fragment,
                null,
                c.default.createElement(y.SearchBar, {
                  value: ah,
                  onChangeText: function (ba) {
                    return ai(ba);
                  },
                  onSubmitEditing: function () {
                    aO(1, ah).then(function (ba) {
                      ae(ba);
                    }),
                      am(true);
                  },
                  onClear: function () {
                    al &&
                      (aO(1).then(function (ba) {
                        ae(ba);
                      }),
                      am(false));
                  },
                  placeholder: k.lang("搜索創作者關鍵字"),
                  containerStyle: [
                    I.searchBarContainer,
                    S.isDarkMode() && {
                      backgroundColor: h.colors.primaryDark,
                    },
                  ],
                  inputContainerStyle: [
                    I.searchInputContainer,
                    S.isDarkMode() && {
                      backgroundColor: h.colors.backgroundDark,
                    },
                  ],
                  inputStyle: {
                    fontSize: 14,
                  },
                }),
                c.default.createElement(
                  s.View,
                  {
                    style: I.switchButtonsRow,
                  },
                  aS.map(function (ba) {
                    var bb = ba.label,
                      bc = ba.index;
                    return c.default.createElement(
                      s.Pressable,
                      {
                        key: bc,
                        style: aT(F === bc),
                        onPress: function () {
                          return G(bc);
                        },
                      },
                      c.default.createElement(
                        s.Text,
                        {
                          style: aU(F === bc),
                        },
                        k.lang(bb)
                      )
                    );
                  })
                )
              ),
              renderItem: function (ba) {
                var bb = ba.item;
                return c.default.createElement(
                  s.Pressable,
                  {
                    style: I.authorCard,
                    onPress: function () {
                      return aW(bb.id);
                    },
                  },
                  c.default.createElement(v.default, {
                    source: {
                      uri: q.info.img_host + "" + bb.background_image,
                    },
                    style: I.authorBackgroundImage,
                  }),
                  c.default.createElement(s.View, {
                    style: I.authorOverlay,
                  }),
                  c.default.createElement(v.default, {
                    source: {
                      uri: q.info.img_host + "" + bb.author_avatar,
                    },
                    style: I.authorAvatar,
                  }),
                  c.default.createElement(
                    s.View,
                    {
                      style: I.authorInfo,
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        numberOfLines: 2,
                        style: I.authorName,
                      },
                      bb.author_name
                    ),
                    c.default.createElement(
                      s.Text,
                      {
                        style: I.authorDate,
                      },
                      bb.update_date + k.lang("更新")
                    )
                  )
                );
              },
              contentContainerStyle: [
                I.scrollViewContainer,
                S.isDarkMode() && {
                  backgroundColor: h.colors.primaryDark,
                },
              ],
            }),
        O &&
          !V &&
          c.default.createElement(
            s.View,
            {
              style: {
                position: "absolute",
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                justifyContent: "center",
                alignItems: "center",
              },
            },
            c.default.createElement(v.default, {
              source: r(d[19]),
              style: {
                width: 100,
                height: 100,
                alignSelf: "center",
              },
            })
          )
      )
    );
  });
  e.default = T;
  var I = s.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: h.colors.main,
      paddingTop: "android" === s.Platform.OS ? s.StatusBar.currentHeight : 0,
    },
    headerTitle: {
      color: h.colors.secondary,
      fontSize: 20,
    },
    topSpacer: {
      height: 10,
      backgroundColor: "black",
    },
    scrollViewContainer: {
      backgroundColor: h.colors.primary,
      paddingBottom: 20,
    },
    filterContainer: {
      width: "100%",
      flexDirection: "row",
      backgroundColor: h.colors.primary,
      marginLeft: 10,
      marginTop: 10,
    },
    filterPressable: {
      flexDirection: "row",
      alignItems: "center",
    },
    filterText: {
      marginRight: 10,
    },
    radioCircle: {
      backgroundColor: "white",
      height: 20,
      width: 20,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 5,
    },
    radioInnerCircle: {
      backgroundColor: "black",
      height: 12,
      width: 12,
      borderRadius: 12,
    },
    searchBarContainer: {
      backgroundColor: h.colors.primary,
      borderColor: h.colors.primary,
      borderTopWidth: 0,
      borderBottomWidth: 0,
      height: 60,
      justifyContent: "center",
    },
    searchInputContainer: {
      backgroundColor: "white",
      borderRadius: 50,
      height: 40,
    },
    switchButtonsRow: {
      width: "100%",
      flexDirection: "row",
      marginBottom: 4,
    },
    switchButton: {
      flex: 1,
      paddingVertical: 12,
      borderBottomWidth: 3,
    },
    switchText: {
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center",
    },
    creatorContainer: {
      width: "100%",
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    authorOverlay: l.default({}, s.StyleSheet.absoluteFillObject, {
      backgroundColor: "rgba(0, 0, 0, 0.6)",
    }),
    authorCard: {
      marginVertical: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    authorAvatar: {
      width: (w.default.window.width / 400) * 120 - 16,
      aspectRatio: 1,
      marginVertical: 8,
      marginHorizontal: 16,
      borderRadius: 8,
    },
    authorInfo: {
      padding: 16,
      flex: 1,
    },
    authorName: {
      color: h.colors.secondary,
      fontSize: 22,
      fontWeight: "bold",
      marginVertical: 8,
    },
    authorDate: {
      color: h.colors.primary,
      marginVertical: 8,
    },
    authorBackgroundImage: {
      position: "absolute",
      width: w.default.window.width,
      aspectRatio: 3.3333333333333335,
    },
    workCard: {
      flex: 1,
      margin: 8,
      backgroundColor: "white",
      overflow: "hidden",
    },
    workImage: {
      width: "100%",
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 16,
      fontWeight: "bold",
    },
    workAuthorName: {
      padding: 8,
      fontSize: 14,
      color: h.colors.secondary,
      textDecorationLine: "underline",
    },
    workPlatformName: {
      top: 8,
      right: 8,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
      position: "absolute",
    },
    workPlatformNameText: {
      color: "white",
    },
    pickerContainer: {
      flexDirection: "row",
    },
    form: {
      flex: 1,
      flexDirection: "row",
      marginHorizontal: 10,
      alignItems: "center",
    },
    label: {
      marginBottom: 5,
      fontWeight: "bold",
    },
    footer: {
      width: "100%",
      alignItems: "center",
    },
    loadMoreButton: {
      padding: 10,
      backgroundColor: h.colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "white",
    },
  });
}
