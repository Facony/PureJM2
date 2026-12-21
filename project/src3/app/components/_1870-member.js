/*!
 * module 1870
 * deps: [1,155,156,157,159,162,55,2,729,1639,651,410]
 */
export default function __module_1870__(g, r, i, a, m, e, d) {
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
    c = (function (k, q) {
      if (!q && k && k.__esModule) return k;
      if (null === k || ("object" != typeof k && "function" != typeof k))
        return {
          default: k,
        };
      var x = v(q);
      if (x && x.has(k)) return x.get(k);
      var z = {},
        A = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var B in k)
        if ("default" !== B && Object.prototype.hasOwnProperty.call(k, B)) {
          var C = A ? Object.getOwnPropertyDescriptor(k, B) : null;
          C && (C.get || C.set) ? Object.defineProperty(z, B, C) : (z[B] = k[B]);
        }
      (z.default = k), x && x.set(k, z);
      return z;
    })(r(d[6])),
    s = r(d[7]),
    p = r(d[8]),
    y = t(r(d[9])),
    b = r(d[10]),
    h = r(d[11]);
  function v(k) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (v = function (z) {
      return z ? x : q;
    })(k);
  }
  function M() {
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
  var O = (function (k) {
      l.default(A, k);
      var q,
        x,
        z =
          ((q = A),
          (x = M()),
          function () {
            var B,
              C = f.default(q);
            if (x) {
              var D = f.default(this).constructor;
              B = Reflect.construct(C, arguments, D);
            } else B = C.apply(this, arguments);
            return u.default(this, B);
          });
      function A(B) {
        var C;
        return (
          n.default(this, A),
          ((C = z.call(this, B)).state = {
            isModalVisible: false,
          }),
          (C.toggleModal = function () {
            C.setState({
              isModalVisible: !C.state.isModalVisible,
            });
          }),
          C
        );
      }
      return (
        o.default(A, [
          {
            key: "render",
            value: function () {
              var B = this.state.isModalVisible,
                C = this.props,
                D = C.title,
                E = C.Member;
              return c.default.createElement(
                s.View,
                {
                  style: [
                    j.container,
                    E.isLogin
                      ? {
                          display: "none",
                        }
                      : {},
                  ],
                },
                c.default.createElement(y.default, {
                  isModalVisible: B,
                  toggleModal: this.toggleModal,
                }),
                c.default.createElement(
                  s.TouchableHighlight,
                  {
                    onPress: this.toggleModal,
                  },
                  c.default.createElement(
                    s.Text,
                    {
                      style: j.button,
                    },
                    null != D ? D : b.lang("會員登入/註冊")
                  )
                )
              );
            },
          },
        ]),
        A
      );
    })(c.Component),
    w = h.connect(function (k) {
      return {
        Member: k.Member,
      };
    }, {})(O);
  e.default = w;
  var j = s.StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
    },
    button: {
      paddingTop: 8,
      paddingBottom: 8,
      paddingLeft: 15,
      paddingRight: 15,
      backgroundColor: p.colors.secondary,
      color: "white",
      borderRadius: 6,
      overflow: "hidden",
      borderWidth: 1.1,
    },
  });
}
