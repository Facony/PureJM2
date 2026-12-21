/*!
 * module 1424
 * deps: []
 */
export default function __module_1424__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    n = t(r(d[2])),
    l = t(r(d[3])),
    s = t(r(d[4])),
    c = t(r(d[5])),
    u = t(r(d[6])),
    f = F(r(d[7])),
    p = r(d[8]),
    h = F(r(d[9])),
    y = r(d[10]),
    v = t(r(d[11])),
    b = r(d[12]),
    S = r(d[13]),
    w = F(r(d[14])),
    _ = r(d[15]),
    E = r(d[16]),
    I = t(r(d[17])),
    T = t(r(d[18])),
    k = t(r(d[19])),
    R = t(r(d[20])),
    x = r(d[21]);
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (P = function (A) {
      return A ? z : q;
    })(j);
  }
  function F(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = P(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var D in j)
      if ("default" !== D && Object.prototype.hasOwnProperty.call(j, D)) {
        var G = B ? Object.getOwnPropertyDescriptor(j, D) : null;
        G && (G.get || G.set) ? Object.defineProperty(A, D, G) : (A[D] = j[D]);
      }
    return (A.default = j), z && z.set(j, A), A;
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
  var V = (function (j) {
      s.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = O()),
          function () {
            var D,
              G = u.default(q);
            if (z) {
              var H = u.default(this).constructor;
              D = Reflect.construct(G, arguments, H);
            } else D = G.apply(this, arguments);
            return c.default(this, D);
          });
      function B() {
        var D;
        n.default(this, B);
        for (var G = arguments.length, H = new Array(G), J = 0; J < G; J++)
          H[J] = arguments[J];
        return (
          ((D = A.call.apply(A, [this].concat(H))).state = {
            loading: true,
            loadStart: false,
            imageScaleValue: new p.Animated.Value(0),
            isModalVisible: false,
            actionId: 0,
            checked: false,
            pressed_Like: null,
            pressed_Favorite: null,
            selected: _.lang("選擇資料夾"),
            folder_list: [],
            isFolderVisible: false,
          }),
          (D.setModalState = function (K) {
            D.setState({
              isModalVisible: K,
            });
          }),
          (D.setSelection = function (K) {
            D.setState({
              isSelected: !K,
            });
          }),
          (D.setModalFileState = function (K) {
            D.setState({
              isFolderVisible: K,
            });
          }),
          (D.sendMoveFolder = function () {
            var K = D.props.item;
            R.default.fetchPost(
              w.API_FAVORITE_FOLDER,
              {
                type: "move",
                folder_id: D.state.selected,
                aid: Number(K.id),
              },
              function (M) {
                var N = M.data.msg,
                  Q = "fail" === M.data.status ? "danger" : "success",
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
                "success" === Q && D.setModalFileState(false), g.toastTop.show(N, U);
              }
            );
          }),
          (D.getLastViewData = function () {
            var K, M;
            return o.default.async(
              function (N) {
                for (;;)
                  switch ((N.prev = N.next)) {
                    case 0:
                      return (
                        (K = "last_viewed_chapter_" + D.props.item.id),
                        (N.next = 3),
                        o.default.awrap(p.AsyncStorage.getItem(K))
                      );
                    case 3:
                      (M = N.sent) &&
                        D.setState({
                          last_viewed_chapter: M,
                        });
                    case 5:
                    case "end":
                      return N.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          (D.handleFav = function () {
            var K = D.props.item,
              M = D.state.folder_list;
            R.default.fetchPost(
              w.API_FAVORITE_LIST,
              {
                aid: Number(K.id),
              },
              function (N) {
                if (401 === N.code) {
                  var Q = N.errorMsg,
                    U = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "danger",
                    };
                  g.toastTop.show(Q, U);
                }
                if (200 === N.code) {
                  var W = N.data.msg,
                    X = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "remove" === N.data.type ? "danger" : "success",
                    };
                  g.toastTop.show(W, X),
                    "add" === N.data.type &&
                      (D.setState({
                        pressed_Favorite: K.id,
                        isFolderVisible: true,
                      }),
                      0 === M.length &&
                        R.default.fetchGet(w.API_FAVORITE_LIST, {}, function (Y) {
                          var Z = Y.data.folder_list;
                          D.setState({
                            folder_list: Z,
                          });
                        })),
                    "remove" === N.data.type &&
                      D.setState({
                        pressed_Favorite: null,
                      });
                }
              }
            );
          }),
          (D.handleLike = function () {
            var K = D.props.item;
            R.default.fetchPost(
              w.API_LIKE_DATA,
              {
                id: Number(K.id),
              },
              function (M) {
                if ("success" === M.data.status) {
                  var N = M.data.msg,
                    Q = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "success",
                    };
                  g.toastTop.show(N, Q),
                    D.setState({
                      pressed_Like: K.id,
                    });
                }
              }
            );
          }),
          (D.onImageLoadEnd = function () {
            p.Animated.timing(D.state.imageScaleValue, {
              toValue: 1,
              duration: 150,
              delay: 5,
              useNativeDriver: true,
            }).start();
          }),
          (D._onPressRow = function (K, M) {
            D.props.isEdit ||
              (M
                ? h.push("Detail", {
                    id: K,
                  })
                : h.navigate("Detail", {
                    id: K,
                  }));
          }),
          D
        );
      }
      return (
        l.default(B, [
          {
            key: "componentDidUpdate",
            value: function (D) {
              var G = this.props,
                H = G.Favorite,
                J = G.favorite,
                K = G.history,
                M = G.History,
                N = G.isEdit;
              if (
                true === D.Favorite.isAddOrRemoveLoading &&
                false === H.isAddOrRemoveLoading &&
                this.state.actionId === this.props.item.id
              ) {
                var Q =
                    200 === H.addOrRemoveResult.code
                      ? H.addOrRemoveResult.data.msg
                      : H.addOrRemoveResult.errorMsg,
                  U = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: H.addOrRemoveResult.errorMsg ? "danger" : "success",
                  };
                J(
                  w.API_FAVORITE_LIST,
                  {
                    page: 1,
                  },
                  true,
                  false
                ),
                  g.toastTop.show(Q, U);
              }
              if (
                true === D.History.isRemoveHistoryLoading &&
                false === M.isRemoveHistoryLoading &&
                this.state.actionId === this.props.item.id
              ) {
                var W =
                    200 === M.removeHistoryResult.code
                      ? M.removeHistoryResult.data.msg
                      : M.removeHistoryResult.errorMsg,
                  X = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: M.removeHistoryResult.errorMsg ? "danger" : "success",
                  };
                K(
                  w.API_HISTORY_LIST,
                  {
                    page: 1,
                  },
                  true,
                  false
                ),
                  g.toastTop.show(W, X);
              }
              !D.isEdit &&
                N &&
                this.setState({
                  checked: false,
                });
            },
          },
          {
            key: "onChangeCheck",
            value: function () {
              this.state.checked
                ? this.props.setItemSelectedList("del", this.props.item.id)
                : this.props.setItemSelectedList("add", this.props.item.id),
                this.setState({
                  checked: !this.state.checked,
                });
            },
          },
          {
            key: "onValueChange",
            value: function (D) {
              this.setState({
                selected: D,
              });
            },
          },
          {
            key: "componentDidMount",
            value: function () {
              this.props.is_favorite && this.getLastViewData();
            },
          },
          {
            key: "render",
            value: function () {
              var D = this,
                G = this.props,
                H = G.item,
                J = G.containerStyle,
                K = G.imageStyle,
                M = G.categoryStyle,
                N = G.Setting,
                Q = G.addOrRemoveFavorite,
                U = G.cardActionType,
                W = G.removeHistory,
                X = G.hideCategory,
                Y = G.isPushStack,
                Z = G.isEdit,
                aa = G.is_favorite,
                ab = G.showUpdate,
                ac = this.state,
                ad = ac.isModalVisible,
                ae = ac.last_viewed_chapter,
                af = ac.pressed_Like,
                ag = ac.pressed_Favorite,
                ah = ac.folder_list,
                ai = ac.isFolderVisible,
                aj = "",
                ak = "";
              switch (U) {
                case "removeFavorite":
                  (aj = _.lang("沒事")), (ak = _.lang("刪除收藏"));
                  break;
                case "removeHistory":
                  (aj = _.lang("沒事")), (ak = _.lang("刪除紀錄"));
              }
              var al = (function (ap) {
                  return ap.image && "" !== ap.image
                    ? ap.image.startsWith("http://") || ap.image.startsWith("https://")
                      ? ap.image
                      : N.info.img_host + ap.image
                    : N.info.img_host +
                        "/media/albums/" +
                        ap.id +
                        "_3x4.jpg?v=" +
                        ap.update_at;
                })(H),
                am = new Date(1000 * H.update_at),
                an = new Date(),
                ao = am > new Date(an.getTime() - 259200000);
              return f.default.createElement(
                f.default.Fragment,
                null,
                f.default.createElement(
                  p.TouchableOpacity,
                  {
                    onLongPress: function () {
                      return U && D.setModalState(true);
                    },
                    underlayColor: "#E6E6E6",
                    onPress: this.props.isEdit
                      ? function () {
                          return D.onChangeCheck();
                        }
                      : function () {
                          return D._onPressRow(H.id, Y);
                        },
                  },
                  f.default.createElement(
                    v.default,
                    {
                      isVisible: ai,
                      onSwipeComplete: function () {
                        return D.setModalFileState(false);
                      },
                    },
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
                            return D.setModalFileState(false);
                          },
                        },
                        f.default.createElement(
                          p.Text,
                          {
                            style: {
                              textAlign: "right",
                            },
                          },
                          f.default.createElement(k.default, {
                            style: {
                              alignSelf: "flex-start",
                            },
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
                            marginBottom: 20,
                          },
                        },
                        _.lang("請選擇收藏資料夾:")
                      ),
                      f.default.createElement(
                        x.Form,
                        null,
                        f.default.createElement(
                          x.Picker,
                          {
                            note: true,
                            mode: "dropdown",
                            style: {
                              width: 200,
                              marginBottom: 20,
                            },
                            selectedValue: this.state.selected,
                            onValueChange: this.onValueChange.bind(this),
                          },
                          f.default.createElement(x.Picker.Item, {
                            label: _.lang("選擇資料夾"),
                            value: _.lang("選擇資料夾"),
                          }),
                          ah &&
                            ah.map(function (ap, aq) {
                              return f.default.createElement(x.Picker.Item, {
                                key: aq,
                                label: ap.name,
                                value: ap.FID,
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
                      f.default.createElement(p.Button, {
                        color: E.colors.secondary,
                        style: {
                          width: 100,
                        },
                        onPress: function () {
                          return D.sendMoveFolder();
                        },
                        title: _.lang("確認"),
                      })
                    )
                  ),
                  f.default.createElement(
                    p.View,
                    {
                      style: [
                        J || L.listitem,
                        {
                          opacity: this.state.checked && Z ? 0.6 : 1,
                        },
                      ],
                    },
                    f.default.createElement(
                      p.View,
                      null,
                      ab &&
                        ao &&
                        f.default.createElement(
                          p.View,
                          {
                            style: {
                              position: "absolute",
                              top: 10,
                              left: 10,
                              padding: 3,
                              backgroundColor: "red",
                              borderRadius: 4,
                              zIndex: 99,
                            },
                          },
                          f.default.createElement(
                            p.Text,
                            {
                              numberOfLines: 1,
                              style: {
                                color: "white",
                                fontSize: 12,
                              },
                            },
                            _.lang("更新")
                          )
                        ),
                      (null == H ? void 0 : H.category) &&
                        "" !== H.category.title &&
                        !X &&
                        f.default.createElement(
                          p.View,
                          {
                            style: [L.itemCategory, null != M ? M : {}],
                          },
                          f.default.createElement(
                            p.Text,
                            {
                              style: L.itemCategoryText,
                            },
                            H.category.title
                          )
                        ),
                      f.default.createElement(p.Image, {
                        source: {
                          uri: al,
                        },
                        style: K || L.itemImage,
                      }),
                      !aa &&
                        f.default.createElement(
                          p.TouchableOpacity,
                          {
                            onPress: this.handleLike,
                            style: {
                              position: "absolute",
                              bottom: 5,
                              left: 5,
                              padding: 3,
                              backgroundColor: "rgba(85,85,85,0.5)",
                              borderRadius: 4,
                              zIndex: 99,
                            },
                          },
                          f.default.createElement(k.default, {
                            style:
                              af === H.id || H.liked
                                ? {
                                    color: "red",
                                  }
                                : {
                                    color: E.colors.secondary,
                                  },
                            name: "heart",
                            size: 17,
                            solid: true,
                          })
                        ),
                      !aa &&
                        f.default.createElement(
                          p.TouchableOpacity,
                          {
                            onPress: this.handleFav,
                            style: {
                              position: "absolute",
                              bottom: 5,
                              right: 5,
                              padding: 3,
                              backgroundColor: "rgba(85,85,85,0.5)",
                              borderRadius: 4,
                              zIndex: 99,
                            },
                          },
                          f.default.createElement(k.default, {
                            style: (null === ag ? H.is_favorite : ag)
                              ? {
                                  color: E.colors.secondary,
                                }
                              : {
                                  color: "white",
                                },
                            name: "bookmark",
                            size: 17,
                            solid: !(null === ag ? !H.is_favorite : !ag),
                          })
                        )
                    ),
                    f.default.createElement(
                      p.View,
                      {
                        style: L.item,
                      },
                      f.default.createElement(
                        p.View,
                        {
                          style: L.itemContent,
                        },
                        Z &&
                          f.default.createElement(
                            p.View,
                            {
                              style: {
                                zIndex: 0,
                              },
                            },
                            f.default.createElement(I.default, {
                              boxType: "square",
                              style:
                                "ios" === p.Platform.OS
                                  ? {
                                      position: "absolute",
                                      top: -160,
                                      left: 10,
                                      zIndex: 9999,
                                    }
                                  : {
                                      position: "absolute",
                                      top: -160,
                                      zIndex: 9999,
                                    },
                              value: this.state.checked,
                            })
                          ),
                        f.default.createElement(
                          p.Text,
                          {
                            style: [
                              L.comicName,
                              "1" === g.darkMode
                                ? {
                                    color: E.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                            numberOfLines: 1,
                          },
                          H.name || H.title
                        ),
                        aa &&
                          f.default.createElement(
                            p.Text,
                            {
                              numberOfLines: 1,
                              style: L.author,
                            },
                            ae ? ae + "/" : H.latest_ep ? _.lang("未讀/") : "",
                            H.latest_ep || _.lang("單集")
                          ),
                        !aa &&
                          f.default.createElement(
                            p.Text,
                            {
                              numberOfLines: 1,
                              style: L.author,
                            },
                            H.author
                          )
                      )
                    )
                  )
                ),
                f.default.createElement(
                  v.default,
                  {
                    isVisible: ad,
                    onSwipeComplete: function () {
                      return D.setModalState(false);
                    },
                    swipeDirection: ["up", "left", "right", "down"],
                    useNativeDriver: true,
                  },
                  f.default.createElement(
                    p.View,
                    {
                      style: L.mainContainer,
                    },
                    f.default.createElement(
                      p.TouchableHighlight,
                      {
                        style: {
                          margin: 5,
                          width: 100,
                        },
                        onPress: function () {
                          D.setState(
                            {
                              actionId: H.id,
                            },
                            function () {
                              switch (U) {
                                case "removeFavorite":
                                  Q(
                                    w.API_FAVORITE_LIST,
                                    {
                                      aid: H.id,
                                    },
                                    true
                                  );
                                  break;
                                case "removeHistory":
                                  W(
                                    w.API_HISTORY_LIST,
                                    {
                                      id: H.id,
                                    },
                                    true
                                  );
                              }
                            }
                          );
                        },
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: [
                            L.confirmButton,
                            {
                              backgroundColor: "transparent",
                            },
                          ],
                        },
                        ak
                      )
                    ),
                    f.default.createElement(
                      p.TouchableHighlight,
                      {
                        style: {
                          margin: 5,
                          width: 100,
                        },
                        onPress: function () {
                          return D.setModalState(false);
                        },
                      },
                      f.default.createElement(
                        p.Text,
                        {
                          style: [
                            L.confirmButton,
                            {
                              color: "white",
                            },
                          ],
                        },
                        aj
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
    })(f.PureComponent),
    C = y.connect(
      function (j) {
        return {
          Setting: j.Setting,
          Favorite: j.Favorite,
          History: j.History,
        };
      },
      {
        favorite: b.favorite,
        addOrRemoveFavorite: b.addOrRemoveFavorite,
        removeHistory: S.removeHistory,
        history: S.history,
      }
    )(V);
  e.default = C;
  var L = p.StyleSheet.create({
    mainContainer: {
      backgroundColor: E.colors.main,
      width: 150,
      padding: 10,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      borderColor: "rgba(0, 0, 0, 0.1)",
    },
    confirmButton: {
      backgroundColor: E.colors.secondary,
      color: E.colors.secondary,
      paddingLeft: 20,
      paddingRight: 20,
      paddingTop: 5,
      paddingBottom: 5,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: E.colors.secondary,
      textAlign: "center",
    },
    listitem: {
      width: 0.32 * T.default.window.width,
      height: "auto",
      paddingTop: 5,
      padding: 3,
    },
    item: {
      width: "98%",
      marginTop: 5,
    },
    itemCategory: {
      position: "absolute",
      top: 10,
      right: 10,
      padding: 3,
      backgroundColor: E.colors.secondary,
      borderRadius: 4,
      zIndex: 99,
    },
    itemCategoryText: {
      color: "white",
      fontSize: 12,
    },
    itemImage: {
      marginTop: 5,
      width: "100%",
      height: 160,
      borderRadius: 5,
    },
    itemContent: {},
    comicName: {
      fontSize: 13,
    },
    author: {
      marginTop: 7,
      marginBottom: 7,
      fontSize: 12,
      color: "#7F7F7F",
    },
    comicNameDark: {
      fontSize: 13,
      color: E.colors.textPrimaryDark,
    },
  });
}
