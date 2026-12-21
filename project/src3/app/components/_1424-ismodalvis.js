/*!
 * module 1424
 * deps: []
 */
export default function __module_1424__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    navigation = r(d[9]),
    reactRedux = r(d[10]),
    BottomSheetModal = interopDefault(r(d[11])).default,
    favoriteActions = r(d[12]),
    historyActions = r(d[13]),
    endpoints = r(d[14]),
    lang = r(d[15]).lang,
    colors = r(d[16]).colors,
    CheckBox = interopDefault(r(d[17])).default,
    windowDimensions = interopDefault(r(d[18])).default,
    Icon = interopDefault(r(d[19])).default,
    apiClient = interopDefault(r(d[20])).default,
    formLib = r(d[21]);

  var styles = ReactNative.StyleSheet.create({
    mainContainer: {
      backgroundColor: colors.main,
      width: 150,
      padding: 10,
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      borderColor: "rgba(0, 0, 0, 0.1)",
    },
    confirmButton: {
      backgroundColor: colors.secondary,
      color: colors.secondary,
      paddingLeft: 20,
      paddingRight: 20,
      paddingTop: 5,
      paddingBottom: 5,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: colors.secondary,
      textAlign: "center",
    },
    listitem: {
      width: 0.32 * windowDimensions.window.width,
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
      backgroundColor: colors.secondary,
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
      color: colors.textPrimaryDark,
    },
  });

  // 漫画列表条目：封面、分类与“更新”角标、点赞/收藏快捷按钮、编辑多选及长按删除/移除收藏操作。
  class ComicListItem extends React.PureComponent {
    constructor(props) {
      super(props);
      this.state = {
        loading: true,
        loadStart: false,
        imageScaleValue: new ReactNative.Animated.Value(0),
        isModalVisible: false,
        actionId: 0,
        checked: false,
        pressed_Like: null,
        pressed_Favorite: null,
        selected: lang("選擇資料夾"),
        folder_list: [],
        isFolderVisible: false,
      };
      this.setModalState = (isModalVisible) => {
        this.setState({
          isModalVisible,
        });
      };
      this.setSelection = (checked) => {
        this.setState({
          isSelected: !checked,
        });
      };
      this.setModalFileState = (isFolderVisible) => {
        this.setState({
          isFolderVisible,
        });
      };
      this.sendMoveFolder = () => {
        var item = this.props.item;
        apiClient.fetchPost(
          endpoints.API_FAVORITE_FOLDER,
          {
            type: "move",
            folder_id: this.state.selected,
            aid: Number(item.id),
          },
          (response) => {
            var message = response.data.msg;
            var type = response.data.status === "fail" ? "danger" : "success";
            var toastOptions = {
              duration: 3000,
              style: {
                padding: 0,
                zIndex: 9999,
              },
              textStyle: {
                fontSize: 16,
              },
              type,
            };
            if (type === "success") {
              this.setModalFileState(false);
            }
            g.toastTop.show(message, toastOptions);
          }
        );
      };
      this.getLastViewData = async () => {
        var storageKey = "last_viewed_chapter_" + this.props.item.id;
        var lastViewed = await ReactNative.AsyncStorage.getItem(storageKey);
        if (lastViewed) {
          this.setState({
            last_viewed_chapter: lastViewed,
          });
        }
      };
      this.handleFav = () => {
        var item = this.props.item;
        var folderList = this.state.folder_list;
        apiClient.fetchPost(
          endpoints.API_FAVORITE_LIST,
          {
            aid: Number(item.id),
          },
          (response) => {
            if (response.code === 401) {
              var errorMessage = response.errorMsg;
              var errorToastOptions = {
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
              g.toastTop.show(errorMessage, errorToastOptions);
            }
            if (response.code === 200) {
              var message = response.data.msg;
              var toastOptions = {
                duration: 3000,
                style: {
                  padding: 0,
                  zIndex: 9999,
                },
                textStyle: {
                  fontSize: 16,
                },
                type: response.data.type === "remove" ? "danger" : "success",
              };
              g.toastTop.show(message, toastOptions);
              if (response.data.type === "add") {
                this.setState({
                  pressed_Favorite: item.id,
                  isFolderVisible: true,
                });
                if (folderList.length === 0) {
                  apiClient.fetchGet(
                    endpoints.API_FAVORITE_LIST,
                    {},
                    (folderResponse) => {
                      var folderListData = folderResponse.data.folder_list;
                      this.setState({
                        folder_list: folderListData,
                      });
                    }
                  );
                }
              }
              if (response.data.type === "remove") {
                this.setState({
                  pressed_Favorite: null,
                });
              }
            }
          }
        );
      };
      this.handleLike = () => {
        var item = this.props.item;
        apiClient.fetchPost(
          endpoints.API_LIKE_DATA,
          {
            id: Number(item.id),
          },
          (response) => {
            if (response.data.status === "success") {
              var message = response.data.msg;
              var toastOptions = {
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
              g.toastTop.show(message, toastOptions);
              this.setState({
                pressed_Like: item.id,
              });
            }
          }
        );
      };
      this.onImageLoadEnd = () => {
        ReactNative.Animated.timing(this.state.imageScaleValue, {
          toValue: 1,
          duration: 150,
          delay: 5,
          useNativeDriver: true,
        }).start();
      };
      this.onPressRow = (id, isPushStack) => {
        if (this.props.isEdit) {
          return;
        }
        if (isPushStack) {
          navigation.push("Detail", {
            id,
          });
        } else {
          navigation.navigate("Detail", {
            id,
          });
        }
      };
      this.onChangeCheck = () => {
        if (this.state.checked) {
          this.props.setItemSelectedList("del", this.props.item.id);
        } else {
          this.props.setItemSelectedList("add", this.props.item.id);
        }
        this.setState({
          checked: !this.state.checked,
        });
      };
      this.onValueChange = (value) => {
        this.setState({
          selected: value,
        });
      };
    }

    componentDidUpdate(prevProps) {
      var Favorite = this.props.Favorite;
      var History = this.props.History;
      if (
        prevProps.Favorite.isAddOrRemoveLoading === true &&
        Favorite.isAddOrRemoveLoading === false &&
        this.state.actionId === this.props.item.id
      ) {
        var result = Favorite.addOrRemoveResult;
        var message =
          result.code === 200 ? result.data.msg : result.errorMsg;
        var toastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: result.errorMsg ? "danger" : "success",
        };
        this.props.favorite(
          endpoints.API_FAVORITE_LIST,
          {
            page: 1,
          },
          true,
          false
        );
        g.toastTop.show(message, toastOptions);
      }
      if (
        prevProps.History.isRemoveHistoryLoading === true &&
        History.isRemoveHistoryLoading === false &&
        this.state.actionId === this.props.item.id
      ) {
        var removeResult = History.removeHistoryResult;
        var removeMessage =
          removeResult.code === 200
            ? removeResult.data.msg
            : removeResult.errorMsg;
        var removeToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: removeResult.errorMsg ? "danger" : "success",
        };
        this.props.history(
          endpoints.API_HISTORY_LIST,
          {
            page: 1,
          },
          true,
          false
        );
        g.toastTop.show(removeMessage, removeToastOptions);
      }
      if (!prevProps.isEdit && this.props.isEdit) {
        this.setState({
          checked: false,
        });
      }
    }

    componentDidMount() {
      if (this.props.is_favorite) {
        this.getLastViewData();
      }
    }

    render() {
      var self = this;
      var props = this.props;
      var item = props.item;
      var containerStyle = props.containerStyle;
      var imageStyle = props.imageStyle;
      var categoryStyle = props.categoryStyle;
      var Setting = props.Setting;
      var addOrRemoveFavorite = props.addOrRemoveFavorite;
      var cardActionType = props.cardActionType;
      var removeHistory = props.removeHistory;
      var hideCategory = props.hideCategory;
      var isPushStack = props.isPushStack;
      var isEdit = props.isEdit;
      var isFavorite = props.is_favorite;
      var showUpdate = props.showUpdate;
      var state = this.state;
      var isModalVisible = state.isModalVisible;
      var lastViewedChapter = state.last_viewed_chapter;
      var pressedLike = state.pressed_Like;
      var pressedFavorite = state.pressed_Favorite;
      var folderList = state.folder_list;
      var isFolderVisible = state.isFolderVisible;
      var cancelText = "";
      var confirmText = "";
      switch (cardActionType) {
        case "removeFavorite":
          cancelText = lang("沒事");
          confirmText = lang("刪除收藏");
          break;
        case "removeHistory":
          cancelText = lang("沒事");
          confirmText = lang("刪除紀錄");
      }
      var imageUrl = (function (comic) {
        return comic.image && comic.image !== ""
          ? comic.image.startsWith("http://") ||
            comic.image.startsWith("https://")
            ? comic.image
            : Setting.info.img_host + comic.image
          : Setting.info.img_host +
              "/media/albums/" +
              comic.id +
              "_3x4.jpg?v=" +
              comic.update_at;
      })(item);
      var updatedAt = new Date(1000 * item.update_at);
      var now = new Date();
      var isRecentlyUpdated = updatedAt > new Date(now.getTime() - 259200000);
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            onLongPress: function () {
              return cardActionType && self.setModalState(true);
            },
            underlayColor: "#E6E6E6",
            onPress: this.props.isEdit
              ? function () {
                  return self.onChangeCheck();
                }
              : function () {
                  return self.onPressRow(item.id, isPushStack);
                },
          },
          React.createElement(
            BottomSheetModal,
            {
              isVisible: isFolderVisible,
              onSwipeComplete: function () {
                return self.setModalFileState(false);
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  backgroundColor: "white",
                  justifyContent: "center",
                  padding: 20,
                },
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
                    style: {
                      alignSelf: "flex-start",
                    },
                    name: "times",
                    size: 20,
                    color: "black",
                  })
                )
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    marginBottom: 20,
                  },
                },
                lang("請選擇收藏資料夾:")
              ),
              React.createElement(
                formLib.Form,
                null,
                React.createElement(
                  formLib.Picker,
                  {
                    note: true,
                    mode: "dropdown",
                    style: {
                      width: 200,
                      marginBottom: 20,
                    },
                    selectedValue: this.state.selected,
                    onValueChange: this.onValueChange,
                  },
                  React.createElement(formLib.Picker.Item, {
                    label: lang("選擇資料夾"),
                    value: lang("選擇資料夾"),
                  }),
                  folderList &&
                    folderList.map(function (folder, index) {
                      return React.createElement(formLib.Picker.Item, {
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
          ),
          React.createElement(
            ReactNative.View,
            {
                            style: [
                containerStyle || styles.listitem,
                {
                  opacity: this.state.checked && isEdit ? 0.6 : 1,
                },
              ],
            },
            React.createElement(
              ReactNative.View,
              null,
              showUpdate &&
                isRecentlyUpdated &&
                React.createElement(
                  ReactNative.View,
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
                  React.createElement(
                    ReactNative.Text,
                    {
                      numberOfLines: 1,
                      style: {
                        color: "white",
                        fontSize: 12,
                      },
                    },
                    lang("更新")
                  )
                ),
              item.category &&
                item.category.title !== "" &&
                !hideCategory &&
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      styles.itemCategory,
                      categoryStyle != null ? categoryStyle : {},
                    ],
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.itemCategoryText,
                    },
                    item.category.title
                  )
                ),
              React.createElement(ReactNative.Image, {
                source: {
                  uri: imageUrl,
                },
                style: imageStyle || styles.itemImage,
              }),
              !isFavorite &&
                React.createElement(
                  ReactNative.TouchableOpacity,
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
                  React.createElement(Icon, {
                    style:
                      pressedLike === item.id || item.liked
                        ? {
                            color: "red",
                          }
                        : {
                            color: colors.secondary,
                          },
                    name: "heart",
                    size: 17,
                    solid: true,
                  })
                ),
              !isFavorite &&
                React.createElement(
                  ReactNative.TouchableOpacity,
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
                  React.createElement(Icon, {
                    style:
                      (pressedFavorite === null
                        ? item.is_favorite
                        : pressedFavorite)
                        ? {
                            color: colors.secondary,
                          }
                        : {
                            color: "white",
                          },
                    name: "bookmark",
                    size: 17,
                    solid: !(pressedFavorite === null
                      ? !item.is_favorite
                      : !pressedFavorite),
                  })
                )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.item,
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.itemContent,
                },
                isEdit &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        zIndex: 0,
                      },
                    },
                    React.createElement(CheckBox, {
                      boxType: "square",
                      style:
                        ReactNative.Platform.OS === "ios"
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
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.comicName,
                      isDarkMode
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                    numberOfLines: 1,
                  },
                  item.name || item.title
                ),
                isFavorite &&
                  React.createElement(
                    ReactNative.Text,
                    {
                      numberOfLines: 1,
                      style: styles.author,
                    },
                    lastViewedChapter
                      ? lastViewedChapter + "/"
                      : item.latest_ep
                      ? lang("未讀/")
                      : "",
                    item.latest_ep || lang("單集")
                  ),
                !isFavorite &&
                  React.createElement(
                    ReactNative.Text,
                    {
                      numberOfLines: 1,
                      style: styles.author,
                    },
                    item.author
                  )
              )
            )
          )
        ),
        React.createElement(
          BottomSheetModal,
          {
            isVisible: isModalVisible,
            onSwipeComplete: function () {
              return self.setModalState(false);
            },
            swipeDirection: ["up", "left", "right", "down"],
            useNativeDriver: true,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.mainContainer,
            },
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                style: {
                  margin: 5,
                  width: 100,
                },
                onPress: function () {
                  self.setState(
                    {
                      actionId: item.id,
                    },
                    function () {
                      switch (cardActionType) {
                        case "removeFavorite":
                          addOrRemoveFavorite(
                            endpoints.API_FAVORITE_LIST,
                            {
                              aid: item.id,
                            },
                            true
                          );
                          break;
                        case "removeHistory":
                          removeHistory(
                            endpoints.API_HISTORY_LIST,
                            {
                              id: item.id,
                            },
                            true
                          );
                      }
                    }
                  );
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.confirmButton,
                    {
                      backgroundColor: "transparent",
                    },
                  ],
                },
                confirmText
              )
            ),
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                style: {
                  margin: 5,
                  width: 100,
                },
                onPress: function () {
                  return self.setModalState(false);
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.confirmButton,
                    {
                      color: "white",
                    },
                  ],
                },
                cancelText
              )
            )
          )
        )
      );
    }
  }

  var ConnectedComicListItem = reactRedux.connect(
    function (state) {
      return {
        Setting: state.Setting,
        Favorite: state.Favorite,
        History: state.History,
      };
    },
    {
      favorite: favoriteActions.favorite,
      addOrRemoveFavorite: favoriteActions.addOrRemoveFavorite,
      removeHistory: historyActions.removeHistory,
      history: historyActions.history,
    }
  )(ComicListItem);
  e.default = ConnectedComicListItem;
}
