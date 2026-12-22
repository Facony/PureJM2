/*!
 * module 2021
 * deps: [1,448,155,156,157,159,162,55,410,2,650,651,729,810,825,648,718]
 */
export default function __module_2021__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  e.default = void 0;
  const interopDefault = r(d[0]);
  const React = (() => {
    const module = r(d[7]);
    if (module && module.__esModule) return module;
    if (
      module === null ||
      (typeof module !== "object" && typeof module !== "function")
    ) {
      return {
        default: module,
      };
    }
    const namespace = {};
    const getOwnPropertyDescriptor =
      Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (const key in module) {
      if (
        key !== "default" &&
        Object.prototype.hasOwnProperty.call(module, key)
      ) {
        const descriptor = getOwnPropertyDescriptor
          ? Object.getOwnPropertyDescriptor(module, key)
          : null;
        if (descriptor && (descriptor.get || descriptor.set)) {
          Object.defineProperty(namespace, key, descriptor);
        } else {
          namespace[key] = module[key];
        }
      }
    }
    namespace.default = module;
    return namespace;
  })();
  const reactRedux = r(d[8]);
  const ReactNative = r(d[9]);
  const apiEndpoints = r(d[10]);
  const lang = r(d[11]);
  const colors = r(d[12]).colors;
  const Icon = interopDefault(r(d[13]));
  const navigation = r(d[14]);
  const apiClient = interopDefault(r(d[15]));
  const windowDimensions = interopDefault(r(d[16]));

  // 我的标签页：展示收藏标签，支持进入编辑模式批量删除、点击标签跳转搜索。
  class FavoriteTagsScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        isEditing: false,
        selectedItems: [],
        tagsList: [],
        isLoading: true,
      };
    }

    initData() {
      this.setState({
        isLoading: true,
      });
      apiClient.default.fetchGet(
        apiEndpoints.API_TAGS_FAVORITE,
        "",
        (response) => {
          const tagsList = response.data.list;
          this.setState({
            tagsList: tagsList,
            isLoading: false,
          });
        }
      );
    }

    deleteTags() {
      const selectedTagText = this.state.selectedItems.join(",");
      apiClient.default.fetchPost(
        apiEndpoints.API_TAGS_FAVORITE_UPDATE,
        {
          tags: selectedTagText,
          type: "remove",
        },
        (response) => {
          if (response) {
            const message = response.data.msg;
            const toastOptions = {
              duration: 3000,
              style: {
                padding: 0,
                zIndex: 9999,
              },
              textStyle: {
                fontSize: 16,
              },
              type: response.data.status !== "ok" ? "danger" : "success",
            };
            g.toastTop.show(message, toastOptions);
          }
          this.initData();
          this.setState({
            selectedItems: [],
            isEditing: false,
          });
        }
      );
    }

    toggleSelection(tag) {
      const selectedItems = this.state.selectedItems;
      if (selectedItems.includes(tag)) {
        this.setState({
          selectedItems: selectedItems.filter((item) => item !== tag),
        });
      } else {
        this.setState({
          selectedItems: selectedItems.concat([tag]),
        });
      }
    }

    // 编辑模式下点击取消：清空选择并退出编辑；非编辑模式下进入编辑。
    clearSelection() {
      if (this.state.isEditing) {
        this.setState({
          selectedItems: [],
          isEditing: false,
        });
      } else {
        this.setState({
          isEditing: true,
        });
      }
    }

    componentDidUpdate(prevProps) {
      const Member = this.props.Member;
      if (!prevProps.Member.isLogin && Member.isLogin) this.initData();
    }

    componentDidMount() {
      if (this.props.Member.isLogin) this.initData();
    }

    render() {
      const Member = this.props.Member;
      const isEditing = this.state.isEditing;
      const isLoading = this.state.isLoading;
      const selectedItems = this.state.selectedItems;
      const tagsList = this.state.tagsList;
      if (!Member.isLogin) {
        return React.default.createElement(
          ReactNative.View,
          {
            style: [
              {
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                height: 0.4 * windowDimensions.default.window.height,
                backgroundColor: "white",
              },
              g.darkMode === "1"
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 16,
                },
                g.darkMode === "1"
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            lang.lang("請先登入")
          )
        );
      }
      return React.default.createElement(
        ReactNative.View,
        {
          style: [
            {
              padding: 20,
              backgroundColor: "white",
            },
            g.darkMode === "1"
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.default.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
            },
          },
          isEditing
            ? React.default.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      fontSize: 16,
                      marginRight: "auto",
                    },
                    g.darkMode === "1" && {
                      color: "white",
                    },
                  ],
                },
                lang.lang("已選取 "),
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      fontSize: 24,
                      fontWeight: "bold",
                      letterSpacing: 5,
                      color: colors.secondary,
                    },
                  },
                  selectedItems.length
                ),
                lang.lang("個")
              )
            : React.default.createElement(
                React.default.Fragment,
                null,
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      {
                        fontSize: 16,
                      },
                      g.darkMode === "1" && {
                        color: "white",
                      },
                    ],
                  },
                  lang.lang("共  ")
                ),
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      {
                        fontSize: 24,
                        fontWeight: "bold",
                        letterSpacing: 5,
                      },
                      g.darkMode === "1" && {
                        color: "white",
                      },
                    ],
                  },
                  tagsList == null ? void 0 : tagsList.length,
                  "/50"
                ),
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      {
                        fontSize: 16,
                        marginRight: "auto",
                      },
                      g.darkMode === "1" && {
                        color: "white",
                      },
                    ],
                  },
                  lang.lang("  個標籤")
                )
              ),
          isEditing
            ? React.default.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: () => this.deleteTags(),
                  style: {
                    marginRight: 24,
                  },
                  disabled: selectedItems.length === 0,
                },
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style:
                      g.darkMode === "1" && {
                        color: "white",
                      },
                  },
                  lang.lang("刪除")
                )
              )
            : React.default.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: () => this.initData(),
                  style: {
                    marginRight: 24,
                  },
                },
                isLoading
                  ? React.default.createElement(ReactNative.ActivityIndicator, {
                      color: "#999999",
                    })
                  : React.default.createElement(Icon.default, {
                      name: "redo-alt",
                      size: 20,
                      color: colors.secondary,
                    })
              ),
          React.default.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => this.clearSelection(),
            },
            isEditing
              ? React.default.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: colors.secondary,
                    },
                  },
                  lang.lang("取消")
                )
              : React.default.createElement(Icon.default, {
                  name: "edit",
                  size: 20,
                  color: colors.secondary,
                })
          )
        ),
        React.default.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              flexWrap: "wrap",
              marginTop: 20,
            },
          },
          tagsList == null
            ? void 0
            : tagsList.map((tagItem, index) => {
                const isSelected = selectedItems.includes(tagItem.tag);
                return React.default.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    disabled: !isEditing,
                    style: {
                      width: "50%",
                      marginBottom: 25,
                      flexDirection: "row",
                      alignItems: "center",
                      overflow: "hidden",
                    },
                    key: index,
                    onPress: () => {
                      this.toggleSelection(tagItem.tag);
                    },
                  },
                  isEditing &&
                    React.default.createElement(Icon.default, {
                      name: isSelected ? "check-square" : "square",
                      color: colors.secondary,
                      size: 20,
                    }),
                  React.default.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      disabled: isEditing,
                      onPress: () =>
                        navigation.navigate("Search", {
                          searchText: tagItem.tag,
                        }),
                      style: {
                        marginLeft: 5,
                        paddingHorizontal: 5,
                        paddingVertical: 3,
                        width: "50%",
                        borderColor:
                          isEditing && isSelected
                            ? colors.secondary
                            : g.darkMode === "1"
                            ? colors.textPrimaryDark
                            : "black",
                        borderWidth: 1,
                        borderRadius: 5,
                        backgroundColor:
                          isEditing && isSelected
                            ? colors.secondary
                            : g.darkMode === "1"
                            ? colors.backgroundDark
                            : "white",
                      },
                    },
                    React.default.createElement(
                      ReactNative.Text,
                      {
                        numberOfLines: 1,
                        style: [
                          {
                            textAlign: "center",
                            color:
                              isEditing && isSelected
                                ? "white"
                                : g.darkMode === "1"
                                ? colors.textPrimaryDark
                                : "black",
                          },
                        ],
                      },
                      "#" + tagItem.tag
                    )
                  ),
                  React.default.createElement(
                    ReactNative.Text,
                    {
                      numberOfLines: 1,
                      style: [
                        {
                          marginLeft: 5,
                          fontSize: 10,
                          flex: 1,
                        },
                        g.darkMode === "1" && {
                          color: "#7F7F7F",
                        },
                      ],
                    },
                    tagItem.updated_at
                  )
                );
              })
        )
      );
    }
  }

  const ConnectedFavoriteTagsScreen = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Favorite: state.Favorite,
      Achievement: state.Achievement,
    }),
    {}
  )(FavoriteTagsScreen);
  e.default = ConnectedFavoriteTagsScreen;
}