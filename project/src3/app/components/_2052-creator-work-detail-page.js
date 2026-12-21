/*!
 * module 2052
 * deps: []
 */
export default function __module_2052__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    l = t(r(d[2])),
    n = t(r(d[3])),
    u = P(r(d[4])),
    c = r(d[5]),
    f = t(r(d[6])),
    s = r(d[7]),
    h = r(d[8]),
    p = t(r(d[9])),
    w = P(r(d[10])),
    k = t(r(d[11])),
    b = r(d[12]),
    y = t(r(d[13])),
    v = t(r(d[14])),
    C = r(d[15]),
    E = r(d[16]);
  function x(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (x = function (A) {
      return A ? z : q;
    })(j);
  }
  function P(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = x(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var D in j)
      if ("default" !== D && Object.prototype.hasOwnProperty.call(j, D)) {
        var F = B ? Object.getOwnPropertyDescriptor(j, D) : null;
        F && (F.get || F.set) ? Object.defineProperty(A, D, F) : (A[D] = j[D]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  var S = b.connect(function (j) {
    return {
      Setting: j.Setting,
    };
  })(function (j) {
    var q,
      z = j.Setting,
      A = j.route,
      B = j.navigation,
      D = u.useState([]),
      F = n.default(D, 2),
      G = F[0],
      H = F[1],
      I = u.useState(true),
      J = n.default(I, 2),
      K = J[0],
      L = J[1],
      M = u.useState("all"),
      N = n.default(M, 2),
      O = N[0],
      Q = N[1],
      R = u.useState("all"),
      T = n.default(R, 2),
      U = T[0],
      V = T[1],
      W = null == G ? void 0 : G.filters,
      X = [],
      Y = [];
    null != W && W.language && (X = W.language), null != W && W.source && (Y = W.source);
    var Z = A.params.authorId || "";
    u.useEffect(
      function () {
        var ac;
        o.default.async(
          function (ad) {
            for (;;)
              switch ((ad.prev = ad.next)) {
                case 0:
                  return (ad.prev = 0), L(true), (ad.next = 4), o.default.awrap(aa());
                case 4:
                  (ac = ad.sent), H(ac), (ad.next = 11);
                  break;
                case 8:
                  (ad.prev = 8),
                    (ad.t0 = ad.catch(0)),
                    console.error("Failed to fetch data:", ad.t0);
                case 11:
                  return (ad.prev = 11), L(false), ad.finish(11);
                case 14:
                case "end":
                  return ad.stop();
              }
          },
          null,
          null,
          [[0, 8, 11, 14]],
          Promise
        );
      },
      [O, U]
    );
    var aa = function () {
        var ac = {
          page: 1,
          id: Z,
        };
        return (
          "all" !== O && (ac.lang = O),
          "all" !== U && (ac.source = U),
          new Promise(function (ad, ae) {
            p.default.fetchGet(w.API_CREATOR_WORK_DETAIL, ac, function (af) {
              200 === af.code ? ad(af.data.data) : ae("Failed to fetch works data");
            });
          })
        );
      },
      ab = {
        patreon: "#c53e2c",
        fanbox: "#59bde8",
        fantia: "#3f751c",
        boosty: "#b27d0a",
        dlsite: "#0f1883",
        gumroad: "#ff90e8",
        subscribestar: "#56b8ae",
      };
    return u.default.createElement(
      c.SafeAreaView,
      {
        style: _.AndroidSafeArea,
      },
      u.default.createElement(f.default, {
        handleBackButtonClick: function () {},
      }),
      K &&
        u.default.createElement(v.default, {
          customStyle: {
            top: 0,
            left: 0,
            width: k.default.window.width,
            height: k.default.window.height,
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 100,
          },
        }),
      u.default.createElement(c.FlatList, {
        key: 1,
        data:
          (null == G ? void 0 : null == (q = G.related_works) ? void 0 : q.length) > 0
            ? G.related_works
            : [],
        keyExtractor: function (ac) {
          return ac.id.toString();
        },
        ListHeaderComponent: function () {
          var ac;
          return u.default.createElement(
            u.default.Fragment,
            null,
            u.default.createElement(
              c.View,
              {
                style: {
                  overflow: "hidden",
                },
              },
              u.default.createElement(y.default, {
                source: {
                  uri: z.info.img_host + "" + (null == G ? void 0 : G.background_image),
                },
                style: _.authorBackgroundImage,
              }),
              u.default.createElement(c.View, {
                style: _.authorOverlay,
              }),
              u.default.createElement(
                c.View,
                {
                  style: _.authorCard,
                },
                u.default.createElement(y.default, {
                  source: {
                    uri: z.info.img_host + "" + (null == G ? void 0 : G.author_avatar),
                  },
                  style: _.authorAvatar,
                }),
                u.default.createElement(
                  c.View,
                  {
                    style: _.authorInfo,
                  },
                  u.default.createElement(
                    c.Text,
                    {
                      numberOfLines: 2,
                      style: _.authorName,
                    },
                    null == G ? void 0 : G.author_name
                  )
                )
              ),
              u.default.createElement(
                C.Form,
                {
                  style: _.pickerContainer,
                },
                u.default.createElement(
                  C.Form,
                  {
                    style: _.form,
                  },
                  u.default.createElement(
                    c.Text,
                    {
                      style: _.label,
                    },
                    h.lang("語系:")
                  ),
                  u.default.createElement(
                    C.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      selectedValue: O,
                      onValueChange: function (ad) {
                        ad && Q(ad);
                      },
                    },
                    u.default.createElement(C.Picker.Item, {
                      key: "all",
                      label: "All",
                      value: "all",
                    }),
                    X.map(function (ad) {
                      return u.default.createElement(C.Picker.Item, {
                        key: ad,
                        label: ad,
                        value: ad,
                      });
                    })
                  )
                ),
                u.default.createElement(
                  C.Form,
                  {
                    style: _.form,
                  },
                  u.default.createElement(
                    c.Text,
                    {
                      style: _.label,
                    },
                    h.lang("來源:")
                  ),
                  u.default.createElement(
                    C.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      selectedValue: U,
                      onValueChange: function (ad) {
                        return V(ad);
                      },
                    },
                    u.default.createElement(C.Picker.Item, {
                      key: "all",
                      label: "All",
                      value: "all",
                    }),
                    Y.map(function (ad) {
                      return u.default.createElement(C.Picker.Item, {
                        key: ad.service,
                        label: ad.name,
                        value: ad.service,
                      });
                    })
                  )
                )
              )
            ),
            u.default.createElement(
              c.View,
              {
                style: _.sponsorContainer,
              },
              (null == G ? void 0 : null == (ac = G.sponsor) ? void 0 : ac.length) > 0 &&
                (null == G
                  ? void 0
                  : G.sponsor.map(function (ad, ae) {
                      return u.default.createElement(
                        c.Pressable,
                        {
                          key: ae,
                          onPress: function () {
                            return c.Linking.openURL(ad.platform_url);
                          },
                          style: _.sponsorPressable,
                        },
                        u.default.createElement(
                          c.Text,
                          {
                            style: {
                              color: "white",
                            },
                          },
                          "支持作者 → " + ad.platform_name
                        )
                      );
                    }))
            )
          );
        },
        numColumns: 2,
        renderItem: function (ac) {
          var ad = ac.item,
            ae = ab[ad.platform_name] || "transparent";
          return u.default.createElement(
            c.Pressable,
            {
              onPress: function () {
                return (
                  (af = ad.id),
                  void B.navigate("CreatorView", {
                    workId: af,
                  })
                );
                var af;
              },
              key: ad.id,
              style: [
                _.workCard,
                E.isDarkMode() && {
                  backgroundColor: s.colors.backgroundDark,
                },
              ],
            },
            u.default.createElement(y.default, {
              source: {
                uri: z.info.img_host + "" + ad.work_image,
              },
              style: _.workImage,
            }),
            u.default.createElement(
              c.View,
              {
                style: [
                  _.workPlatformName,
                  {
                    backgroundColor: ae,
                  },
                ],
              },
              u.default.createElement(
                c.Text,
                {
                  style: _.workPlatformNameText,
                },
                ad.platform_name
              )
            ),
            u.default.createElement(
              c.Text,
              {
                numberOfLines: 1,
                style: [
                  _.workTitle,
                  E.isDarkMode() && {
                    color: s.colors.textPrimaryDark,
                  },
                ],
              },
              ad.work_title
            ),
            u.default.createElement(
              c.Text,
              {
                style: _.workDate,
              },
              ad.work_date
            )
          );
        },
        contentContainerStyle: [
          _.scrollViewContainer,
          E.isDarkMode() && {
            backgroundColor: s.colors.primaryDark,
          },
        ],
      })
    );
  });
  e.default = S;
  var _ = c.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: s.colors.main,
      paddingTop: "android" === c.Platform.OS ? c.StatusBar.currentHeight : 0,
    },
    headerTitle: {
      color: s.colors.secondary,
      fontSize: 20,
    },
    topSpacer: {
      height: 10,
      backgroundColor: "black",
    },
    scrollViewContainer: {
      backgroundColor: s.colors.primary,
      paddingBottom: 20,
    },
    filterContainer: {
      width: "100%",
      flexDirection: "row",
      backgroundColor: s.colors.primary,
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
      backgroundColor: s.colors.primary,
      borderColor: s.colors.primary,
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
    authorOverlay: l.default({}, c.StyleSheet.absoluteFillObject, {
      backgroundColor: "rgba(0, 0, 0, 0.6)",
    }),
    authorCard: {
      marginVertical: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    authorAvatar: {
      width: (k.default.window.width / 400) * 120 - 16,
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
      color: s.colors.secondary,
      fontSize: 24,
      fontWeight: "bold",
      marginVertical: 8,
      flex: 1,
    },
    authorDate: {
      color: s.colors.primary,
      marginVertical: 8,
    },
    authorBackgroundImage: {
      position: "absolute",
      width: k.default.window.width,
      aspectRatio: 2,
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
      color: s.colors.tertiary,
    },
    workDate: {
      textAlign: "right",
      padding: 8,
      fontSize: 14,
      color: s.colors.tertiary,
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
      color: "white",
    },
    sponsorContainer: {
      paddingHorizontal: 8,
      paddingVertical: 16,
    },
    sponsorPressable: {
      padding: 10,
      backgroundColor: s.colors.secondary,
      borderRadius: 6,
      marginBottom: 10,
    },
  });
}
