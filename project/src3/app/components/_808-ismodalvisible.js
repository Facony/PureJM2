/*!
 * module 808
 * deps: [1,155,156,157,159,162,55,2,809,810,825,651,410,647,826,650,729]
 */
export default function __module_808__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    u = t(r(d[3])),
    l = t(r(d[4])),
    c = t(r(d[5])),
    s = w(r(d[6])),
    f = r(d[7]),
    h = r(d[8]),
    p = t(r(d[9])),
    y = w(r(d[10])),
    S = r(d[11]),
    v = r(d[12]),
    b = r(d[13]),
    M = t(r(d[14])),
    _ = r(d[15]),
    P = r(d[16]);
  function E(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (E = function (z) {
      return z ? x : q;
    })(j);
  }
  function w(j, q) {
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
        var C = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        C && (C.get || C.set) ? Object.defineProperty(z, B, C) : (z[B] = j[B]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function O() {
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
  var k = (function (j) {
      u.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = O()),
          function () {
            var B,
              C = c.default(q);
            if (x) {
              var D = c.default(this).constructor;
              B = Reflect.construct(C, arguments, D);
            } else B = C.apply(this, arguments);
            return l.default(this, B);
          });
      function A() {
        var B;
        n.default(this, A);
        for (var C = arguments.length, D = new Array(C), F = 0; F < C; F++)
          D[F] = arguments[F];
        return (
          ((B = z.call.apply(z, [this].concat(D))).state = {
            currentShunt: 1,
            isShuntVisible: false,
          }),
          (B.confirmShunt = function (G) {
            B.toggleShuntModal(),
              f.AsyncStorage.setItem("shunt", String(G)).then(function () {
                var H = B.props.setting;
                B._isMounted &&
                  B.setState({
                    currentShunt: parseInt(G, 10),
                  }),
                  H(
                    _.API_APP_SETTING,
                    {
                      app_img_shunt: G,
                    },
                    true
                  );
              });
          }),
          (B.getShunt = function () {
            f.AsyncStorage.getItem("shunt").then(function (G) {
              B._isMounted &&
                B.setState({
                  currentShunt: parseInt(null != G ? G : 1, 10),
                });
            });
          }),
          (B.toggleShuntModal = function () {
            B.setState({
              isShuntVisible: !B.state.isShuntVisible,
            }),
              B.getShunt();
          }),
          B
        );
      }
      return (
        o.default(A, [
          {
            key: "componentDidMount",
            value: function () {
              (this._isMounted = true), this.getShunt();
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
              var B = this.props,
                C = B.backgroundOpacity,
                D = B.Setting,
                F = this.state.isShuntVisible,
                G = D.info.app_shunts,
                H = function (I) {
                  var J = I.onPress,
                    K = I.icon;
                  return s.default.createElement(
                    f.TouchableOpacity,
                    {
                      onPress: J,
                    },
                    s.default.createElement(
                      f.Text,
                      {
                        style: {
                          marginHorizontal: 10,
                          padding: 5,
                        },
                      },
                      s.default.createElement(p.default, {
                        style: [h.mainStyle.headerGift],
                        name: K,
                        size: 20,
                        color: "white",
                      })
                    )
                  );
                };
              return s.default.createElement(
                f.Animated.View,
                {
                  style: [
                    h.mainStyle.header,
                    {
                      backgroundColor: null != C ? C : P.colors.main,
                      top: 0,
                    },
                  ],
                },
                s.default.createElement(M.default, {
                  title: "" + S.lang("切換圖源，加速你的體驗"),
                  currentValue: this.state.currentShunt,
                  cancelText: S.lang("我覺得現在很快了"),
                  ignoreConfirm: true,
                  isModalVisible: F,
                  options: G,
                  toggleModal: this.toggleShuntModal,
                  confirmCallback: this.confirmShunt,
                }),
                s.default.createElement(
                  f.View,
                  {
                    style: [h.mainStyle.shadow],
                  },
                  !D.isLoading &&
                    s.default.createElement(f.Image, {
                      style: [h.mainStyle.headerLogo],
                      resizeMode: "contain",
                      source: {
                        uri: D.info.img_host + "/media/logo/new_logo.png?v=2020000813",
                      },
                    })
                ),
                s.default.createElement(
                  f.View,
                  {
                    style: [h.mainStyle.headerRight],
                  },
                  s.default.createElement(H, {
                    onPress: this.toggleShuntModal,
                    icon: "bolt",
                  }),
                  s.default.createElement(H, {
                    onPress: function () {
                      return y.navigate("BlogList");
                    },
                    icon: "utensils",
                  }),
                  s.default.createElement(H, {
                    onPress: function () {
                      return y.navigate("Week");
                    },
                    icon: "calendar",
                  }),
                  s.default.createElement(H, {
                    onPress: function () {
                      return y.navigate("Search");
                    },
                    icon: "search",
                  })
                )
              );
            },
          },
        ]),
        A
      );
    })(s.Component),
    V = v.connect(
      function (j) {
        return {
          Setting: j.Setting,
        };
      },
      {
        setting: b.setting,
      }
    )(k);
  e.default = V;
}
