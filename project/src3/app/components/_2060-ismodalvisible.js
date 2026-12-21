/*!
 * module 2060
 * deps: []
 */
export default function __module_2060__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var l = t(r(d[1])),
    o = t(r(d[2])),
    s = t(r(d[3])),
    n = t(r(d[4])),
    c = t(r(d[5])),
    u = t(r(d[6])),
    f = k(r(d[7])),
    p = r(d[8]),
    y = r(d[9]),
    h = t(r(d[10])),
    v = r(d[11]),
    b = k(r(d[12])),
    F = t(r(d[13])),
    M = r(d[14]),
    S = t(r(d[15])),
    E = r(d[16]),
    O = r(d[17]),
    T = r(d[18]),
    w = t(r(d[19])),
    R = r(d[20]),
    _ = t(r(d[21]));
  function V(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (V = function (A) {
      return A ? z : q;
    })(j);
  }
  function k(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = V(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var C in j)
      if ("default" !== C && Object.prototype.hasOwnProperty.call(j, C)) {
        var D = B ? Object.getOwnPropertyDescriptor(j, C) : null;
        D && (D.get || D.set) ? Object.defineProperty(A, C, D) : (A[C] = j[C]);
      }
    return (A.default = j), z && z.set(j, A), A;
  }
  function x() {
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
  var P = (function (j) {
      n.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = x()),
          function () {
            var C,
              D = u.default(q);
            if (z) {
              var G = u.default(this).constructor;
              C = Reflect.construct(D, arguments, G);
            } else C = D.apply(this, arguments);
            return c.default(this, C);
          });
      function B() {
        var C;
        o.default(this, B);
        for (var D = arguments.length, G = new Array(D), H = 0; H < D; H++)
          G[H] = arguments[H];
        return (
          ((C = A.call.apply(A, [this].concat(G))).state = {
            isFavorite: C.props.data.is_favorite,
            isModalVisible: false,
            loading: false,
            selected: M.lang("選擇資料夾"),
            isModalFileVisible: false,
            select_all: false,
            selectedTags: [],
            hot_tags:
              [].concat(
                l.default(C.props.data.tags || []),
                l.default(C.props.data.author || [])
              ) || [],
          }),
          (C.toggleModal = function () {
            C.setState({
              isModalVisible: !C.state.isModalVisible,
            });
          }),
          (C.setModalFileState = function (J) {
            C.setState({
              isModalFileVisible: J,
            });
          }),
          (C.sendMoveFolder = function () {
            var J = C.state,
              K = J.selected,
              L = J.selectedTags,
              N = L.join(",");
            K !== M.lang("選擇資料夾") &&
              w.default.fetchPost(
                b.API_FAVORITE_FOLDER,
                {
                  type: "move",
                  folder_id: C.state.selected,
                  aid: C.props.data.id,
                },
                function (Q) {
                  var U = Q.data.msg,
                    W = "fail" === Q.data.status ? "danger" : "success",
                    X = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: W,
                    };
                  "success" === W && (C.setModalFileState(false), g.toastTop.show(U, X)),
                    "danger" === W && C.toast.show(U, X);
                }
              ),
              L.length > 0 &&
                w.default.fetchPost(
                  b.API_TAGS_FAVORITE_UPDATE,
                  {
                    type: "add",
                    tags: N,
                  },
                  function (Q) {
                    var U = Q.data.msg,
                      W = "fail" === Q.data.status ? "danger" : "success",
                      X = {
                        duration: 3000,
                        style: {
                          padding: 0,
                          zIndex: 9999,
                        },
                        textStyle: {
                          fontSize: 16,
                        },
                        type: W,
                      };
                    "success" === W &&
                      (C.setModalFileState(false), g.toastTop.show(U, X)),
                      "danger" === W && C.toast.show(U, X);
                  }
                );
          }),
          (C.selectAll = function () {
            var J = C.state.select_all,
              K = C.props.data,
              L = J ? [] : [].concat(l.default(K.tags || []), l.default(K.author || []));
            C.setState({
              select_all: !J,
              selectedTags: L,
            });
          }),
          (C.selectTags = function (J) {
            var K = C.state,
              L = K.selectedTags,
              N = K.hot_tags,
              Q = l.default(L),
              U = Q.indexOf(J);
            -1 === U ? Q.push(J) : Q.splice(U, 1),
              C.setState({
                selectedTags: Q,
              });
            C.props.data;
            var W = Q.length === N.length;
            C.setState({
              select_all: W,
            });
          }),
          C
        );
      }
      return (
        s.default(B, [
          {
            key: "componentDidUpdate",
            value: function (C, D) {
              var G = this,
                H = this.state.isModalFileVisible,
                J = this.props,
                K = J.Favorite,
                L = J.Member;
              J.data;
              if (
                (true === C.Favorite.isAddOrRemoveLoading &&
                  false === K.isAddOrRemoveLoading &&
                  this.state.loading &&
                  this.setState(
                    {
                      loading: false,
                    },
                    function () {
                      var W =
                          200 === K.addOrRemoveResult.code
                            ? K.addOrRemoveResult.data.msg
                            : K.addOrRemoveResult.errorMsg,
                        X = {
                          duration: 3000,
                          style: {
                            padding: 0,
                            zIndex: 9999,
                          },
                          textStyle: {
                            fontSize: 16,
                          },
                          type:
                            K.addOrRemoveResult.errorMsg ||
                            "remove" === K.addOrRemoveResult.data.type
                              ? "danger"
                              : "success",
                        };
                      switch (K.addOrRemoveResult.data.type) {
                        case "add":
                          G.setState({
                            isFavorite: true,
                          });
                          break;
                        case "remove":
                          G.setState({
                            isFavorite: false,
                          });
                          break;
                        case "auth_fail":
                          G.toggleModal();
                      }
                      g.toastTop.show(W, X);
                    }
                  ),
                C.Member.isMoveFolderLoading && !L.isMoveFolderLoading)
              ) {
                var N =
                    200 === L.moveFolderInfo.code
                      ? L.moveFolderInfo.data.msg
                      : L.moveFolderInfo.errorMsg,
                  Q = 200 !== L.moveFolderInfo.code ? "danger" : "success",
                  U = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: Q,
                  };
                "success" === Q && this.setModalFileState(false), g.toastTop.show(N, U);
              }
              true === D.isModalFileVisible &&
                false === H &&
                this.setState({
                  selected: M.lang("選擇資料夾"),
                  selectedTags: [],
                });
            },
          },
          {
            key: "onValueChange",
            value: function (C) {
              this.setState({
                selected: C,
              });
            },
          },
          {
            key: "render",
            value: function () {
              var C = this,
                D = this.props,
                G = D.addOrRemoveFavorite,
                H = D.Favorite,
                J = D.size,
                K = D.containerStyle,
                L = D.textStyle,
                N = D.iconStyle,
                Q = D.data,
                U = D.color,
                W = D.Member,
                X = D.style,
                Y = this.state,
                Z = Y.isModalFileVisible,
                aa = Y.folder_list,
                ab = Y.select_all,
                ac = Y.hot_tags;
              return f.default.createElement(
                f.default.Fragment,
                null,
                f.default.createElement(
                  p.TouchableOpacity,
                  {
                    style: X,
                    onPress: function () {
                      W.isLogin &&
                        void 0 === C.state.folder_list &&
                        w.default.fetchGet(b.API_FAVORITE_LIST, {}, function (ad) {
                          var ae = ad.data.folder_list;
                          C.setState({
                            folder_list: ae,
                          });
                        }),
                        C.setState(
                          {
                            loading: true,
                          },
                          function () {
                            !H.isAddOrRemoveLoading &&
                              G(
                                b.API_FAVORITE_LIST,
                                {
                                  aid: Q.id,
                                },
                                true
                              );
                          }
                        ),
                        C.setState(
                          !C.state.isFavorite && C.props.Member.isLogin
                            ? {
                                isModalFileVisible: true,
                              }
                            : {
                                isModalFileVisible: false,
                              }
                        );
                    },
                  },
                  f.default.createElement(
                    p.View,
                    {
                      style: null != K ? K : {},
                    },
                    this.state.isFavorite
                      ? f.default.createElement(h.default, {
                          style: null != N ? N : {},
                          name: "bookmark",
                          color: null != U ? U : "",
                          size: null != J ? J : 17,
                          solid: true,
                        })
                      : f.default.createElement(h.default, {
                          style: null != N ? N : {},
                          name: "bookmark",
                          color: null != U ? U : "",
                          size: null != J ? J : 17,
                        }),
                    f.default.createElement(
                      p.Text,
                      {
                        style: [
                          null != L ? L : {},
                          "1" === g.darkMode
                            ? {
                                color: T.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      M.lang("收藏")
                    )
                  )
                ),
                f.default.createElement(F.default, {
                  isModalVisible: this.state.isModalVisible,
                  toggleModal: this.toggleModal,
                }),
                f.default.createElement(
                  S.default,
                  {
                    isVisible: Z,
                    onSwipeComplete: function () {
                      return C.setModalFileState(false);
                    },
                  },
                  f.default.createElement(_.default, {
                    ref: function (ad) {
                      return (C.toast = ad);
                    },
                    placement: "top",
                  }),
                  f.default.createElement(
                    p.View,
                    {
                      style: {
                        backgroundColor: "white",
                        justifyContent: "center",
                        padding: 20,
                      },
                    },
                    f.default.createElement(
                      p.TouchableOpacity,
                      {
                        title: "Hide modal",
                        onPress: function () {
                          return C.setModalFileState(false);
                        },
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: {
                            textAlign: "right",
                          },
                        },
                        f.default.createElement(h.default, {
                          style: [E.mainStyle.headerGift],
                          name: "times",
                          size: 20,
                          color: "black",
                        })
                      )
                    ),
                    f.default.createElement(
                      p.Text,
                      {
                        style: {
                          fontSize: 16,
                        },
                      },
                      M.lang("請選擇收藏資料夾:")
                    ),
                    f.default.createElement(
                      O.Form,
                      null,
                      f.default.createElement(
                        O.Picker,
                        {
                          note: true,
                          mode: "dropdown",
                          style: {
                            width: 200,
                          },
                          selectedValue: this.state.selected,
                          onValueChange: this.onValueChange.bind(this),
                        },
                        f.default.createElement(O.Picker.Item, {
                          label: M.lang("選擇資料夾"),
                          value: M.lang("選擇資料夾"),
                        }),
                        aa &&
                          aa.map(function (ad, ae) {
                            return f.default.createElement(O.Picker.Item, {
                              key: ae,
                              label: ad.name,
                              value: ad.FID,
                            });
                          })
                      ),
                      "android" === p.Platform.OS &&
                        f.default.createElement(
                          p.Text,
                          {
                            style: {
                              width: "100%",
                              height: 60,
                              position: "absolute",
                              bottom: 0,
                              left: 0,
                            },
                          },
                          "\x20"
                        )
                    ),
                    f.default.createElement(R.Divider, {
                      style: {
                        width: "100%",
                        height: 3,
                      },
                    }),
                    f.default.createElement(
                      p.View,
                      {
                        style: {
                          marginVertical: 15,
                        },
                      },
                      f.default.createElement(
                        p.TouchableOpacity,
                        {
                          onPress: this.selectAll,
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        f.default.createElement(h.default, {
                          name: ab ? "check-square" : "square",
                          color: T.colors.secondary,
                          size: 20,
                        }),
                        f.default.createElement(
                          p.Text,
                          {
                            style: {
                              marginLeft: 5,
                            },
                          },
                          M.lang("收藏全部標籤")
                        )
                      ),
                      f.default.createElement(
                        p.View,
                        {
                          style: {
                            flexDirection: "row",
                            marginTop: 10,
                            flexWrap: "wrap",
                          },
                        },
                        ac.map(function (ad, ae) {
                          var af = C.state.selectedTags.includes(ad);
                          return f.default.createElement(
                            p.TouchableOpacity,
                            {
                              key: ae,
                              style: [
                                {
                                  borderWidth: 1,
                                  borderRadius: 5,
                                  paddingHorizontal: 6,
                                  paddingVertical: 4,
                                  marginRight: 5,
                                  marginBottom: 5,
                                },
                                af
                                  ? {
                                      borderColor: T.colors.secondary,
                                      backgroundColor: T.colors.secondary,
                                    }
                                  : {
                                      borderColor: T.colors.tertiary,
                                      backgroundColor: "white",
                                    },
                              ],
                              onPress: function () {
                                return C.selectTags(ad);
                              },
                            },
                            f.default.createElement(
                              p.Text,
                              {
                                style: af
                                  ? {
                                      color: "white",
                                    }
                                  : {
                                      color: T.colors.tertiary,
                                    },
                              },
                              "#" + ad
                            )
                          );
                        })
                      )
                    ),
                    f.default.createElement(
                      p.TouchableOpacity,
                      {
                        onPress: function () {
                          return C.sendMoveFolder();
                        },
                        style: {
                          width: "100%",
                          backgroundColor: T.colors.secondary,
                        },
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: {
                            color: "white",
                            fontSize: 14,
                            textAlign: "center",
                            marginVertical: 10,
                          },
                        },
                        M.lang("確認")
                      )
                    )
                  )
                )
              );
            },
          },
        ]),
        B
      );
    })(f.Component),
    I = v.connect(
      function (j) {
        return {
          Favorite: j.Favorite,
          Member: j.Member,
        };
      },
      {
        addOrRemoveFavorite: y.addOrRemoveFavorite,
      }
    )(P);
  e.default = I;
}
