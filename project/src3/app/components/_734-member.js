/*!
 * module 734
 * deps: [1,155,156,157,159,162,55,735,2,803,1652,1661,1871,2041,2043,651,2046,729,410]
 */
export default function __module_734__(g, r, i, a, m, e, d) {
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
    f = (function (q, x) {
      if (!x && q && q.__esModule) return q;
      if (null === q || ("object" != typeof q && "function" != typeof q))
        return {
          default: q,
        };
      var z = _(x);
      if (z && z.has(q)) return z.get(q);
      var C = {},
        D = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var F in q)
        if ("default" !== F && Object.prototype.hasOwnProperty.call(q, F)) {
          var G = D ? Object.getOwnPropertyDescriptor(q, F) : null;
          G && (G.get || G.set) ? Object.defineProperty(C, F, G) : (C[F] = q[F]);
        }
      (C.default = q), z && z.set(q, C);
      return C;
    })(r(d[6])),
    p = r(d[7]),
    s = r(d[8]),
    v = t(r(d[9])),
    y = t(r(d[10])),
    b = t(r(d[11])),
    h = t(r(d[12])),
    S = t(r(d[13])),
    w = t(r(d[14])),
    M = r(d[15]),
    O = t(r(d[16])),
    E = r(d[17]),
    P = r(d[18]);
  function _(q) {
    if ("function" != typeof WeakMap) return null;
    var x = new WeakMap(),
      z = new WeakMap();
    return (_ = function (C) {
      return C ? z : x;
    })(q);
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
  var k = p.createMaterialTopTabNavigator(),
    A = (function (q) {
      l.default(D, q);
      var x,
        z,
        C =
          ((x = D),
          (z = j()),
          function () {
            var F,
              G = u.default(x);
            if (z) {
              var H = u.default(this).constructor;
              F = Reflect.construct(G, arguments, H);
            } else F = G.apply(this, arguments);
            return c.default(this, F);
          });
      function D() {
        var F;
        n.default(this, D);
        for (var G = arguments.length, H = new Array(G), I = 0; I < G; I++)
          H[I] = arguments[I];
        return (
          ((F = C.call.apply(C, [this].concat(H))).scrollableTabView = {}),
          (F.state = {}),
          F
        );
      }
      return (
        o.default(D, [
          {
            key: "componentDidMount",
            value: function () {},
          },
          {
            key: "render",
            value: function () {
              var F,
                G,
                H = this.props,
                I = H.Notifications,
                J = H.Member,
                K =
                  (null == I
                    ? void 0
                    : null == (F = I.notifications)
                    ? void 0
                    : F.comic_follow) +
                    (null == I
                      ? void 0
                      : null == (G = I.notifications)
                      ? void 0
                      : G.site_notice) || 0;
              return f.default.createElement(
                s.SafeAreaView,
                {
                  style: N.AndroidSafeArea,
                  forceInset: {
                    top: "never",
                  },
                },
                f.default.createElement(
                  k.Navigator,
                  {
                    lazy: true,
                    tabBarPosition: "bottom",
                    swipeEnabled: false,
                    removeClippedSubviews: false,
                    tabBar: function (L) {
                      return f.default.createElement(O.default, L);
                    },
                  },
                  f.default.createElement(k.Screen, {
                    name: "Home",
                    options: {
                      title: M.lang("首頁"),
                      icon: "home",
                    },
                    component: v.default,
                  }),
                  f.default.createElement(k.Screen, {
                    name: "Categories",
                    options: {
                      title: M.lang("分類"),
                      icon: "layer-group",
                    },
                    component: b.default,
                  }),
                  f.default.createElement(k.Screen, {
                    name: "Games",
                    options: {
                      title: M.lang("遊戲"),
                      icon: "gamepad",
                    },
                    component: function () {
                      return null;
                    },
                  }),
                  f.default.createElement(k.Screen, {
                    name: "Video",
                    options: {
                      title: M.lang("小電影"),
                      icon: "video",
                    },
                    component: function () {
                      return null;
                    },
                  }),
                  f.default.createElement(k.Screen, {
                    name: "Forum",
                    options: {
                      title: M.lang("討論區"),
                      icon: "comment-dots",
                    },
                    component: y.default,
                  }),
                  f.default.createElement(k.Screen, {
                    name: "Member",
                    options: {
                      title: M.lang("個人中心"),
                      icon: "user-circle",
                      unreadTotal: J.isLogin ? K : 0,
                    },
                    component: h.default,
                  })
                )
              );
            },
          },
        ]),
        D
      );
    })(f.PureComponent),
    B = P.connect(function (q) {
      return {
        Notifications: q.Notifications,
        Member: q.Member,
      };
    })(A);
  e.default = B;
  var N = s.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: E.colors.main,
      paddingTop: "android" === s.Platform.OS ? s.StatusBar.currentHeight : 0,
    },
  });
}
