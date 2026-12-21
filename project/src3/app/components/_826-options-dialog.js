/*!
 * module 826
 * deps: [1,155,156,157,159,162,55,2,810,827,729,852,718,651]
 */
export default function __module_826__(g, r, i, a, m, e, d) {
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
    s = (function (j, q) {
      if (!q && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var x = V(q);
      if (x && x.has(j)) return x.get(j);
      var z = {},
        A = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var B in j)
        if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
          var D = A ? Object.getOwnPropertyDescriptor(j, B) : null;
          D && (D.get || D.set) ? Object.defineProperty(z, B, D) : (z[B] = j[B]);
        }
      (z.default = j), x && x.set(j, z);
      return z;
    })(r(d[6])),
    f = r(d[7]),
    p = t(r(d[8])),
    h = t(r(d[9])),
    y = r(d[10]),
    b = t(r(d[11])),
    v = t(r(d[12])),
    w = r(d[13]);
  function V(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (V = function (z) {
      return z ? x : q;
    })(j);
  }
  function C() {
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
  var k = (function (j) {
    l.default(A, j);
    var q,
      x,
      z =
        ((q = A),
        (x = C()),
        function () {
          var B,
            D = c.default(q);
          if (x) {
            var F = c.default(this).constructor;
            B = Reflect.construct(D, arguments, F);
          } else B = D.apply(this, arguments);
          return u.default(this, B);
        });
    function A() {
      var B, D;
      n.default(this, A);
      for (var F = arguments.length, G = new Array(F), H = 0; H < F; H++)
        G[H] = arguments[H];
      return (
        ((D = z.call.apply(z, [this].concat(G))).state = {
          currentValue: "",
          ignoreConfirm: null != (B = D.props.ignoreConfirm) && B,
        }),
        (D.onChangeValue = function (I) {
          D.state.ignoreConfirm
            ? (D.setState({
                currentValue: I,
              }),
              D.props.confirmCallback(I),
              D.props.toggleModal())
            : D.setState({
                currentValue: I,
              });
        }),
        D
      );
    }
    return (
      o.default(A, [
        {
          key: "componentDidMount",
          value: function () {
            (this._isMounted = true),
              this.setState({
                currentValue: this.props.currentValue,
              });
          },
        },
        {
          key: "componentWillUnmount",
          value: function () {
            this._isMounted = false;
          },
        },
        {
          key: "componentDidUpdate",
          value: function (B) {
            B.currentValue !== this.props.currentValue &&
              this.state.currentValue !== this.props.currentValue &&
              this._isMounted &&
              this.setState({
                currentValue: this.props.currentValue,
              });
          },
        },
        {
          key: "render",
          value: function () {
            var B = this,
              D = this.props,
              F = D.isModalVisible,
              G = D.containerStyle,
              H = D.titleStyle,
              I = D.toggleModal,
              J = D.options,
              K = D.confirmCallback,
              L = D.confirmText,
              M = D.cancelText,
              N = D.title,
              O = D.content,
              P = D.type,
              Q = this.state.currentValue;
            return s.default.createElement(
              h.default,
              {
                isVisible: F,
                onSwipeComplete: this.close,
                useNativeDriver: true,
              },
              s.default.createElement(
                f.View,
                {
                  style: [E.mainContainer, null != G ? G : {}],
                },
                s.default.createElement(
                  f.TouchableOpacity,
                  {
                    onPress: I,
                    style: E.closeBtn,
                  },
                  s.default.createElement(p.default, {
                    name: "times",
                    size: 20,
                    color: P && "html" === P ? "black" : "white",
                  })
                ),
                N &&
                  s.default.createElement(
                    f.View,
                    {
                      style: {
                        padding: 15,
                      },
                    },
                    s.default.createElement(
                      f.Text,
                      {
                        style: [E.mainTitle, null != H ? H : {}],
                      },
                      N
                    )
                  ),
                J &&
                  s.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginVertical: 10,
                        flexWrap: "wrap",
                        paddingHorizontal: 20,
                        justifyContent: "center",
                      },
                    },
                    J.map(function (R, S) {
                      return s.default.createElement(
                        f.TouchableHighlight,
                        {
                          key: S,
                          style: {
                            margin: 5,
                          },
                          onPress: function () {
                            return B.onChangeValue(R.key);
                          },
                        },
                        s.default.createElement(
                          f.Text,
                          {
                            style: [
                              E.optionsButton,
                              R.key === Q ? E.optionsActiveButton : {},
                            ],
                          },
                          R.title
                        )
                      );
                    })
                  ),
                P && "html" === P
                  ? s.default.createElement(
                      f.ScrollView,
                      {
                        style: {
                          flexGrow: 1,
                        },
                        contentContainerStyle: {
                          padding: 20,
                        },
                      },
                      s.default.createElement(b.default, {
                        source: O,
                        contentWidth: 0.9 * v.default.window.width - 40,
                      })
                    )
                  : O &&
                      s.default.createElement(
                        f.View,
                        {
                          style: {
                            padding: 20,
                          },
                        },
                        s.default.createElement(
                          f.Text,
                          {
                            style: [
                              {
                                color: "white",
                              },
                            ],
                          },
                          O
                        )
                      ),
                "html" !== P &&
                  s.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginVertical: 15,
                      },
                    },
                    !this.state.ignoreConfirm &&
                      s.default.createElement(
                        f.TouchableHighlight,
                        {
                          style: {
                            marginHorizontal: 5,
                          },
                          onPress: function () {
                            return K(Q);
                          },
                        },
                        s.default.createElement(
                          f.Text,
                          {
                            style: [
                              E.confirmButton,
                              M
                                ? {
                                    backgroundColor: "transparent",
                                  }
                                : {},
                            ],
                          },
                          null != L ? L : w.lang("確認")
                        )
                      ),
                    M &&
                      s.default.createElement(
                        f.TouchableHighlight,
                        {
                          style: {
                            marginHorizontal: 5,
                          },
                          onPress: I,
                        },
                        s.default.createElement(
                          f.Text,
                          {
                            style: E.confirmButton,
                          },
                          null != M ? M : w.lang("取消")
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
  })(s.Component);
  e.default = k;
  var E = f.StyleSheet.create({
    mainContainer: {
      backgroundColor: y.colors.main,
      maxHeight: "90%",
      borderRadius: 3,
      justifyContent: "center",
      alignItems: "center",
    },
    mainTitle: {
      color: "white",
      fontSize: 18,
      textAlign: "center",
      fontWeight: "bold",
    },
    closeBtn: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 15,
      zIndex: 99,
    },
    optionsButton: {
      backgroundColor: "transparent",
      color: "white",
      padding: 10,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: y.colors.secondary,
      overflow: "hidden",
    },
    optionsActiveButton: {
      backgroundColor: y.colors.secondary,
    },
    confirmButton: {
      backgroundColor: y.colors.secondary,
      color: "white",
      paddingHorizontal: 20,
      paddingVertical: 5,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: y.colors.secondary,
      overflow: "hidden",
    },
  });
}
