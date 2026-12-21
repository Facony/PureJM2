/*!
 * module 2046
 * deps: [1,155,156,157,159,162,55,2,1660,740,810]
 */
export default function __module_2046__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    f = (function (j, k) {
      if (!k && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var q = v(k);
      if (q && q.has(j)) return q.get(j);
      var w = {},
        x = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var z in j)
        if ("default" !== z && Object.prototype.hasOwnProperty.call(j, z)) {
          var A = x ? Object.getOwnPropertyDescriptor(j, z) : null;
          A && (A.get || A.set) ? Object.defineProperty(w, z, A) : (w[z] = j[z]);
        }
      (w.default = j), q && q.set(j, w);
      return w;
    })(r(d[6])),
    s = r(d[7]),
    y = r(d[8]),
    p = t(r(d[9])),
    b = t(r(d[10]));
  function v(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (v = function (w) {
      return w ? q : k;
    })(j);
  }
  function h() {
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
  var E = (function (j) {
    o.default(x, j);
    var k,
      q,
      w =
        ((k = x),
        (q = h()),
        function () {
          var z,
            A = c.default(k);
          if (q) {
            var B = c.default(this).constructor;
            z = Reflect.construct(A, arguments, B);
          } else z = A.apply(this, arguments);
          return u.default(this, z);
        });
    function x() {
      return n.default(this, x), w.apply(this, arguments);
    }
    return (
      l.default(x, [
        {
          key: "render",
          value: function () {
            var z = this.props,
              A = z.state,
              B = z.descriptors,
              C = z.navigation,
              D = z.textFontSize,
              F = z.activeColor,
              G = z.textActiveColor,
              H = z.inActiveColor,
              I = z.tabStyle,
              J = z.animatedStyle,
              K = z.containerStyle,
              L = z.tabsStyle,
              M = z.iconSize;
            return f.createElement(
              f.Fragment,
              null,
              f.createElement(
                p.default.View,
                {
                  style: [
                    y.tabBarStyle.container,
                    null != K ? K : {},
                    null != J ? J : {},
                  ],
                },
                f.createElement(
                  s.View,
                  {
                    style: null != L ? L : y.tabBarStyle.tabs,
                  },
                  A.routes.map(function (N, O) {
                    var P,
                      Q = B[N.key].options,
                      R =
                        void 0 !== Q.tabBarLabel
                          ? Q.tabBarLabel
                          : void 0 !== Q.title
                          ? Q.title
                          : N.name,
                      T = null != (P = Q.unreadTotal) ? P : 0,
                      U = A.index === O,
                      V = U ? (null != F ? F : "#ff7a00") : "#8E8E8E",
                      W = U ? (null != G ? G : "#ff7a00") : null != H ? H : "#8E8E8E";
                    return f.createElement(
                      s.TouchableOpacity,
                      {
                        accessibilityRole: "button",
                        accessibilityStates: U ? ["selected"] : [],
                        accessibilityLabel: Q.tabBarAccessibilityLabel,
                        testID: Q.tabBarTestID,
                        onPress: function () {
                          var X = C.emit({
                            type: "tabPress",
                            target: N.key,
                          });
                          U || X.defaultPrevented || C.navigate(N.name);
                        },
                        style: null != I ? I : y.tabBarStyle.tab,
                        key: O,
                      },
                      f.createElement(b.default, {
                        name: Q.icon,
                        size: null != M ? M : 20,
                        color: V,
                        solid: true,
                      }),
                      T > 0 &&
                        f.createElement(
                          s.View,
                          {
                            style: S.unreadBadge,
                          },
                          f.createElement(
                            p.default.Text,
                            {
                              style: S.unreadTotal,
                            },
                            T > 99 ? "99+" : T
                          )
                        ),
                      f.createElement(
                        p.default.Text,
                        {
                          style: {
                            color: W,
                            fontSize: null != D ? D : 12,
                            paddingTop: 4,
                          },
                        },
                        R
                      )
                    );
                  })
                )
              )
            );
          },
        },
      ]),
      x
    );
  })(f.Component);
  e.default = E;
  var S = s.StyleSheet.create({
    unreadBadge: {
      position: "absolute",
      right: 0,
      top: -5,
      backgroundColor: "red",
      width: 18,
      height: 18,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
    },
    unreadTotal: {
      color: "white",
      fontSize: 10,
      fontWeight: "bold",
    },
  });
}
