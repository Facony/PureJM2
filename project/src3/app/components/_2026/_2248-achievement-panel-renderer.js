/*!
 * module 2248
 * deps: [1,55,2,729,651,730,810,1429,718,2027,2030,827,809,2158,2161,2169,1650,2032,807,2264]
 */
export default function __module_2248__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const FastImage = interopDefault(r(d[5])).default;
  const Icon = interopDefault(r(d[6])).default;
  const Dimensions = interopDefault(r(d[8])).default;
  const dragSort = r(d[9]);
  const Progress = r(d[10]);
  const BottomSheet = interopDefault(r(d[11])).default;
  const globalStyles = r(d[12]);
  const uiHelper = r(d[13]);
  const { listStyles, styles } = r(d[14]);
  const coinImage = r(d[16]);
  const expImage = r(d[17]);
  const loadingGif = r(d[18]);
  const { renderAchievementFilters } = r(d[19]);

  const LIST_WIDTH = Dimensions.window.width - 10;
  const ITEM_WIDTH = 0.25 * (Dimensions.window.width - 10);

  // 成就称号/勋章面板渲染：筛选、拖拽排序、称号/勋章网格、购买/设置按钮、金币与经验进度弹层。
  const renderAchievementPanel = (ctx) => {
    const Achievement = ctx.props.Achievement;
    const state = ctx.state;
    const isSorting = state.isSorting;
    const isVisible = state.isVisible;
    const coinList = state.coinList;
    const expList = state.expList;
    const achievementList = Achievement.achievementList.list;
    return React.createElement(
      ReactNative.View,
      {
        style: [
          listStyles.listBlock,
          uiHelper.getDarkBackgroundStyle(g, colors),
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: listStyles.listTitle,
        },
        renderAchievementFilters({ ctx, isSorting })
      ),
      React.createElement(
        BottomSheet,
        {
          isVisible: isVisible,
          onSwipeComplete: () => ctx.setModal(false),
        },
        React.createElement(
          ReactNative.View,
          {
            style: uiHelper.getBottomSheetContainerStyle(g, colors),
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row-reverse",
              },
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                title: "Hide modal",
                onPress: () => ctx.setModal(false),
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
                  color: g.darkMode === "1" ? colors.textPrimaryDark : "black",
                })
              )
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: {
                  marginRight: 30,
                },
                title: "Hide modal",
                onPress: () => ctx.getCoinExpList(),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    textAlign: "left",
                  },
                },
                React.createElement(Icon, {
                  style: [globalStyles.mainStyle.headerGift],
                  name: "redo-alt",
                  size: 20,
                  color: g.darkMode === "1" ? colors.textPrimaryDark : "black",
                })
              )
            )
          ),
          React.createElement(
            ReactNative.ScrollView,
            null,
            coinList &&
              coinList.map((item, index) =>
                React.createElement(
                  ReactNative.View,
                  {
                    key: index,
                    style: {
                      flexDirection: "row",
                      paddingLeft: 5,
                      paddingRight: 5,
                      marginTop: 10,
                      marginBottom: 10,
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.titleTitle,
                        uiHelper.getDarkTextStyle(g, colors),
                      ],
                      numberOfLines: 1,
                    },
                    item.name
                  ),
                  React.createElement(Progress.ProgressView, {
                    styleAttr: "Horizontal",
                    indeterminate: false,
                    progress: item.percent / 100,
                    progressTintColor: colors.secondary,
                    trackTintColor:
                      g.darkMode === "1" ? colors.textPrimaryDark : colors.main,
                    style: {
                      flex: 1,
                    },
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.progressText,
                    },
                    item.count,
                    "/",
                    item.rule_data.value
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        flex: 1,
                      },
                    },
                    React.createElement(FastImage, {
                      source: coinImage,
                      style: {
                        width: 15,
                        height: 15,
                        alignSelf: "center",
                        marginRight: 5,
                      },
                    }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.coinText,
                      },
                      item.content
                    )
                  )
                )
              ),
            expList &&
              expList.map((item, index) =>
                React.createElement(
                  ReactNative.View,
                  {
                    key: index,
                    style: {
                      flexDirection: "row",
                      paddingLeft: 5,
                      paddingRight: 5,
                      marginTop: 10,
                      marginBottom: 10,
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.titleTitle,
                        uiHelper.getDarkTextStyle(g, colors),
                      ],
                      numberOfLines: 1,
                    },
                    item.name
                  ),
                  React.createElement(Progress.ProgressView, {
                    styleAttr: "Horizontal",
                    indeterminate: false,
                    progress: item.percent / 100,
                    progressTintColor: colors.secondary,
                    trackTintColor:
                      g.darkMode === "1" ? colors.textPrimaryDark : colors.main,
                    style: {
                      flex: 1,
                    },
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.progressText,
                    },
                    item.count,
                    "/",
                    item.rule_data.value
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        flex: 1,
                      },
                    },
                    React.createElement(FastImage, {
                      source: expImage,
                      style: {
                        width: 15,
                        height: 15,
                        alignSelf: "center",
                        marginRight: 5,
                      },
                    }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.coinText,
                      },
                      item.content
                    )
                  )
                )
              )
          )
        )
      ),
      Achievement.isLoading
        ? React.createElement(
            ReactNative.View,
            {
              style: {
                height: Dimensions.window.height,
                flex: 1,
                justifyContent: "center",
                marginTop: 100,
                flexDirection: "row",
              },
            },
            React.createElement(FastImage, {
              source: loadingGif,
              style: {
                width: 150,
                height: 150,
              },
            })
          )
        : React.createElement(
            ReactNative.View,
            {
              scrollEnabled: true,
              style: styles.container,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.sort,
              },
              React.createElement(dragSort.DragSortableView, {
                sortable: true,
                dataSource: achievementList,
                parentWidth: LIST_WIDTH,
                childrenWidth: ITEM_WIDTH,
                childrenHeight: 130,
                onDragStart: () => {
                  ctx.setState(
                    {
                      isDragging: true,
                    },
                    () => {
                      ctx.props.setIsDragging(true);
                    }
                  );
                },
                onDragEnd: (oldIndex, newIndex) => {
                  const data = achievementList;
                  const movedItem = data[oldIndex];
                  data.splice(oldIndex, 1);
                  data.splice(newIndex, 0, movedItem);
                  ctx.setState(
                    {
                      isDragging: false,
                      listData: data,
                    },
                    () => {
                      ctx.props.setIsDragging(false);
                      const ids = [];
                      for (
                        let index = 0;
                        index < achievementList.length;
                        index++
                      ) {
                        ids.push(achievementList[index].id);
                      }
                      ctx.setState({
                        sortArray: ids,
                      });
                    }
                  );
                },
                keyExtractor: (item) => item.id,
                renderItem: (item) => ctx.renderItem(item),
              })
            )
          )
    );
  };

  e.renderAchievementPanel = renderAchievementPanel;
}
