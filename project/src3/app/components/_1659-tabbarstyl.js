/*!
 * module 1659
 * deps: [1,155,156,157,159,162,55,2,810,1660,69]
 */
export default function __module_1659__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    u = t(r(d[3])),
    o = t(r(d[4])),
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
    p = t(r(d[8])),
    y = r(d[9]),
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
  var T = (function (j) {
    u.default(x, j);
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
          return o.default(this, z);
        });
    function x() {
      return n.default(this, x), w.apply(this, arguments);
    }
    return (
      l.default(x, [
        {
          key: "setAnimationValue",
          value: function () {},
        },
        {
          key: "componentDidMount",
          value: function () {},
        },
        {
          key: "renderTab",
          value: function (z, A) {
            var B = this,
              C = this.props,
              D = C.activeType,
              E = C.activeStyle,
              F = C.activeColor,
              G = C.textActiveColor,
              H = C.inActiveColor,
              I = C.textFontSize,
              J = C.tabStyle,
              K = C.routes,
              L = C.navigationState,
              M = C.activeTab,
              N = null != M ? M : L.index,
              O = N === A ? (null != F ? F : "#ff7a00") : "#8E8E8E",
              P = N === A ? (null != G ? G : "#ff7a00") : null != H ? H : "#8E8E8E";
            return f.default.createElement(
              s.TouchableOpacity,
              {
                key: A,
                onPress: function () {
                  return B.props.goToPage(K ? z.key : A);
                },
                style: [null != J ? J : y.tabBarStyle.tab],
              },
              f.default.createElement(
                s.View,
                {
                  style: y.tabBarStyle.item,
                },
                this.props.tabIcons &&
                  f.default.createElement(p.default, {
                    name: this.props.tabIcons[A],
                    size: 20,
                    color: O,
                    solid: true,
                  }),
                f.default.createElement(
                  s.Text,
                  {
                    style: {
                      color: P,
                      fontSize: null != I ? I : 12,
                      paddingTop: 4,
                    },
                  },
                  K ? z.title : z
                ),
                D &&
                  "underline" === D &&
                  f.default.createElement(s.View, {
                    style: [
                      {
                        width: 20,
                        height: 4,
                        borderRadius: 10,
                        backgroundColor: O,
                        flexDirection: "column",
                        marginTop: 10,
                        opacity: this.props.activeTab === A ? 1 : 0,
                      },
                      null != E ? E : {},
                    ],
                  })
              )
            );
          },
        },
        {
          key: "render",
          value: function () {
            var z = this,
              A = this.props,
              B = A.containerStyle,
              C = A.animatedStyle,
              D = A.tabsStyle,
              E = A.tabs,
              F = A.routes;
            return f.default.createElement(
              s.Animated.View,
              {
                style: [y.tabBarStyle.container, null != B ? B : {}, null != C ? C : {}],
              },
              f.default.createElement(
                s.View,
                {
                  style: null != D ? D : y.tabBarStyle.tabs,
                },
                F
                  ? F.map(function (G, H) {
                      return z.renderTab(G, H);
                    })
                  : E.map(function (G, H) {
                      return z.renderTab(G, H);
                    })
              )
            );
          },
        },
      ]),
      x
    );
  })(f.PureComponent);
  (e.default = T),
    (T.propTypes = {
      goToPage: b.default.func,
      activeTab: b.default.number,
      tabs: b.default.array,
      tabNames: b.default.array,
      tabIcons: b.default.array,
    });
}
