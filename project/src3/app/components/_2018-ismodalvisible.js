/*!
 * module 2018
 * deps: []
 */
export default function __module_2018__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const favoriteStyles = r(d[8]);
  const FastImage = interopDefault(r(d[9])).default;
  const FavoriteCard = interopDefault(r(d[10])).default;
  const colors = r(d[11]).colors;
  const lang = r(d[12]).lang;
  const Icon = interopDefault(r(d[13])).default;
  const BottomSheet = interopDefault(r(d[14])).default;
  const globalStyles = r(d[15]);
  const FormComponents = r(d[16]);
  const reactRedux = r(d[17]);
  const favoriteFolderActions = r(d[18]);
  const endpoints = r(d[19]);
  const Dimensions = interopDefault(r(d[20])).default;
  const favoriteAction = r(d[21]).favorite;

  const styles = ReactNative.StyleSheet.create({
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });

  // 收藏列表（漫画）：文件夹筛选、排序、编辑多选、新增/重命名/删除文件夹、移动收藏与分页加载。
  class FavoriteList extends React.Component {
    constructor(props) {
      super(props);
      this.FlatListRef = React.createRef({});
      this.onEndReachedCalledDuringMomentum = true;
      this.state = {
        isEdit: false,
        selected: 0,
        folderName: "",
        itemSelectedList: [],
        favOnEnd: false,
        page: 1,
        isModalVisible: false,
        isEditModalFileState: false,
      };
      this.setIsEditState = (isEdit) => {
        this.setState({
          isEdit,
        });
      };
      this.setModalState = (visible) => {
        this.setState({
          isModalVisible: visible,
        });
      };
      this.setEditModalFileState = (visible) => {
        this.setState({
          isEditModalFileState: visible,
        });
      };
      this.setModalFileState = (visible) => {
        this.setState({
          isModalFileVisible: visible,
        });
      };
      this._onPressButton = (isEdit) => {
        if (!isEdit) {
          this.setState({
            itemSelectedList: [],
          });
        }
        this.setState({
          isEdit: !isEdit,
        });
      };
      this.sendAddFolder = () => {
        const addFolder = this.props.addFolder;
        if (this.state.folderName !== "") {
          addFolder(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "add",
              folder_name: this.state.folderName,
            },
            true
          );
        } else {
          ReactNative.Alert.alert(
            lang("提示"),
            lang("資料夾名稱不得為空"),
            [
              {
                text: "OK",
              },
            ],
            {
              cancelable: false,
            }
          );
        }
      };
      this.sendEditFolder = () => {
        const editFolder = this.props.editFolder;
        if (this.state.folderName !== "") {
          editFolder(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "edit",
              folder_id: this.state.selected,
              folder_name: this.state.folderName,
            },
            true
          );
        } else {
          ReactNative.Alert.alert(
            lang("提示"),
            lang("資料夾名稱不得為空"),
            [
              {
                text: "OK",
              },
            ],
            {
              cancelable: false,
            }
          );
        }
      };
      this.sendDeleteFolder = () => {
        const deleteFolder = this.props.deleteFolder;
        if (this.state.selected !== "") {
          ReactNative.Alert.alert(
            lang("提示"),
            lang("確定要刪除嗎?"),
            [
              {
                text: "Cancel",
              },
              {
                text: "OK",
                // 保留原回调的普通函数绑定方式。
                onPress: function () {
                  return deleteFolder(
                    endpoints.API_FAVORITE_FOLDER,
                    {
                      type: "del",
                      folder_id: this.state.selected,
                    },
                    true
                  );
                },
              },
            ],
            {
              cancelable: false,
            }
          );
        } else {
          ReactNative.Alert.alert(
            lang("提示"),
            lang("資料夾不存在"),
            [
              {
                text: "OK",
              },
            ],
            {
              cancelable: false,
            }
          );
        }
      };
      this.sendMoveFolder = () => {
        const moveFolder = this.props.moveFolder;
        if (this.state.itemSelectedList.join(",") !== "") {
          moveFolder(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "move",
              folder_id: this.state.selectedMove,
              aid: this.state.itemSelectedList.join(","),
            },
            true
          );
        } else {
          ReactNative.Alert.alert(
            lang("提示"),
            lang("未選取項目"),
            [
              {
                text: "OK",
              },
            ],
            {
              cancelable: false,
            }
          );
        }
      };
      this.sendMoveOutFolder = () => {
        const moveFolder = this.props.moveFolder;
        if (this.state.itemSelectedList.join(",") !== "") {
          moveFolder(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "move",
              folder_id: 0,
              aid: this.state.itemSelectedList.join(","),
            },
            true
          );
        } else {
          ReactNative.Alert.alert(
            lang("提示"),
            lang("未選取項目"),
            [
              {
                text: "OK",
              },
            ],
            {
              cancelable: false,
            }
          );
        }
      };
      this._renderLoadMore = () => {
        const favOnEnd = this.state.favOnEnd;
        return React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              paddingBottom: 20,
            },
          },
          this.state.isAllLoaded
            ? React.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      flex: 1,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 20,
                    },
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                lang("已經到底啦")
              )
            : this.props.Favorite.isLoading && this.props.Favorite.isLoadMore
            ? React.createElement(FastImage, {
                source: r(d[22]),
                style: {
                  width: 50,
                  height: 50,
                  alignSelf: "center",
                  marginTop: 20,
                },
              })
            : React.createElement(
                ReactNative.View,
                {
                  style: {
                    alignItems: "center",
                  },
                },
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: () => {
                      this.setState({
                        favOnEnd: !favOnEnd,
                      });
                    },
                    style: styles.loadMoreButton,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.loadMoreText,
                    },
                    lang("加載更多")
                  )
                )
              )
        );
      };
      this.setItemSelectedList = (action, id) => {
        const list = this.state.itemSelectedList;
        if (action === "add") {
          list.push(id);
          this.setState({
            itemSelectedList: list,
          });
        } else if (action === "del") {
          list.splice(list.indexOf(id), 1);
          this.setState({
            itemSelectedList: list,
          });
        }
      };
      this._renderItem = ({ item, index }) => {
        const cardActionType = this.props.cardActionType;
        return React.createElement(FavoriteCard, {
          isEdit: this.state.isEdit,
          is_favorite: true,
          key: index,
          item,
          cardActionType: cardActionType != null ? cardActionType : null,
          categoryStyle: favoriteStyles.comicFavoriteListStyle.listCategory,
          containerStyle:
            favoriteStyles.comicFavoriteListStyle.listCardContainer,
          setItemSelectedList: this.setItemSelectedList,
        });
      };
      this.onEndReached = () => {
        const props = this.props;
        const Favorite = props.Favorite;
        const favorite = props.favorite;
        const total = parseInt(
          Favorite.favoriteList == null
            ? undefined
            : Favorite.favoriteList.total
        );
        const listLength =
          Favorite.favoriteList == null
            ? undefined
            : Favorite.favoriteList.list.length;
        if (listLength >= total) {
          this.setState({
            isAllLoaded: true,
          });
          return false;
        }
        const params = {
          page: this.state.page + 1,
          folder_id: this.state.selected,
          o: this.props.sort,
        };
        favorite(endpoints.API_FAVORITE_LIST, params, true, true);
        this.setState({
          page: this.state.page + 1,
        });
      };
    }

    onValueChange(value) {
      this.setState({
        selected: value,
        isEdit: false,
        isAllLoaded: false,
      });
      this.props.setFolderId(value);
    }

    onSelectedValueChange(value) {
      this.setState({
        selectedMove: value,
      });
    }

    componentDidUpdate(prevProps, prevState) {
      const Member = this.props.Member;
      if (
        prevProps.Member.isAddFolderLoading &&
        !Member.isAddFolderLoading
      ) {
        const addMessage =
          Member.addFolderInfo.code === 200
            ? Member.addFolderInfo.data.msg
            : Member.addFolderInfo.errorMsg;
        const addType =
          Member.addFolderInfo.code !== 200 ? "danger" : "success";
        const addToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: addType,
        };
        if (addType === "success") {
          this.setModalState(false);
          this.setIsEditState(false);
          this.setState(
            {
              folderName: "",
              selected: 0,
            },
            () => {
              this.props.setFolderId(0, () => {
                this.props.refreshData();
              });
            }
          );
        }
        g.toastTop.show(addMessage, addToastOptions);
      }
      if (
        prevProps.Member.isEditFolderLoading &&
        !Member.isEditFolderLoading
      ) {
        const editMessage =
          Member.editFolderInfo.code === 200
            ? Member.editFolderInfo.data.msg
            : Member.editFolderInfo.errorMsg;
        const editType =
          Member.editFolderInfo.code !== 200 ? "danger" : "success";
        const editToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: editType,
        };
        if (editType === "success") {
          this.setEditModalFileState(false);
          this.setIsEditState(false);
          this.setState(
            {
              folderName: "",
            },
            () => {
              this.props.setFolderId(this.state.selected, () => {
                this.props.refreshData();
              });
            }
          );
        }
        g.toastTop.show(editMessage, editToastOptions);
      }
      if (
        prevProps.Member.isDeleteFolderLoading &&
        !Member.isDeleteFolderLoading
      ) {
        const deleteMessage =
          Member.deleteFolderInfo.code === 200
            ? Member.deleteFolderInfo.data.msg
            : Member.deleteFolderInfo.errorMsg;
        const deleteType =
          Member.deleteFolderInfo.code !== 200 ? "danger" : "success";
        const deleteToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: deleteType,
        };
        if (deleteType === "success") {
          this.setModalFileState(false);
          this.setIsEditState(false);
          this.setState(
            {
              folderName: "",
              selected: 0,
            },
            () => {
              this.props.setFolderId(0, () => {
                this.props.refreshData();
              });
            }
          );
        }
        g.toastTop.show(deleteMessage, deleteToastOptions);
      }
      if (
        prevProps.Member.isMoveFolderLoading &&
        !Member.isMoveFolderLoading
      ) {
        const moveMessage =
          Member.moveFolderInfo.code === 200
            ? Member.moveFolderInfo.data.msg
            : Member.moveFolderInfo.errorMsg;
        const moveType =
          Member.moveFolderInfo.code !== 200 ? "danger" : "success";
        const moveToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: moveType,
        };
        if (moveType === "success") {
          this.setModalFileState(false);
          this.setIsEditState(false);
          this.setState(
            {
              selected: this.state.selectedMove,
            },
            () => {
              this.props.setFolderId(this.state.selectedMove, () => {
                this.props.refreshData();
              });
            }
          );
        }
        g.toastTop.show(moveMessage, moveToastOptions);
      }
      const favOnEnd = this.state.favOnEnd;
      if (!prevState.favOnEnd === favOnEnd) {
        this.onEndReached();
      }
    }

    render() {
      const props = this.props;
      const list = props.list;
      const rightButton = props.rightButton;
      const rightButtonFunction = props.rightButtonFunction;
      const Favorite = props.Favorite;
      const state = this.state;
      const isModalVisible = state.isModalVisible;
      const isModalFileVisible = state.isModalFileVisible;
      const isEdit = state.isEdit;
      const isEditModalFileState = state.isEditModalFileState;
      return React.createElement(
        ReactNative.View,
        {
          style: [
            favoriteStyles.comicFavoriteListStyle.listBlock,
            g.darkMode === "1"
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: favoriteStyles.comicFavoriteListStyle.listTitle,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                margin: 5,
                height: 45,
              },
            },
            React.createElement(
              FormComponents.Form,
              {
                style: {
                  flex: 1,
                },
              },
              "" !== !this.state.selected &&
                isEdit === false &&
                React.createElement(
                  FormComponents.Picker,
                  {
                    note: true,
                    mode: "dropdown",
                    style: {
                      width: 150,
                    },
                    selectedValue: this.state.selected,
                    onValueChange: this.onValueChange.bind(this),
                  },
                  React.createElement(FormComponents.Picker.Item, {
                    label: lang("全部"),
                    value: 0,
                  }),
                  Favorite.folderList &&
                    Favorite.folderList.map((folder, index) =>
                      React.createElement(FormComponents.Picker.Item, {
                        key: index,
                        label: folder.name,
                        value: folder.FID,
                      })
                    )
                ),
              ReactNative.Platform.OS === "android" &&
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      width: "100%",
                      height: 60,
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                    },
                  },
                  " "
                )
            ),
            isEdit === false
              ? React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      justifyContent: "center",
                      flexDirection: "row",
                    },
                  },
                  this.props.Favorite.isLoading &&
                    !this.props.Favorite.isLoadMore &&
                    React.createElement(ReactNative.ActivityIndicator, {
                      color: "#999999",
                      style: {
                        marginRight: 24,
                      },
                    }),
                  !this.props.Favorite.isLoading &&
                    React.createElement(
                      ReactNative.Text,
                      {
                        onPress: () => this.props.refreshData(),
                        style: {
                          color: colors.secondary,
                          marginRight: 24,
                          marginTop: "auto",
                          marginBottom: "auto",
                        },
                      },
                      React.createElement(Icon, {
                        name: "redo-alt",
                        size: 20,
                      })
                    ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      onPress: () => this._onPressButton(isEdit),
                      style: {
                        color: colors.secondary,
                        marginRight: 10,
                        marginTop: "auto",
                        marginBottom: "auto",
                      },
                    },
                    React.createElement(Icon, {
                      name: "edit",
                      size: 20,
                    })
                  )
                )
              : React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      flexDirection: "row-reverse",
                      flex: 2,
                    },
                    onPress: () => this._onPressButton(isEdit),
                  },
                  React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      style: {
                        marginLeft: 25,
                        marginRight: 10,
                        justifyContent: "center",
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style:
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
                        onPress: () => this._onPressButton(isEdit),
                      },
                      lang("取消")
                    )
                  ),
                  this.state.selected !== 0 &&
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 25,
                          justifyContent: "center",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style:
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          onPress: () => this.sendMoveOutFolder(),
                        },
                        React.createElement(Icon, {
                          name: "trash-alt",
                          size: 20,
                        })
                      )
                    ),
                  this.state.selected !== 0 &&
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 25,
                          justifyContent: "center",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style:
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          onPress: () => this.setModalFileState(true),
                        },
                        lang("移動")
                      )
                    ),
                  this.state.selected !== 0 &&
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 25,
                          justifyContent: "center",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style:
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          onPress: () => this.sendDeleteFolder(),
                        },
                        lang("刪除資料夾")
                      )
                    ),
                  this.state.selected === 0 &&
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 25,
                          justifyContent: "center",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style:
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          onPress: () => this.setModalFileState(true),
                        },
                        lang("加入資料夾")
                      )
                    ),
                  this.state.selected === 0 &&
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 25,
                          justifyContent: "center",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style:
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          onPress: () => this.setModalState(true),
                        },
                        lang("新增資料夾")
                      )
                    ),
                  this.state.selected !== 0 &&
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: {
                          marginLeft: 25,
                          justifyContent: "center",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style:
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          onPress: () => this.setEditModalFileState(true),
                        },
                        lang("重新命名")
                      )
                    ),
                  React.createElement(
                    BottomSheet,
                    {
                      isVisible: isModalFileVisible,
                      onSwipeComplete: () => this.setModalFileState(false),
                    },
                    React.createElement(
                      ReactNative.View,
                      {
                        style: [
                          {
                            backgroundColor: "white",
                            justifyContent: "center",
                            padding: 20,
                          },
                          g.darkMode === "1"
                            ? {
                                backgroundColor: colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          title: "Hide modal",
                          onPress: () => this.setModalFileState(false),
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: {
                              textAlign: "right",
                            },
                          },
                          React.createElement(Icon, {
                            style: [globalStyles.mainStyle.headerGift],
                            name: "times",
                            size: 20,
                            color: "black",
                          })
                        )
                      ),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            {
                              marginBottom: 20,
                            },
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        lang("選擇資料夾:")
                      ),
                      React.createElement(
                        FormComponents.Form,
                        null,
                        React.createElement(
                          FormComponents.Picker,
                          {
                            note: true,
                            mode: "dropdown",
                            style: {
                              width: 200,
                              marginBottom: 20,
                            },
                            selectedValue: this.state.selectedMove,
                            onValueChange:
                              this.onSelectedValueChange.bind(this),
                          },
                          React.createElement(FormComponents.Picker.Item, {
                            label: lang("選擇資料夾"),
                            value: lang("選擇資料夾"),
                          }),
                          Favorite.folderList &&
                            Favorite.folderList.map((folder, index) =>
                              React.createElement(
                                FormComponents.Picker.Item,
                                {
                                  key: index,
                                  label: folder.name,
                                  value: folder.FID,
                                }
                              )
                            )
                        ),
                        ReactNative.Platform.OS === "android" &&
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: {
                                width: "100%",
                                height: 60,
                                position: "absolute",
                                bottom: 0,
                                left: 0,
                              },
                            },
                            " "
                          )
                      ),
                      React.createElement(ReactNative.Button, {
                        color: colors.secondary,
                        style: {
                          width: 100,
                        },
                        onPress: () => this.sendMoveFolder(),
                        title: lang("確認"),
                      })
                    )
                  )
                )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                textAlign: "right",
                marginLeft: "auto",
                marginRight: 10,
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    textAlign: "right",
                  },
                  g.darkMode === "1"
                    ? {
                        color: "white",
                      }
                    : {},
                ],
              },
              lang("排序：")
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: () => this.props.setSort("mr"),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style:
                    this.props.sort === "mr"
                      ? {
                          color: colors.secondary,
                        }
                      : g.darkMode === "1"
                      ? {
                          color: "white",
                        }
                      : {
                          color: "black",
                        },
                },
                lang("收藏時間")
              )
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  textAlign: "right",
                },
              },
              lang("｜")
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: () => this.props.setSort("mp"),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style:
                    this.props.sort === "mp"
                      ? {
                          color: colors.secondary,
                        }
                      : g.darkMode === "1"
                      ? {
                          color: "white",
                        }
                      : {
                          color: "black",
                        },
                },
                lang("更新時間")
              )
            )
          )
        ),
        this.props.Favorite.isLoading && !this.props.Favorite.isLoadMore
          ? React.createElement(FastImage, {
              source: r(d[22]),
              style: {
                width: 100,
                height: 100,
                alignSelf: "center",
                marginTop: 20,
              },
            })
          : React.createElement(ReactNative.FlatList, {
              style: {
                paddingLeft:
                  (0.040000000000000036 * Dimensions.window.width) / 2,
                paddingRight:
                  (0.040000000000000036 * Dimensions.window.width) / 2,
              },
              scrollEnabled: false,
              ref: (node) => {
                this.FlatListRef = node;
              },
              data: list,
              numColumns: 3,
              renderItem: this._renderItem,
              keyExtractor: (item) => item.id,
              windowSize: 10,
              ListFooterComponent: () => this._renderLoadMore(),
            }),
        React.createElement(
          BottomSheet,
          {
            isVisible: isEditModalFileState,
            onSwipeComplete: () => this.setEditModalFileState(false),
          },
          React.createElement(
            ReactNative.View,
            {
              style: [
                {
                  backgroundColor: "white",
                  justifyContent: "center",
                  padding: 20,
                },
                g.darkMode === "1"
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                title: "Hide modal",
                onPress: () => this.setEditModalFileState(false),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    textAlign: "right",
                  },
                },
                React.createElement(Icon, {
                  style: [globalStyles.mainStyle.headerGift],
                  name: "times",
                  size: 20,
                  color: "black",
                })
              )
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    marginBottom: 20,
                  },
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              lang("重新命名資料夾:")
            ),
            React.createElement(ReactNative.TextInput, {
              onChangeText: (value) => {
                this.setState({
                  folderName: value,
                });
              },
              style: [
                {
                  height: 40,
                  borderColor: "gray",
                  borderWidth: 1,
                  marginBottom: 20,
                },
                g.darkMode === "1"
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
              placeholder: lang("請輸入資料夾名稱"),
              defaultValue: this.state.folderName,
              placeholderTextColor: g.darkMode === "1" ? "white" : "black",
            }),
            React.createElement(ReactNative.Button, {
              color: colors.secondary,
              style: {
                width: 100,
              },
              onPress: () => this.sendEditFolder(),
              title: lang("確認"),
            })
          )
        ),
        React.createElement(
          BottomSheet,
          {
            isVisible: isModalVisible,
            onSwipeComplete: () => this.setModalState(false),
          },
          React.createElement(
            ReactNative.View,
            {
              style: [
                {
                  backgroundColor: "white",
                  justifyContent: "center",
                  padding: 20,
                },
                g.darkMode === "1"
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                title: "Hide modal",
                onPress: () => this.setModalState(false),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    textAlign: "right",
                  },
                },
                React.createElement(Icon, {
                  style: [globalStyles.mainStyle.headerGift],
                  name: "times",
                  size: 20,
                  color: "black",
                })
              )
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    marginBottom: 20,
                  },
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              lang("新增資料夾:")
            ),
            React.createElement(ReactNative.TextInput, {
              onChangeText: (value) => {
                this.setState({
                  folderName: value,
                });
              },
              style: [
                {
                  height: 40,
                  borderColor: "gray",
                  borderWidth: 1,
                  marginBottom: 20,
                },
                g.darkMode === "1"
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
              placeholder: lang("請輸入資料夾名稱"),
              placeholderTextColor: g.darkMode === "1" ? "white" : "black",
            }),
            React.createElement(ReactNative.Button, {
              color: colors.secondary,
              style: {
                width: 100,
              },
              onPress: () => this.sendAddFolder(),
              title: lang("確認"),
            })
          )
        ),
        rightButton &&
          rightButtonFunction &&
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
                justifyContent: "flex-end",
                flexDirection: "row",
                paddingRight: 5,
              },
            },
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                onPress: () => rightButtonFunction(),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "#333333",
                  },
                },
                rightButton
              )
            )
          )
      );
    }
  }

  const ConnectedFavoriteList = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Favorite: state.Favorite,
    }),
    {
      addFolder: favoriteFolderActions.addFolder,
      editFolder: favoriteFolderActions.editFolder,
      deleteFolder: favoriteFolderActions.deleteFolder,
      moveFolder: favoriteFolderActions.moveFolder,
      favorite: favoriteAction,
    }
  )(FavoriteList);
  e.default = ConnectedFavoriteList;
}