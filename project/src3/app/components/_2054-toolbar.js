/*!
 * module 2054
 * deps: []
 */
export default function __module_2054__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    s = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    l = t(r(d[6])),
    p = T(r(d[7])),
    h = r(d[8]),
    f = r(d[9]),
    w = T(r(d[10])),
    S = r(d[11]),
    v = t(r(d[12])),
    P = r(d[13]),
    y = t(r(d[14])),
    _ = t(r(d[15])),
    b = t(r(d[16])),
    M = r(d[17]),
    C = r(d[18]),
    O = r(d[19]),
    B = t(r(d[20])),
    x = r(d[21]);
  function k(q) {
    if ("function" != typeof WeakMap) return null;
    var z = new WeakMap(),
      E = new WeakMap();
    return (k = function (F) {
      return F ? E : z;
    })(q);
  }
  function T(q, z) {
    if (!z && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var E = k(z);
    if (E && E.has(q)) return E.get(q);
    var F = {},
      G = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var H in q)
      if ("default" !== H && Object.prototype.hasOwnProperty.call(q, H)) {
        var J = G ? Object.getOwnPropertyDescriptor(q, H) : null;
        J && (J.get || J.set) ? Object.defineProperty(F, H, J) : (F[H] = q[H]);
      }
    return (F.default = q), E && E.set(q, F), F;
  }
  function j() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (q) {
      return false;
    }
  }
  var V = r(d[22]),
    A = h.NativeModules.StatusBarManager,
    L = {
      skip: "",
    },
    I = (function (q) {
      u.default(G, q);
      var z,
        E,
        F =
          ((z = G),
          (E = j()),
          function () {
            var H,
              J = l.default(z);
            if (E) {
              var K = l.default(this).constructor;
              H = Reflect.construct(J, arguments, K);
            } else H = J.apply(this, arguments);
            return c.default(this, H);
          });
      function G(H) {
        var J;
        return (
          o.default(this, G),
          ((J = F.call(this, H)).onVolUp = function () {
            "horizontal" === J.state.readMode
              ? (J.web &&
                  J.web.injectJavaScript(
                    "window.horizontalGotoPage(" + (J.state.currentPage - 1) + ")"
                  ),
                J.state.currentPage > 0 &&
                  J.setState({
                    currentPage: J.state.currentPage - 1,
                  }))
              : J.web &&
                J.web.injectJavaScript(
                  "window.gotopage(" + (J.state.currentPage - 1) + ")"
                );
          }),
          (J.onVolDown = function () {
            var K,
              N = null == (K = J.props.Chapter) ? void 0 : K.chapter.images.length;
            "horizontal" === J.state.readMode
              ? (J.web &&
                  J.web.injectJavaScript(
                    "window.horizontalGotoPage(" + (J.state.currentPage + 1) + ")"
                  ),
                N > J.state.currentPage + 1 &&
                  J.setState({
                    currentPage: J.state.currentPage + 1,
                  }))
              : J.web &&
                J.web.injectJavaScript(
                  "window.gotopage(" + (J.state.currentPage + 1) + ")"
                );
          }),
          (J.injectedJavaScript = function () {
            return 'window.gotopage =function(page) {\n                    divid = "#page_" + page;\n                    settop = $(divid).offset().top;\n                    $("html,body").scrollTop(settop);\n                }\n                window.horizontalGotoPage = function(page){\n                    owl.trigger(\'to.owl.carousel\', page);\n                }';
          }),
          (J._onMessage = function (K) {
            switch (K.type) {
              case "toolBar":
                "show" === K.toolBar &&
                  false === J.state.toolBarShow &&
                  J._isMounted &&
                  J.setState({
                    toolBarShow: true,
                  }),
                  "hidden" === K.toolBar &&
                    true === J.state.toolBarShow &&
                    J._isMounted &&
                    J.setState({
                      toolBarShow: false,
                    });
                break;
              case "imageClick":
                J.toggleToolBar();
            }
            K.page > -1 &&
              J._isMounted &&
              J.setState({
                currentPage: K.page,
              });
          }),
          (J.initData = function () {
            var K = J.props.chapter,
              N = "id=" + J.props.route.params.id,
              Q = "https://" + g.api_host + "/chapter_view_template?" + N;
            J._isMounted &&
              J.setState({
                webUrl: Q,
              }),
              (L.id = J.props.route.params.id),
              K(w.API_COMBIC_CHAPTER, L, true),
              J._isMounted &&
                J.setState({
                  initialPage: 0,
                  currentPage: 0,
                });
          }),
          (J.setViewHistory = function () {
            var K, N, Q, U, W;
            return n.default.async(
              function (X) {
                for (;;)
                  switch ((X.prev = X.next)) {
                    case 0:
                      if (
                        ((K = J.props.Chapter),
                        (X.prev = 1),
                        !(K.chapter.series_id && K.chapter.series_id > 0))
                      ) {
                        X.next = 23;
                        break;
                      }
                      return (
                        (N = "series_history_" + K.chapter.series_id),
                        (Q = "series_latest_view_" + K.chapter.series_id),
                        (U = "last_viewed_chapter_" + K.chapter.series_id),
                        (X.next = 8),
                        n.default.awrap(h.AsyncStorage.getItem(N))
                      );
                    case 8:
                      return (
                        (W = X.sent),
                        (W = JSON.parse(W)),
                        (X.next = 12),
                        n.default.awrap(h.AsyncStorage.setItem(Q, String(K.chapter.id)))
                      );
                    case 12:
                      return (
                        (X.next = 14),
                        n.default.awrap(
                          h.AsyncStorage.setItem(U, String(J.props.route.params.episode))
                        )
                      );
                    case 14:
                      if (!W) {
                        X.next = 21;
                        break;
                      }
                      if (!(W[0].indexOf(K.chapter.id) < 0)) {
                        X.next = 19;
                        break;
                      }
                      return (
                        W[0].push(K.chapter.id),
                        (X.next = 19),
                        n.default.awrap(h.AsyncStorage.setItem(N, JSON.stringify(W)))
                      );
                    case 19:
                      X.next = 23;
                      break;
                    case 21:
                      return (
                        (X.next = 23),
                        n.default.awrap(
                          h.AsyncStorage.setItem(
                            N,
                            JSON.stringify({
                              0: [K.chapter.id],
                            })
                          )
                        )
                      );
                    case 23:
                      X.next = 27;
                      break;
                    case 25:
                      (X.prev = 25), (X.t0 = X.catch(1));
                    case 27:
                    case "end":
                      return X.stop();
                  }
              },
              null,
              null,
              [[1, 25]],
              Promise
            );
          }),
          (J._renderFooter = function () {
            var K,
              N,
              Q = J.props.Chapter;
            return p.default.createElement(y.default, {
              refresh: J.refresh,
              expressWayOn: J.expressWayOn,
              canHorizontal:
                -1 ===
                (null == (K = Q.chapter)
                  ? void 0
                  : null == (N = K.tags)
                  ? void 0
                  : N.indexOf("韩漫")),
              onReadModeChange: J.onReadModeChange,
              IsShow: J.state.toolBarShow,
              readMode: J.state.readMode,
              setChangeVerticalPage: J.setChangeVerticalPage,
              currentPage: J.state.currentPage,
              totalPage: Q.chapter.images.length,
              onPageChange: J.onPageChange,
              data: Q.chapter,
              navigation: J.props.navigation,
              paddingTop: J.state.statusBarHeight + 10,
            });
          }),
          (J.setChangeVerticalPage = function (K) {
            J._isMounted &&
              J.setState(
                {
                  changeVerticalPage: K,
                },
                function () {
                  setTimeout(function () {
                    return J.setState({
                      changeVerticalPage: false,
                    });
                  }, 500);
                }
              );
          }),
          (J.onPageChange = function (K) {
            "horizontal" === J.state.readMode
              ? J.web && J.web.injectJavaScript("window.horizontalGotoPage(" + K + ")")
              : J.web && J.web.injectJavaScript("window.gotopage(" + K + ")"),
              J._isMounted &&
                J.setState({
                  currentPage: K,
                });
          }),
          (J.onReadModeChange = function () {
            J._isMounted &&
              J.setState({
                readMode: "horizontal" === J.state.readMode ? "vertical" : "horizontal",
              });
          }),
          (J.toggleToolBar = function () {
            J._isMounted &&
              J.setState({
                toolBarShow: !J.state.toolBarShow,
              });
          }),
          (J.refresh = function (K) {
            J.setState({
              currentShunt: K,
            });
          }),
          (J.expressWayOn = function (K) {
            J.setState({
              express: K,
            });
          }),
          (J.state = {
            webUrl: "",
            toolBarShow: true,
            readMode: "vertical",
            initialPage: 0,
            currentPage: 0,
            changeVerticalPage: false,
            scroll: true,
            avgHeight: 0,
            reload: false,
            currentShunt: 1,
            express: "off",
            adLoaded: false,
            statusBarHeight: h.StatusBar.currentHeight,
            dataProvider: new M.DataProvider(function (K, N) {
              return K !== N;
            }),
            layoutProvider: new M.LayoutProvider(
              function () {
                return 0;
              },
              function (K, N) {
                (N.width = b.default.window.width), (N.height = 300);
              }
            ),
            showPopUpBanner: false,
          }),
          (J.FlatListRef = p.default.createRef()),
          (J.web = p.default.createRef({})),
          J
        );
      }
      return (
        s.default(G, [
          {
            key: "componentDidUpdate",
            value: function (H, J) {
              var K, N;
              if (
                (H.route.params.id !== this.props.route.params.id && this.initData(),
                !this.props.Chapter.isLoading &&
                  (null == (K = H.Chapter) ? void 0 : K.chapter) !==
                    (null == (N = this.props.Chapter) ? void 0 : N.chapter))
              ) {
                var Q = this.props.Chapter.chapter;
                Q && Q.length > 0 && false,
                  this.setViewHistory(),
                  this.setState({
                    express: "off",
                  });
              }
              J.readMode !== this.state.readMode &&
                this._isMounted &&
                this.setState({
                  initialPage: this.state.currentPage,
                });
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var H = this;
              this._isMounted = true;
              var J = this.props.navigation;
              (this._unsubscribe = J.addListener("focus", function () {
                H._isMounted &&
                  H.setState(
                    {
                      reload: true,
                    },
                    function () {
                      setTimeout(function () {
                        H.setState({
                          reload: false,
                        });
                      }, 100);
                    }
                  );
              })),
                h.AsyncStorage.getItem("shunt").then(function (K) {
                  H._isMounted &&
                    H.setState({
                      currentShunt: parseInt(null != K ? K : 1),
                    });
                }),
                this.initData(),
                "ios" === h.Platform.OS &&
                  A.getHeight(function (K) {
                    H.setState({
                      statusBarHeight: K.height,
                    });
                  }),
                "android" === h.Platform.OS &&
                  B.default.onKeyUpListener(function (K) {
                    24 === K.keyCode && H.onVolUp(), 25 === K.keyCode && H.onVolDown();
                  }),
                "android" === h.Platform.OS &&
                  g.toastTop.show(x.lang("可使用音量鍵+-翻頁"), {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: "none",
                  });
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe(),
                B.default.removeKeyDownListener(),
                B.default.removeKeyUpListener(),
                B.default.removeKeyMultipleListener();
            },
          },
          {
            key: "render",
            value: function () {
              var H = this;
              this.props.navigator;
              var J = this.state,
                K = J.readMode,
                N = J.initialPage,
                Q = J.currentShunt,
                U = J.express,
                W = this.props,
                X = W.Chapter,
                Y = W.Setting,
                Z = "ios" === h.Platform.OS ? "&device=" + h.Platform.OS : "",
                aa =
                  this.state.webUrl +
                  "&mode=" +
                  K +
                  "&page=" +
                  N +
                  "&app_img_shunt=" +
                  Q +
                  "&express=" +
                  U +
                  "&v=" +
                  g.ad_cache_version +
                  Z,
                ab = new Date(),
                ac = new Date(ab.toUTCString()),
                ad = Math.floor(ac.getTime() / 1000);
              return p.default.createElement(
                h.View,
                {
                  style: [
                    D.AndroidSafeArea,
                    {
                      paddingTop:
                        "android" === h.Platform.OS ? 0 : this.state.statusBarHeight,
                    },
                  ],
                },
                X.isLoading
                  ? p.default.createElement(v.default, null)
                  : p.default.createElement(
                      h.View,
                      {
                        style: P.chapterStyle.container,
                      },
                      p.default.createElement(h.StatusBar, {
                        backgroundColor: "rgba(35, 35, 35, 0.89)",
                        translucent: true,
                        barStyle: "light-content",
                        hidden: !this.state.toolBarShow,
                      }),
                      p.default.createElement(_.default, {
                        data: X.chapter,
                        IsShow: this.state.toolBarShow,
                        Setting: Y,
                        paddingTop:
                          "android" === h.Platform.OS ? h.StatusBar.currentHeight : null,
                      }),
                      p.default.createElement(C.WebView, {
                        bounces: false,
                        androidLayerType: "hardware",
                        style: {
                          opacity: 0.99,
                          minHeight: 500,
                          minWidth: 1,
                        },
                        ref: function (ae) {
                          return (H.web = ae);
                        },
                        source: {
                          uri: aa,
                          headers: {
                            Tokenparam: ad + "," + O.version,
                            Token: V(String(ad) + w.token),
                            "User-Agent": g.ua,
                          },
                        },
                        onMessage: function (ae) {
                          return H._onMessage(JSON.parse(ae.nativeEvent.data));
                        },
                        injectedJavaScript: this.injectedJavaScript(),
                        scalesPageToFit: true,
                        scrollEnabled: true,
                        onShouldStartLoadWithRequest: function (ae) {
                          var af =
                            "ios" !== h.Platform.OS || "click" === ae.navigationType;
                          if (ae.url.indexOf(w.BASE_API) < 0 && af) {
                            var ag = ae.url;
                            return (
                              h.Linking.openURL(ag), H.web && H.web.stopLoading(), false
                            );
                          }
                          return true;
                        },
                        allowsFullscreenVideo: false,
                        allowsInlineMediaPlayback: true,
                      }),
                      false === this.state.reload && this._renderFooter()
                    )
              );
            },
          },
        ]),
        G
      );
    })(p.Component),
    R = f.connect(
      function (q) {
        return {
          Chapter: q.Chapter,
          Setting: q.Setting,
        };
      },
      {
        chapter: S.chapter,
      }
    )(I);
  e.default = R;
  var D = h.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: "#323232",
    },
  });
}
