/*!
 * module 2171
 * deps: [1,55,2,810,729,1424,1620,1628,2158]
 */
export default function __module_2171__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const colors = r(d[4]).colors;
  const ComicCard = interopDefault(r(d[5])).default;
  const styleList = r(d[6]);
  const dataUtils = interopDefault(r(d[7])).default;
  const uiHelper = r(d[8]);

  // 搜索页渲染 helper：头部排序标题、回到顶部悬浮按钮、搜索结果行。
  const renderSearchHeader = (ctx, g, sortOptions, subtitle) => {
    const currentSortTitle = Object.values(sortOptions).filter(
      (option) => option.key === ctx.state.sort
    )[0].title;
    return React.createElement(
      ReactNative.View,
      {
        style: [
          {
            margin: 10,
          },
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            flexDirection: "row",
            justifyContent: "space-between",
            paddingBottom: 10,
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                fontSize: 15,
                padding: 5,
              },
              uiHelper.getDarkTextStyle(g, colors),
            ],
          },
          subtitle
        ),
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            onPress: ctx.toggleSortModal,
            style: {
              marginRight: 15,
              padding: 5,
              borderColor: colors.secondary,
              borderWidth: 1,
              borderRadius: 5,
              flexDirection: "row",
              justifyContent: "space-between",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  marginRight: 10,
                },
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            currentSortTitle
          ),
          React.createElement(Icon, {
            name: "sort-down",
            solid: true,
            color: g.darkMode === "1" ? colors.textPrimaryDark : "black",
          })
        )
      )
    );
  };

  const renderSearchFloatButtons = (ctx) => {
    const opacity = ctx.scroll.interpolate({
      inputRange: [200, 300],
      outputRange: [0, 1],
    });
    return React.createElement(
      ReactNative.Animated.View,
      {
        style: {
          position: "absolute",
          right: 10,
          bottom: 70,
          width: 50,
          height: 50,
          opacity,
          zIndex: opacity,
        },
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            width: 50,
            height: 50,
            borderRadius: 25,
            backgroundColor: colors.secondary,
            justifyContent: "center",
            alignItems: "center",
          },
        },
        React.createElement(Icon, {
          name: "angle-double-up",
          onPress: () => ctx.FlatListRef.scrollTo({ x: 0, y: 0 }),
          color: "white",
          size: 22,
          style: {
            padding: 13,
            paddingHorizontal: 18,
            borderRadius: 25,
          },
        })
      )
    );
  };

  const renderSearchIndexPath = (ctx, row) => {
    let content = ctx.props.Search.searchList.content;
    content = content && dataUtils.modifyData(content);
    const rowItems =
      content &&
      content[row] &&
      content[row].map((item, index) =>
        React.createElement(ComicCard, {
          key: index,
          item,
          categoryStyle: styleList.comicVerticalListStyle.listCategory,
          containerStyle: styleList.comicVerticalListStyle.listCardContainer,
          isPushStack: true,
        })
      );
    return React.createElement(
      ReactNative.View,
      {
        style: {
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          padding: 6,
        },
      },
      rowItems
    );
  };

  e.renderSearchHeader = renderSearchHeader;
  e.renderSearchFloatButtons = renderSearchFloatButtons;
  e.renderSearchIndexPath = renderSearchIndexPath;
}
