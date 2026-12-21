/*!
 * module 2025
 * deps: [1,155,156,157,159,162,55,2,2020,410,650,2026,651,805,718,729]
 */
export default function __module_2025__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    c = t(r(d[3])),
    l = t(r(d[4])),
    s = t(r(d[5])),
    u = M(r(d[6])),
    f = r(d[7]),
    p = r(d[8]),
    h = r(d[9]),
    v = M(r(d[10])),
    y = t(r(d[11])),
    S = r(d[12]),
    b = t(r(d[13])),
    D = t(r(d[14])),
    k = r(d[15]);
  function A(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      x = new WeakMap();
    return (A = function (z) {
      return z ? x : q;
    })(j);
  }
  function M(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var x = A(q);
    if (x && x.has(j)) return x.get(j);
    var z = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var C in j)
      if ("default" !== C && Object.prototype.hasOwnProperty.call(j, C)) {
        var E = B ? Object.getOwnPropertyDescriptor(j, C) : null;
        E && (E.get || E.set) ? Object.defineProperty(z, C, E) : (z[C] = j[C]);
      }
    return (z.default = j), x && x.set(j, z), z;
  }
  function O() {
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
  var _ = (function (j) {
      c.default(B, j);
      var q,
        x,
        z =
          ((q = B),
          (x = O()),
          function () {
            var C,
              E = s.default(q);
            if (x) {
              var F = s.default(this).constructor;
              C = Reflect.construct(E, arguments, F);
            } else C = E.apply(this, arguments);
            return l.default(this, C);
          });
      function B(C) {
        var E;
        return (
          n.default(this, B),
          ((E = z.call(this, C)).initData = function () {
            E.props.achievement(
              v.API_TASKS_LIST,
              {
                task_id: E.state.activeCard,
                type: E.state.selected,
                filter: E.state.filter,
              },
              true
            );
          }),
          (E.setBadgeSorting = function (F) {
            E.setState(
              {
                isSorting: F,
              },
              function () {}
            );
          }),
          (E.setAchievementSelecting = function (F) {
            E.setState(
              {
                selected: F,
              },
              function () {
                E.initData();
              }
            );
          }),
          (E.setAchievementFilterSelecting = function (F) {
            E.setState(
              {
                filter: F,
              },
              function () {
                E.initData();
              }
            );
          }),
          (E.setIsDragging = function (F) {
            E.setState(
              {
                isDragging: F,
              },
              function () {
                E.props._setIsDragging(F);
              }
            );
          }),
          (E.state = {
            isAllLoaded: false,
            selected: "",
          }),
          E
        );
      }
      return (
        o.default(B, [
          {
            key: "componentDidUpdate",
            value: function (C) {
              var E = this.props.Member;
              !C.Member.isLogin && E.isLogin && this.initData();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              this.props.Member.isLogin && this.initData();
            },
          },
          {
            key: "render",
            value: function () {
              var C,
                E = this.props,
                F = E.Member,
                G = E.scrollEnabled,
                H = E.Achievement;
              return F.isLogin
                ? null != (C = H.achievementList) && C.list
                  ? u.default.createElement(y.default, {
                      isAllLoaded: this.state.isAllLoaded,
                      scrollEnabled: G,
                      setBadgeSorting: this.setBadgeSorting,
                      setAchievementSelecting: this.setAchievementSelecting,
                      setAchievementFilterSelecting: this.setAchievementFilterSelecting,
                      setIsDragging: this.setIsDragging,
                    })
                  : u.default.createElement(b.default, {
                      customStyle: {
                        top: 200,
                      },
                    })
                : u.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center",
                          height: 0.4 * D.default.window.height,
                          backgroundColor: "white",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: k.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    u.default.createElement(
                      f.Text,
                      {
                        style: [
                          {
                            fontSize: 16,
                          },
                          "1" === g.darkMode
                            ? {
                                color: k.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      S.lang("請先登入")
                    )
                  );
            },
          },
        ]),
        B
      );
    })(u.Component),
    w = h.connect(
      function (j) {
        return {
          Member: j.Member,
          Achievement: j.Achievement,
        };
      },
      {
        achievement: p.achievement,
      }
    )(_);
  e.default = w;
}
