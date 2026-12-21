/*!
 * module 2021
 * deps: [1,448,155,156,157,159,162,55,410,2,650,651,729,810,825,648,718]
 */
export default function __module_2021__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var interopDefault = r(d[0]),
    React = (function (module) {
      if (module && module.__esModule) return module;
      if (null === module || ("object" != typeof module && "function" != typeof module))
        return { default: module };
      var namespace = {},
        getOwnPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var key in module)
        if ("default" !== key && Object.prototype.hasOwnProperty.call(module, key)) {
          var descriptor = getOwnPropertyDescriptor
            ? Object.getOwnPropertyDescriptor(module, key)
            : null;
          descriptor && (descriptor.get || descriptor.set)
            ? Object.defineProperty(namespace, key, descriptor)
            : (namespace[key] = module[key]);
        }
      namespace.default = module;
      return namespace;
    })(r(d[7])),
    reactRedux = r(d[8]),
    ReactNative = r(d[9]),
    apiEndpoints = r(d[10]),
    lang = r(d[11]),
    colors = r(d[12]).colors,
    Icon = interopDefault(r(d[13])),
    navigation = r(d[14]),
    apiClient = interopDefault(r(d[15])),
    windowDimensions = interopDefault(r(d[16]));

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
      apiClient.default.fetchGet(apiEndpoints.API_TAGS_FAVORITE, "", (response) => {
        var tagsList = response.data.list;
        this.setState({
          tagsList: tagsList,
          isLoading: false,
        });
      });
    }

    deleteTags() {
      var selectedTagText = this.state.selectedItems.join(",");
      apiClient.default.fetchPost(
        apiEndpoints.API_TAGS_FAVORITE_UPDATE,
        {
          tags: selectedTagText,
          type: "remove",
        },
        (response) => {
          if (response) {
            var message = response.data.msg,
              toastOptions = {
                duration: 3000,
                style: {
                  padding: 0,
                  zIndex: 9999,
                },
                textStyle: {
                  fontSize: 16,
                },
                type: "ok" !== response.data.status ? "danger" : "success",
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
      var selectedItems = this.state.selectedItems;
      if (selectedItems.includes(tag)) {
        this.setState({
          selectedItems: selectedItems.filter(function (item) {
            return item !== tag;
          }),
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
      var Member = this.props.Member;
      if (!prevProps.Member.isLogin && Member.isLogin) this.initData();
    }

    componentDidMount() {
      if (this.props.Member.isLogin) this.initData();
    }

    render() {
      var self = this,
        Member = this.props.Member,
        isEditing = this.state.isEditing,
        isLoading = this.state.isLoading,
        selectedItems = this.state.selectedItems,
        tagsList = this.state.tagsList;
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
              "1" === g.darkMode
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
                "1" === g.darkMode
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
            "1" === g.darkMode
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
                    "1" === g.darkMode && {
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
                      "1" === g.darkMode && {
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
                      "1" === g.darkMode && {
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
                      "1" === g.darkMode && {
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
                  onPress: () => self.deleteTags(),
                  style: {
                    marginRight: 24,
                  },
                  disabled: 0 === selectedItems.length,
                },
                React.default.createElement(
                  ReactNative.Text,
                  {
                    style:
                      "1" === g.darkMode && {
                        color: "white",
                      },
                  },
                  lang.lang("刪除")
                )
              )
            : React.default.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: () => self.initData(),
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
              onPress: () => self.clearSelection(),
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
            : tagsList.map(function (tagItem, index) {
                var isSelected = selectedItems.includes(tagItem.tag);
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
                    onPress: function () {
                      self.toggleSelection(tagItem.tag);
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
                            : "1" === g.darkMode
                            ? colors.textPrimaryDark
                            : "black",
                        borderWidth: 1,
                        borderRadius: 5,
                        backgroundColor:
                          isEditing && isSelected
                            ? colors.secondary
                            : "1" === g.darkMode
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
                                : "1" === g.darkMode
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
                        "1" === g.darkMode && {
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

  var ConnectedFavoriteTagsScreen = reactRedux.connect(
    function (state) {
      return {
        Member: state.Member,
        Favorite: state.Favorite,
        Achievement: state.Achievement,
      };
    },
    {}
  )(FavoriteTagsScreen);
  e.default = ConnectedFavoriteTagsScreen;
}