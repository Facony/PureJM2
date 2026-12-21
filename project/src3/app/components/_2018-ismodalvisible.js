/*!
 * module 2018
 * deps: []
 */
export default function __module_2018__(g, r, i, a, m, e, d) {
  var t = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var o = t(r(d[1])),
    l = t(r(d[2])),
    n = t(r(d[3])),
    s = t(r(d[4])),
    c = t(r(d[5])),
    u = w(r(d[6])),
    f = r(d[7]),
    y = r(d[8]),
    p = t(r(d[9])),
    h = t(r(d[10])),
    E = r(d[11]),
    F = r(d[12]),
    v = t(r(d[13])),
    S = t(r(d[14])),
    M = r(d[15]),
    x = r(d[16]),
    b = r(d[17]),
    k = r(d[18]),
    T = w(r(d[19])),
    I = t(r(d[20])),
    L = r(d[21]);
  function P(j) {
    if ("function" != typeof WeakMap) return null;
    var q = new WeakMap(),
      z = new WeakMap();
    return (P = function (A) {
      return A ? z : q;
    })(j);
  }
  function w(j, q) {
    if (!q && j && j.__esModule) return j;
    if (null === j || ("object" != typeof j && "function" != typeof j))
      return {
        default: j,
      };
    var z = P(q);
    if (z && z.has(j)) return z.get(j);
    var A = {},
      B = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var G in j)
      if ("default" !== G && Object.prototype.hasOwnProperty.call(j, G)) {
        var H = B ? Object.getOwnPropertyDescriptor(j, G) : null;
        H && (H.get || H.set) ? Object.defineProperty(A, G, H) : (A[G] = j[G]);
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
  var C = (function (j) {
      n.default(B, j);
      var q,
        z,
        A =
          ((q = B),
          (z = O()),
          function () {
            var G,
              H = c.default(q);
            if (z) {
              var J = c.default(this).constructor;
              G = Reflect.construct(H, arguments, J);
            } else G = H.apply(this, arguments);
            return s.default(this, G);
          });
      function B(G) {
        var H;
        return (
          o.default(this, B),
          ((H = A.call(this, G)).state = {
            isModalVisible: false,
            isEditModalFileState: false,
          }),
          (H.FlatListRef = u.default.createRef({})),
          (H.setIsEditState = function (J) {
            H.setState({
              isEdit: J,
            });
          }),
          (H.setModalState = function (J) {
            H.setState({
              isModalVisible: J,
            });
          }),
          (H.setEditModalFileState = function (J) {
            H.setState({
              isEditModalFileState: J,
            });
          }),
          (H.setModalFileState = function (J) {
            H.setState({
              isModalFileVisible: J,
            });
          }),
          (H._onPressButton = function (J) {
            J ||
              H.setState({
                itemSelectedList: [],
              }),
              H.setState({
                isEdit: !J,
              });
          }),
          (H.sendAddFolder = function () {
            var J = H.props.addFolder;
            "" !== H.state.folderName
              ? J(
                  T.API_FAVORITE_FOLDER,
                  {
                    type: "add",
                    folder_name: H.state.folderName,
                  },
                  true
                )
              : f.Alert.alert(
                  F.lang("提示"),
                  F.lang("資料夾名稱不得為空"),
                  [
                    {
                      text: "OK",
                    },
                  ],
                  {
                    cancelable: false,
                  }
                );
          }),
          (H.sendEditFolder = function () {
            var J = H.props.editFolder;
            "" !== H.state.folderName
              ? J(
                  T.API_FAVORITE_FOLDER,
                  {
                    type: "edit",
                    folder_id: H.state.selected,
                    folder_name: H.state.folderName,
                  },
                  true
                )
              : f.Alert.alert(
                  F.lang("提示"),
                  F.lang("資料夾名稱不得為空"),
                  [
                    {
                      text: "OK",
                    },
                  ],
                  {
                    cancelable: false,
                  }
                );
          }),
          (H.sendDeleteFolder = function () {
            var J = H.props.deleteFolder;
            "" !== H.state.selected
              ? f.Alert.alert(
                  F.lang("提示"),
                  F.lang("確定要刪除嗎?"),
                  [
                    {
                      text: "Cancel",
                    },
                    {
                      text: "OK",
                      onPress: function () {
                        return J(
                          T.API_FAVORITE_FOLDER,
                          {
                            type: "del",
                            folder_id: H.state.selected,
                          },
                          true
                        );
                      },
                    },
                  ],
                  {
                    cancelable: false,
                  }
                )
              : f.Alert.alert(
                  F.lang("提示"),
                  F.lang("資料夾不存在"),
                  [
                    {
                      text: "OK",
                    },
                  ],
                  {
                    cancelable: false,
                  }
                );
          }),
          (H.sendMoveFolder = function () {
            var J = H.props.moveFolder;
            "" !== H.state.itemSelectedList.join(",")
              ? J(
                  T.API_FAVORITE_FOLDER,
                  {
                    type: "move",
                    folder_id: H.state.selectedMove,
                    aid: H.state.itemSelectedList.join(","),
                  },
                  true
                )
              : f.Alert.alert(
                  F.lang("提示"),
                  F.lang("未選取項目"),
                  [
                    {
                      text: "OK",
                    },
                  ],
                  {
                    cancelable: false,
                  }
                );
          }),
          (H.sendMoveOutFolder = function () {
            var J = H.props.moveFolder;
            "" !== H.state.itemSelectedList.join(",")
              ? J(
                  T.API_FAVORITE_FOLDER,
                  {
                    type: "move",
                    folder_id: 0,
                    aid: H.state.itemSelectedList.join(","),
                  },
                  true
                )
              : f.Alert.alert(
                  F.lang("提示"),
                  F.lang("未選取項目"),
                  [
                    {
                      text: "OK",
                    },
                  ],
                  {
                    cancelable: false,
                  }
                );
          }),
          (H._renderLoadMore = function () {
            var J = H.state.favOnEnd;
            return u.default.createElement(
              f.View,
              {
                style: {
                  flex: 1,
                  paddingBottom: 20,
                },
              },
              H.state.isAllLoaded
                ? u.default.createElement(
                    f.Text,
                    {
                      style: [
                        {
                          flex: 1,
                          alignSelf: "center",
                          alignItems: "center",
                          justifyContent: "center",
                          marginTop: 20,
                        },
                        "1" === g.darkMode
                          ? {
                              color: E.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                    },
                    F.lang("已經到底啦")
                  )
                : H.props.Favorite.isLoading && H.props.Favorite.isLoadMore
                ? u.default.createElement(p.default, {
                    source: r(d[22]),
                    style: {
                      width: 50,
                      height: 50,
                      alignSelf: "center",
                      marginTop: 20,
                    },
                  })
                : u.default.createElement(
                    f.View,
                    {
                      style: {
                        alignItems: "center",
                      },
                    },
                    u.default.createElement(
                      f.TouchableOpacity,
                      {
                        onPress: function () {
                          H.setState({
                            favOnEnd: !J,
                          });
                        },
                        style: V.loadMoreButton,
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style: V.loadMoreText,
                        },
                        F.lang("加載更多")
                      )
                    )
                  )
            );
          }),
          (H.setItemSelectedList = function (J, K) {
            var N = H.state.itemSelectedList;
            "add" === J
              ? (N.push(K),
                H.setState({
                  itemSelectedList: N,
                }))
              : "del" === J &&
                (N.splice(N.indexOf(K), 1),
                H.setState({
                  itemSelectedList: N,
                }));
          }),
          (H._renderItem = function (J) {
            var K,
              N = J.item,
              Q = J.index;
            return u.default.createElement(h.default, {
              isEdit: H.state.isEdit,
              is_favorite: true,
              key: Q,
              item: N,
              cardActionType: null != (K = H.props.cardActionType) ? K : null,
              categoryStyle: y.comicFavoriteListStyle.listCategory,
              containerStyle: y.comicFavoriteListStyle.listCardContainer,
              setItemSelectedList: H.setItemSelectedList,
            });
          }),
          (H.onEndReached = function () {
            var J,
              K,
              N = H.props,
              Q = N.Favorite,
              R = N.favorite;
            if (
              (null == (J = Q.favoriteList) ? void 0 : J.list.length) >=
              parseInt(null == (K = Q.favoriteList) ? void 0 : K.total)
            )
              return (
                H.setState({
                  isAllLoaded: true,
                }),
                false
              );
            var U = {
              page: H.state.page + 1,
              folder_id: H.state.selected,
              o: H.props.sort,
            };
            R(T.API_FAVORITE_LIST, U, true, true),
              H.setState({
                page: H.state.page + 1,
              });
          }),
          (H.state = {
            isEdit: false,
            selected: 0,
            folderName: "",
            itemSelectedList: [],
            favOnEnd: false,
            page: 1,
          }),
          (H.onEndReachedCalledDuringMomentum = true),
          H
        );
      }
      return (
        l.default(B, [
          {
            key: "onValueChange",
            value: function (G) {
              this.setState({
                selected: G,
                isEdit: false,
                isAllLoaded: false,
              }),
                this.props.setFolderId(G);
            },
          },
          {
            key: "onSelectedValueChange",
            value: function (G) {
              this.setState({
                selectedMove: G,
              });
            },
          },
          {
            key: "componentDidUpdate",
            value: function (G, H) {
              var J = this,
                K = this.props.Member;
              if (
                (G.list.length,
                this.props.list.length,
                G.Member.isAddFolderLoading && !K.isAddFolderLoading)
              ) {
                var N =
                    200 === K.addFolderInfo.code
                      ? K.addFolderInfo.data.msg
                      : K.addFolderInfo.errorMsg,
                  Q = 200 !== K.addFolderInfo.code ? "danger" : "success",
                  R = {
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
                "success" === Q &&
                  (this.setModalState(false),
                  this.setIsEditState(false),
                  this.setState(
                    {
                      folderName: "",
                      selected: 0,
                    },
                    function () {
                      J.props.setFolderId(0, function () {
                        J.props.refreshData();
                      });
                    }
                  )),
                  g.toastTop.show(N, R);
              }
              if (G.Member.isEditFolderLoading && !K.isEditFolderLoading) {
                var U =
                    200 === K.editFolderInfo.code
                      ? K.editFolderInfo.data.msg
                      : K.editFolderInfo.errorMsg,
                  W = 200 !== K.editFolderInfo.code ? "danger" : "success",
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
                  (this.setEditModalFileState(false),
                  this.setIsEditState(false),
                  this.setState(
                    {
                      folderName: "",
                    },
                    function () {
                      J.props.setFolderId(J.state.selected, function () {
                        J.props.refreshData();
                      });
                    }
                  )),
                  g.toastTop.show(U, X);
              }
              if (G.Member.isDeleteFolderLoading && !K.isDeleteFolderLoading) {
                var Y =
                    200 === K.deleteFolderInfo.code
                      ? K.deleteFolderInfo.data.msg
                      : K.deleteFolderInfo.errorMsg,
                  Z = 200 !== K.deleteFolderInfo.code ? "danger" : "success",
                  aa = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: Z,
                  };
                "success" === Z &&
                  (this.setModalFileState(false),
                  this.setIsEditState(false),
                  this.setState(
                    {
                      folderName: "",
                      selected: 0,
                    },
                    function () {
                      J.props.setFolderId(0, function () {
                        J.props.refreshData();
                      });
                    }
                  )),
                  g.toastTop.show(Y, aa);
              }
              if (G.Member.isMoveFolderLoading && !K.isMoveFolderLoading) {
                var ab =
                    200 === K.moveFolderInfo.code
                      ? K.moveFolderInfo.data.msg
                      : K.moveFolderInfo.errorMsg,
                  ac = 200 !== K.moveFolderInfo.code ? "danger" : "success",
                  ad = {
                    duration: 3000,
                    style: {
                      padding: 0,
                      zIndex: 9999,
                    },
                    textStyle: {
                      fontSize: 16,
                    },
                    type: ac,
                  };
                "success" === ac &&
                  (this.setModalFileState(false),
                  this.setIsEditState(false),
                  this.setState(
                    {
                      selected: this.state.selectedMove,
                    },
                    function () {
                      J.props.setFolderId(J.state.selectedMove, function () {
                        J.props.refreshData();
                      });
                    }
                  )),
                  g.toastTop.show(ab, ad);
              }
              var ae = this.state.favOnEnd;
              !H.favOnEnd === ae && this.onEndReached();
            },
          },
          {
            key: "render",
            value: function () {
              var G = this,
                H = this.props,
                J = H.list,
                K = H.rightButton,
                N = H.rightButtonFunction,
                Q = H.Favorite,
                R = this.state,
                U = R.isModalVisible,
                W = R.isModalFileVisible,
                X = R.isEdit,
                Y = R.isEditModalFileState;
              return u.default.createElement(
                f.View,
                {
                  style: [
                    y.comicFavoriteListStyle.listBlock,
                    "1" === g.darkMode
                      ? {
                          backgroundColor: E.colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                u.default.createElement(
                  f.View,
                  {
                    style: y.comicFavoriteListStyle.listTitle,
                  },
                  u.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        margin: 5,
                        height: 45,
                      },
                    },
                    u.default.createElement(
                      x.Form,
                      {
                        style: {
                          flex: 1,
                        },
                      },
                      "" !== !this.state.selected &&
                        false === X &&
                        u.default.createElement(
                          x.Picker,
                          {
                            note: true,
                            mode: "dropdown",
                            style: {
                              width: 150,
                            },
                            selectedValue: this.state.selected,
                            onValueChange: this.onValueChange.bind(this),
                          },
                          u.default.createElement(x.Picker.Item, {
                            label: F.lang("全部"),
                            value: 0,
                          }),
                          Q.folderList &&
                            Q.folderList.map(function (Z, aa) {
                              return u.default.createElement(x.Picker.Item, {
                                key: aa,
                                label: Z.name,
                                value: Z.FID,
                              });
                            })
                        ),
                      "android" === f.Platform.OS &&
                        u.default.createElement(
                          f.Text,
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
                    false === X
                      ? u.default.createElement(
                          f.View,
                          {
                            style: {
                              justifyContent: "center",
                              flexDirection: "row",
                            },
                          },
                          this.props.Favorite.isLoading &&
                            !this.props.Favorite.isLoadMore &&
                            u.default.createElement(f.ActivityIndicator, {
                              color: "#999999",
                              style: {
                                marginRight: 24,
                              },
                            }),
                          !this.props.Favorite.isLoading &&
                            u.default.createElement(
                              f.Text,
                              {
                                onPress: function () {
                                  return G.props.refreshData();
                                },
                                style: {
                                  color: E.colors.secondary,
                                  marginRight: 24,
                                  marginTop: "auto",
                                  marginBottom: "auto",
                                },
                              },
                              u.default.createElement(v.default, {
                                name: "redo-alt",
                                size: 20,
                              })
                            ),
                          u.default.createElement(
                            f.Text,
                            {
                              onPress: function () {
                                return G._onPressButton(X);
                              },
                              style: {
                                color: E.colors.secondary,
                                marginRight: 10,
                                marginTop: "auto",
                                marginBottom: "auto",
                              },
                            },
                            u.default.createElement(v.default, {
                              name: "edit",
                              size: 20,
                            })
                          )
                        )
                      : u.default.createElement(
                          f.View,
                          {
                            style: {
                              flexDirection: "row-reverse",
                              flex: 2,
                            },
                            onPress: function () {
                              return G._onPressButton(X);
                            },
                          },
                          u.default.createElement(
                            f.TouchableOpacity,
                            {
                              style: {
                                marginLeft: 25,
                                marginRight: 10,
                                justifyContent: "center",
                              },
                            },
                            u.default.createElement(
                              f.Text,
                              {
                                style:
                                  "1" === g.darkMode
                                    ? {
                                        color: E.colors.textPrimaryDark,
                                      }
                                    : {},
                                onPress: function () {
                                  return G._onPressButton(X);
                                },
                              },
                              F.lang("取消")
                            )
                          ),
                          0 !== this.state.selected &&
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 25,
                                  justifyContent: "center",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style:
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  onPress: function () {
                                    return G.sendMoveOutFolder();
                                  },
                                },
                                u.default.createElement(v.default, {
                                  name: "trash-alt",
                                  size: 20,
                                })
                              )
                            ),
                          0 !== this.state.selected &&
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 25,
                                  justifyContent: "center",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style:
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  onPress: function () {
                                    return G.setModalFileState(true);
                                  },
                                },
                                F.lang("移動")
                              )
                            ),
                          0 !== this.state.selected &&
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 25,
                                  justifyContent: "center",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style:
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  onPress: function () {
                                    return G.sendDeleteFolder();
                                  },
                                },
                                F.lang("刪除資料夾")
                              )
                            ),
                          0 === this.state.selected &&
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 25,
                                  justifyContent: "center",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style:
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  onPress: function () {
                                    return G.setModalFileState(true);
                                  },
                                },
                                F.lang("加入資料夾")
                              )
                            ),
                          0 === this.state.selected &&
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 25,
                                  justifyContent: "center",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style:
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  onPress: function () {
                                    return G.setModalState(true);
                                  },
                                },
                                F.lang("新增資料夾")
                              )
                            ),
                          0 !== this.state.selected &&
                            u.default.createElement(
                              f.TouchableOpacity,
                              {
                                style: {
                                  marginLeft: 25,
                                  justifyContent: "center",
                                },
                              },
                              u.default.createElement(
                                f.Text,
                                {
                                  style:
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  onPress: function () {
                                    return G.setEditModalFileState(true);
                                  },
                                },
                                F.lang("重新命名")
                              )
                            ),
                          u.default.createElement(
                            S.default,
                            {
                              isVisible: W,
                              onSwipeComplete: function () {
                                return G.setModalFileState(false);
                              },
                            },
                            u.default.createElement(
                              f.View,
                              {
                                style: [
                                  {
                                    backgroundColor: "white",
                                    justifyContent: "center",
                                    padding: 20,
                                  },
                                  "1" === g.darkMode
                                    ? {
                                        backgroundColor: E.colors.backgroundDark,
                                      }
                                    : {},
                                ],
                              },
                              u.default.createElement(
                                f.TouchableOpacity,
                                {
                                  title: "Hide modal",
                                  onPress: function () {
                                    return G.setModalFileState(false);
                                  },
                                },
                                u.default.createElement(
                                  f.Text,
                                  {
                                    style: {
                                      textAlign: "right",
                                    },
                                  },
                                  u.default.createElement(v.default, {
                                    style: [M.mainStyle.headerGift],
                                    name: "times",
                                    size: 20,
                                    color: "black",
                                  })
                                )
                              ),
                              u.default.createElement(
                                f.Text,
                                {
                                  style: [
                                    {
                                      marginBottom: 20,
                                    },
                                    "1" === g.darkMode
                                      ? {
                                          color: E.colors.textPrimaryDark,
                                        }
                                      : {},
                                  ],
                                },
                                F.lang("選擇資料夾:")
                              ),
                              u.default.createElement(
                                x.Form,
                                null,
                                u.default.createElement(
                                  x.Picker,
                                  {
                                    note: true,
                                    mode: "dropdown",
                                    style: {
                                      width: 200,
                                      marginBottom: 20,
                                    },
                                    selectedValue: this.state.selectedMove,
                                    onValueChange: this.onSelectedValueChange.bind(this),
                                  },
                                  u.default.createElement(x.Picker.Item, {
                                    label: F.lang("選擇資料夾"),
                                    value: F.lang("選擇資料夾"),
                                  }),
                                  Q.folderList &&
                                    Q.folderList.map(function (Z, aa) {
                                      return u.default.createElement(x.Picker.Item, {
                                        key: aa,
                                        label: Z.name,
                                        value: Z.FID,
                                      });
                                    })
                                ),
                                "android" === f.Platform.OS &&
                                  u.default.createElement(
                                    f.Text,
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
                              u.default.createElement(f.Button, {
                                color: E.colors.secondary,
                                style: {
                                  width: 100,
                                },
                                onPress: function () {
                                  return G.sendMoveFolder();
                                },
                                title: F.lang("確認"),
                              })
                            )
                          )
                        )
                  ),
                  u.default.createElement(
                    f.View,
                    {
                      style: {
                        flexDirection: "row",
                        textAlign: "right",
                        marginLeft: "auto",
                        marginRight: 10,
                      },
                    },
                    u.default.createElement(
                      f.Text,
                      {
                        style: [
                          {
                            textAlign: "right",
                          },
                          "1" === g.darkMode
                            ? {
                                color: "white",
                              }
                            : {},
                        ],
                      },
                      F.lang("排序：")
                    ),
                    u.default.createElement(
                      f.TouchableOpacity,
                      {
                        onPress: function () {
                          return G.props.setSort("mr");
                        },
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style:
                            "mr" === this.props.sort
                              ? {
                                  color: E.colors.secondary,
                                }
                              : "1" === g.darkMode
                              ? {
                                  color: "white",
                                }
                              : {
                                  color: "black",
                                },
                        },
                        F.lang("收藏時間")
                      )
                    ),
                    u.default.createElement(
                      f.Text,
                      {
                        style: {
                          textAlign: "right",
                        },
                      },
                      F.lang("｜")
                    ),
                    u.default.createElement(
                      f.TouchableOpacity,
                      {
                        onPress: function () {
                          return G.props.setSort("mp");
                        },
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style:
                            "mp" === this.props.sort
                              ? {
                                  color: E.colors.secondary,
                                }
                              : "1" === g.darkMode
                              ? {
                                  color: "white",
                                }
                              : {
                                  color: "black",
                                },
                        },
                        F.lang("更新時間")
                      )
                    )
                  )
                ),
                this.props.Favorite.isLoading && !this.props.Favorite.isLoadMore
                  ? u.default.createElement(p.default, {
                      source: r(d[22]),
                      style: {
                        width: 100,
                        height: 100,
                        alignSelf: "center",
                        marginTop: 20,
                      },
                    })
                  : u.default.createElement(f.FlatList, {
                      style: {
                        paddingLeft: (0.040000000000000036 * I.default.window.width) / 2,
                        paddingRight: (0.040000000000000036 * I.default.window.width) / 2,
                      },
                      scrollEnabled: false,
                      ref: function (Z) {
                        return (G.FlatListRef = Z);
                      },
                      data: J,
                      numColumns: 3,
                      renderItem: this._renderItem,
                      keyExtractor: function (Z) {
                        return Z.id;
                      },
                      windowSize: 10,
                      ListFooterComponent: function () {
                        return G._renderLoadMore();
                      },
                    }),
                u.default.createElement(
                  S.default,
                  {
                    isVisible: Y,
                    onSwipeComplete: function () {
                      return G.setEditModalFileState(false);
                    },
                  },
                  u.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          backgroundColor: "white",
                          justifyContent: "center",
                          padding: 20,
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: E.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    u.default.createElement(
                      f.TouchableOpacity,
                      {
                        title: "Hide modal",
                        onPress: function () {
                          return G.setEditModalFileState(false);
                        },
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style: {
                            textAlign: "right",
                          },
                        },
                        u.default.createElement(v.default, {
                          style: [M.mainStyle.headerGift],
                          name: "times",
                          size: 20,
                          color: "black",
                        })
                      )
                    ),
                    u.default.createElement(
                      f.Text,
                      {
                        style: [
                          {
                            marginBottom: 20,
                          },
                          "1" === g.darkMode
                            ? {
                                color: E.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      F.lang("重新命名資料夾:")
                    ),
                    u.default.createElement(f.TextInput, {
                      onChangeText: function (Z) {
                        G.setState({
                          folderName: Z,
                        });
                      },
                      style: [
                        {
                          height: 40,
                          borderColor: "gray",
                          borderWidth: 1,
                          marginBottom: 20,
                        },
                        "1" === g.darkMode
                          ? {
                              color: E.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                      placeholder: F.lang("請輸入資料夾名稱"),
                      defaultValue: this.state.folderName,
                      placeholderTextColor: "1" === g.darkMode ? "white" : "black",
                    }),
                    u.default.createElement(f.Button, {
                      color: E.colors.secondary,
                      style: {
                        width: 100,
                      },
                      onPress: function () {
                        return G.sendEditFolder();
                      },
                      title: F.lang("確認"),
                    })
                  )
                ),
                u.default.createElement(
                  S.default,
                  {
                    isVisible: U,
                    onSwipeComplete: function () {
                      return G.setModalState(false);
                    },
                  },
                  u.default.createElement(
                    f.View,
                    {
                      style: [
                        {
                          backgroundColor: "white",
                          justifyContent: "center",
                          padding: 20,
                        },
                        "1" === g.darkMode
                          ? {
                              backgroundColor: E.colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    u.default.createElement(
                      f.TouchableOpacity,
                      {
                        title: "Hide modal",
                        onPress: function () {
                          return G.setModalState(false);
                        },
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style: {
                            textAlign: "right",
                          },
                        },
                        u.default.createElement(v.default, {
                          style: [M.mainStyle.headerGift],
                          name: "times",
                          size: 20,
                          color: "black",
                        })
                      )
                    ),
                    u.default.createElement(
                      f.Text,
                      {
                        style: [
                          {
                            marginBottom: 20,
                          },
                          "1" === g.darkMode
                            ? {
                                color: E.colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      F.lang("新增資料夾:")
                    ),
                    u.default.createElement(f.TextInput, {
                      onChangeText: function (Z) {
                        G.setState({
                          folderName: Z,
                        });
                      },
                      style: [
                        {
                          height: 40,
                          borderColor: "gray",
                          borderWidth: 1,
                          marginBottom: 20,
                        },
                        "1" === g.darkMode
                          ? {
                              color: E.colors.textPrimaryDark,
                            }
                          : {},
                      ],
                      placeholder: F.lang("請輸入資料夾名稱"),
                      placeholderTextColor: "1" === g.darkMode ? "white" : "black",
                    }),
                    u.default.createElement(f.Button, {
                      color: E.colors.secondary,
                      style: {
                        width: 100,
                      },
                      onPress: function () {
                        return G.sendAddFolder();
                      },
                      title: F.lang("確認"),
                    })
                  )
                ),
                K &&
                  N &&
                  u.default.createElement(
                    f.View,
                    {
                      style: {
                        flex: 1,
                        justifyContent: "flex-end",
                        flexDirection: "row",
                        paddingRight: 5,
                      },
                    },
                    u.default.createElement(
                      f.TouchableHighlight,
                      {
                        onPress: function () {
                          return N();
                        },
                      },
                      u.default.createElement(
                        f.Text,
                        {
                          style: {
                            color: "#333333",
                          },
                        },
                        K
                      )
                    )
                  )
              );
            },
          },
        ]),
        B
      );
    })(u.Component),
    D = b.connect(
      function (j) {
        return {
          Member: j.Member,
          Favorite: j.Favorite,
        };
      },
      {
        addFolder: k.addFolder,
        editFolder: k.editFolder,
        deleteFolder: k.deleteFolder,
        moveFolder: k.moveFolder,
        favorite: L.favorite,
      }
    )(C);
  e.default = D;
  var V = f.StyleSheet.create({
    loadMoreButton: {
      padding: 10,
      backgroundColor: E.colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });
}
