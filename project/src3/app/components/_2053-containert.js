/*!
 * module 2053
 * deps: []
 */
export default function __module_2053__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = _(r(d[3])),
    u = r(d[4]),
    f = r(d[5]),
    c = r(d[6]),
    s = t(r(d[7])),
    w = r(d[8]),
    p = _(r(d[9])),
    k = t(r(d[10])),
    h = r(d[11]),
    y = r(d[12]),
    b = t(r(d[13])),
    v = t(r(d[14])),
    E = t(r(d[15])),
    T = _(r(d[16]));
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (P = function (A) {
      return A ? z : q;
    })(j);
  }
  function _(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = P(q);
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
  var x = {
      patreon: "#c53e2c",
      fanbox: "#59bde8",
      fantia: "#3f751c",
      boosty: "#b27d0a",
      dlsite: "#0f1883",
      gumroad: "#ff90e8",
      subscribestar: "#56b8ae",
    },
    S = function (j) {
      var q = j.item,
        z = j.imgHost,
        A = x[q.platform_name] || "transparent";
      return o.default.createElement(
        u.Pressable,
        {
          onPress: function () {
            T.navigate("CreatorView", {
              workId: q.id,
            });
          },
          style: I.workCard,
        },
        o.default.createElement(k.default, {
          source: {
            uri: "" + z + q.work_image,
          },
          style: I.workImage,
        }),
        o.default.createElement(
          u.View,
          {
            style: [
              I.workPlatformName,
              {
                backgroundColor: A,
              },
            ],
          },
          o.default.createElement(
            u.Text,
            {
              style: I.workPlatformNameText,
            },
            q.platform_name
          )
        ),
        o.default.createElement(
          u.Text,
          {
            numberOfLines: 1,
            style: I.workTitle,
          },
          q.work_title
        )
      );
    },
    O = function (j) {
      var q,
        z = j.Setting,
        A = j.workInfo,
        B = o.useState(true),
        D = l.default(B, 2),
        F = D[0],
        G = D[1];
      return o.default.createElement(
        u.View,
        null,
        o.default.createElement(
          u.Pressable,
          {
            style: I.pressableContainer,
            onPress: function () {
              return G(!F);
            },
          },
          o.default.createElement(
            u.Text,
            {
              style: I.containerTitle,
            },
            y.lang("相關作品"),
            F && y.lang("→右滑看更多→")
          ),
          o.default.createElement(
            u.View,
            {
              style: {
                flexDirection: "row",
              },
            },
            F &&
              o.default.createElement(
                u.Text,
                {
                  style: I.containerTitle,
                },
                y.lang("收合")
              ),
            o.default.createElement(b.default, {
              name: F ? "angle-up" : "angle-down",
              size: 16,
              color: "white",
              style: {
                marginLeft: 4,
              },
            })
          )
        ),
        F &&
          ((null == A ? void 0 : null == (q = A.related_works) ? void 0 : q.length) > 0
            ? o.default.createElement(u.FlatList, {
                horizontal: true,
                data: A.related_works,
                renderItem: function (H) {
                  var J = H.item;
                  return o.default.createElement(S, {
                    item: J,
                    imgHost: z.info.img_host,
                  });
                },
                keyExtractor: function (H) {
                  return H.id;
                },
              })
            : o.default.createElement(
                u.Text,
                {
                  style: I.noDataText,
                },
                y.lang("無相關作品")
              ))
      );
    },
    C = h.connect(function (j) {
      return {
        Setting: j.Setting,
      };
    })(function (j) {
      var q,
        z = j.Setting,
        A = j.route,
        B = (null == (q = A.params) ? void 0 : q.workId) || "",
        D = o.useState(null),
        F = l.default(D, 2),
        G = F[0],
        H = F[1],
        J = o.useState(true),
        K = l.default(J, 2),
        L = K[0],
        M = K[1];
      o.useEffect(
        function () {
          var V;
          n.default.async(
            function (W) {
              for (;;)
                switch ((W.prev = W.next)) {
                  case 0:
                    return (W.prev = 0), M(true), (W.next = 4), n.default.awrap(N(B));
                  case 4:
                    (V = W.sent), H(V), (W.next = 10);
                    break;
                  case 8:
                    (W.prev = 8), (W.t0 = W.catch(0));
                  case 10:
                    return (W.prev = 10), M(false), W.finish(10);
                  case 13:
                  case "end":
                    return W.stop();
                }
            },
            null,
            null,
            [[0, 8, 10, 13]],
            Promise
          );
        },
        [B]
      );
      var N = function (V) {
          var W = {
            id: V,
          };
          return new Promise(function (X, Y) {
            v.default.fetchGet(p.API_CREATOR_WORK_INFO, W, function (Z) {
              200 === Z.code ? X(Z.data.data) : Y("Failed to fetch works data");
            });
          });
        },
        Q = "id=" + B,
        R = "https://" + g.api_host + "/creator_work_view?" + Q,
        U = Math.floor(new Date().getTime() / 1000);
      return o.default.createElement(
        u.SafeAreaView,
        {
          style: I.AndroidSafeArea,
        },
        o.default.createElement(E.default, {
          handleBackButtonClick: function () {},
          title: o.default.createElement(
            u.Text,
            {
              style: I.headerTitle,
            },
            null == G ? void 0 : G.work_title
          ),
        }),
        o.default.createElement(f.WebView, {
          bounces: false,
          androidLayerType: "hardware",
          style: I.webView,
          source: {
            uri: R,
            headers: {
              Tokenparam: U + "," + w.version,
              Token: s.default("" + U + p.token),
              "User-Agent": g.ua,
            },
          },
          scalesPageToFit: true,
          scrollEnabled: true,
          allowsFullscreenVideo: false,
          allowsInlineMediaPlayback: true,
        }),
        L
          ? o.default.createElement(k.default, {
              source: r(d[17]),
              style: I.loading,
            })
          : o.default.createElement(O, {
              Setting: z,
              route: A,
              workInfo: G,
            })
      );
    });
  e.default = C;
  var I = u.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: c.colors.main,
      paddingTop: "android" === u.Platform.OS ? u.StatusBar.currentHeight : 0,
    },
    webView: {
      opacity: 0.99,
      minHeight: 500,
      minWidth: 1,
    },
    pressableContainer: {
      flexDirection: "row",
      alignItems: "center",
      padding: 8,
      justifyContent: "space-between",
    },
    containerTitle: {
      fontSize: 14,
      color: "white",
    },
    workCard: {
      width: 100,
      margin: 8,
      backgroundColor: "white",
      overflow: "hidden",
    },
    workImage: {
      width: 100,
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 12,
      fontWeight: "bold",
    },
    workPlatformName: {
      position: "absolute",
      top: 4,
      right: 4,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
    },
    workPlatformNameText: {
      color: "white",
      fontSize: 12,
    },
    loading: {
      width: 100,
      height: 100,
      alignSelf: "center",
    },
    noDataText: {
      color: "white",
      textAlign: "center",
      margin: 8,
    },
  });
}
