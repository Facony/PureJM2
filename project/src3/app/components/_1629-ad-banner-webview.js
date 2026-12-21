/*!
 * module 1629
 * deps: [1,440,155,156,157,159,162,55,1630,2,730,650,810,536,410,649,655,679,807]
 */
export default function __module_1629__(g, r, i, a, m, e, d) {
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
    c = t(r(d[6])),
    f = M(r(d[7])),
    p = r(d[8]),
    h = r(d[9]),
    v = t(r(d[10])),
    w = M(r(d[11])),
    y = t(r(d[12])),
    b = t(r(d[13])),
    k = r(d[14]),
    C = r(d[15]),
    S = r(d[16]);
  function E(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (E = function (z) {
      return z ? x : q;
    })(j);
  }
  function M(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = E(q);
    if (x && x.has(j)) return x.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var D = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        D && (D.get || D.set) ? Object.defineProperty(z, B, D) : (z[B] = j[B]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function _() {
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
  var P = r(d[17]),
    R = (function (j) {
      u.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = _()),
          function () {
            var B,
              D = c.default(q);
            if (x) {
              var F = c.default(this).constructor;
              B = Reflect.construct(D, arguments, F);
            } else B = D.apply(this, arguments);
            return s.default(this, B);
          });
      function A(B) {
        var D;
        return (
          o.default(this, A),
          ((D = z.call(this, B)).onShouldStartLoadWithRequest = function (F) {
            var G,
              H = D.props.isCanClose,
              I = F.url,
              J = "ios" !== h.Platform.OS || "click" === F.navigationType;
            return (
              !(!I.includes(w.BASE_API) && J) ||
              (h.Linking.openURL(I),
              H && D.onClose(),
              D.addEvent(),
              null == (G = D.webViewRef) || G.stopLoading(),
              false)
            );
          }),
          (D.addEvent = function () {
            return n.default.async(
              function (F) {
                for (;;)
                  switch ((F.prev = F.next)) {
                    case 0:
                      return (
                        (F.next = 2),
                        n.default.awrap(
                          b.default().logEvent("BannerClick", {
                            name: D.props.group,
                          })
                        )
                      );
                    case 2:
                    case "end":
                      return F.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (D.onClose = function () {
            D.setState({
              show: false,
            }),
              D.props.closeCallBack && D.props.closeCallBack();
          }),
          (D.onWebViewMessage = function (F) {
            var G,
              H = F.nativeEvent.data;
            try {
              G = JSON.parse(H);
            } catch (N) {
              return false;
            }
            var I = G,
              J = I.type,
              K = I.url;
            switch (J) {
              case "openLink":
                D.addEvent(), h.Linking.openURL(K);
            }
          }),
          (D.state = {
            show: true,
            showClose: false,
            onLoadEnd: false,
          }),
          (D.webViewRef = f.default.createRef()),
          D
        );
      }
      return (
        l.default(A, [
          {
            key: "componentDidMount",
            value: function () {
              var B = this;
              this._isMounted = true;
              var D = this.props.isCanClose;
              setTimeout(function () {
                D &&
                  B._isMounted &&
                  B.setState({
                    showClose: true,
                  });
              }, 3000);
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._isMounted = false;
            },
          },
          {
            key: "render",
            value: function () {
              var B,
                D = this,
                F = this.props,
                G = F.group,
                H = F.width,
                I = F.height,
                J = F.isCanClose,
                K = F.Member,
                N = this.state,
                O = N.show,
                Q = N.onLoadEnd,
                T = "ios" === h.Platform.OS ? "&device=" + h.Platform.OS : "",
                U =
                  "https://" +
                  g.api_host +
                  "/ad_template?group=" +
                  G +
                  "&v=" +
                  g.ad_cache_version +
                  T +
                  "&lang=" +
                  S.getLanguage() +
                  "&ipcountry=" +
                  S.getIpCountry(),
                V = new Date(),
                W = new Date(V.toUTCString()),
                X = Math.floor(W.getTime() / 1000);
              return !![]
                ? null
                : f.default.createElement(
                    f.default.Fragment,
                    null,
                    O &&
                      f.default.createElement(
                        h.View,
                        {
                          style: [
                            {
                              width: H,
                              height: I,
                              backgroundColor: "transparent",
                            },
                          ],
                        },
                        H &&
                          !Q &&
                          f.default.createElement(v.default, {
                            source: r(d[18]),
                            style: {
                              width: I,
                              height: I,
                              left: H / 2 - I / 2,
                              position: "absolute",
                            },
                          }),
                        f.default.createElement(p.WebView, {
                          source: {
                            uri: void 0 !== g.api_host ? U : "",
                            headers: {
                              Cookie:
                                "AVS=" +
                                (null == K
                                  ? void 0
                                  : null == (B = K.memberInfo)
                                  ? void 0
                                  : B.s),
                              Tokenparam: X + "," + C.version,
                              Token: P(String(X) + w.token),
                              "User-Agent": g.ua,
                            },
                          },
                          style: [
                            {
                              width: H,
                              height: I,
                              resizeMode: "contain",
                              flex: 1,
                              overflow: "hidden",
                              backgroundColor: "transparent",
                              opacity: 0.99,
                            },
                          ],
                          scalesPageToFit: true,
                          scrollEnable: false,
                          ref: function (Y) {
                            return (D.webViewRef = Y);
                          },
                          javaScriptEnabled: true,
                          domStorageEnabled: true,
                          showsHorizontalScrollIndicator: false,
                          onMessage: this.onWebViewMessage,
                          onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
                          androidHardwareAccelerationDisabled: !H,
                          allowsFullscreenVideo: false,
                          allowsInlineMediaPlayback: true,
                          onLoadEnd: function () {
                            D.setState({
                              onLoadEnd: true,
                            });
                          },
                        }),
                        J &&
                          f.default.createElement(
                            h.View,
                            {
                              style: {
                                position: "absolute",
                                right: 0,
                                zIndex: 9999,
                              },
                            },
                            f.default.createElement(
                              h.TouchableWithoutFeedback,
                              {
                                onPress: this.onClose,
                              },
                              f.default.createElement(y.default, {
                                name: "times",
                                color: "red",
                                style: {
                                  opacity: this.state.showClose ? 1 : 0,
                                  backgroundColor: "black",
                                  borderRadius: 15,
                                  padding: 8,
                                  paddingBottom: 5,
                                  paddingTop: 5,
                                },
                                size: 15,
                                solid: true,
                              })
                            )
                          )
                      )
                  );
            },
          },
        ]),
        A
      );
    })(f.Component),
    L = k.connect(function (j) {
      return {
        Member: j.Member,
        Setting: j.Setting,
      };
    }, {})(R);
  e.default = L;
}
