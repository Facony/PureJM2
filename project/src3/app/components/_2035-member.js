/*!
 * module 2035
 * deps: [1,155,156,157,159,162,55,2,1426,410,650,2036,651,805,718,729]
 */
export default function __module_2035__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var n = t(r(d[1])),
    o = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    u = t(r(d[5])),
    c = O(r(d[6])),
    f = r(d[7]),
    y = r(d[8]),
    p = r(d[9]),
    h = O(r(d[10])),
    v = t(r(d[11])),
    b = r(d[12]),
    L = t(r(d[13])),
    M = t(r(d[14])),
    k = r(d[15]);
  function D(q) {
    if ("function" != typeof WeakMap) return null;
    var x = new WeakMap(),
      z = new WeakMap();
    return (D = function (A) {
      return A ? z : x;
    })(q);
  }
  function O(q, x) {
    if (!x && q && q.__esModule) return q;
    if (null === q || ("object" != typeof q && "function" != typeof q))
      return {
        default: q,
      };
    var z = D(x);
    if (z && z.has(q)) return z.get(q);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var C in q)
      if ("default" !== C && Object.prototype.hasOwnProperty.call(q, C)) {
        var E = B ? Object.getOwnPropertyDescriptor(q, C) : null;
        E && (E.get || E.set) ? Object.defineProperty(A, C, E) : (A[C] = q[C]);
      }
    return (A.default = q), z && z.set(q, A), A;
  }
  function w() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (q) {
      return false;
    }
  }
  var P = (function (q) {
      l.default(B, q);
      var x,
        z,
        A =
          ((x = B),
          (z = w()),
          function () {
            var C,
              E = u.default(x);
            if (z) {
              var F = u.default(this).constructor;
              C = Reflect.construct(E, arguments, F);
            } else C = E.apply(this, arguments);
            return s.default(this, C);
          });
      function B(C) {
        var E;
        return (
          n.default(this, B),
          ((E = A.call(this, C)).initData = function () {
            E.props.history(
              h.API_HISTORY_LIST,
              {
                page: E.state.page,
              },
              true
            );
          }),
          (E.setHistoryDuring = function (F) {
            E.historyDuringMomentum = F;
          }),
          (E.state = {
            page: 1,
            isAllLoaded: false,
          }),
          (E.historyDuringMomentum = true),
          E
        );
      }
      return (
        o.default(B, [
          {
            key: "componentDidUpdate",
            value: function (C) {
              var E,
                F = this.props,
                G = F.History,
                H = F.Member;
              true === C.History.isLoading &&
                false === G.isLoading &&
                parseInt(G.historyList.total, 10) ===
                  (null == (E = G.historyList.list) ? void 0 : E.length) &&
                this.setState({
                  isAllLoaded: true,
                }),
                !C.Member.isLogin && H.isLogin && this.initData();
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
                G = E.History,
                H = E.scrollEnabled;
              return F.isLogin
                ? G.isLoading && G.historyList
                  ? c.default.createElement(L.default, {
                      customStyle: {
                        top: 200,
                      },
                    })
                  : c.default.createElement(v.default, {
                      list: G.historyList.list,
                      title:
                        "" +
                        (b.lang("目前共觀看了") +
                          (null == (C = G.historyList.list) ? void 0 : C.length) +
                          b.lang("本漫畫")),
                      isAllLoaded: this.state.isAllLoaded,
                      scrollEnabled: H,
                      cardActionType: "removeHistory",
                    })
                : c.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          flex: 1,
                          justifyContent: "center",
                          alignItems: "center",
                          height: 0.4 * M.default.window.height,
                          backgroundColor: "white",
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: k.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    c.default.createElement(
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
                      b.lang("請先登入")
                    )
                  );
            },
          },
        ]),
        B
      );
    })(c.Component),
    j = p.connect(
      function (q) {
        return {
          Member: q.Member,
          History: q.History,
        };
      },
      {
        history: y.history,
      }
    )(P);
  e.default = j;
}
