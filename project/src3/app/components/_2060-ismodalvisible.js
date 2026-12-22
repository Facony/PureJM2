/*!
 * module 2060
 * deps: [1,448,155,156,157,159,162,55,2,1425,810,410,650,1639,651,827,809,1429,729,648,1920,1640]
 */
export default function __module_2060__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const favoriteActions = r(d[9]);
  const Icon = interopDefault(r(d[10])).default;
  const reactRedux = r(d[11]);
  const endpoints = r(d[12]);
  const LoginModal = interopDefault(r(d[13])).default;
  const lang = r(d[14]).lang;
  const BottomSheetModal = interopDefault(r(d[15])).default;
  const mainStyle = r(d[16]).mainStyle;
  const formLib = r(d[17]);
  const colors = r(d[18]).colors;
  const apiClient = interopDefault(r(d[19])).default;
  const dividerModule = r(d[20]);
  const Toast = interopDefault(r(d[21])).default;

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
        const selected = this.state.selected;
        const selectedTags = this.state.selectedTags;
        const joinedTags = selectedTags.join(",");
        if (selected !== lang("選擇資料夾")) {
          apiClient.fetchPost(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "move",
              folder_id: this.state.selected,
              aid: this.props.data.id,
            },
            (response) => {
              const message = response.data.msg;
              const type =
                response.data.status === "fail" ? "danger" : "success";
              const toastOptions = {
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
              const message = response.data.msg;
              const type =
                response.data.status === "fail" ? "danger" : "success";
              const toastOptions = {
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
        const selectAll = this.state.select_all;
        const data = this.props.data;
        const tags = selectAll
          ? []
          : [].concat(data.tags || [], data.author || []);
        this.setState({
          select_all: !selectAll,
          selectedTags: tags,
        });
      };
      this.selectTags = (tag) => {
        const selectedTags = this.state.selectedTags;
        const hotTags = this.state.hot_tags;
        const nextTags = [].concat(selectedTags);
        const index = nextTags.indexOf(tag);
        if (index === -1) {
          nextTags.push(tag);
        } else {
          nextTags.splice(index, 1);
        }
        this.setState({
          selectedTags: nextTags,
        });
        const allSelected = nextTags.length === hotTags.length;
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
      const currentModalVisible = this.state.isModalFileVisible;
      const props = this.props;
      const Favorite = props.Favorite;
      const Member = props.Member;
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
            const message =
              Favorite.addOrRemoveResult.code === 200
                ? Favorite.addOrRemoveResult.data.msg
                : Favorite.addOrRemoveResult.errorMsg;
            const toastOptions = {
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
      if (prevProps.Member.isMoveFolderLoading && !Member.isMoveFolderLoading) {
        const message =
          Member.moveFolderInfo.code === 200
            ? Member.moveFolderInfo.data.msg
            : Member.moveFolderInfo.errorMsg;
        const type = Member.moveFolderInfo.code !== 200 ? "danger" : "success";
        const toastOptions = {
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
      if (
        prevState.isModalFileVisible === true &&
        currentModalVisible === false
      ) {
        this.setState({
          selected: lang("選擇資料夾"),
          selectedTags: [],
        });
      }
    }

    render() {
      const props = this.props;
      const addOrRemoveFavorite = props.addOrRemoveFavorite;
      const Favorite = props.Favorite;
      const size = props.size;
      const containerStyle = props.containerStyle;
      const textStyle = props.textStyle;
      const iconStyle = props.iconStyle;
      const data = props.data;
      const color = props.color;
      const Member = props.Member;
      const style = props.style;
      const state = this.state;
      const isModalFileVisible = state.isModalFileVisible;
      const folderList = state.folder_list;
      const selectAll = state.select_all;
      const hotTags = state.hot_tags;
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style,
            onPress: () => {
              if (Member.isLogin && this.state.folder_list === undefined) {
                apiClient.fetchGet(
                  endpoints.API_FAVORITE_LIST,
                  {},
                  (response) => {
                    const folderList = response.data.folder_list;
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
            onSwipeComplete: () => this.setModalFileState(false),
          },
          React.createElement(Toast, {
            ref: (toast) => (this.toast = toast),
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
                hotTags.map((tag, index) => {
                  const isSelected = this.state.selectedTags.includes(tag);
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
                      onPress: () => this.selectTags(tag),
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
                onPress: () => this.sendMoveFolder(),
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

  const ConnectedFavoriteToggleButton = reactRedux.connect(
    (state) => ({
      Favorite: state.Favorite,
      Member: state.Member,
    }),
    {
      addOrRemoveFavorite: favoriteActions.addOrRemoveFavorite,
    }
  )(FavoriteToggleButton);
  e.default = ConnectedFavoriteToggleButton;
}
