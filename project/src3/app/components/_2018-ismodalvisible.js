/*!
 * module 2018
 * deps: []
 */
export default function __module_2018__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    favoriteStyles = r(d[8]),
    FastImage = interopDefault(r(d[9])).default,
    FavoriteCard = interopDefault(r(d[10])).default,
    colors = r(d[11]).colors,
    lang = r(d[12]).lang,
    Icon = interopDefault(r(d[13])).default,
    BottomSheet = interopDefault(r(d[14])).default,
    globalStyles = r(d[15]),
    FormComponents = r(d[16]),
    reactRedux = r(d[17]),
    favoriteFolderActions = r(d[18]),
    endpoints = r(d[19]),
    Dimensions = interopDefault(r(d[20])).default,
    favoriteAction = r(d[21]).favorite;

  var styles = ReactNative.StyleSheet.create({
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
        var addFolder = this.props.addFolder;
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
        var editFolder = this.props.editFolder;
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
        var deleteFolder = this.props.deleteFolder;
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
        var moveFolder = this.props.moveFolder;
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
        var moveFolder = this.props.moveFolder;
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
        var favOnEnd = this.state.favOnEnd;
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
        var list = this.state.itemSelectedList;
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
        var cardActionType = this.props.cardActionType;
        return React.createElement(FavoriteCard, {
          isEdit: this.state.isEdit,
          is_favorite: true,
          key: index,
          item,
          cardActionType: cardActionType != null ? cardActionType : null,
          categoryStyle:
            favoriteStyles.comicFavoriteListStyle.listCategory,
          containerStyle:
            favoriteStyles.comicFavoriteListStyle.listCardContainer,
          setItemSelectedList: this.setItemSelectedList,
        });
      };
      this.onEndReached = () => {
        var props = this.props;
        var Favorite = props.Favorite;
        var favorite = props.favorite;
        var total = parseInt(
          Favorite.favoriteList == null
            ? undefined
            : Favorite.favoriteList.total
        );
        var listLength =
          Favorite.favoriteList == null
            ? undefined
            : Favorite.favoriteList.list.length;
        if (listLength >= total) {
          this.setState({
            isAllLoaded: true,
          });
          return false;
        }
        var params = {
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
      var self = this;
      var Member = this.props.Member;
      if (
        prevProps.Member.isAddFolderLoading &&
        !Member.isAddFolderLoading
      ) {
        var addMessage =
          Member.addFolderInfo.code === 200
            ? Member.addFolderInfo.data.msg
            : Member.addFolderInfo.errorMsg;
        var addType =
          Member.addFolderInfo.code !== 200 ? "danger" : "success";
        var addToastOptions = {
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
            function () {
              self.props.setFolderId(0, function () {
                self.props.refreshData();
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
        var editMessage =
          Member.editFolderInfo.code === 200
            ? Member.editFolderInfo.data.msg
            : Member.editFolderInfo.errorMsg;
        var editType =
          Member.editFolderInfo.code !== 200 ? "danger" : "success";
        var editToastOptions = {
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
            function () {
              self.props.setFolderId(self.state.selected, function () {
                self.props.refreshData();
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
        var deleteMessage =
          Member.deleteFolderInfo.code === 200
            ? Member.deleteFolderInfo.data.msg
            : Member.deleteFolderInfo.errorMsg;
        var deleteType =
          Member.deleteFolderInfo.code !== 200 ? "danger" : "success";
        var deleteToastOptions = {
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
            function () {
              self.props.setFolderId(0, function () {
                self.props.refreshData();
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
        var moveMessage =
          Member.moveFolderInfo.code === 200
            ? Member.moveFolderInfo.data.msg
            : Member.moveFolderInfo.errorMsg;
        var moveType =
          Member.moveFolderInfo.code !== 200 ? "danger" : "success";
        var moveToastOptions = {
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
            function () {
              self.props.setFolderId(self.state.selectedMove, function () {
                self.props.refreshData();
              });
            }
          );
        }
        g.toastTop.show(moveMessage, moveToastOptions);
      }
      var favOnEnd = this.state.favOnEnd;
      if (!prevState.favOnEnd === favOnEnd) {
        this.onEndReached();
      }
    }

    render() {
      var self = this;
      var props = this.props;
      var list = props.list;
      var rightButton = props.rightButton;
      var rightButtonFunction = props.rightButtonFunction;
      var Favorite = props.Favorite;
      var state = this.state;
      var isModalVisible = state.isModalVisible;
      var isModalFileVisible = state.isModalFileVisible;
      var isEdit = state.isEdit;
      var isEditModalFileState = state.isEditModalFileState;
      var buttonIconDarkStyle = {};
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
                    Favorite.folderList.map(function (folder, index) {
                      return React.createElement(FormComponents.Picker.Item, {
                        key: index,
                        label: folder.name,
                        value: folder.FID,
                      });
                    })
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
                        onPress: () => self.props.refreshData(),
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
                      onPress: () => self._onPressButton(isEdit),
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
                    onPress: () => self._onPressButton(isEdit),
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
                        onPress: () => self._onPressButton(isEdit),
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
                          onPress: () => self.sendMoveOutFolder(),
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
                          onPress: () => self.setModalFileState(true),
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
                          onPress: () => self.sendDeleteFolder(),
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
                          onPress: () => self.setModalFileState(true),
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
                          onPress: () => self.setModalState(true),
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
                          onPress: () => self.setEditModalFileState(true),
                        },
                        lang("重新命名")
                      )
                    ),
                  React.createElement(
                    BottomSheet,
                    {
                      isVisible: isModalFileVisible,
                      onSwipeComplete: function () {
                        return self.setModalFileState(false);
                      },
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
                          onPress: function () {
                            return self.setModalFileState(false);
                          },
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
                            Favorite.folderList.map(function (folder, index) {
                              return React.createElement(
                                FormComponents.Picker.Item,
                                {
                                  key: index,
                                  label: folder.name,
                                  value: folder.FID,
                                }
                              );
                            })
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
                        onPress: function () {
                          return self.sendMoveFolder();
                        },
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
                onPress: () => self.props.setSort("mr"),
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
                onPress: () => self.props.setSort("mp"),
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
              ref: function (node) {
                return (self.FlatListRef = node);
              },
              data: list,
              numColumns: 3,
              renderItem: this._renderItem,
              keyExtractor: function (item) {
                return item.id;
              },
              windowSize: 10,
              ListFooterComponent: function () {
                return self._renderLoadMore();
              },
            }),
        React.createElement(
          BottomSheet,
          {
            isVisible: isEditModalFileState,
            onSwipeComplete: function () {
              return self.setEditModalFileState(false);
            },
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
                onPress: function () {
                  return self.setEditModalFileState(false);
                },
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
              onChangeText: function (value) {
                self.setState({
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
              onPress: function () {
                return self.sendEditFolder();
              },
              title: lang("確認"),
            })
          )
        ),
        React.createElement(
          BottomSheet,
          {
            isVisible: isModalVisible,
            onSwipeComplete: function () {
              return self.setModalState(false);
            },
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
                onPress: function () {
                  return self.setModalState(false);
                },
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
              onChangeText: function (value) {
                self.setState({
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
              onPress: function () {
                return self.sendAddFolder();
              },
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
                onPress: function () {
                  return rightButtonFunction();
                },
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

  var ConnectedFavoriteList = reactRedux.connect(
    function (state) {
      return {
        Member: state.Member,
        Favorite: state.Favorite,
      };
    },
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