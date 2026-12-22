/*!
 * module 1424
 * deps: [1,440,155,156,157,159,162,55,2,825,410,827,1425,1426,650,651,729,1427,718,810,648,1429,2158,2196,2197,2198]
 */
export default function __module_1424__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const reactRedux = r(d[10]);
  const BottomSheetModal = interopDefault(r(d[11])).default;
  const favoriteActions = r(d[12]);
  const historyActions = r(d[13]);
  const endpoints = r(d[14]);
  const lang = r(d[15]).lang;
  const colors = r(d[16]).colors;
  const CheckBox = interopDefault(r(d[17])).default;
  const Icon = interopDefault(r(d[19])).default;
  const {
    setModalState,
    setSelection,
    setModalFileState,
    sendMoveFolder,
    getLastViewData,
    handleFav,
    handleLike,
    onImageLoadEnd,
    onPressRow,
    onChangeCheck,
    onValueChange,
  } = r(d[24]);
  const { didMount, didUpdate } = r(d[25]);
  const formLib = r(d[21]);

  const styles = r(d[23]).styles;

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
      this.setModalState = (isModalVisible) =>
        setModalState(this, isModalVisible);
      this.setSelection = (checked) => setSelection(this, checked);
      this.setModalFileState = (isFolderVisible) =>
        setModalFileState(this, isFolderVisible);
      this.sendMoveFolder = () => sendMoveFolder(this);
      this.getLastViewData = () => getLastViewData(this);
      this.handleFav = () => handleFav(this);
      this.handleLike = () => handleLike(this);
      this.onImageLoadEnd = () => onImageLoadEnd(this);
      this.onPressRow = (id, isPushStack) => onPressRow(this, id, isPushStack);
      this.onChangeCheck = () => onChangeCheck(this);
      this.onValueChange = (value) => onValueChange(this, value);
    }

    componentDidUpdate(prevProps) {
      didUpdate(this, prevProps);
    }

    componentDidMount() {
      didMount(this);
    }

    render() {
      const props = this.props;
      const item = props.item;
      const containerStyle = props.containerStyle;
      const imageStyle = props.imageStyle;
      const categoryStyle = props.categoryStyle;
      const Setting = props.Setting;
      const addOrRemoveFavorite = props.addOrRemoveFavorite;
      const cardActionType = props.cardActionType;
      const removeHistory = props.removeHistory;
      const hideCategory = props.hideCategory;
      const isPushStack = props.isPushStack;
      const isEdit = props.isEdit;
      const isFavorite = props.is_favorite;
      const showUpdate = props.showUpdate;
      const state = this.state;
      const isModalVisible = state.isModalVisible;
      const lastViewedChapter = state.last_viewed_chapter;
      const pressedLike = state.pressed_Like;
      const pressedFavorite = state.pressed_Favorite;
      const folderList = state.folder_list;
      const isFolderVisible = state.isFolderVisible;
      let cancelText = "";
      let confirmText = "";
      switch (cardActionType) {
        case "removeFavorite":
          cancelText = lang("沒事");
          confirmText = lang("刪除收藏");
          break;
        case "removeHistory":
          cancelText = lang("沒事");
          confirmText = lang("刪除紀錄");
      }
      const imageUrl = ((comic) => {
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
      const updatedAt = new Date(1000 * item.update_at);
      const now = new Date();
      const isRecentlyUpdated = updatedAt > new Date(now.getTime() - 259200000);
      const isDarkMode = g.darkMode === "1";
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            onLongPress: () => cardActionType && this.setModalState(true),
            underlayColor: "#E6E6E6",
            onPress: this.props.isEdit
              ? () => this.onChangeCheck()
              : () => this.onPressRow(item.id, isPushStack),
          },
          React.createElement(
            BottomSheetModal,
            {
              isVisible: isFolderVisible,
              onSwipeComplete: () => this.setModalFileState(false),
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
                    folderList.map((folder, index) =>
                      React.createElement(formLib.Picker.Item, {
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
              React.createElement(ReactNative.Button, {
                color: colors.secondary,
                style: {
                  width: 100,
                },
                onPress: () => this.sendMoveFolder(),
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
                    style: (
                      pressedFavorite === null
                        ? item.is_favorite
                        : pressedFavorite
                    )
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
            onSwipeComplete: () => this.setModalState(false),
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
                onPress: () => {
                  this.setState(
                    {
                      actionId: item.id,
                    },
                    () => {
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
                onPress: () => this.setModalState(false),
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

  const ConnectedComicListItem = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
      Favorite: state.Favorite,
      History: state.History,
    }),
    {
      favorite: favoriteActions.favorite,
      addOrRemoveFavorite: favoriteActions.addOrRemoveFavorite,
      removeHistory: historyActions.removeHistory,
      history: historyActions.history,
    }
  )(ComicListItem);
  e.default = ConnectedComicListItem;
}
