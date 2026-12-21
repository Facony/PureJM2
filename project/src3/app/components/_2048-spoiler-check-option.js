/*!
 * module 2048
 * deps: [1,155,156,157,159,162,55,2,810,718,825,729,1427,651]
 */
export default function __module_2048__(g, r, i, a, m, e, d) {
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
    f = T(r(d[6])),
    s = r(d[7]),
    h = t(r(d[8])),
    p = t(r(d[9])),
    y = T(r(d[10])),
    v = r(d[11]),
    w = t(r(d[12])),
    B = r(d[13]);
  function x(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (x = function (A) {
      return A ? z : q;
    })(j);
  }
  function T(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = x(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      D = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var E in j)
      if ("default" !== E && Object.prototype.hasOwnProperty.call(j, E)) {
        var F = D ? Object.getOwnPropertyDescriptor(j, E) : null;
        F && (F.get || F.set) ? Object.defineProperty(A, E, F) : (A[E] = j[E]);
      }
    return (A.default = j), z && z.set(j, A), A;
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
  var C = (function (j) {
    l.default(D, j);
    var q,
      z,
      A =
        ((q = D),
        (z = k()),
        function () {
          var E,
            F = c.default(q);
          if (z) {
            var G = c.default(this).constructor;
            E = Reflect.construct(F, arguments, G);
          } else E = F.apply(this, arguments);
          return u.default(this, E);
        });
    function D() {
      var E;
      n.default(this, D);
      for (var F = arguments.length, G = new Array(F), H = 0; H < F; H++)
        G[H] = arguments[H];
      return (
        ((E = A.call.apply(A, [this].concat(G))).state = {
          checkBoxValue: false,
        }),
        (E.onChangeCheck = function () {
          var I = E.state.checkBoxValue;
          E.setState(
            {
              checkBoxValue: !I,
            },
            function () {
              !I && E.props.setSpoiled("2"), I && E.props.setSpoiled("1");
            }
          );
        }),
        E
      );
    }
    return (
      o.default(D, [
        {
          key: "render",
          value: function () {
            var E = this,
              F = this.props,
              G = F.title,
              H = (F.icon, F.rightButtonFunction),
              I = F.rightButtonText,
              J = F.rightButtonIcon,
              K = F.rightButtonIconStyle,
              L = F.headerStyle,
              M = F.handleBackButtonClick,
              N = F.checkBox,
              O = this.state.checkBoxValue;
            return f.default.createElement(
              s.View,
              {
                style: [b.header, null != L ? L : {}],
              },
              f.default.createElement(
                s.TouchableOpacity,
                {
                  style: b.headerLeft,
                  onPress: function () {
                    M
                      ? (M(),
                        setTimeout(function () {
                          return y.goBack();
                        }, 50))
                      : y.goBack();
                  },
                },
                f.default.createElement(h.default, {
                  style: {
                    marginLeft: 5,
                  },
                  name: "arrow-left",
                  color: "#ececec",
                  size: 24,
                })
              ),
              f.default.createElement(
                s.View,
                {
                  style: [
                    b.headerTitle,
                    {
                      width: N ? "50%" : H ? "75%" : "90%",
                    },
                  ],
                },
                f.default.createElement(
                  s.Text,
                  {
                    style: {
                      color: "white",
                    },
                    numberOfLines: 1,
                  },
                  G
                )
              ),
              N &&
                f.default.createElement(
                  f.default.Fragment,
                  null,
                  f.default.createElement(w.default, {
                    boxType: "square",
                    style: {
                      marginTop: "auto",
                      marginBottom: "auto",
                    },
                    value: O,
                    tintColors: {
                      true: "white",
                      false: "white",
                    },
                    onChange: function () {
                      return E.onChangeCheck();
                    },
                  }),
                  f.default.createElement(
                    s.Text,
                    {
                      style: {
                        color: "white",
                        marginTop: "auto",
                        marginBottom: "auto",
                      },
                    },
                    B.lang("有劇透")
                  )
                ),
              H &&
                f.default.createElement(
                  s.TouchableOpacity,
                  {
                    style: b.headerRight,
                    onPress: function () {
                      return H();
                    },
                  },
                  J &&
                    f.default.createElement(h.default, {
                      size: 24,
                      name: "" + J,
                      style: [b.headerRightText, null != K ? K : {}],
                    }),
                  I &&
                    f.default.createElement(
                      s.Text,
                      {
                        style: b.headerRightText,
                      },
                      I
                    )
                )
            );
          },
        },
      ]),
      D
    );
  })(f.Component);
  e.default = C;
  var b = s.StyleSheet.create({
    header: {
      zIndex: 2,
      backgroundColor: v.colors.main,
      width: p.default.window.width,
      height: 45,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingLeft: 5,
      paddingRight: 7,
    },
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTitle: {
      justifyContent: "center",
    },
    headerRight: {
      justifyContent: "center",
      width: "15%",
    },
    headerRightText: {
      color: v.colors.secondary,
      paddingLeft: 15,
      paddingTop: 10,
      paddingRight: 5,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
      textAlign: "right",
    },
  });
}
