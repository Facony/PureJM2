/*!
 * module 2017
 * deps: [1,155,156,157,159,162,55,410,1425,2,2018,650,651,2020,718,729]
 */
export default function __module_2017__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    u = t(r(d[5])),
    f = D(r(d[6])),
    c = r(d[7]),
    v = r(d[8]),
    p = r(d[9]),
    h = t(r(d[10])),
    y = D(r(d[11])),
    b = r(d[12]),
    _ = r(d[13]),
    L = t(r(d[14])),
    M = r(d[15]);
  function k(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      w = new WeakMap();
    return (k = function (x) {
      return x ? w : q;
    })(j);
  }
  function D(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var w = k(q);
    if (w && w.has(j)) return w.get(j);
    var x = {},
      z = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var B in j)
      if ("default" !== B && Object.prototype.hasOwnProperty.call(j, B)) {
        var C = z ? Object.getOwnPropertyDescriptor(j, B) : null;
        C && (C.get || C.set) ? Object.defineProperty(x, B, C) : (x[B] = j[B]);
      }
    return (x.default = j), w && w.set(j, x), x;
  }
  function F() {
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
  var A = (function (j) {
      l.default(z, j);
      var q,
        w,
        x =
          ((q = z),
          (w = F()),
          function () {
            var B,
              C = u.default(q);
            if (w) {
              var E = u.default(this).constructor;
              B = Reflect.construct(C, arguments, E);
            } else B = C.apply(this, arguments);
            return s.default(this, B);
          });
      function z(B) {
        var C;
        return (
          o.default(this, z),
          ((C = x.call(this, B)).setFolderId = function (E) {
            C.setState(
              {
                folder_id: E,
                page: 1,
              },
              function () {
                C.initData();
              }
            );
          }),
          (C.setSort = function (E) {
            var G = C.props.Member;
            p.AsyncStorage.setItem("member_album_favorite_sort", E, function () {
              C.setState(
                {
                  sort: E,
                  page: 1,
                },
                function () {
                  G.isLogin && C.initData();
                }
              );
            });
          }),
          (C.initData = function () {
            C.props.favorite(
              y.API_FAVORITE_LIST,
              {
                page: C.state.page,
                folder_id: C.state.folder_id,
                o: C.state.sort,
              },
              true
            );
          }),
          (C.state = {
            page: 1,
            isModalVisible: true,
            currentFavoriteId: 0,
            isRefreshing: false,
            isAllLoaded: false,
            folder_id: 0,
            sort: "mr",
          }),
          C
        );
      }
      return (
        n.default(z, [
          {
            key: "componentDidUpdate",
            value: function (B) {
              var C,
                E,
                G,
                H = this.props,
                J = H.Favorite,
                K = H.Member;
              B.Favorite.isLoading ||
                true !== J.isLoading ||
                ((null == (C = J.favoriteList)
                  ? void 0
                  : null == (E = C.list)
                  ? void 0
                  : E.length) >=
                  parseInt(null == (G = J.favoriteList) ? void 0 : G.total) &&
                  this.setState({
                    isAllLoaded: true,
                  })),
                !B.Member.isLogin && K.isLogin && this.initData();
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              var B = this;
              p.AsyncStorage.getItem("member_album_favorite_sort").then(function (C) {
                B.setSort(null != C ? C : "mr");
              });
            },
          },
          {
            key: "render",
            value: function () {
              var B,
                C = this.props,
                E = C.Favorite,
                G = C.Member,
                H = C.scrollEnabled;
              return f.default.createElement(
                f.default.Fragment,
                null,
                G.isLogin
                  ? (null == (B = E.favoriteList) ? void 0 : B.list) &&
                      f.default.createElement(h.default, {
                        list: E.favoriteList.list,
                        isAllLoaded: this.state.isAllLoaded,
                        scrollEnabled: H,
                        cardActionType: "removeFavorite",
                        refreshData: this.initData,
                        setFolderId: this.setFolderId,
                        setSort: this.setSort,
                        sort: this.state.sort,
                        folder_id: this.state.folder_id,
                      })
                  : f.default.createElement(
                      p.View,
                      {
                        style: [
                          {
                            flex: 1,
                            justifyContent: "center",
                            alignItems: "center",
                            height: 0.4 * L.default.window.height,
                            backgroundColor: "white",
                          },
                          "1" === g.darkMode
                            ? {
                                backgroundColor: M.colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: [
                            {
                              fontSize: 16,
                            },
                            "1" === g.darkMode
                              ? {
                                  color: M.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        b.lang("請先登入")
                      )
                    )
              );
            },
          },
        ]),
        z
      );
    })(f.Component),
    I = c.connect(
      function (j) {
        return {
          Member: j.Member,
          Favorite: j.Favorite,
          Achievement: j.Achievement,
        };
      },
      {
        favorite: v.favorite,
        achievement: _.achievement,
      }
    )(A);
  e.default = I;
}
