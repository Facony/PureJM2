/*!
 * module 2045
 * deps: [1,155,156,157,159,162,55,2,729,825,730]
 */
export default function __module_2045__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    c = t(r(d[5])),
    f = b(r(d[6])),
    s = r(d[7]),
    p = r(d[8]),
    y = b(r(d[9])),
    h = t(r(d[10]));
  function v(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (v = function (x) {
      return x ? q : k;
    })(j);
  }
  function b(j, k) {
    if (!k && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var q = v(k);
    if (q && q.has(j)) return q.get(j);
    var x = {},
      z = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var A in j)
      if ("default" !== A && Object.prototype.hasOwnProperty.call(j, A)) {
        var B = z ? Object.getOwnPropertyDescriptor(j, A) : null;
        B && (B.get || B.set) ? Object.defineProperty(x, A, B) : (x[A] = j[A]);
      }
    return (x.default = j), q && q.set(j, x), x;
  }
  function w() {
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
    l.default(z, j);
    var k,
      q,
      x =
        ((k = z),
        (q = w()),
        function () {
          var A,
            B = c.default(k);
          if (q) {
            var C = c.default(this).constructor;
            A = Reflect.construct(B, arguments, C);
          } else A = B.apply(this, arguments);
          return u.default(this, A);
        });
    function z() {
      return n.default(this, z), x.apply(this, arguments);
    }
    return (
      o.default(z, [
        {
          key: "render",
          value: function () {
            var A = this,
              B = this.props,
              C = B.Setting,
              D = B.data,
              E = B.video_type,
              F = B.containerStyle,
              G = B.hiddenTags,
              H = B.imageStyle,
              I = B.titleStyle,
              J = D.backlink,
              K = "movie" === E || "cos" === E ? D.photo : C.info.img_host + D.photo;
            return f.default.createElement(
              s.View,
              {
                style: [
                  {
                    width: "49%",
                  },
                  null != F ? F : {},
                ],
              },
              f.default.createElement(
                s.TouchableOpacity,
                {
                  onPress:
                    Boolean(J) && "" !== J
                      ? function () {
                          return s.Linking.openURL(J);
                        }
                      : function () {
                          return y.navigate("VideoView", {
                            id: D.id,
                            video_type: E,
                          });
                        },
                },
                f.default.createElement(h.default, {
                  source: {
                    uri: K,
                  },
                  fallback: true,
                  style: [
                    {
                      width: "100%",
                      height: 120,
                      borderTopLeftRadius: 3,
                      borderTopRightRadius: 3,
                    },
                    null != H ? H : {},
                  ],
                  resizeMode: "cover",
                })
              ),
              f.default.createElement(
                s.View,
                {
                  style: {
                    padding: 10,
                    borderBottomLeftRadius: 3,
                    borderBottomRightRadius: 3,
                  },
                },
                f.default.createElement(
                  s.TouchableOpacity,
                  {
                    onPress:
                      Boolean(J) && "" !== J
                        ? function () {
                            return s.Linking.openURL(J);
                          }
                        : function () {
                            return y.navigate("VideoView", {
                              id: D.id,
                              video_type: E,
                            });
                          },
                  },
                  f.default.createElement(
                    s.View,
                    {
                      style: {
                        minHeight: 35,
                      },
                    },
                    f.default.createElement(
                      s.Text,
                      {
                        numberOfLines: 2,
                        style: [
                          {
                            fontSize: 14,
                          },
                          null != I ? I : {},
                        ],
                      },
                      D.title
                    )
                  )
                ),
                !G &&
                  f.default.createElement(
                    s.ScrollView,
                    {
                      horizontal: true,
                      showsHorizontalScrollIndicator: false,
                      style: {
                        marginTop: 20,
                      },
                    },
                    D.tags &&
                      D.tags.map(function (L, M) {
                        return f.default.createElement(
                          s.TouchableOpacity,
                          {
                            onPress: function () {
                              return A.props.pressTag({
                                video_type: E,
                                search_query: L,
                              });
                            },
                            key: M,
                          },
                          f.default.createElement(
                            s.Text,
                            {
                              style: {
                                color: p.colors.secondary,
                                marginRight: 4,
                                fontWeight: "bold",
                              },
                            },
                            L
                          )
                        );
                      })
                  )
              )
            );
          },
        },
      ]),
      z
    );
  })(f.Component);
  e.default = O;
}
