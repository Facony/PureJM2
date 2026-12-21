/*!
 * module 2061
 * deps: []
 */
export default function __module_2061__(g, r, i, a, m, e, d) {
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
    f = O(r(d[6])),
    s = r(d[7]),
    p = O(r(d[8])),
    y = t(r(d[9])),
    h = t(r(d[10])),
    v = O(r(d[11])),
    w = t(r(d[12]));
  function b(k) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (b = function (z) {
      return z ? x : q;
    })(k);
  }
  function O(k, q) {
    if (!q && k && k.__esModule) return k;
    if (null === k || ("object" != typeof k && "function" != typeof k))
      return {
        default: k,
      };
    var x = b(q);
    if (x && x.has(k)) return x.get(k);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in k)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(k, B)) {
        var C = A ? Object.getOwnPropertyDescriptor(k, B) : null;
        C && (C.get || C.set) ? Object.defineProperty(z, B, C) : (z[B] = k[B]);
      }
    return (z.default = k), x && x.set(k, z), z;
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
    } catch (k) {
      return false;
    }
  }
  var P = (function (k) {
    u.default(A, k);
    var q,
      x,
      z =
        ((q = A),
        (x = j()),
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
      return n.default(this, A), z.apply(this, arguments);
    }
    return (
      o.default(A, [
        {
          key: "componentDidMount",
          value: function () {},
        },
        {
          key: "render",
          value: function () {
            var B = this.props,
              C = B.IsShow,
              D = B.data,
              E = B.topPosition,
              F = B.paddingTop,
              G = B.backgroundColor,
              H = B.Setting;
            return f.default.createElement(
              p.View,
              {
                animation: C ? "slideInDown" : "slideOutUp",
                useNativeDriver: true,
                duration: 100,
                style: {
                  position: "absolute",
                  top: E,
                  zIndex: 2,
                  backgroundColor: null != G ? G : "rgba(35, 35, 35, 0.89)",
                  width: h.default.window.width,
                  height: 40 + (null != F ? F : 0),
                  flexDirection: "row",
                  justifyContent: "space-between",
                  paddingLeft: 5,
                  paddingRight: 7,
                  alignItems: "center",
                  paddingTop: null != F ? F : 0,
                },
              },
              f.default.createElement(
                s.TouchableHighlight,
                {
                  style: {
                    justifyContent: "center",
                    padding: 5,
                  },
                  onPress: function () {
                    v.goBack();
                  },
                },
                f.default.createElement(y.default, {
                  name: "arrow-left",
                  color: "#ececec",
                  size: 24,
                })
              ),
              f.default.createElement(
                s.View,
                {
                  style: {
                    justifyContent: "center",
                    width: "80%",
                  },
                },
                f.default.createElement(
                  s.Text,
                  {
                    style: {
                      color: "white",
                    },
                    numberOfLines: 1,
                  },
                  (D && D.name) || ""
                )
              ),
              f.default.createElement(
                s.TouchableOpacity,
                {
                  onPress: function () {
                    return w.default.open({
                      title: D.name,
                      url: "https://" + H.info.main_web_host + "/album/" + D.id,
                    });
                  },
                  style: {
                    justifyContent: "center",
                    padding: 5,
                  },
                },
                f.default.createElement(y.default, {
                  name: "share-alt",
                  color: "#ececec",
                  size: 24,
                })
              )
            );
          },
        },
      ]),
      A
    );
  })(f.Component);
  e.default = P;
}
