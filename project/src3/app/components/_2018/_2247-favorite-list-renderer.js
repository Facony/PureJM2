/*!
 * module 2247
 * deps: [1,55,2,2019,729,651,810,827,809,1429,718,730,807,2158]
 */
export default function __module_2247__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const favoriteStyles = r(d[3]);
  const colors = r(d[4]).colors;
  const lang = r(d[5]).lang;
  const Icon = interopDefault(r(d[6])).default;
  const BottomSheet = interopDefault(r(d[7])).default;
  const globalStyles = r(d[8]);
  const FormComponents = r(d[9]);
  const Dimensions = interopDefault(r(d[10])).default;
  const FastImage = interopDefault(r(d[11])).default;
  const loadingGif = r(d[12]);
  const uiHelper = r(d[13]);

  // 收藏列表渲染：文件夹筛选、排序菜单、编辑多选/移动/加入资料夹、重命名与新增/删除资料夹弹层、分页列表和空/载入状态。
  const renderFavoriteList = (ctx) => {
    const props = ctx.props;
    const list = props.list;
    const rightButton = props.rightButton;
    const rightButtonFunction = props.rightButtonFunction;
    const Favorite = props.Favorite;
    const state = ctx.state;
    const isModalVisible = state.isModalVisible;
    const isModalFileVisible = state.isModalFileVisible;
    const isEdit = state.isEdit;
    const isEditModalFileState = state.isEditModalFileState;
    return React.createElement(
      ReactNative.View,
      {
        style: [
          favoriteStyles.comicFavoriteListStyle.listBlock,
          uiHelper.getDarkBackgroundStyle(g, colors),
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
            "" !== !ctx.state.selected &&
              isEdit === false &&
              React.createElement(
                FormComponents.Picker,
                {
                  note: true,
                  mode: "dropdown",
                  style: {
                    width: 150,
                  },
                  selectedValue: ctx.state.selected,
                  onValueChange: ctx.onValueChange.bind(this),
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
                ctx.props.Favorite.isLoading &&
                  !ctx.props.Favorite.isLoadMore &&
                  React.createElement(ReactNative.ActivityIndicator, {
                    color: "#999999",
                    style: {
                      marginRight: 24,
                    },
                  }),
                !ctx.props.Favorite.isLoading &&
                  React.createElement(
                    ReactNative.Text,
                    {
                      onPress: () => ctx.props.refreshData(),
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
                    onPress: () => ctx._onPressButton(isEdit),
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
                  onPress: () => ctx._onPressButton(isEdit),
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
                      style: uiHelper.getDarkTextStyle(g, colors),
                      onPress: () => ctx._onPressButton(isEdit),
                    },
                    lang("取消")
                  )
                ),
                ctx.state.selected !== 0 &&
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
                        style: uiHelper.getDarkTextStyle(g, colors),
                        onPress: () => ctx.sendMoveOutFolder(),
                      },
                      React.createElement(Icon, {
                        name: "trash-alt",
                        size: 20,
                      })
                    )
                  ),
                ctx.state.selected !== 0 &&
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
                        style: uiHelper.getDarkTextStyle(g, colors),
                        onPress: () => ctx.setModalFileState(true),
                      },
                      lang("移動")
                    )
                  ),
                ctx.state.selected !== 0 &&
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
                        style: uiHelper.getDarkTextStyle(g, colors),
                        onPress: () => ctx.sendDeleteFolder(),
                      },
                      lang("刪除資料夾")
                    )
                  ),
                ctx.state.selected === 0 &&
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
                        style: uiHelper.getDarkTextStyle(g, colors),
                        onPress: () => ctx.setModalFileState(true),
                      },
                      lang("加入資料夾")
                    )
                  ),
                ctx.state.selected === 0 &&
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
                        style: uiHelper.getDarkTextStyle(g, colors),
                        onPress: () => ctx.setModalState(true),
                      },
                      lang("新增資料夾")
                    )
                  ),
                ctx.state.selected !== 0 &&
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
                        style: uiHelper.getDarkTextStyle(g, colors),
                        onPress: () => ctx.setEditModalFileState(true),
                      },
                      lang("重新命名")
                    )
                  ),
                React.createElement(
                  BottomSheet,
                  {
                    isVisible: isModalFileVisible,
                    onSwipeComplete: () => ctx.setModalFileState(false),
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: uiHelper.getBottomSheetContainerStyle(g, colors),
                    },
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        title: "Hide modal",
                        onPress: () => ctx.setModalFileState(false),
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
                          uiHelper.getDarkTextStyle(g, colors),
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
                          selectedValue: ctx.state.selectedMove,
                          onValueChange: ctx.onSelectedValueChange.bind(this),
                        },
                        React.createElement(FormComponents.Picker.Item, {
                          label: lang("選擇資料夾"),
                          value: lang("選擇資料夾"),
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
                    React.createElement(ReactNative.Button, {
                      color: colors.secondary,
                      style: {
                        width: 100,
                      },
                      onPress: () => ctx.sendMoveFolder(),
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
              onPress: () => ctx.props.setSort("mr"),
            },
            React.createElement(
              ReactNative.Text,
              {
                style:
                  ctx.props.sort === "mr"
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
              onPress: () => ctx.props.setSort("mp"),
            },
            React.createElement(
              ReactNative.Text,
              {
                style:
                  ctx.props.sort === "mp"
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
      ctx.props.Favorite.isLoading && !ctx.props.Favorite.isLoadMore
        ? React.createElement(FastImage, {
            source: loadingGif,
            style: {
              width: 100,
              height: 100,
              alignSelf: "center",
              marginTop: 20,
            },
          })
        : React.createElement(ReactNative.FlatList, {
            style: {
              paddingLeft: (0.040000000000000036 * Dimensions.window.width) / 2,
              paddingRight:
                (0.040000000000000036 * Dimensions.window.width) / 2,
            },
            scrollEnabled: false,
            ref: (node) => {
              ctx.FlatListRef = node;
            },
            data: list,
            numColumns: 3,
            renderItem: ctx._renderItem,
            keyExtractor: (item) => item.id,
            windowSize: 10,
            ListFooterComponent: () => ctx._renderLoadMore(),
          }),
      React.createElement(
        BottomSheet,
        {
          isVisible: isEditModalFileState,
          onSwipeComplete: () => ctx.setEditModalFileState(false),
        },
        React.createElement(
          ReactNative.View,
          {
            style: uiHelper.getBottomSheetContainerStyle(g, colors),
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              title: "Hide modal",
              onPress: () => ctx.setEditModalFileState(false),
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
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("重新命名資料夾:")
          ),
          React.createElement(ReactNative.TextInput, {
            onChangeText: (value) => {
              ctx.setState({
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
              uiHelper.getDarkTextStyle(g, colors),
            ],
            placeholder: lang("請輸入資料夾名稱"),
            defaultValue: ctx.state.folderName,
            placeholderTextColor: g.darkMode === "1" ? "white" : "black",
          }),
          React.createElement(ReactNative.Button, {
            color: colors.secondary,
            style: {
              width: 100,
            },
            onPress: () => ctx.sendEditFolder(),
            title: lang("確認"),
          })
        )
      ),
      React.createElement(
        BottomSheet,
        {
          isVisible: isModalVisible,
          onSwipeComplete: () => ctx.setModalState(false),
        },
        React.createElement(
          ReactNative.View,
          {
            style: uiHelper.getBottomSheetContainerStyle(g, colors),
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              title: "Hide modal",
              onPress: () => ctx.setModalState(false),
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
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang("新增資料夾:")
          ),
          React.createElement(ReactNative.TextInput, {
            onChangeText: (value) => {
              ctx.setState({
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
              uiHelper.getDarkTextStyle(g, colors),
            ],
            placeholder: lang("請輸入資料夾名稱"),
            placeholderTextColor: g.darkMode === "1" ? "white" : "black",
          }),
          React.createElement(ReactNative.Button, {
            color: colors.secondary,
            style: {
              width: 100,
            },
            onPress: () => ctx.sendAddFolder(),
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
  };

  e.renderFavoriteList = renderFavoriteList;
}
