/*!
 * module 2041
 * deps: []
 */
export default function __module_2041__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    LoadingSpinner = interopDefault(r(d[9])).default,
    BannerCarousel = interopDefault(r(d[10])).default,
    largeList = r(d[11]),
    listFooterComponents = r(d[12]),
    AppHeader = interopDefault(r(d[13])).default,
    AdBanner = interopDefault(r(d[14])).default,
    reactRedux = r(d[15]),
    endpoints = r(d[16]),
    AppImage = interopDefault(r(d[17])).default,
    Icon = interopDefault(r(d[18])).default,
    gamesModule = r(d[19]),
    windowDimensions = interopDefault(r(d[20])).default,
    colors = r(d[21]).colors,
    lang = r(d[22]).lang,
    theme = r(d[23]),
    apiClient = interopDefault(r(d[24])).default;

  var listParams = {
    page: 1,
  };

  var styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      backgroundColor: colors.primary,
      justifyContent: "center",
    },
    stickyHeader: {
      top: 45,
      position: "absolute",
      zIndex: 99,
    },
    filterList: {
      marginTop: 10,
      borderRadius: 50,
      padding: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    rank: {
      textAlign: "center",
      alignItems: "center",
      paddingTop: 3,
      fontWeight: "bold",
      position: "absolute",
      width: 25,
      height: 25,
      left: 10,
      zIndex: 100,
      color: "white",
    },
    blockTitle: {
      borderLeftWidth: 4,
      borderLeftColor: colors.secondary,
      marginTop: 10,
    },
  });

  // 游戏列表/搜索页：排行横滑、分类与子类型筛选、搜索框、分页加载及 Banner/底部广告。
  class GameSearchScreen extends React.Component {
    constructor(props) {
      super(props);
      this.FlatListRef = React.createRef();
      this.scroll = new ReactNative.Animated.Value(0);
      this.state = {
        showStatusBar: true,
        isAllLoaded: false,
        isLoading: true,
        isLoadMore: false,
        showBanner: true,
        gameData: {},
        onSearch: false,
        currentSlug: "",
        currentSubType: "",
      };
      this.refreshData = () => {
        this.setState({
          isLoading: true,
          isLoadMore: false,
        });
        var state = this.state;
        var currentSlug = state.currentSlug;
        var currentSubType = state.currentSubType;
        listParams = currentSubType
          ? {
              page: 1,
              game_type: currentSubType,
            }
          : currentSlug !== ""
          ? {
              page: 1,
              category: currentSlug,
            }
          : {
              page: 1,
            };
        apiClient.fetchGet(
          endpoints.API_ALL_GAMES_LIST,
          listParams,
          (response) => {
            if (response != null && response.data) {
              this.setState({
                gameData: response.data,
                isLoading: false,
                isAllLoaded: false,
              });
            }
          }
        );
      };
      this.initData = () => {
        this.setState({
          isLoading: true,
          isLoadMore: false,
        });
        apiClient.fetchGet(
          endpoints.API_ALL_GAMES_LIST,
          listParams,
          (response) => {
            if (response != null && response.data) {
              this.setState({
                gameData: response.data,
                isLoading: false,
                isAllLoaded: false,
              });
            }
          }
        );
      };
      this.renderIndexPath = (indexPath) => {
        var row = indexPath.row;
        var gameData = this.state.gameData;
        var games = (gameData == null ? undefined : gameData.games) || [];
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
          this.renderItem({
            item: games[row],
            index: row,
          })
        );
      };
      this.renderRankHeader = () => {
        var gameData = this.state.gameData;
        var hotGames = [].concat(
          gameData == null ? undefined : gameData.hot_games
        );
        var firstGame = hotGames[0];
        var isDarkMode = theme.isDarkMode();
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
            this.renderItem({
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
            hotGames.map(function (item, index) {
              return index === 0
                ? null
                : React.createElement(
                    ReactNative.View,
                    {
                      key: item.gid,
                      style: {
                        width: 0.7 * windowDimensions.window.width,
                      },
                    },
                    this.renderItem({
                      item,
                      index,
                      rank: index,
                    })
                  );
            }, this)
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
      this.renderItem = (renderProps) => {
        var item = renderProps.item;
        var index = renderProps.index;
        var rank = renderProps.rank;
        var Setting = this.props.Setting;
        var rankColors = [
          "rgba(215, 0, 26, 0.8)",
          "rgba(255, 122, 0, 0.8)",
          "rgba(112, 182, 3, 0.8)",
          "rgba(0, 0, 0, 0.8)",
        ];
        var rankColor = rankColors[index] || rankColors[3];
        var platformIcons = {
          Android: "android",
          iOS: "apple",
          PC: "laptop",
        };
        var description =
          (item == null ? undefined : item.description) || null;
        var isDarkMode = theme.isDarkMode();
        return React.createElement(
          ReactNative.TouchableOpacity,
          {
            key: index,
            onPress: function () {
              return ReactNative.Linking.openURL(item.link);
            },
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
              uri:
                Setting.info.img_host +
                (item == null ? undefined : item.photo),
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
                Object.keys(platformIcons).map(function (platform) {
                  return item.type.indexOf(platform) > -1
                    ? React.createElement(Icon, {
                        key: platform,
                        name: platformIcons[platform],
                        style: {
                          marginLeft: 5,
                        },
                        color: "#ababab",
                        size: 18,
                      })
                    : null;
                })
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
      this.renderStickyHeader = () => {
        var state = this.state;
        var gameData = state.gameData;
        var currentSlug = state.currentSlug;
        var currentSubType = state.currentSubType;
        var onSearch = state.onSearch;
        var categories =
          (gameData == null ? undefined : gameData.categories) || [];
        var activeCategory = categories.find(function (category) {
          return category.slug === currentSlug;
        });
        var isDarkMode = theme.isDarkMode();
        var panelBackground = isDarkMode ? "#323232" : "white";
        var textColor = isDarkMode ? "white" : "black";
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
                        ref: (input) => (this.searchInput = input),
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
                        onChangeText: function (text) {
                          listParams = {
                            page: 1,
                            search: text,
                          };
                        },
                        onSubmitEditing: () => this.initData(),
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
                              this.setState({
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
                        this.setState(
                          {
                            onSearch: !onSearch,
                          },
                          () => {
                            if (!onSearch) {
                              this.searchInput.focus();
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
                    activeCategory.game_types.map(function (gameType) {
                      var isActive = currentSubType === gameType.slug;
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
                            this.setState({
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
      this.onEndReach = () => {
        this.setState({
          isLoadMore: true,
        });
        setTimeout(() => {
          var state = this.state;
          var gameData = state.gameData;
          var currentSlug = state.currentSlug;
          this.FlatListRef.endLoading();
          listParams.page += 1;
          if (currentSlug !== "") {
            listParams.category = currentSlug;
          }
          apiClient.fetchGet(
            endpoints.API_ALL_GAMES_LIST,
            listParams,
            (response) => {
              if (response != null && response.data) {
                var existingGames =
                  (gameData == null ? undefined : gameData.games) || [];
                if (existingGames.length < 18) {
                  this.setState({
                    isAllLoaded: true,
                  });
                }
                this.setState({
                  gameData: Object.assign({}, gameData, {
                    games: existingGames.concat(response.data.games),
                  }),
                });
              }
            }
          );
        }, 2000);
      };
    }

    componentDidUpdate(prevProps, prevState) {
      var state = this.state;
      var currentSlug = state.currentSlug;
      var currentSubType = state.currentSubType;
      var gameData = state.gameData;
      var activeCategory =
        gameData == null || gameData.categories == null
          ? undefined
          : gameData.categories.find(function (category) {
              return category.slug === currentSlug;
            });
      var hasGameTypes =
        (activeCategory == null || activeCategory.game_types == null
          ? undefined
          : activeCategory.game_types.length) > 0;
      if (prevState.currentSlug !== currentSlug) {
        this.setState({
          currentSubType: null,
        });
        if (!hasGameTypes) {
          listParams = {
            page: 1,
            category: currentSlug,
          };
          if (currentSlug === "") {
            delete listParams.category;
          }
          this.initData();
        }
      }
      if (prevState.currentSubType !== currentSubType && currentSubType) {
        listParams = {
          page: 1,
          category: currentSlug,
          game_type: currentSubType,
        };
        this.initData();
      }
    }

    componentWillUnmount() {
      this._unsubscribe();
    }

    componentDidMount() {
      this.initData();
      this._unsubscribe = this.props.navigation.addListener("focus", () => {
        this.setState(
          {
            showStatusBar: !this.state.showStatusBar,
            showBanner: false,
          },
          () => {
            setTimeout(() => {
              this.setState({
                showStatusBar: !this.state.showStatusBar,
                showBanner: true,
              });
            }, 100);
          }
        );
      });
    }

    render() {
      var self = this;
      var state = this.state;
      var showStatusBar = state.showStatusBar;
      var isAllLoaded = state.isAllLoaded;
      var gameData = state.gameData;
      var isLoading = state.isLoading;
      var isLoadMore = state.isLoadMore;
      var currentSlug = state.currentSlug;
      var data = [
        {
          items: gameData == null ? undefined : gameData.games,
        },
      ];
      var hasGameTypes =
        currentSlug &&
        gameData != null &&
        gameData.categories != null &&
        gameData.categories.some(function (category) {
          return category.slug === currentSlug && category.game_types;
        });
      var listMarginTop = hasGameTypes
        ? 170 + (windowDimensions.window.width / 850) * 250
        : 140 + (windowDimensions.window.width / 850) * 250;
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.container,
            theme.isDarkMode() && {
              backgroundColor: colors.backgroundDark,
            },
          ],
        },
        showStatusBar &&
          React.createElement(ReactNative.StatusBar, {
            backgroundColor: colors.main,
            translucent: true,
            barStyle: "light-content",
            hidden: false,
          }),
        React.createElement(AppHeader, {
          backgroundOpacity: colors.main,
        }),
        this.renderStickyHeader(),
        isLoading && !isLoadMore
          ? React.createElement(LoadingSpinner, null)
          : React.createElement(largeList.LargeList, {
              style: [
                {
                  flex: 1,
                },
                {
                  marginTop: listMarginTop,
                },
              ],
              ref: function (listRef) {
                return (self.FlatListRef = listRef);
              },
              data,
              renderHeader: this.renderRankHeader,
              renderIndexPath: this.renderIndexPath,
              onLoading: this.onEndReach,
              heightForIndexPath: function () {
                return 270;
              },
              allLoaded: isAllLoaded,
              loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
              refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
              onRefresh: function () {
                setTimeout(function () {
                  return self.refreshData();
                }, 500);
              },
            }),
        !isLoading &&
          this.state.showBanner &&
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_categories_bottom",
            isCanClose: true,
          })
      );
    }
  }

  var ConnectedGameSearchScreen = reactRedux.connect(
    function (state) {
      return {
        Setting: state.Setting,
      };
    },
    {
      games: gamesModule.games,
    }
  )(GameSearchScreen);
  e.default = ConnectedGameSearchScreen;
}