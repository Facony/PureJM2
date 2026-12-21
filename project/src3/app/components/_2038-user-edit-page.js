/*!
 * module 2038
 * deps: [1,155,156,157,159,162,55,2,729,1918,651,825]
 */
export default function __module_2038__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    u = t(r(d[4])),
    f = t(r(d[5])),
    c = R(r(d[6])),
    s = r(d[7]),
    y = r(d[8]),
    b = r(d[9]),
    k = r(d[10]),
    p = R(r(d[11]));
  function w(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (w = function (z) {
      return z ? x : q;
    })(j);
  }
  function R(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = w(q);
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
  var v = (function (j) {
    l.default(A, j);
    var q,
      x,
      z =
        ((q = A),
        (x = h()),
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
      return o.default(this, A), z.apply(this, arguments);
    }
    return (
      n.default(A, [
        {
          key: "render",
          value: function () {
            var B = this.props.Member;
            return c.default.createElement(
              s.View,
              {
                style: [
                  b.memberStyle.infoPanel,
                  "1" === g.darkMode
                    ? {
                        backgroundColor: y.colors.primaryDark,
                      }
                    : {},
                ],
              },
              c.default.createElement(
                s.View,
                {
                  style: b.memberStyle.settingRow,
                },
                c.default.createElement(
                  s.View,
                  {
                    style: [
                      b.memberStyle.infoRow,
                      "1" === g.darkMode
                        ? {
                            backgroundColor: y.colors.backgroundDark,
                          }
                        : {},
                    ],
                  },
                  c.default.createElement(
                    s.Text,
                    {
                      style: [
                        b.memberStyle.infoRowLeft,
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    k.lang("帳號")
                  ),
                  c.default.createElement(
                    s.Text,
                    {
                      style: [
                        b.memberStyle.infoRowRight,
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    B.isLogin ? B.memberInfo.username : "-----"
                  )
                ),
                c.default.createElement(
                  s.View,
                  {
                    style: [
                      b.memberStyle.infoRow,
                      "1" === g.darkMode
                        ? {
                            backgroundColor: y.colors.backgroundDark,
                          }
                        : {},
                    ],
                  },
                  c.default.createElement(
                    s.Text,
                    {
                      style: [
                        b.memberStyle.infoRowLeft,
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    k.lang("EMAIL")
                  ),
                  c.default.createElement(
                    s.Text,
                    {
                      style: [
                        b.memberStyle.infoRowRight,
                        "1" === g.darkMode
                          ? {
                              color: y.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    B.isLogin ? B.memberInfo.email : "-----"
                  )
                ),
                B.isLogin &&
                  c.default.createElement(
                    s.View,
                    {
                      style: [
                        b.memberStyle.infoRow,
                        "1" === g.darkMode
                          ? {
                              backgroundColor: y.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    c.default.createElement(
                      s.Text,
                      {
                        style: [
                          b.memberStyle.infoRowLeft,
                          "1" === g.darkMode
                            ? {
                                color: y.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      k.lang("密碼")
                    ),
                    c.default.createElement(
                      s.TouchableHighlight,
                      {
                        style: b.memberStyle.infoRowRightButton,
                        onPress: function () {
                          return p.navigate("UserEdit");
                        },
                      },
                      c.default.createElement(
                        s.Text,
                        {
                          style: b.memberStyle.infoRowRightButtonText,
                        },
                        k.lang("修改")
                      )
                    )
                  )
              )
            );
          },
        },
      ]),
      A
    );
  })(c.Component);
  e.default = v;
}
