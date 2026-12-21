/*!
 * module 2060
 * deps: []
 */
export default function __module_2060__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    favoriteActions = r(d[9]),
    Icon = interopDefault(r(d[10])).default,
    reactRedux = r(d[11]),
    endpoints = r(d[12]),
    LoginModal = interopDefault(r(d[13])).default,
    lang = r(d[14]).lang,
    BottomSheetModal = interopDefault(r(d[15])).default,
    mainStyle = r(d[16]).mainStyle,
    formLib = r(d[17]),
    colors = r(d[18]).colors,
    apiClient = interopDefault(r(d[19])).default,
    dividerModule = r(d[20]),
    Toast = interopDefault(r(d[21])).default;

  // 收藏按钮及“选择收藏文件夹/标签”底部弹层：点击切换收藏，首次收藏时弹出文件夹与标签选择。
  class FavoriteToggleButton extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        isFavorite: props.data.is_favorite,
        isModalVisible: false,
        loading: false,
        selected: lang("選擇資料夾"),
        isModalFileVisible: false,
        select_all: false,
        selectedTags: [],
        hot_tags:
          [].concat(props.data.tags || [], props.data.author || []) || [],
      };
      this.toggleModal = () => {
        this.setState({
          isModalVisible: !this.state.isModalVisible,
        });
      };
      this.setModalFileState = (visible) => {
        this.setState({
          isModalFileVisible: visible,
        });
      };
      this.sendMoveFolder = () => {
        var selected = this.state.selected;
        var selectedTags = this.state.selectedTags;
        var joinedTags = selectedTags.join(",");
        if (selected !== lang("選擇資料夾")) {
          apiClient.fetchPost(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "move",
              folder_id: this.state.selected,
              aid: this.props.data.id,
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
                g.toastTop.show(message, toastOptions);
              }
              if (type === "danger") {
                this.toast.show(message, toastOptions);
              }
            }
          );
        }
        if (selectedTags.length > 0) {
          apiClient.fetchPost(
            endpoints.API_TAGS_FAVORITE_UPDATE,
            {
              type: "add",
              tags: joinedTags,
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
                g.toastTop.show(message, toastOptions);
              }
              if (type === "danger") {
                this.toast.show(message, toastOptions);
              }
            }
          );
        }
      };
      this.selectAll = () => {
        var selectAll = this.state.select_all;
        var data = this.props.data;
        var tags = selectAll
          ? []
          : [].concat(data.tags || [], data.author || []);
        this.setState({
          select_all: !selectAll,
          selectedTags: tags,
        });
      };
      this.selectTags = (tag) => {
        var selectedTags = this.state.selectedTags;
        var hotTags = this.state.hot_tags;
        var nextTags = [].concat(selectedTags);
        var index = nextTags.indexOf(tag);
        if (index === -1) {
          nextTags.push(tag);
        } else {
          nextTags.splice(index, 1);
        }
        this.setState({
          selectedTags: nextTags,
        });
        var allSelected = nextTags.length === hotTags.length;
        this.setState({
          select_all: allSelected,
        });
      };
      this.onValueChange = (value) => {
        this.setState({
          selected: value,
        });
      };
    }

    componentDidUpdate(prevProps, prevState) {
      var currentModalVisible = this.state.isModalFileVisible;
      var props = this.props;
      var Favorite = props.Favorite;
      var Member = props.Member;
      if (
        prevProps.Favorite.isAddOrRemoveLoading === true &&
        !Favorite.isAddOrRemoveLoading &&
        this.state.loading
      ) {
        this.setState(
          {
            loading: false,
          },
          () => {
            var message =
              Favorite.addOrRemoveResult.code === 200
                ? Favorite.addOrRemoveResult.data.msg
                : Favorite.addOrRemoveResult.errorMsg;
            var toastOptions = {
              duration: 3000,
              style: {
                padding: 0,
                zIndex: 9999,
              },
              textStyle: {
                fontSize: 16,
              },
              type:
                Favorite.addOrRemoveResult.errorMsg ||
                Favorite.addOrRemoveResult.data.type === "remove"
                  ? "danger"
                  : "success",
            };
            switch (Favorite.addOrRemoveResult.data.type) {
              case "add":
                this.setState({
                  isFavorite: true,
                });
                break;
              case "remove":
                this.setState({
                  isFavorite: false,
                });
                break;
              case "auth_fail":
                this.toggleModal();
            }
            g.toastTop.show(message, toastOptions);
          }
        );
      }
      if (
        prevProps.Member.isMoveFolderLoading &&
        !Member.isMoveFolderLoading
      ) {
        var message =
          Member.moveFolderInfo.code === 200
            ? Member.moveFolderInfo.data.msg
            : Member.moveFolderInfo.errorMsg;
        var type = Member.moveFolderInfo.code !== 200 ? "danger" : "success";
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
      if (prevState.isModalFileVisible === true && currentModalVisible === false) {
        this.setState({
          selected: lang("選擇資料夾"),
          selectedTags: [],
        });
      }
    }

    render() {
      var self = this;
      var props = this.props;
      var addOrRemoveFavorite = props.addOrRemoveFavorite;
      var Favorite = props.Favorite;
      var size = props.size;
      var containerStyle = props.containerStyle;
      var textStyle = props.textStyle;
      var iconStyle = props.iconStyle;
      var data = props.data;
      var color = props.color;
      var Member = props.Member;
      var style = props.style;
      var state = this.state;
      var isModalFileVisible = state.isModalFileVisible;
      var folderList = state.folder_list;
      var selectAll = state.select_all;
      var hotTags = state.hot_tags;
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style,
            onPress: () => {
              if (
                Member.isLogin &&
                this.state.folder_list === undefined
              ) {
                apiClient.fetchGet(
                  endpoints.API_FAVORITE_LIST,
                  {},
                  (response) => {
                    var folderList = response.data.folder_list;
                    this.setState({
                      folder_list: folderList,
                    });
                  }
                );
              }
              this.setState(
                {
                  loading: true,
                },
                () => {
                  if (!Favorite.isAddOrRemoveLoading) {
                    addOrRemoveFavorite(
                      endpoints.API_FAVORITE_LIST,
                      {
                        aid: data.id,
                      },
                      true
                    );
                  }
                }
              );
              this.setState(
                !this.state.isFavorite && this.props.Member.isLogin
                  ? {
                      isModalFileVisible: true,
                    }
                  : {
                      isModalFileVisible: false,
                    }
              );
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: containerStyle != null ? containerStyle : {},
            },
            this.state.isFavorite
              ? React.createElement(Icon, {
                  style: iconStyle != null ? iconStyle : {},
                  name: "bookmark",
                  color: color != null ? color : "",
                  size: size != null ? size : 17,
                  solid: true,
                })
              : React.createElement(Icon, {
                  style: iconStyle != null ? iconStyle : {},
                  name: "bookmark",
                  color: color != null ? color : "",
                  size: size != null ? size : 17,
                })
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                textStyle != null ? textStyle : {},
                g.darkMode === "1"
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            lang("收藏")
          )
        ),
        React.createElement(LoginModal, {
          isModalVisible: this.state.isModalVisible,
          toggleModal: this.toggleModal,
        }),
        React.createElement(
          BottomSheetModal,
          {
            isVisible: isModalFileVisible,
            onSwipeComplete: function () {
              return self.setModalFileState(false);
            },
          },
          React.createElement(Toast, {
            ref: function (toast) {
              return (self.toast = toast);
            },
            placement: "top",
          }),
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
                  style: [mainStyle.headerGift],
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
                  fontSize: 16,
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
            React.createElement(dividerModule.Divider, {
              style: {
                width: "100%",
                height: 3,
              },
            }),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  marginVertical: 15,
                },
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: this.selectAll,
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                React.createElement(Icon, {
                  name: selectAll ? "check-square" : "square",
                  color: colors.secondary,
                  size: 20,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      marginLeft: 5,
                    },
                  },
                  lang("收藏全部標籤")
                )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    marginTop: 10,
                    flexWrap: "wrap",
                  },
                },
                hotTags.map(function (tag, index) {
                  var isSelected = self.state.selectedTags.includes(tag);
                  return React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      key: index,
                      style: [
                        {
                          borderWidth: 1,
                          borderRadius: 5,
                          paddingHorizontal: 6,
                          paddingVertical: 4,
                          marginRight: 5,
                          marginBottom: 5,
                        },
                        isSelected
                          ? {
                              borderColor: colors.secondary,
                              backgroundColor: colors.secondary,
                            }
                          : {
                              borderColor: colors.tertiary,
                              backgroundColor: "white",
                            },
                      ],
                      onPress: function () {
                        return self.selectTags(tag);
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: isSelected
                          ? {
                              color: "white",
                            }
                          : {
                              color: colors.tertiary,
                            },
                      },
                      "#" + tag
                    )
                  );
                })
              )
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: function () {
                  return self.sendMoveFolder();
                },
                style: {
                  width: "100%",
                  backgroundColor: colors.secondary,
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                    fontSize: 14,
                    textAlign: "center",
                    marginVertical: 10,
                  },
                },
                lang("確認")
              )
            )
          )
        )
      );
    }
  }

  var ConnectedFavoriteToggleButton = reactRedux.connect(
    function (state) {
      return {
        Favorite: state.Favorite,
        Member: state.Member,
      };
    },
    {
      addOrRemoveFavorite: favoriteActions.addOrRemoveFavorite,
    }
  )(FavoriteToggleButton);
  e.default = ConnectedFavoriteToggleButton;
}