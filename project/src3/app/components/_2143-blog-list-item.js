/*!
 * module 2143
 * deps: [1,155,156,157,159,162,55,2,730,1629,718,729,651]
 */
export default function __module_2143__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    f = t(r(d[5])),
    c = (function (j, q) {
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
    s = r(d[7]),
    p = t(r(d[8])),
    y = t(r(d[9])),
    h = t(r(d[10])),
    w = r(d[11]),
    v = r(d[12]);
  function b(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (b = function (z) {
      return z ? x : q;
    })(j);
  }
  function k() {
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
    l.default(A, j);
    var q,
      x,
      z =
        ((q = A),
        (x = k()),
        function () {
          var B,
            C = f.default(q);
          if (x) {
            var D = f.default(this).constructor;
            B = Reflect.construct(C, arguments, D);
          } else B = C.apply(this, arguments);
          return u.default(this, B);
        });
    function A() {
      return n.default(this, A), z.apply(this, arguments);
    }
    return (
      o.default(A, [
        {
          key: "render",
          value: function () {
            var B = this.props.Setting;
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
                  "1" === g.darkMode
                    ? {
                        backgroundColor: w.colors.backgroundDark,
                      }
                    : {},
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
                c.default.createElement(p.default, {
                  style: {
                    width: 35,
                    height: 35,
                    borderRadius: 35,
                    margin: 10,
                  },
                  source: {
                    uri: B.info.img_host + "/media/users/nopic-.gif",
                  },
                }),
                c.default.createElement(
                  s.View,
                  {
                    style: {
                      width: "85%",
                    },
                  },
                  c.default.createElement(
                    s.Text,
                    {
                      style: {
                        fontSize: 13,
                        color: w.colors.secondary,
                      },
                    },
                    v.lang("贊助JM")
                  ),
                  c.default.createElement(
                    s.Text,
                    {
                      style: [
                        {
                          fontSize: 13,
                        },
                        "1" === g.darkMode
                          ? {
                              color: w.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    v.lang("點擊救禁漫")
                  )
                )
              ),
              c.default.createElement(
                s.View,
                {
                  style: {
                    flex: 1,
                    maxHeight: "100%",
                  },
                },
                c.default.createElement(y.default, {
                  width: h.default.window.width - 20,
                  height: ((h.default.window.width - 20) / 728) * 90,
                  group: "app_blogs_ten",
                })
              ),
              c.default.createElement(
                s.View,
                {
                  style: {
                    flexDirection: "row",
                    justifyContent: "space-between",
                    padding: 6,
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
                  v.lang("喜歡就點點它，看看它")
                )
              )
            );
          },
        },
      ]),
      A
    );
  })(c.Component);
  e.default = E;
}
