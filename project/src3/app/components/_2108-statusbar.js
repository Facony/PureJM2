/*!
 * module 2108
 * deps: []
 */
export default function __module_2108__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Icon = interopDefault(r(d[8])).default,
    colors = r(d[9]).colors,
    SearchBar = r(d[10]).SearchBar,
    Divider = r(d[10]).Divider,
    ComicCard = interopDefault(r(d[11])).default,
    navigation = r(d[12]),
    reactRedux = r(d[13]),
    combicActions = r(d[14]),
    endpoints = r(d[15]),
    FastImage = interopDefault(r(d[16])).default,
    Loading = interopDefault(r(d[17])).default,
    styleList = r(d[18]),
    listComponents = r(d[19]),
    dataUtils = interopDefault(r(d[20])).default,
    LargeList = r(d[21]).LargeList,
    randomUtils = interopDefault(r(d[22])).default,
    AdBanner = interopDefault(r(d[23])).default,
    langModule = r(d[24]),
    lang = langModule.lang,
    SortModal = interopDefault(r(d[25])).default,
    BottomSheet = interopDefault(r(d[26])).default,
    Dimensions = interopDefault(r(d[27])).default,
    apiUtils = interopDefault(r(d[28])).default;

  var pagination = {
    page: 1,
  };

  var sortOptions = [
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

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.primary,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    modalTitle: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 15,
      lineHeight: 20,
    },
    modalContent: {
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 5,
      fontSize: 12,
    },
    section: {
      backgroundColor: "white",
      marginTop: 10,
      paddingBottom: 10,
    },
    sectionTitle: {
      fontWeight: "bold",
      margin: 10,
    },
    randomBlock: {
      flexDirection: "row",
      flexWrap: "wrap",
      padding: 7,
      backgroundColor: "white",
    },
    noData: {
      alignSelf: "center",
      justifyContent: "center",
      alignItems: "center",
      color: "#7F7F7F",
    },
    searchBarContainer: {
      backgroundColor: colors.secondary,
      borderBottomColor: colors.secondary,
      borderTopColor: colors.secondary,
      flex: 14,
      height: 45,
      paddingBottom: 35,
      paddingTop: 7,
    },
    searchInputContainer: {
      backgroundColor: "white",
      color: "black",
      height: 30,
    },
    searchInput: {
      fontSize: 13,
      marginLeft: 4,
    },
    hotTags: {
      paddingHorizontal: 10,
      flexDirection: "row",
      flexWrap: "wrap",
    },
    rowTag: {
      color: "black",
      margin: 5,
      padding: 5,
      borderRadius: 5,
      fontSize: 11,
      marginLeft: 0,
      borderWidth: 1,
      borderColor: "#7F7F7F",
    },
    historyRow: {
      borderBottomColor: colors.primary,
      borderBottomWidth: 1,
      color: colors.primary,
      paddingVertical: 5,
      paddingHorizontal: 10,
      flexDirection: "row",
      alignItems: "center",
    },
    historyRowClear: {
      justifyContent: "flex-end",
      flexDirection: "row",
      padding: 10,
      paddingRight: 10,
    },
  });

  // 搜索页：漫画搜索（含排序/分页）、视频与小电影跳转、搜索历史与热门标签、随机推荐和搜索技巧弹窗。
  class SearchPage extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.keyboardDidShowListener = {};
      this.searchBarRef = React.createRef();
      this.FlatListRef = React.createRef();
      this.onEndReachedCalledDuringMomentum = true;
      this.state = {
        text: "",
        searchHistory: [],
        isAllLoaded: false,
        showSortModal: false,
        sort: "",
        isVisible: false,
        searchSelection: "comic",
        hotTags: [],
      };
      this.setModal = (visible) => {
        this.setState({
          isVisible: visible,
        });
      };
      this._renderHeader = (subtitle) => {
        var currentSortTitle = Object.values(sortOptions).filter(
          (option) => option.key === this.state.sort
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
                  g.darkMode === "1"
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              subtitle
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: this.toggleSortModal,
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
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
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
      this._renderFloatButtons = () => {
        var opacity = this.scroll.interpolate({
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
              onPress: () => this.FlatListRef.scrollTo({ x: 0, y: 0 }),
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
      this.initData = (showLoading = false) => {
        var props = this.props;
        var search = props.search;
        var randomRecommend = props.randomRecommend;
        var route = props.route;
        randomRecommend(endpoints.API_COMBIC_RANDOM_RECOMMEND, {}, true);
        var searchText = route.params && route.params.searchText;
        this.setState({
          text: searchText != null ? searchText : "",
          sort: "",
        });
        search(
          endpoints.API_COMBIC_SEARCH,
          {
            search_query: searchText != null ? searchText : "",
            page: 1,
          },
          true,
          false,
          showLoading
        );
        ReactNative.AsyncStorage.getItem("searchHistory").then((raw) => {
          var searchHistory = raw ? JSON.parse(raw) : [];
          this.setState(
            {
              searchHistory,
            },
            () => {
              if (searchText) {
                this.setHistory(searchText);
              }
            }
          );
        });
        apiUtils.fetchSkipEc(
          endpoints.API_COMBIC_HOT_TAGS,
          {},
          (response) => {
            if (response.data && response.data.length > 0) {
              this.setState({
                hotTags: response.data,
              });
            }
          },
          () => {}
        );
      };
      this._onRefresh = () => {
        var props = this.props;
        var search = props.search;
        var route = props.route;
        var searchText = route.params && route.params.searchText;
        this.setState({
          text: searchText != null ? searchText : "",
          sort: "",
        });
        pagination.page = 1;
        search(
          endpoints.API_COMBIC_SEARCH,
          {
            search_query: searchText != null ? searchText : "",
            page: 1,
          },
          true,
          false,
          true
        );
      };
      this._renderIndexPath = ({ row }) => {
        var content = this.props.Search.searchList.content;
        content = content && dataUtils.modifyData(content);
        var rowItems =
          content &&
          content[row] &&
          content[row].map((item, index) =>
            React.createElement(ComicCard, {
              key: index,
              item,
              categoryStyle: styleList.comicVerticalListStyle.listCategory,
              containerStyle:
                styleList.comicVerticalListStyle.listCardContainer,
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
      this.onClear = () => {
        this.setState({
          text: "",
        });
        navigation.setParams({
          searchText: "",
        });
      };
      this.searchSubmit = () => {
        var state = this.state;
        var searchSelection = state.searchSelection;
        var text = state.text;
        if (searchSelection === "comic") {
          navigation.setParams({
            searchText: this.state.text,
          });
        }
        if (searchSelection === "video") {
          navigation.navigate("VideoList", {
            search_query: text,
            video_type: "video",
          });
        }
        if (searchSelection === "movie") {
          navigation.navigate("VideoList", {
            search_query: text,
            video_type: "movie",
          });
        }
      };
      this.onPressTag = (tag) => {
        this.setState(
          {
            text: tag,
          },
          () => {
            this.searchSubmit();
          }
        );
      };
      this.onChangeText = (text) => {
        this.setState({
          text,
        });
      };
      this.setHistory = (keyword) => {
        if (keyword !== "") {
          var history = this.state.searchHistory;
          if (
            history.filter((item) => item.title === keyword).length === 0
          ) {
            if (history.length >= 5) {
              history.pop();
            }
            history.unshift({
              title: keyword,
            });
            this.setState({
              searchHistory: history,
            });
            ReactNative.AsyncStorage.setItem(
              "searchHistory",
              JSON.stringify(history)
            );
          }
        }
      };
      this.delHistory = (keyword) => {
        if (keyword !== "") {
          var history = this.state.searchHistory;
          history = history.filter((item) => item.title !== keyword);
          this.setState({
            searchHistory: history,
          });
          ReactNative.AsyncStorage.setItem(
            "searchHistory",
            JSON.stringify(history)
          );
        }
      };
      this.cleanHistory = () => {
        this.setState({
          searchHistory: [],
        });
        ReactNative.AsyncStorage.setItem("searchHistory", JSON.stringify([]));
      };
      this.toggleSortModal = () => {
        this.setState({
          showSortModal: !this.state.showSortModal,
        });
      };
      this.confirmSort = (sortKey) => {
        this.setState({
          sort: sortKey,
        });
        var searchText =
          this.props.route.params && this.props.route.params.searchText;
        this.props.search(
          endpoints.API_COMBIC_SEARCH,
          {
            search_query: searchText,
            o: sortKey,
          },
          true,
          false,
          true
        );
      };
      this._onEndReach = () => {
        var search = this.props.search;
        var Search = this.props.Search;
        setTimeout(() => {
          this.FlatListRef.endLoading();
          if (
            (Search.searchList == null
              ? undefined
              : Search.searchList.content.length) >=
            parseInt(Search.searchList.total)
          ) {
            this.setState({
              isAllLoaded: true,
            });
            return false;
          }
          pagination.page += 1;
          search(
            endpoints.API_COMBIC_SEARCH,
            {
              search_query: this.state.text,
              page: 1,
              o: this.state.sort,
            },
            false,
            true
          );
        }, 1000);
      };
    }

    componentDidUpdate(prevProps, prevState) {
      var prevSearchText =
        (prevProps.route.params && prevProps.route.params.searchText) || "";
      var currentSearchText =
        (this.props.route.params && this.props.route.params.searchText) || "";
      if (prevSearchText !== currentSearchText) {
        pagination.page = 1;
        var search = this.props.search;
        var route = this.props.route;
        var searchText = route.params && route.params.searchText;
        if (searchText) {
          this.setHistory(searchText);
        }
        search(
          endpoints.API_COMBIC_SEARCH,
          {
            search_query: searchText != null ? searchText : "",
            o: this.state.sort,
          },
          true
        );
      }
      if (
        prevProps.Search.searchList.redirect_aid !==
          this.props.Search.searchList.redirect_aid &&
        this.props.Search.searchList.redirect_aid !== undefined
      ) {
        navigation.navigate("Detail", {
          id: this.props.Search.searchList.redirect_aid,
        });
      }
      if (
        prevProps.Search.searchList.redirect_aid ===
          this.props.Search.searchList.redirect_aid &&
        this.props.Search.searchList.total !== 0 &&
        this.props.Search.searchList.redirect_aid !== undefined &&
        prevState.text === this.state.text
      ) {
        navigation.navigate("Detail", {
          id: this.props.Search.searchList.redirect_aid,
        });
      }
    }

    componentDidMount() {
      this.initData();
    }

    render() {
      var self = this;
      var Search = this.props.Search;
      var state = this.state;
      var searchHistory = state.searchHistory;
      var isVisible = state.isVisible;
      var searchSelection = state.searchSelection;
      var hotTags = state.hotTags;
      var searchList = Search.searchList && Search.searchList;
      var randomRecommendList =
        Search.randomRecommendList && Search.randomRecommendList;
      var headerTitle =
        lang("搜尋") +
        ' "' +
        searchList.search_query +
        '" ' +
        lang("共") +
        " " +
        searchList.total +
        " " +
        lang("結果");
      var listData = {
        content: searchList.content != null ? searchList.content : [],
      };
      var largeListData = [
        {
          items: dataUtils.modifyData(listData.content),
        },
      ];
      var searchSelections = [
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
            g.darkMode === "1"
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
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
            currentValue: "" + this.state.sort,
            isModalVisible: this.state.showSortModal,
            options: sortOptions,
            toggleModal: this.toggleSortModal,
            confirmCallback: this.confirmSort,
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
                ref: (node) => (self.searchBarRef = node),
                onChangeText: this.onChangeText,
                value: this.state.text,
                containerStyle: styles.searchBarContainer,
                inputContainerStyle: styles.searchInputContainer,
                inputStyle: styles.searchInput,
                placeholder: lang("搜索關鍵字"),
                searchIcon: () =>
                  React.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      onPress: () =>
                        self.props.search(
                          endpoints.API_COMBIC_SEARCH,
                          {
                            search_query: self.state.text,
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
                onSubmitEditing: this.searchSubmit,
                onClear: this.onClear,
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
                        self.setState({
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
                  onPress: () => self.setModal(true),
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
          React.createElement(
            BottomSheet,
            {
              isVisible,
            },
            React.createElement(
              ReactNative.View,
              {
                style: [
                  {
                    backgroundColor: "white",
                    justifyContent: "center",
                    padding: 20,
                  },
                  g.darkMode === "1"
                    ? {
                        backgroundColor: colors.backgroundDark,
                      }
                    : {},
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      margin: 10,
                      fontSize: 16,
                      marginLeft: "auto",
                      marginRight: "auto",
                    },
                    g.darkMode === "1"
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                lang("搜尋的最佳姿勢？")
              ),
              React.createElement(Divider, {
                style: {
                  width: "90%",
                  marginLeft: "auto",
                  marginRight: "auto",
                },
              }),
              React.createElement(
                ReactNative.ScrollView,
                {
                  style: {
                    maxHeight: 0.7 * Dimensions.window.height,
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      width: "100%",
                      marginTop: 20,
                    },
                  },
                  React.createElement(ReactNative.Image, {
                    style: {
                      width: 0.6 * Dimensions.window.width,
                      height: ((0.6 * Dimensions.window.width) / 756) * 766,
                      marginLeft: "auto",
                      marginRight: "auto",
                    },
                    resizeMode: "contain",
                    source: r(d[29]),
                  })
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalTitle,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("【包含搜尋】")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalContent,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("搜尋全彩[空格][+]人妻,僅顯示全彩且是人妻的本本")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalContent,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("範例:全彩 +人妻")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalTitle,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("【排除搜尋】")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalContent,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("搜尋全彩[空格][-]人妻,顯示全彩並排除人妻的本本")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalContent,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("範例:全彩 -人妻")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalTitle,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("【我都要搜尋】")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalContent,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("搜尋全彩[空格]人妻,會顯示所有包含全彩及人妻的本本")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.modalContent,
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  lang("範例:全彩 人妻")
                )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    marginTop: 10,
                    marginHorizontal: 50,
                  },
                },
                React.createElement(ReactNative.Button, {
                  title: lang("我都學會了！"),
                  onPress: () => self.setModal(false),
                  color: "" + colors.secondary,
                })
              )
            )
          ),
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
                g.darkMode === "1"
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
              data: largeListData,
              initialContentOffset: {
                x: 0,
                y: 0,
              },
              ref: (node) => (self.FlatListRef = node),
              renderHeader: () => self._renderHeader(headerTitle),
              heightForIndexPath: () => 220,
              renderIndexPath: this._renderIndexPath,
              loadingFooter:
                listComponents.ChineseWithLastDateFooter,
              allLoaded: this.state.isAllLoaded,
              onLoading: this._onEndReach,
              refreshHeader:
                listComponents.ChineseWithLastDateHeader,
              onRefresh: () => {
                setTimeout(() => self._onRefresh(), 500);
              },
              onScroll: ReactNative.Animated.event(
                [
                  {
                    nativeEvent: {
                      contentOffset: {
                        y: this.scroll,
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
                        g.darkMode === "1"
                          ? {
                              backgroundColor: colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.sectionTitle,
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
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
                                self.onPressTag(tag != null ? tag : ""),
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
                          g.darkMode === "1"
                            ? {
                                backgroundColor: colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.sectionTitle,
                            g.darkMode === "1"
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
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
                                var title = historyItem.title;
                                self.onPressTag(title != null ? title : "");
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
                              onPress: () => self.delHistory(historyItem.title),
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
                          onPress: () => self.cleanHistory(),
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
                  Search.isRandomRecommendLoading
                    ? React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            justifyContent: "center",
                            flexDirection: "row",
                          },
                        },
                        React.createElement(FastImage, {
                          source: r(d[30]),
                          style: {
                            width: 50,
                            height: 50,
                          },
                        })
                      )
                    : listData.content.length === 0 &&
                        React.createElement(
                          ReactNative.View,
                          {
                            style: [
                              styles.section,
                              g.darkMode === "1"
                                ? {
                                    backgroundColor: colors.backgroundDark,
                                  }
                                : {},
                            ],
                          },
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: [
                                styles.sectionTitle,
                                g.darkMode === "1"
                                  ? {
                                      color: colors.textPrimaryDark,
                                      backgroundColor: colors.backgroundDark,
                                    }
                                  : {},
                              ],
                            },
                            lang("隨機推薦")
                          ),
                          React.createElement(
                            ReactNative.View,
                            {
                              style: [
                                styles.randomBlock,
                                g.darkMode === "1"
                                  ? {
                                      backgroundColor: colors.backgroundDark,
                                    }
                                  : {},
                              ],
                            },
                            randomRecommendList.map((item, index) =>
                              React.createElement(ComicCard, {
                                key: index,
                                item,
                                imageStyle: {
                                  height: 145,
                                },
                                contentContainerStyle: {
                                  flexDirection: "column",
                                  padding: 0,
                                },
                              })
                            )
                          ),
                          React.createElement(
                            ReactNative.TouchableOpacity,
                            {
                              onPress: () => {
                                var targetId =
                                  randomRecommendList &&
                                  randomRecommendList.length > 0
                                    ? (() => {
                                        var picked =
                                          randomRecommendList[
                                            randomUtils.getRandom(
                                              0,
                                              randomRecommendList.length
                                            )
                                          ];
                                        return picked == null
                                          ? undefined
                                          : picked.id;
                                      })()
                                    : 10000;
                                navigation.navigate("Detail", {
                                  id: targetId,
                                });
                              },
                              style: [
                                {
                                  padding: 15,
                                  alignItems: "center",
                                  borderColor: colors.primary,
                                  borderWidth: 1,
                                },
                                g.darkMode === "1"
                                  ? {
                                      backgroundColor: colors.backgroundDark,
                                    }
                                  : {},
                              ],
                            },
                            React.createElement(
                              ReactNative.Text,
                              {
                                style: {
                                  color: colors.secondary,
                                },
                              },
                              lang("隨機推薦")
                            )
                          )
                        ),
                  React.createElement(AdBanner, {
                    width: Dimensions.window.width,
                    height: (Dimensions.window.width / 728) * 90,
                    group: "app_search_bottom",
                  })
                ),
          this._renderFloatButtons()
        )
      );
    }
  }

  var ConnectedSearchPage = reactRedux.connect(
    function (state) {
      return {
        Search: state.Search,
      };
    },
    {
      search: combicActions.search,
      randomRecommend: combicActions.randomRecommend,
    }
  )(SearchPage);
  e.default = ConnectedSearchPage;
}