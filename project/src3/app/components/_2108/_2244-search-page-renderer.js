/*!
 * module 2244
 * deps: [1,55,2,729,730,810,1920,1424,805,1621,1628,1600,1599,1629,651,826,827,718,2158,2160,825,650,2110,807,2254,2255]
 */
export default function __module_2244__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const Icon = interopDefault(r(d[5])).default;
  const SearchBar = r(d[6]).SearchBar;
  const Loading = interopDefault(r(d[8])).default;
  const listComponents = r(d[9]);
  const dataUtils = interopDefault(r(d[10])).default;
  const LargeList = r(d[11]).LargeList;
  const AdBanner = interopDefault(r(d[13])).default;
  const lang = r(d[14]).lang;
  const SortModal = interopDefault(r(d[15])).default;
  const Dimensions = interopDefault(r(d[17])).default;
  const uiHelper = r(d[18]);
  const { styles } = r(d[19]);
  const navigation = r(d[20]);
  const endpoints = r(d[21]);
  const { renderSearchHelpSheet } = r(d[24]);
  const { renderSearchRecommendSection } = r(d[25]);

  const sortOptions = [
    {
      title: lang("最新"),
      key: "",
    },
    {
      title: lang("最多點閱"),
      key: "mv",
    },
    {
      title: lang("最多圖片"),
      key: "mp",
    },
    {
      title: lang("最多愛心"),
      key: "tf",
    },
  ];

  // 搜索页渲染：搜索栏/Tab、历史与热门标签、漫画结果列表、随机推荐、视频/小电影入口、排序弹窗与广告位。
  const renderSearchPage = (ctx) => {
    const Search = ctx.props.Search;
    const state = ctx.state;
    const searchHistory = state.searchHistory;
    const isVisible = state.isVisible;
    const searchSelection = state.searchSelection;
    const hotTags = state.hotTags;
    const searchList = Search.searchList && Search.searchList;
    const randomRecommendList =
      Search.randomRecommendList && Search.randomRecommendList;
    const headerTitle =
      lang("搜尋") +
      ' "' +
      searchList.search_query +
      '" ' +
      lang("共") +
      " " +
      searchList.total +
      " " +
      lang("結果");
    const listData = {
      content: searchList.content != null ? searchList.content : [],
    };
    const largeListData = [
      {
        items: dataUtils.modifyData(listData.content),
      },
    ];
    const searchSelections = [
      {
        key: lang("成人A漫"),
        value: "comic",
      },
      {
        key: lang("H動漫"),
        value: "video",
      },
      {
        key: lang("小電影"),
        value: "movie",
      },
    ];
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: [
          styles.AndroidSafeArea,
          uiHelper.getDarkBackgroundStyle(g, colors),
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        React.createElement(SortModal, {
          title: "" + lang("排序"),
          currentValue: "" + ctx.state.sort,
          isModalVisible: ctx.state.showSortModal,
          options: sortOptions,
          toggleModal: ctx.toggleSortModal,
          confirmCallback: ctx.confirmSort,
          ignoreConfirm: true,
        }),
        React.createElement(ReactNative.StatusBar, {
          backgroundColor: "rgba(50, 50, 50,1)",
          translucent: true,
          barStyle: "light-content",
          hidden: false,
        }),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "flex-start",
              alignItems: "center",
              backgroundColor: colors.secondary,
            },
          },
          React.createElement(Icon, {
            onPress: () => navigation.goBack(),
            name: "chevron-left",
            size: 20,
            style: {
              paddingLeft: 10,
              paddingRight: 10,
            },
            color: "white",
          }),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
              },
            },
            React.createElement(SearchBar, {
              ref: (node) => (ctx.searchBarRef = node),
              onChangeText: ctx.onChangeText,
              value: ctx.state.text,
              containerStyle: styles.searchBarContainer,
              inputContainerStyle: styles.searchInputContainer,
              inputStyle: styles.searchInput,
              placeholder: lang("搜索關鍵字"),
              searchIcon: () =>
                React.createElement(
                  ReactNative.TouchableHighlight,
                  {
                    onPress: () =>
                      ctx.props.search(
                        endpoints.API_COMBIC_SEARCH,
                        {
                          search_query: ctx.state.text,
                        },
                        true
                      ),
                  },
                  React.createElement(Icon, {
                    name: "search",
                    size: 20,
                    color: "#ababab",
                  })
                ),
              onSubmitEditing: ctx.searchSubmit,
              onClear: ctx.onClear,
            }),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginLeft: 5,
                },
              },
              searchSelections.map((selection, index) =>
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    key: index,
                    onPress: () =>
                      ctx.setState({
                        searchSelection: selection.value,
                      }),
                    style: {
                      padding: 3,
                      marginLeft: 0,
                      marginRight: 5,
                      marginVertical: 5,
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        height: 10,
                        width: 10,
                        borderRadius: 10,
                        backgroundColor: "white",
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: 8,
                      },
                    },
                    searchSelection === selection.value &&
                      React.createElement(ReactNative.View, {
                        style: {
                          height: 5,
                          width: 5,
                          borderRadius: 10,
                          backgroundColor: "black",
                        },
                      })
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        color: "white",
                        fontSize: 12,
                      },
                    },
                    selection.key
                  )
                )
              )
            ),
            React.createElement(
              ReactNative.TouchableWithoutFeedback,
              {
                onPress: () => ctx.setModal(true),
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    marginLeft: 8,
                    marginBottom: 8,
                    alignItems: "center",
                  },
                },
                React.createElement(Icon, {
                  name: "question-circle",
                  size: 16,
                  color: "white",
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      marginLeft: 5,
                      color: "white",
                      fontSize: 12,
                    },
                  },
                  lang("搜尋的最佳姿勢？")
                )
              )
            )
          )
        ),
        renderSearchHelpSheet({ g, isVisible, ctx }),
        !Search.isRefreshing &&
          !Search.isLoading &&
          listData.content &&
          listData.content.length > 0 &&
          React.createElement(LargeList, {
            style: [
              {
                flex: 1,
                backgroundColor: "white",
              },
              uiHelper.getDarkBackgroundStyle(g, colors),
            ],
            data: largeListData,
            initialContentOffset: {
              x: 0,
              y: 0,
            },
            ref: (node) => (ctx.FlatListRef = node),
            renderHeader: () => ctx._renderHeader(headerTitle),
            heightForIndexPath: () => 220,
            renderIndexPath: ctx._renderIndexPath,
            loadingFooter: listComponents.ChineseWithLastDateFooter,
            allLoaded: ctx.state.isAllLoaded,
            onLoading: ctx._onEndReach,
            refreshHeader: listComponents.ChineseWithLastDateHeader,
            onRefresh: () => {
              setTimeout(() => ctx._onRefresh(), 500);
            },
            onScroll: ReactNative.Animated.event(
              [
                {
                  nativeEvent: {
                    contentOffset: {
                      y: ctx.scroll,
                    },
                  },
                },
              ],
              {
                useNativeDriver: false,
              }
            ),
          }),
        Search.isLoading
          ? React.createElement(Loading, null)
          : listData.content.length === 0 &&
              React.createElement(
                ReactNative.ScrollView,
                {
                  style: [
                    {
                      paddingBottom: 50,
                    },
                    g.darkMode === "1"
                      ? {
                          backgroundColor: colors.primaryDark,
                        }
                      : {},
                  ],
                },
                !Search.isLoading &&
                  searchList.search_query &&
                  listData.content.length === 0 &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: [
                        {
                          backgroundColor: "white",
                          padding: 15,
                        },
                        g.darkMode === "1"
                          ? {
                              backgroundColor: colors.primaryDark,
                            }
                          : {},
                      ],
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.noData,
                      },
                      lang("Ohoh...目前查無資料唷")
                    )
                  ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      styles.section,
                      uiHelper.getDarkBackgroundStyle(g, colors),
                    ],
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.sectionTitle,
                        uiHelper.getDarkTextStyle(g, colors),
                      ],
                    },
                    lang("熱門成人主題")
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.hotTags,
                    },
                    (hotTags == null ? undefined : hotTags.length) > 0 &&
                      hotTags.map((tag, index) =>
                        React.createElement(
                          ReactNative.TouchableWithoutFeedback,
                          {
                            key: tag + "_" + index,
                            onPress: () =>
                              ctx.onPressTag(tag != null ? tag : ""),
                          },
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: [
                                styles.rowTag,
                                g.darkMode === "1"
                                  ? {
                                      color: colors.textPrimaryDark,
                                      backgroundColor: colors.backgroundDark,
                                    }
                                  : {},
                              ],
                            },
                            "#",
                            tag
                          )
                        )
                      )
                  )
                ),
                searchHistory &&
                  searchHistory.length > 0 &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: [
                        styles.section,
                        uiHelper.getDarkBackgroundStyle(g, colors),
                      ],
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.sectionTitle,
                          uiHelper.getDarkTextStyle(g, colors),
                        ],
                      },
                      lang("搜尋紀錄")
                    ),
                    searchHistory.map((historyItem, index) =>
                      React.createElement(
                        ReactNative.View,
                        {
                          key: index,
                          style: styles.historyRow,
                        },
                        React.createElement(
                          ReactNative.TouchableHighlight,
                          {
                            onPress: () => {
                              const title = historyItem.title;
                              ctx.onPressTag(title != null ? title : "");
                            },
                            style: {
                              padding: 5,
                              flex: 1,
                            },
                          },
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: [
                                g.darkMode === "1"
                                  ? {
                                      color: colors.textPrimaryDark,
                                    }
                                  : {
                                      color: "#7F7F7F",
                                    },
                              ],
                            },
                            historyItem.title
                          )
                        ),
                        React.createElement(
                          ReactNative.TouchableHighlight,
                          {
                            onPress: () => ctx.delHistory(historyItem.title),
                            style: {
                              padding: 5,
                              paddingHorizontal: 10,
                            },
                          },
                          React.createElement(Icon, {
                            name: "times",
                            style: {},
                            size: 18,
                            color: "#7f7f7f",
                          })
                        )
                      )
                    ),
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        style: styles.historyRowClear,
                        onPress: () => ctx.cleanHistory(),
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            color: colors.secondary,
                          },
                        },
                        lang("清除搜尋紀錄")
                      )
                    )
                  ),
                renderSearchRecommendSection({
                  g,
                  Search,
                  listData,
                  randomRecommendList,
                }),
                React.createElement(AdBanner, {
                  width: Dimensions.window.width,
                  height: (Dimensions.window.width / 728) * 90,
                  group: "app_search_bottom",
                })
              ),
        ctx._renderFloatButtons()
      )
    );
  };

  e.renderSearchPage = renderSearchPage;
  e.sortOptions = sortOptions;
}
