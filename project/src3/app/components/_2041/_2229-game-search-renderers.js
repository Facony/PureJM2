/*!
 * module 2229
 * deps: [1,55,2,810,718,729,651,1418,730,2227,2228,655]
 */
export default function __module_2229__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const windowDimensions = interopDefault(r(d[4])).default;
  const colors = r(d[5]).colors;
  const lang = r(d[6]).lang;
  const BannerCarousel = interopDefault(r(d[7])).default;
  const AppImage = interopDefault(r(d[8])).default;
  const { styles } = r(d[9]);
  const { setListParams } = r(d[10]);
  const theme = r(d[11]);

  // 游戏列表/搜索页渲染 helper：列表条目、排行横滑、游戏卡片与吸顶搜索/分类筛选头。
  const renderIndexPath = (ctx, indexPath) => {
    const row = indexPath.row;
    const gameData = ctx.state.gameData;
    const games = (gameData == null ? undefined : gameData.games) || [];
    return React.createElement(
      ReactNative.View,
      null,
      row === 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: styles.blockTitle,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  marginLeft: 6,
                },
                theme.isDarkMode() && {
                  color: "white",
                },
              ],
            },
            lang("所有遊戲")
          )
        ),
      ctx.renderItem({
        item: games[row],
        index: row,
      })
    );
  };

  const renderRankHeader = (ctx) => {
    const gameData = ctx.state.gameData;
    const hotGames = [].concat(
      gameData == null ? undefined : gameData.hot_games
    );
    const firstGame = hotGames[0];
    const isDarkMode = theme.isDarkMode();
    return React.createElement(
      ReactNative.View,
      {
        style: {
          width: windowDimensions.window.width,
        },
      },
      React.createElement(
        ReactNative.View,
        {
          style: styles.blockTitle,
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                marginLeft: 6,
              },
              isDarkMode && {
                color: "white",
              },
            ],
          },
          lang("遊戲排行")
        )
      ),
      firstGame &&
        ctx.renderItem({
          item: firstGame,
          index: 0,
          rank: 0,
        }),
      React.createElement(
        ReactNative.ScrollView,
        {
          horizontal: true,
          showsHorizontalScrollIndicator: false,
        },
        hotGames.map((item, index) =>
          index === 0
            ? null
            : React.createElement(
                ReactNative.View,
                {
                  key: item.gid,
                  style: {
                    width: 0.7 * windowDimensions.window.width,
                  },
                },
                ctx.renderItem({
                  item,
                  index,
                  rank: index,
                })
              )
        )
      ),
      (gameData == null || gameData.games == null
        ? undefined
        : gameData.games.length) === 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              paddingVertical: 50,
              justifyContent: "center",
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: isDarkMode && {
                color: "white",
              },
            },
            lang("沒有相關遊戲")
          )
        )
    );
  };

  const renderItem = (ctx, renderProps) => {
    const item = renderProps.item;
    const index = renderProps.index;
    const rank = renderProps.rank;
    const Setting = ctx.props.Setting;
    const rankColors = [
      "rgba(215, 0, 26, 0.8)",
      "rgba(255, 122, 0, 0.8)",
      "rgba(112, 182, 3, 0.8)",
      "rgba(0, 0, 0, 0.8)",
    ];
    const rankColor = rankColors[index] || rankColors[3];
    const platformIcons = {
      Android: "android",
      iOS: "apple",
      PC: "laptop",
    };
    const description = (item == null ? undefined : item.description) || null;
    const isDarkMode = theme.isDarkMode();
    return React.createElement(
      ReactNative.TouchableOpacity,
      {
        key: index,
        onPress: () => ReactNative.Linking.openURL(item.link),
        style: {
          margin: 10,
        },
      },
      rank !== undefined &&
        React.createElement(
          ReactNative.Text,
          {
            style: [
              styles.rank,
              {
                backgroundColor: rankColor,
              },
            ],
          },
          index + 1
        ),
      React.createElement(AppImage, {
        source: {
          uri: Setting.info.img_host + (item == null ? undefined : item.photo),
        },
        style: [
          {
            width: "100%",
            height: 180,
            borderRadius: 8,
          },
          rank > 0 && {
            height: 120,
          },
        ],
        resizeMode: "stretch",
      }),
      React.createElement(
        ReactNative.View,
        {
          style: {
            paddingTop: 5,
            width: "100%",
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              width: "100%",
              justifyContent: "space-between",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  flex: 1,
                  fontWeight: "bold",
                },
                isDarkMode && {
                  color: "white",
                },
              ],
              numberOfLines: 1,
            },
            item == null ? undefined : item.title
          ),
          (item == null ? undefined : item.type) &&
            Object.keys(platformIcons).map((platform) =>
              item.type.indexOf(platform) > -1
                ? React.createElement(Icon, {
                    key: platform,
                    name: platformIcons[platform],
                    style: {
                      marginLeft: 5,
                    },
                    color: "#ababab",
                    size: 18,
                  })
                : null
            )
        ),
        description &&
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: "#7F7F7F",
              },
              numberOfLines: 1,
            },
            item == null ? undefined : item.description
          )
      )
    );
  };

  const renderStickyHeader = (ctx) => {
    const state = ctx.state;
    const gameData = state.gameData;
    const currentSlug = state.currentSlug;
    const currentSubType = state.currentSubType;
    const onSearch = state.onSearch;
    const categories =
      (gameData == null ? undefined : gameData.categories) || [];
    const activeCategory = categories.find(
      (category) => category.slug === currentSlug
    );
    const isDarkMode = theme.isDarkMode();
    const panelBackground = isDarkMode ? "#323232" : "white";
    const textColor = isDarkMode ? "white" : "black";
    return React.createElement(
      ReactNative.View,
      {
        style: styles.stickyHeader,
      },
      React.createElement(BannerCarousel, {
        imageStyle: {
          height: (windowDimensions.window.width / 850) * 250,
        },
        data: {
          type: "img",
          group: "game_banners",
          v: g.ad_cache_version,
        },
      }),
      React.createElement(
        ReactNative.View,
        {
          style: {
            padding: 10,
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: {
              color: colors.secondary,
              fontSize: 20,
            },
          },
          lang("禁漫遊戲區")
        ),
        categories.length > 0 &&
          React.createElement(
            ReactNative.View,
            null,
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.filterList,
                  {
                    backgroundColor: panelBackground,
                  },
                ],
              },
              React.createElement(ReactNative.View, {
                style: {
                  height: 20,
                },
              }),
              onSearch
                ? React.createElement(ReactNative.TextInput, {
                    ref: (input) => (ctx.searchInput = input),
                    style: {
                      flex: 1,
                      marginHorizontal: 10,
                      height: 20,
                      borderRadius: 50,
                      backgroundColor: panelBackground,
                      color: textColor,
                    },
                    placeholder: lang("搜尋遊戲"),
                    placeholderTextColor: "#7F7F7F",
                    onChangeText: (text) => {
                      setListParams({
                        page: 1,
                        search: text,
                      });
                    },
                    onSubmitEditing: () => ctx.initData(),
                  })
                : categories.map((category) =>
                    React.createElement(
                      ReactNative.Pressable,
                      {
                        key: category.slug,
                        style: {
                          paddingHorizontal: 10,
                        },
                        onPress: () =>
                          ctx.setState({
                            currentSlug: category.slug,
                          }),
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            color:
                              currentSlug === category.slug
                                ? colors.secondary
                                : textColor,
                          },
                        },
                        category.name
                      )
                    )
                  ),
              React.createElement(
                ReactNative.Pressable,
                {
                  style: {
                    paddingHorizontal: 10,
                    marginLeft: "auto",
                  },
                  onPress: () =>
                    ctx.setState(
                      {
                        onSearch: !onSearch,
                      },
                      () => {
                        if (!onSearch) {
                          ctx.searchInput.focus();
                        }
                      }
                    ),
                },
                React.createElement(Icon, {
                  name: onSearch ? "times" : "search",
                  size: 16,
                  color: onSearch ? "#7F7F7F" : colors.secondary,
                })
              )
            ),
            activeCategory != null &&
              activeCategory.game_types &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    marginHorizontal: 10,
                  },
                },
                activeCategory.game_types.map((gameType) => {
                  const isActive = currentSubType === gameType.slug;
                  return React.createElement(
                    ReactNative.Pressable,
                    {
                      key: gameType.slug,
                      style: [
                        {
                          marginTop: 5,
                          paddingHorizontal: 10,
                          paddingVertical: 5,
                          borderRadius: 50,
                          borderWidth: 1,
                          borderColor: colors.secondary,
                          alignSelf: "flex-start",
                          marginLeft: 10,
                          backgroundColor: isActive
                            ? colors.secondary
                            : panelBackground,
                        },
                      ],
                      onPress: () =>
                        ctx.setState({
                          currentSubType: gameType.slug,
                        }),
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          color: isActive ? "white" : colors.secondary,
                        },
                      },
                      gameType.name
                    )
                  );
                })
              )
          )
      )
    );
  };

  e.renderIndexPath = renderIndexPath;
  e.renderRankHeader = renderRankHeader;
  e.renderItem = renderItem;
  e.renderStickyHeader = renderStickyHeader;
}
