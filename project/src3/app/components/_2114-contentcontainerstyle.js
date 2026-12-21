/*!
 * module 2114
 * deps: []
 */
export default function __module_2114__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    u = t(r(d[5])),
    s = (function (j, q) {
      if (!q && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var z = x(q);
      if (z && z.has(j)) return z.get(j);
      var A = {},
        C = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var F in j)
        if ("default" !== F && Object.prototype.hasOwnProperty.call(j, F)) {
          var G = C ? Object.getOwnPropertyDescriptor(j, F) : null;
          G && (G.get || G.set) ? Object.defineProperty(A, F, G) : (A[F] = j[F]);
        }
      (A.default = j), z && z.set(j, A);
      return A;
    })(r(d[6])),
    f = r(d[7]),
    p = r(d[8]),
    h = t(r(d[9])),
    y = r(d[10]),
    w = r(d[11]),
    v = r(d[12]),
    P = t(r(d[13])),
    k = r(d[14]),
    E = t(r(d[15])),
    B = t(r(d[16])),
    b = r(d[17]);
  function x(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (x = function (A) {
      return A ? z : q;
    })(j);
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
  var S = P.default.CachesDirectoryPath + "/update.zip",
    T = (function (j) {
      l.default(C, j);
      var q,
        z,
        A =
          ((q = C),
          (z = _()),
          function () {
            var F,
              G = u.default(q);
            if (z) {
              var H = u.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return c.default(this, F);
          });
      function C() {
        var F;
        n.default(this, C);
        for (var G = arguments.length, H = new Array(G), I = 0; I < G; I++)
          H[I] = arguments[I];
        return (
          ((F = A.call.apply(A, [this].concat(H))).state = {
            downloadProgress: 0,
            downloading: false,
            updatingProgress: 0,
            updating: false,
          }),
          (F.downloadHotUpdate = function () {
            var J = F.props.Setting;
            F.setState({
              updating: true,
            }),
              P.default
                .downloadFile({
                  fromUrl: J.info.bundle_url,
                  toFile: S,
                  progress: function (K) {
                    var L = (K.bytesWritten / K.contentLength).toFixed(2);
                    F.setState({
                      updatingProgress: L,
                    });
                  },
                  progressDivider: 1,
                })
                .promise.then(function (K) {
                  200 == K.statusCode
                    ? k
                        .unzip(S, P.default.DocumentDirectoryPath)
                        .then(function (L) {
                          P.default.unlink(S), E.default.Restart();
                        })
                        .catch(function (L) {
                          alert(L), console.error(L);
                        })
                    : alert(K.statusCode);
                });
          }),
          (F.downloadApk = function () {
            try {
              F.setState({
                downloading: true,
              });
              var J = P.default.CachesDirectoryPath + "/comic18.apk";
              P.default
                .downloadFile({
                  fromUrl: F.props.Setting.info.download_url,
                  toFile: J,
                  progress: function (K) {
                    var L = (K.bytesWritten / K.contentLength).toFixed(2);
                    F.setState({
                      downloadProgress: L,
                    });
                  },
                  progressDivider: 1,
                })
                .promise.then(function (K) {
                  200 === K.statusCode && (B.default.install(J), F.deletePrePackage());
                })
                .catch(function (K) {
                  alert(b.lang("下載錯誤！") + K);
                });
            } catch (K) {
              alert(b.lang("發生錯誤"));
            }
          }),
          (F.deletePrePackage = function () {
            P.default
              .unlink(P.default.DocumentDirectoryPath)
              .then(function () {})
              .catch(function (J) {});
          }),
          F
        );
      }
      return (
        o.default(C, [
          {
            key: "componentDidMount",
            value: function () {
              f.BackHandler.addEventListener("hardwareBackPress", this.handleBackButton),
                this.deletePrePackage();
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              f.BackHandler.removeEventListener(
                "hardwareBackPress",
                this.handleBackButton
              );
            },
          },
          {
            key: "handleBackButton",
            value: function () {
              return true;
            },
          },
          {
            key: "render",
            value: function () {
              var F,
                G,
                H,
                I,
                J = this,
                K = this.props.Setting,
                L = new Date();
              return s.default.createElement(
                f.View,
                {
                  style: {
                    flex: 1,
                    backgroundColor: "#535a60",
                  },
                },
                s.default.createElement(
                  f.ScrollView,
                  {
                    scrollEnabled: true,
                    contentContainerStyle: {
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 10,
                      paddingBottom: 50,
                      paddingTop: f.StatusBar.currentHeight,
                    },
                  },
                  s.default.createElement(
                    f.View,
                    {
                      style: {
                        marginTop: 50,
                      },
                    },
                    s.default.createElement(
                      f.Text,
                      {
                        style: {
                          fontSize: 20,
                          color: "white",
                        },
                      },
                      b.lang("目前最新版本為"),
                      null == (F = K.info) ? void 0 : F.version
                    ),
                    K.info.version_info &&
                      s.default.createElement(
                        f.View,
                        null,
                        s.default.createElement(
                          f.Text,
                          {
                            style: {
                              color: "white",
                            },
                          },
                          b.lang("本次更新內容")
                        ),
                        s.default.createElement(
                          f.Text,
                          {
                            style: {
                              color: "white",
                              lineHeight: 24,
                            },
                          },
                          "" + (null != (G = K.info.version_info) ? G : "")
                        )
                      ),
                    (null == (H = K.info) ? void 0 : H.is_hot_update) &&
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            marginTop: 10,
                          },
                        },
                        s.default.createElement(f.Button, {
                          onPress: function () {
                            return J.downloadHotUpdate();
                          },
                          style: {
                            color: "black",
                          },
                          title: b.lang("數據包更新"),
                        })
                      ),
                    this.state.updating &&
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            marginVertical: 10,
                          },
                        },
                        s.default.createElement(p.ProgressBar, {
                          styleAttr: "Horizontal",
                          indeterminate: false,
                          progress: parseFloat(this.state.updatingProgress),
                          color: v.colors.secondary,
                        }),
                        s.default.createElement(
                          f.Text,
                          {
                            style: {
                              color: "white",
                              textAlign: "center",
                            },
                          },
                          (100 * parseFloat(this.state.updatingProgress)).toFixed(0),
                          "%"
                        )
                      ),
                    (null == (I = K.info) ? void 0 : I.is_hot_update) &&
                      s.default.createElement(
                        f.Text,
                        {
                          style: {
                            textAlign: "center",
                            color: "white",
                          },
                        },
                        b.lang("無法更新"),
                        "？",
                        b.lang("請點選下方apk載點")
                      ),
                    s.default.createElement(
                      f.View,
                      {
                        style: {
                          marginTop: 10,
                        },
                      },
                      s.default.createElement(f.Button, {
                        title: b.lang("下載點1"),
                        onPress: function () {
                          J.downloadApk();
                        },
                        color: "" + v.colors.secondary,
                      })
                    ),
                    this.state.downloading &&
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            marginTop: 10,
                          },
                        },
                        s.default.createElement(p.ProgressBar, {
                          styleAttr: "Horizontal",
                          indeterminate: false,
                          progress: parseFloat(this.state.downloadProgress),
                          color: v.colors.secondary,
                        }),
                        s.default.createElement(
                          f.Text,
                          {
                            style: {
                              color: "white",
                              textAlign: "center",
                            },
                          },
                          (100 * parseFloat(this.state.downloadProgress)).toFixed(0),
                          "%"
                        )
                      ),
                    K.info.app_landing_page &&
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            marginTop: 10,
                          },
                        },
                        s.default.createElement(f.Button, {
                          title: b.lang("下載點2"),
                          onPress: function () {
                            f.Linking.openURL(K.info.app_landing_page),
                              J.deletePrePackage();
                          },
                          color: "" + v.colors.secondary,
                        })
                      )
                  ),
                  s.default.createElement(f.Image, {
                    style: {
                      width: 0.7 * h.default.window.width,
                      height: 0.7 * h.default.window.width,
                      borderRadius: 20,
                      marginTop: 20,
                      marginBottom: 20,
                    },
                    resizeMode: "contain",
                    source: r(d[18]),
                  })
                ),
                s.default.createElement(
                  f.View,
                  {
                    style: {
                      flex: 1,
                      position: "absolute",
                      bottom: 0,
                      paddingBottom: 10,
                      paddingRight: 10,
                      paddingLeft: 10,
                      width: h.default.window.width,
                    },
                  },
                  s.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        justifyContent: "space-between",
                      },
                    },
                    s.default.createElement(
                      f.Text,
                      {
                        style: {
                          alignSelf: "flex-start",
                          color: "#bbc0c4",
                        },
                      },
                      "© 2008-",
                      L.getFullYear(),
                      "\x20",
                      b.lang("禁漫天堂")
                    ),
                    s.default.createElement(
                      f.Text,
                      {
                        style: {
                          alignSelf: "flex-end",
                          color: "#bbc0c4",
                        },
                      },
                      "JM V",
                      y.version
                    )
                  )
                )
              );
            },
          },
          {
            key: "handleBackButtonClick",
            value: function () {
              return false;
            },
          },
        ]),
        C
      );
    })(s.Component),
    D = w.connect(function (j) {
      return {
        Setting: j.Setting,
      };
    }, {})(T);
  e.default = D;
}
