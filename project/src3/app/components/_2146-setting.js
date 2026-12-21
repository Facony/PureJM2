/*!
 * module 2146
 * deps: [1,155,156,157,159,162,55,410,2,825,649,651]
 */
export default function __module_2146__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    f = t(r(d[3])),
    u = t(r(d[4])),
    s = t(r(d[5])),
    c = P(r(d[6])),
    l = r(d[7]),
    p = r(d[8]),
    v = P(r(d[9])),
    y = r(d[10]),
    _ = r(d[11]);
  function O(b) {
    if ("function" != typeof WeakMap) return null;
    var j = new WeakMap(),
      q = new WeakMap();
    return (O = function (w) {
      return w ? q : j;
    })(b);
  }
  function P(b, j) {
    if (!j && b && b.__esModule) return b;
    if (null === b || ("object" != typeof b && "function" != typeof b))
      return {
        default: b,
      };
    var q = O(j);
    if (q && q.has(b)) return q.get(b);
    var w = {},
      x = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var z in b)
      if ("default" !== z && Object.prototype.hasOwnProperty.call(b, z)) {
        var A = x ? Object.getOwnPropertyDescriptor(b, z) : null;
        A && (A.get || A.set) ? Object.defineProperty(w, z, A) : (w[z] = b[z]);
      }
    return (w.default = b), q && q.set(b, w), w;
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
    } catch (b) {
      return false;
    }
  }
  var k = (function (b) {
      f.default(x, b);
      var j,
        q,
        w =
          ((j = x),
          (q = h()),
          function () {
            var z,
              A = s.default(j);
            if (q) {
              var B = s.default(this).constructor;
              z = Reflect.construct(A, arguments, B);
            } else z = A.apply(this, arguments);
            return u.default(this, z);
          });
      function x() {
        return n.default(this, x), w.apply(this, arguments);
      }
      return (
        o.default(x, [
          {
            key: "componentDidUpdate",
            value: function (z) {
              var A = this.props,
                B = A.Setting;
              A.route,
                B.isLoading ||
                  "android" !== p.Platform.OS ||
                  (B.info &&
                  B.info.version &&
                  B.info.version !== y.version &&
                  B.info.test_version !== y.version
                    ? v.navigate("UpdateVersion")
                    : "UpdateVersion" ===
                        (v.navigationRef.current &&
                        v.navigationRef.current.getCurrentRoute
                          ? v.navigationRef.current.getCurrentRoute().name
                          : "") && v.goBack()),
                B.isLoading ||
                  "ios" !== p.Platform.OS ||
                  (B.info &&
                    B.info.ios_version &&
                    B.info.ios_version !== y.ios_version &&
                    B.info.ios_test_version !== y.ios_version &&
                    p.Alert.alert(
                      _.lang("有新版本！"),
                      _.lang(
                        "為配合系統升級並提供最佳體驗，請更新版本至" +
                          B.info.ios_version +
                          "版。"
                      ),
                      [
                        {
                          text: _.lang("關閉"),
                          onPress: function () {},
                        },
                        {
                          text: _.lang("前往更新"),
                          onPress: function () {
                            p.Linking.openURL(B.info.ios_store_link);
                          },
                        },
                      ]
                    ));
            },
          },
          {
            key: "render",
            value: function () {
              return c.default.createElement(c.default.Fragment, null);
            },
          },
        ]),
        x
      );
    })(c.Component),
    R = l.connect(function (b) {
      return {
        Setting: b.Setting,
      };
    }, {})(k);
  e.default = R;
}
