/*!
 * module 1418
 * deps: [1,440,155,156,157,159,162,55,718,719,2,1419,729,506,825,536,730,650,648,655]
 */
export default function __module_1418__(g, r, i, a, m, e, d) {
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
    f = O(r(d[7])),
    p = t(r(d[8])),
    y = O(r(d[9])),
    v = r(d[10]),
    h = r(d[11]),
    _ = r(d[12]),
    b = O(r(d[13])),
    D = O(r(d[14])),
    S = t(r(d[15])),
    w = t(r(d[16])),
    k = O(r(d[17])),
    P = t(r(d[18])),
    E = r(d[19]);
  function I(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (I = function (B) {
      return B ? z : q;
    })(j);
  }
  function O(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = I(q);
    if (z && z.has(j)) return z.get(j);
    var B = {},
      C = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var F in j)
      if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
        var G = C ? Object.getOwnPropertyDescriptor(j, F) : null;
        G && (G.get || G.set) ? Object.defineProperty(B, F, G) : (B[F] = j[F]);
      }
    return (B.default = j), z && z.set(j, B), B;
  }
  function A() {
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
  var x = (function (j) {
    u.default(C, j);
    var q,
      z,
      B =
        ((q = C),
        (z = A()),
        function () {
          var F,
            G = s.default(q);
          if (z) {
            var H = s.default(this).constructor;
            F = Reflect.construct(G, arguments, H);
          } else F = G.apply(this, arguments);
          return c.default(this, F);
        });
    function C(F) {
      var G;
      return (
        o.default(this, C),
        ((G = B.call(this, F)).getAdData = function (H) {
          v.AsyncStorage.getItem(H.group).then(function (J) {
            var K = J ? JSON.parse(J) : [];
            if (K.ad_version && K.ad_version === g.ad_cache_version)
              K.ad_data.sort(function () {
                return Math.random() - 0.5;
              }),
                G.setState({
                  bannerData: K.ad_data,
                });
            else {
              var L = H.type,
                M = H.group;
              P.default.fetchSkipEc(
                k.API_ADVERTISE,
                {
                  type: L,
                  group: M,
                  v: g.ad_cache_version,
                  lang: E.getLanguage(),
                  ipcountry: E.getIpCountry(),
                },
                function (N) {
                  if (N.data && N.data.adv.length > 0) {
                    G.setState({
                      bannerData: N.data.adv,
                    });
                    var Q = {
                      ad_version: g.ad_cache_version,
                      ad_data: N.data.adv,
                      group: M,
                    };
                    G.setAdData(Q);
                  } else {
                    var R = {
                      ad_version: g.ad_cache_version,
                      ad_data: [],
                      group: M,
                    };
                    G.setAdData(R);
                  }
                }
              );
            }
          });
        }),
        (G.setAdData = function (H) {
          "" !== H && v.AsyncStorage.setItem(H.group, JSON.stringify(H));
        }),
        (G.onPressLink = function (H) {
          var J,
            K = b.parseUrl(H, {
              ignoreQueryPrefix: true,
            });
          null != (J = K.query) && J.search_query
            ? (D.navigate("Search", {
                searchText: K.query.search_query,
              }),
              G.addEvent("search", K.query.search_query))
            : (v.Linking.openURL(H), G.addEvent("link", H));
        }),
        (G._renderBannerItem = function (H) {
          var J = H.item,
            K = (H.index, G.props),
            L = K.imageStyle,
            M = K.imageMode;
          return f.default.createElement(
            v.View,
            null,
            1 === parseInt(J.adv_type, 10) &&
              f.default.createElement(
                v.View,
                {
                  style: {
                    backgroundColor: _.colors.secondary,
                    padding: 10,
                    position: "absolute",
                    zIndex: 1,
                    opacity: 0.6,
                    borderRadius: 50,
                  },
                },
                f.default.createElement(
                  v.Text,
                  {
                    style: {
                      color: "white",
                      fontSize: 20,
                    },
                  },
                  "AD"
                )
              ),
            f.default.createElement(
              v.TouchableWithoutFeedback,
              {
                onPress: function () {
                  return J.link && G.onPressLink(J.link);
                },
              },
              f.default.createElement(w.default, {
                source: {
                  uri: J.image,
                },
                resizeMode: "" + (null != M ? M : "cover"),
                style: [h.bannerStyle.bannerImage, null != L ? L : {}],
              })
            )
          );
        }),
        (G.addEvent = function (H, J) {
          return n.default.async(
            function (K) {
              for (;;)
                switch ((K.prev = K.next)) {
                  case 0:
                    return (
                      (K.next = 2),
                      n.default.awrap(
                        S.default().logEvent("BannerClick", {
                          type: H,
                          link: J,
                        })
                      )
                    );
                  case 2:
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
        (G.state = {
          bannerData: [],
          activeTab: 0,
        }),
        G
      );
    }
    return (
      l.default(C, [
        {
          key: "componentDidMount",
          value: function () {
            var F = this.props.data;
            F && this.getAdData(F);
          },
        },
        {
          key: "render",
          value: function () {
            var F = this,
              G = this.props,
              H = G.containerStyle,
              J = G.autoplay;
            return f.default.createElement(
              v.View,
              {
                style: [null != H ? H : {}],
              },
              f.default.createElement(y.default, {
                autoplay: null == J || J,
                autoplayInterval: 5000,
                autoplayDelay: 0,
                layout: "default",
                ref: function (K) {
                  F._carousel = K;
                },
                data: this.state.bannerData,
                renderItem: this._renderBannerItem,
                sliderWidth: p.default.window.width,
                itemWidth: p.default.window.width,
                onSnapToItem: function (K) {
                  return F.setState({
                    activeTab: K,
                  });
                },
              }),
              this.pagination
            );
          },
        },
        {
          key: "pagination",
          get: function () {
            var F = this.state,
              G = F.bannerData,
              H = F.activeTab,
              J = this.props,
              K = J.dotContainerStyle,
              L = J.dotStyle,
              M = J.inactiveDotStyle,
              N = J.inactiveDotOpacity,
              Q = J.inactiveDotScale,
              R = J.inactiveDotColor;
            return f.default.createElement(y.Pagination, {
              dotsLength: G.length,
              activeDotIndex: H,
              containerStyle: [h.bannerStyle.bannerPagination, null != K ? K : {}],
              dotStyle: [h.bannerStyle.bannerPaginationDots, null != L ? L : {}],
              inactiveDotStyle:
                null != M
                  ? M
                  : {
                      backgroundColor: "white",
                    },
              dotColor: "" + _.colors.secondary,
              inactiveDotColor: "" + (null != R ? R : "white"),
              inactiveDotOpacity: null != N ? N : 0.4,
              inactiveDotScale: null != Q ? Q : 0.6,
              animatedDuration: 10,
              animatedTension: 10,
            });
          },
        },
      ]),
      C
    );
  })(f.Component);
  e.default = x;
}
