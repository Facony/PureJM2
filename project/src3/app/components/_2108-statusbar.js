/*!
 * module 2108
 * deps: [1,155,156,157,159,162,55,2,810,729,1920,1424,825,410,2109,650,730,805,1620,1621,1628,1600,1599,1629,651,826,827,718,648,2110,807]
 */
export default function __module_2108__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const Icon = interopDefault(r(d[8])).default;
  const colors = r(d[9]).colors;
  const SearchBar = r(d[10]).SearchBar;
  const Divider = r(d[10]).Divider;
  const ComicCard = interopDefault(r(d[11])).default;
  const navigation = r(d[12]);
  const reactRedux = r(d[13]);
  const combicActions = r(d[14]);
  const endpoints = r(d[15]);
  const FastImage = interopDefault(r(d[16])).default;
  const Loading = interopDefault(r(d[17])).default;
  const styleList = r(d[18]);
  const listComponents = r(d[19]);
  const dataUtils = interopDefault(r(d[20])).default;
  const LargeList = r(d[21]).LargeList;
  const randomUtils = interopDefault(r(d[22])).default;
  const AdBanner = interopDefault(r(d[23])).default;
  const langModule = r(d[24]);
  const lang = langModule.lang;
  const SortModal = interopDefault(r(d[25])).default;
  const BottomSheet = interopDefault(r(d[26])).default;
  const Dimensions = interopDefault(r(d[27])).default;
  const apiUtils = interopDefault(r(d[28])).default;

  const pagination = {
    page: 1,
  };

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

  const styles = ReactNative.StyleSheet.create({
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
        const currentSortTitle = Object.values(sortOptions).filter(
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
        const opacity = this.scroll.interpolate({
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
        const { search, randomRecommend, route } = this.props;
        randomRecommend(endpoints.API_COMBIC_RANDOM_RECOMMEND, {}, true);
        const searchText = route.params && route.params.searchText;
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
          const searchHistory = raw ? JSON.parse(raw) : [];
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
        const { search, route } = this.props;
        const searchText = route.params && route.params.searchText;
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
        let content = this.props.Search.searchList.content;
        content = content && dataUtils.modifyData(content);
        const rowItems =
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
        const state = this.state;
        const searchSelection = state.searchSelection;
        const text = state.text;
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
          const history = this.state.searchHistory;
          if (history.filter((item) => item.title === keyword).length === 0) {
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
          let history = this.state.searchHistory;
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
        const searchText =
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
        const search = this.props.search;
        const Search = this.props.Search;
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
      const prevSearchText =
        (prevProps.route.params && prevProps.route.params.searchText) || "";
      const currentSearchText =
        (this.props.route.params && this.props.route.params.searchText) || "";
      if (prevSearchText !== currentSearchText) {
        pagination.page = 1;
        const search = this.props.search;
        const route = this.props.route;
        const searchText = route.params && route.params.searchText;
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
      const Search = this.props.Search;
      const state = this.state;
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
                ref: (node) => (this.searchBarRef = node),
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
                        this.props.search(
                          endpoints.API_COMBIC_SEARCH,
                          {
                            search_query: this.state.text,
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
                        this.setState({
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
                  onPress: () => this.setModal(true),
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
                  onPress: () => this.setModal(false),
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
              ref: (node) => (this.FlatListRef = node),
              renderHeader: () => this._renderHeader(headerTitle),
              heightForIndexPath: () => 220,
              renderIndexPath: this._renderIndexPath,
              loadingFooter: listComponents.ChineseWithLastDateFooter,
              allLoaded: this.state.isAllLoaded,
              onLoading: this._onEndReach,
              refreshHeader: listComponents.ChineseWithLastDateHeader,
              onRefresh: () => {
                setTimeout(() => this._onRefresh(), 500);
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
                                this.onPressTag(tag != null ? tag : ""),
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
                                const title = historyItem.title;
                                this.onPressTag(title != null ? title : "");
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
                              onPress: () => this.delHistory(historyItem.title),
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
                          onPress: () => this.cleanHistory(),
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
                                const targetId =
                                  randomRecommendList &&
                                  randomRecommendList.length > 0
                                    ? (() => {
                                        const picked =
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

  const ConnectedSearchPage = reactRedux.connect(
    (state) => ({
      Search: state.Search,
    }),
    {
      search: combicActions.search,
      randomRecommend: combicActions.randomRecommend,
    }
  )(SearchPage);
  e.default = ConnectedSearchPage;
}
