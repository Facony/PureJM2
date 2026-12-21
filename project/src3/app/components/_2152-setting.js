/*!
 * module 2152
 * deps: [1,440,155,156,157,159,162,55,1630,2,825,410,536]
 */
export default function __module_2152__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    u = t(r(d[3])),
    c = t(r(d[4])),
    l = t(r(d[5])),
    f = t(r(d[6])),
    s = k(r(d[7])),
    p = r(d[8]),
    h = r(d[9]),
    v = k(r(d[10])),
    w = r(d[11]),
    y = t(r(d[12]));
  function b(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (b = function (z) {
      return z ? x : q;
    })(j);
  }
  function k(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = b(q);
    if (x && x.has(j)) return x.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var C = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        C && (C.get || C.set) ? Object.defineProperty(z, B, C) : (z[B] = j[B]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function S() {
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
  var P = (function (j) {
      c.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = S()),
          function () {
            var B,
              C = f.default(q);
            if (x) {
              var D = f.default(this).constructor;
              B = Reflect.construct(C, arguments, D);
            } else B = C.apply(this, arguments);
            return l.default(this, B);
          });
      function A() {
        var B;
        o.default(this, A);
        for (var C = arguments.length, D = new Array(C), E = 0; E < C; E++)
          D[E] = arguments[E];
        return (
          ((B = z.call.apply(z, [this].concat(D))).state = {
            loaded: false,
          }),
          (B.web = s.default.createRef({})),
          (B.backAction = function () {
            return B.web.injectJavaScript("checkCloseAd();"), true;
          }),
          (B.viewedFinished = function () {
            var F, G, H;
            return n.default.async(
              function (I) {
                for (;;)
                  switch ((I.prev = I.next)) {
                    case 0:
                      return (
                        (F = new Date()),
                        (G = new Date(F.toUTCString())),
                        (H = Math.floor(G.getTime() / 1000)),
                        (I.next = 5),
                        n.default.awrap(
                          h.AsyncStorage.setItem(
                            B.props.route.params.ad_idzone,
                            String(H)
                          ).then(function () {
                            v.goBack();
                          })
                        )
                      );
                    case 5:
                    case "end":
                      return I.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (B.addEvent = function (F) {
            return n.default.async(
              function (G) {
                for (;;)
                  switch ((G.prev = G.next)) {
                    case 0:
                      return (
                        (G.next = 2),
                        n.default.awrap(
                          y.default().logEvent("GameAdClick", {
                            url: F,
                          })
                        )
                      );
                    case 2:
                    case "end":
                      return G.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (B.onShouldStartLoadWithRequest = function (F) {
            var G = F.url;
            return (
              !("ios" !== h.Platform.OS || "click" === F.navigationType) ||
              (h.Linking.openURL(G), B.addEvent(G), B.web && B.web.stopLoading(), false)
            );
          }),
          (B.onWebViewMessage = function (F) {
            var G = JSON.parse(F.nativeEvent.data);
            switch (G.type) {
              case "link":
                G.href && B.addEvent(G.href);
                break;
              case "close":
                G.viewed && 1 == G.viewed ? B.viewedFinished() : v.goBack();
            }
          }),
          B
        );
      }
      return (
        u.default(A, [
          {
            key: "componentDidMount",
            value: function () {
              h.BackHandler.addEventListener("hardwareBackPress", this.backAction);
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              h.BackHandler.removeEventListener("hardwareBackPress", this.backAction);
            },
          },
          {
            key: "render",
            value: function () {
              var B = this,
                C = h.Dimensions.get("window"),
                D = C.height,
                E = C.width,
                F = this.props.Setting;
              return s.default.createElement(
                h.View,
                {
                  style: {
                    flex: 1,
                    paddingTop: h.StatusBar.currentHeight,
                  },
                },
                s.default.createElement(p.WebView, {
                  ref: function (G) {
                    return (B.web = G);
                  },
                  style: {
                    width: E,
                    height: D,
                  },
                  scalesPageToFit: false,
                  onMessage: this.onWebViewMessage,
                  onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
                  javaScriptEnabled: true,
                  injectedJavaScript: "\x0a\x0a",
                  source: {
                    uri: F.info.base_url + "/game-ad-iframe.php",
                  },
                })
              );
            },
          },
        ]),
        A
      );
    })(s.Component),
    O = w.connect(function (j) {
      return {
        Setting: j.Setting,
      };
    }, {})(P);
  e.default = O;
}
