/*!
 * module 2155
 * deps: [1,155,156,157,159,162,55,2,1630,810,718,649,651,410,655]
 */
export default function __module_2155__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    u = t(r(d[3])),
    l = t(r(d[4])),
    s = t(r(d[5])),
    f = (function (j, q) {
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
      (z.default = j), x && x.set(j, z);
      return z;
    })(r(d[6])),
    c = r(d[7]),
    p = r(d[8]),
    h = t(r(d[9])),
    v = t(r(d[10])),
    y = r(d[11]),
    S = r(d[12]),
    w = r(d[13]),
    _ = r(d[14]);
  function b(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (b = function (z) {
      return z ? x : q;
    })(j);
  }
  function P() {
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
  var O = (function (j) {
      u.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = P()),
          function () {
            var B,
              C = s.default(q);
            if (x) {
              var D = s.default(this).constructor;
              B = Reflect.construct(C, arguments, D);
            } else B = C.apply(this, arguments);
            return l.default(this, B);
          });
      function A(B) {
        var C;
        return (
          n.default(this, A),
          ((C = z.call(this, B)).onClose = function () {
            var D = C.props.Setting;
            D.isLoading ||
              "ios" !== c.Platform.OS ||
              (D.info &&
              D.info.ios_version &&
              D.info.ios_version !== y.ios_version &&
              D.info.ios_test_version !== y.ios_version
                ? c.Alert.alert(
                    S.lang("有新版本！"),
                    S.lang(
                      "為配合系統升級並提供最佳體驗，請更新版本至" +
                        D.info.ios_version +
                        "版。"
                    ),
                    [
                      {
                        text: S.lang("關閉"),
                        onPress: function () {},
                      },
                      {
                        text: S.lang("前往更新"),
                        onPress: function () {
                          c.Linking.openURL(D.info.ios_store_link);
                        },
                      },
                    ]
                  )
                : C.props.navigation.navigate("Splash")),
              "android" === c.Platform.OS && C.props.navigation.navigate("Splash");
          }),
          (C.onShouldStartLoadWithRequest = function (D) {
            var E = D.url;
            return (
              !("ios" !== c.Platform.OS || "click" === D.navigationType) ||
              (c.Linking.openURL(E), C.web && C.web.stopLoading(), false)
            );
          }),
          (C.state = {
            showClose: false,
          }),
          (C.web = f.createRef({})),
          C
        );
      }
      return (
        o.default(A, [
          {
            key: "componentDidMount",
            value: function () {
              var B = this;
              (this._isMounted = true),
                setTimeout(function () {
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
                C = this,
                D = null == (B = this.props.route.params) ? void 0 : B.group,
                E = "ios" === c.Platform.OS ? "&device=" + c.Platform.OS : "",
                F =
                  "https://" +
                  g.api_host +
                  "/ad_template?group=" +
                  D +
                  "&v=" +
                  g.ad_cache_version +
                  E +
                  "&lang=" +
                  _.getLanguage() +
                  "&ipcountry=" +
                  _.getIpCountry();
              return f.default.createElement(
                c.SafeAreaView,
                {
                  style: R.AndroidSafeArea,
                },
                f.default.createElement(p.WebView, {
                  ref: function (G) {
                    return (C.web = G);
                  },
                  style: {
                    width: v.default.window.width,
                    height: v.default.window.height,
                  },
                  scalesPageToFit: true,
                  onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
                  javaScriptEnabled: true,
                  source: {
                    uri: F,
                  },
                  allowsFullscreenVideo: false,
                  allowsInlineMediaPlayback: true,
                }),
                this.state.showClose &&
                  f.default.createElement(
                    c.TouchableOpacity,
                    {
                      style: {
                        position: "absolute",
                        right: 20,
                        top: 50,
                        zIndex: 9999,
                        width: 36,
                        height: 36,
                        backgroundColor: "black",
                        borderRadius: 30,
                        justifyContent: "center",
                        alignItems: "center",
                      },
                      onPress: this.onClose,
                    },
                    f.default.createElement(h.default, {
                      name: "times",
                      color: "red",
                      size: 20,
                    })
                  )
              );
            },
          },
        ]),
        A
      );
    })(f.Component),
    k = w.connect(function (j) {
      return {
        Setting: j.Setting,
      };
    })(O);
  e.default = k;
  var R = c.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: "#f2f2f2",
      paddingTop: "android" === c.Platform.OS ? c.StatusBar.currentHeight : 0,
    },
  });
}
