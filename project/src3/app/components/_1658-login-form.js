/*!
 * module 1658
 * deps: [1,155,156,157,159,162,55,2,651,729]
 */
export default function __module_1658__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    u = t(r(d[3])),
    c = t(r(d[4])),
    l = t(r(d[5])),
    f = (function (j, k) {
      if (!k && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var q = y(k);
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
    p = r(d[8]),
    h = r(d[9]);
  function y(j) {
    if ("function" != typeof WeakMap) return null;
    var k = new WeakMap(),
      q = new WeakMap();
    return (y = function (w) {
      return w ? q : k;
    })(j);
  }
  function v() {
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
  var b = (function (j) {
    u.default(x, j);
    var k,
      q,
      w =
        ((k = x),
        (q = v()),
        function () {
          var z,
            A = l.default(k);
          if (q) {
            var B = l.default(this).constructor;
            z = Reflect.construct(A, arguments, B);
          } else z = A.apply(this, arguments);
          return c.default(this, z);
        });
    function x(z) {
      var A;
      return (
        n.default(this, x),
        ((A = w.call(this, z)).state = {
          commentText: "",
        }),
        (A.input = f.default.createRef({})),
        A
      );
    }
    return (
      o.default(x, [
        {
          key: "render",
          value: function () {
            var z = this,
              A = this.props,
              B = A.item,
              C = A.sendComment,
              D = A.setReplyEditing,
              E = A.isReplyEditing,
              F = A.isLogin,
              G = A.toggleLoginModal;
            return f.default.createElement(
              s.TouchableOpacity,
              {
                onPress: function () {
                  return F ? z.input.focus() : G();
                },
                style: {
                  width: "90%",
                },
              },
              f.default.createElement(
                s.View,
                {
                  pointerEvents: E ? "auto" : "none",
                },
                f.default.createElement(s.TextInput, {
                  ref: function (H) {
                    return (z.input = H);
                  },
                  placeholder: p.lang("給個回應"),
                  placeholderTextColor: "1" === g.darkMode ? "white" : "black",
                  dismiss: true,
                  contextMenuHidden: true,
                  disableFullscreenUI: true,
                  onFocus: function () {
                    return D(true);
                  },
                  onEndEditing: function () {
                    D(false, z.state.commentText),
                      z.setState({
                        commentText: "",
                      });
                  },
                  onChangeText: function (H) {
                    z.setState({
                      commentText: H,
                    });
                  },
                  onSubmitEditing: function () {
                    C(B, z.state.commentText),
                      z.setState({
                        commentText: "",
                      });
                  },
                  style: [
                    {
                      width: "100%",
                      height: 40,
                      borderRadius: 10,
                      paddingLeft: 5,
                      backgroundColor: "white",
                      borderColor: "transparent",
                      borderWidth: 1,
                    },
                    "1" === g.darkMode
                      ? {
                          backgroundColor: h.colors.backgroundDark,
                          color: "white",
                        }
                      : {},
                  ],
                })
              )
            );
          },
        },
      ]),
      x
    );
  })(f.Component);
  e.default = b;
}
