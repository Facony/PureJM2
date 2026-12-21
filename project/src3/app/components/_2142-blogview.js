/*!
 * module 2142
 * deps: [1,155,156,157,159,162,55,2,730,651,1628,825,810,729]
 */
export default function __module_2142__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    l = t(r(d[2])),
    o = t(r(d[3])),
    u = t(r(d[4])),
    f = t(r(d[5])),
    c = O(r(d[6])),
    s = r(d[7]),
    p = t(r(d[8])),
    y = r(d[9]),
    h = t(r(d[10])),
    w = O(r(d[11])),
    b = t(r(d[12])),
    v = r(d[13]);
  function E(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (E = function (z) {
      return z ? q : k;
    })(j);
  }
  function O(j, k) {
    if (!k && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var q = E(k);
    if (q && q.has(j)) return q.get(j);
    var z = {},
      A = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var C = A ? Object.getOwnPropertyDescriptor(j, B) : null;
        C && (C.get || C.set) ? Object.defineProperty(z, B, C) : (z[B] = j[B]);
      }
    return (z.default = j), q && q.set(j, z), z;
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
  var x = (function (j) {
    o.default(A, j);
    var k,
      q,
      z =
        ((k = A),
        (q = _()),
        function () {
          var B,
            C = f.default(k);
          if (q) {
            var D = f.default(this).constructor;
            B = Reflect.construct(C, arguments, D);
          } else B = C.apply(this, arguments);
          return u.default(this, B);
        });
    function A() {
      return n.default(this, A), z.apply(this, arguments);
    }
    return (
      l.default(A, [
        {
          key: "render",
          value: function () {
            var B = this,
              C = this.props,
              D = C.data,
              F = C.Setting,
              G = C.blog_type,
              H = C.containerStyle,
              I = (C.isPushStack, C.titleStyle);
            return c.default.createElement(
              s.View,
              {
                style: [
                  {
                    backgroundColor: "white",
                    height: "100%",
                    width: "100%",
                    borderRadius: 5,
                  },
                  H,
                ],
              },
              c.default.createElement(
                s.View,
                {
                  style: {
                    flexDirection: "row",
                    height: 40,
                    alignItems: "center",
                    marginTop: 5,
                    marginBottom: 5,
                    paddingRight: 10,
                  },
                },
                c.default.createElement(
                  s.View,
                  {
                    style: {
                      flex: 1,
                    },
                  },
                  c.default.createElement(p.default, {
                    style: {
                      width: 35,
                      height: 35,
                      borderRadius: 35,
                      margin: 10,
                    },
                    source: {
                      uri: F.info.img_host + "/media/users/" + D.user_photo,
                    },
                  })
                ),
                c.default.createElement(
                  s.TouchableOpacity,
                  {
                    style: {
                      flex: 4,
                    },
                    onPress: function () {
                      return w.navigate("BlogView", {
                        id: D.id,
                        blog_type: G,
                      });
                    },
                  },
                  c.default.createElement(
                    s.View,
                    {
                      style: {
                        width: "90%",
                      },
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: [
                          {
                            fontSize: 14,
                          },
                          null != I ? I : {},
                        ],
                        numberOfLines: 2,
                      },
                      D.title
                    )
                  )
                ),
                "raiders" === D.category.slug &&
                  "0" !== D.gid &&
                  c.default.createElement(
                    s.TouchableOpacity,
                    {
                      onPress: function () {
                        return w.navigate("GameView", {
                          gid: D.gid,
                        });
                      },
                    },
                    c.default.createElement(
                      s.View,
                      {
                        style: {
                          flexDirection: "row",
                        },
                      },
                      c.default.createElement(b.default, {
                        style: {
                          marginRight: 5,
                        },
                        name: "gamepad",
                        color: v.colors.secondary,
                        size: 20,
                      }),
                      c.default.createElement(
                        s.Text,
                        {
                          style: [
                            {
                              fontSize: 14,
                            },
                            null != I ? I : {},
                          ],
                          numberOfLines: 1,
                        },
                        y.lang("直接遊玩")
                      )
                    )
                  )
              ),
              c.default.createElement(
                s.View,
                {
                  style: {
                    flex: 1,
                  },
                },
                c.default.createElement(
                  s.TouchableOpacity,
                  {
                    onPress: function () {
                      B.props.isPushStack
                        ? w.push("BlogView", {
                            id: D.id,
                            blog_type: G,
                          })
                        : w.navigate("BlogView", {
                            id: D.id,
                            blog_type: G,
                          });
                    },
                  },
                  c.default.createElement(p.default, {
                    style: {
                      width: "100%",
                      height: "100%",
                    },
                    source: {
                      uri:
                        D.photo.indexOf("http") < 0 ? F.info.img_host + D.photo : D.photo,
                    },
                  })
                )
              ),
              c.default.createElement(
                s.View,
                {
                  style: {
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: 8,
                  },
                },
                c.default.createElement(
                  s.Text,
                  {
                    style: {
                      color: "#7F7F7F",
                      fontSize: 13,
                    },
                  },
                  h.default.fomatFloat(D.total_likes, 1),
                  y.lang("喜歡"),
                  "\x20",
                  h.default.fomatFloat(D.total_comments, 1),
                  y.lang("留言")
                ),
                c.default.createElement(
                  s.Text,
                  {
                    style: {
                      color: "#7F7F7F",
                      fontSize: 13,
                    },
                  },
                  D.date
                )
              )
            );
          },
        },
      ]),
      A
    );
  })(c.Component);
  e.default = x;
}
