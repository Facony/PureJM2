/*!
 * module 1652
 * deps: []
 */
export default function __module_1652__(g, r, i, a, m, e, d) {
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
    s = t(r(d[6])),
    f = (function (j, q) {
      if (!q && j && j.__esModule) return j;
      if (null === j || ("object" != typeof j && "function" != typeof j))
        return {
          default: j,
        };
      var x = S(q);
      if (x && x.has(j)) return x.get(j);
      var z = {},
        A = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var C in j)
        if ("default" !== C && Object.prototype.hasOwnProperty.call(j, C)) {
          var D = A ? Object.getOwnPropertyDescriptor(j, C) : null;
          D && (D.get || D.set) ? Object.defineProperty(z, C, D) : (z[C] = j[C]);
        }
      (z.default = j), x && x.set(j, z);
      return z;
    })(r(d[7])),
    p = r(d[8]),
    h = t(r(d[9])),
    y = r(d[10]),
    b = t(r(d[11])),
    v = t(r(d[12])),
    k = r(d[13]),
    w = r(d[14]);
  function S(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (S = function (z) {
      return z ? x : q;
    })(j);
  }
  function B() {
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
  var M = {
      tabStyle: {
        paddingLeft: 10,
        paddingRight: 10,
      },
      textStyle: {
        color: "white",
      },
      activeTextStyle: {
        color: "white",
      },
    },
    T = (function (j) {
      u.default(A, j);
      var q,
        x,
        z =
          ((q = A),
          (x = B()),
          function () {
            var C,
              D = s.default(q);
            if (x) {
              var E = s.default(this).constructor;
              C = Reflect.construct(D, arguments, E);
            } else C = D.apply(this, arguments);
            return c.default(this, C);
          });
      function A(C) {
        var D;
        return (
          o.default(this, A),
          ((D = z.call(this, C)).scroll = new p.Animated.Value(0)),
          (D.state = {
            showStatusBar: true,
            showNewThemeModal: false,
            currentIndex: 0,
            isBlur: false,
          }),
          D
        );
      }
      return (
        l.default(A, [
          {
            key: "componentDidUpdate",
            value: function (C, D) {},
          },
          {
            key: "componentDidMount",
            value: function () {
              var C = this;
              this._isMounted = true;
              var D = this.props,
                E = D.navigation;
              D.forum;
              (this._unsubscribe = E.addListener("focus", function () {
                C.setState(
                  {
                    showStatusBar: !C.state.showStatusBar,
                    isBlur: false,
                  },
                  function () {
                    setTimeout(function () {
                      C.setState({
                        showStatusBar: !C.state.showStatusBar,
                      });
                    }, 50);
                  }
                );
              })),
                (this._onBlur = E.addListener("blur", function () {
                  C._isMounted &&
                    C.setState({
                      isBlur: true,
                    });
                }));
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              this._unsubscribe(), this._onBlur(), (this._isMounted = false);
            },
          },
          {
            key: "render",
            value: function () {
              var C = this,
                D = this.state,
                E = D.showStatusBar;
              return (
                !D.isBlur &&
                f.default.createElement(
                  p.View,
                  {
                    style: {
                      flex: 1,
                    },
                  },
                  E &&
                    f.default.createElement(p.StatusBar, {
                      backgroundColor: w.colors.main,
                      translucent: true,
                      barStyle: "light-content",
                      hidden: false,
                    }),
                  f.default.createElement(b.default, {
                    backgroundOpacity: w.colors.main,
                  }),
                  f.default.createElement(
                    y.Tabs,
                    {
                      locked: true,
                      onChangeTab: function (F) {
                        C.setState({
                          currentIndex: F.i,
                        });
                      },
                      renderTabBar: function (F) {
                        return f.default.createElement(v.default, {
                          textFontSize: 14,
                          containerStyle: {
                            marginTop: 45,
                            height: 45,
                          },
                          inActiveColor: "white",
                          activeType: "underline",
                          activeStyle: {
                            width: "100%",
                            height: 3,
                            borderRadius: 0,
                          },
                          tabsStyle: {
                            paddingTop: 3,
                            paddingBottom: 3,
                            flexDirection: "row",
                          },
                        });
                      },
                    },
                    f.default.createElement(
                      y.Tab,
                      n.default(
                        {
                          heading: k.lang("顯示全部"),
                        },
                        M,
                        {
                          style: [
                            {
                              flex: 1,
                              paddingTop: 10,
                            },
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: w.colors.primaryDark,
                                }
                              : {},
                          ],
                        }
                      ),
                      f.default.createElement(h.default, {
                        hideFooter: true,
                        mode: "all",
                        commentOpenModal: false,
                      })
                    ),
                    f.default.createElement(
                      y.Tab,
                      n.default(
                        {
                          heading: k.lang("漫畫評論"),
                        },
                        M,
                        {
                          style: [
                            {
                              flex: 1,
                              paddingTop: 10,
                            },
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: w.colors.primaryDark,
                                }
                              : {},
                          ],
                        }
                      ),
                      f.default.createElement(h.default, {
                        hideFooter: true,
                        mode: "manhua",
                        commentOpenModal: false,
                      })
                    ),
                    f.default.createElement(
                      y.Tab,
                      n.default(
                        {
                          heading: k.lang("閒聊大廳"),
                        },
                        M,
                        {
                          style: [
                            {
                              flex: 1,
                              paddingTop: 10,
                            },
                            "1" === g.darkMode
                              ? {
                                  backgroundColor: w.colors.primaryDark,
                                }
                              : {},
                          ],
                        }
                      ),
                      f.default.createElement(h.default, {
                        listHeaderComponent: f.default.createElement(
                          p.View,
                          {
                            style: [
                              {
                                padding: 10,
                              },
                              "1" === g.darkMode
                                ? {
                                    backgroundColor: w.colors.backgroundDark,
                                  }
                                : {},
                            ],
                          },
                          f.default.createElement(
                            p.Text,
                            {
                              style:
                                "1" === g.darkMode
                                  ? {
                                      color: w.colors.textPrimaryDark,
                                    }
                                  : {},
                            },
                            k.lang("請遵守"),
                            f.default.createElement(
                              p.Text,
                              {
                                style: {
                                  color: w.colors.secondary,
                                },
                              },
                              k.lang("《社群規範》")
                            ),
                            k.lang(
                              "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
                            )
                          )
                        ),
                        hideFooter: false,
                        mode: "chat",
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
    })(f.Component);
  e.default = T;
}
