/*!
 * module 1656
 * deps: []
 */
export default function __module_1656__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    c = t(r(d[4])),
    f = t(r(d[5])),
    u = (function (j, q) {
      if (!q && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var x = v(q);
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
    p = r(d[7]),
    s = t(r(d[8])),
    y = r(d[9]),
    h = t(r(d[10])),
    b = r(d[11]);
  function v(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (v = function (z) {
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
  var w = (function (j) {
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
          return c.default(this, B);
        });
    function A() {
      return o.default(this, A), z.apply(this, arguments);
    }
    return (
      n.default(A, [
        {
          key: "render",
          value: function () {
            var B = this.props,
              C = B.isReply,
              D = B.avatarBasePath;
            return u.default.createElement(
              p.View,
              {
                style: [
                  R.container,
                  "1" === g.darkMode
                    ? {
                        backgroundColor: y.colors.backgroundDark,
                      }
                    : {},
                ],
              },
              u.default.createElement(
                p.View,
                {
                  style: {
                    flexDirection: "row",
                  },
                },
                u.default.createElement(s.default, {
                  style: C ? R.replyAvatar : R.avatar,
                  source: {
                    uri: D + "nopic-Male.gif",
                  },
                }),
                u.default.createElement(
                  p.View,
                  {
                    style: R.block,
                  },
                  u.default.createElement(
                    p.View,
                    {
                      style: R.blockHeader,
                    },
                    u.default.createElement(
                      p.View,
                      {
                        style: R.blockHeaderInfo,
                      },
                      u.default.createElement(
                        p.Text,
                        {
                          style: R.blockHeaderUsername,
                        },
                        b.lang("贊助JM")
                      ),
                      u.default.createElement(
                        p.Text,
                        {
                          style: [
                            R.blockHeaderLevel,
                            "1" === g.darkMode
                              ? {
                                  color: y.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        b.lang("LV100 點擊救禁漫")
                      )
                    )
                  ),
                  u.default.createElement(
                    p.View,
                    {
                      style: {
                        marginTop: 5,
                      },
                    },
                    u.default.createElement(h.default, {
                      width: 300,
                      height: 250,
                      group: "app_forum_middle",
                    })
                  )
                )
              )
            );
          },
        },
      ]),
      A
    );
  })(u.Component);
  e.default = w;
  var R = p.StyleSheet.create({
    container: {
      paddingTop: 5,
      paddingBottom: 10,
      paddingLeft: 15,
      paddingRight: 5,
      backgroundColor: "white",
      marginVertical: 5,
    },
    comicTitle: {
      justifyContent: "flex-end",
      marginLeft: "auto",
      fontSize: 12,
      paddingRight: 10,
      paddingBottom: 5,
      color: "#7F7F7F",
      width: "50%",
      textAlign: "right",
    },
    replyAvatar: {
      width: 30,
      height: 30,
      borderRadius: 30,
      marginRight: 10,
      marginTop: 10,
      marginLeft: 30,
      position: "relative",
      top: -10,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 50,
      marginRight: 10,
      marginTop: 10,
      position: "relative",
      backgroundColor: "white",
      top: -10,
    },
    block: {
      flex: 1,
      flexDirection: "column",
    },
    blockHeader: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingRight: 10,
    },
    blockHeaderInfo: {
      flexDirection: "column",
    },
    blockHeaderUsername: {
      fontSize: 13,
      color: y.colors.secondary,
    },
    blockHeaderLevel: {
      fontSize: 12,
      paddingTop: 1,
    },
    blockHeaderDate: {
      fontSize: 13,
      color: "#7F7F7F",
    },
    blockContent: {
      color: "#7F7F7F",
    },
  });
}
