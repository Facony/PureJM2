/*!
 * module 2050
 * deps: []
 */
export default function __module_2050__(g, r, i, a, m, e, d) {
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
    })(r(d[6])),
    ReactNative = r(d[7]),
    HeaderBar = interopDefault(r(d[8])),
    apiEndpoints = r(d[9]),
    LoadingSpinner = interopDefault(r(d[10])),
    mainStyles = r(d[11]).mainStyle,
    ComicListItem = interopDefault(r(d[12])),
    Icon = interopDefault(r(d[13])),
    colors = r(d[14]).colors,
    largeList = r(d[15]),
    comicVerticalListStyle = r(d[16]).comicVerticalListStyle,
    listIndicators = r(d[17]),
    utils = interopDefault(r(d[18])),
    lang = r(d[19]),
    pickerLib = r(d[20]),
    apiClient = interopDefault(r(d[21])),
    windowDimensions = interopDefault(r(d[22]));

  var AnimatedStatusBar = ReactNative.Animated.createAnimatedComponent(ReactNative.StatusBar);

  // 每周更新数据的筛选条件，跨页面实例共享。
  var filterState = {
    page: 0,
  };

  // 每周必看列表页：按时间段与类型（漫画/动画等）筛选每周更新内容。
  class WeeklyListScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.state = {
        selected: 0,
        type: "manga",
      };
      this.FlatListRef = React.default.createRef();
      this.getWeekData = this.getWeekData.bind(this);
      this.onTypeChange = this.onTypeChange.bind(this);
      this.onValueChange = this.onValueChange.bind(this);
      this._renderIndexPath = this._renderIndexPath.bind(this);
      this._renderFloatButtons = this._renderFloatButtons.bind(this);
    }

    getWeekData() {
      apiClient.default.fetchGet(apiEndpoints.API_WEEK, filterState, (firstResponse) => {
        var week = firstResponse.data;
        this.setState({
          week: week,
          selected: week.categories[0].id,
        });
        filterState.id = week.categories[0].id;
      });
      apiClient.default.fetchGet(
        apiEndpoints.API_WEEK__FILTER_LIST,
        filterState,
        (listResponse) => {
          var weekList = listResponse.data.list;
          this.setState({
            weekList: weekList,
          });
        }
      );
    }

    onTypeChange() {
      filterState.type = this.state.type;
      apiClient.default.fetchGet(
        apiEndpoints.API_WEEK__FILTER_LIST,
        filterState,
        (listResponse) => {
          var weekList = listResponse.data.list;
          this.setState({
            weekList: weekList,
          });
        }
      );
    }

    _renderIndexPath(indexPathInfo) {
      var row = indexPathInfo.row,
        weekList = this.state.weekList,
        groupedList = utils.default.modifyData(weekList);
      var rowItems =
        groupedList &&
        groupedList[row] &&
        groupedList[row].map(function (item, index) {
          return React.default.createElement(ComicListItem.default, {
            key: index,
            item: item,
            categoryStyle: comicVerticalListStyle.listCategory,
            containerStyle: comicVerticalListStyle.listCardContainer,
          });
        });
      return React.default.createElement(
        ReactNative.View,
        {
          style:
            "1" === g.darkMode
              ? mainStyles.newestColumnDark
              : mainStyles.newestColumn,
        },
        rowItems
      );
    }

    // 右侧悬浮的回到顶部按钮：滚动 200-300 之间渐显。
    _renderFloatButtons() {
      var opacity = this.scroll.interpolate({
        inputRange: [200, 300],
        outputRange: [0, 1],
      });
      return React.default.createElement(
        ReactNative.Animated.View,
        {
          style: {
            position: "absolute",
            right: 10,
            bottom: 70,
            width: 50,
            height: 50,
            opacity: opacity,
            zIndex: opacity,
          },
        },
        React.default.createElement(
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
          React.default.createElement(Icon.default, {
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
    }

    componentDidMount() {
      this.getWeekData();
    }

    onValueChange(value) {
      this.setState({
        selected: value,
      });
      filterState.id = value;
      filterState.type = this.state.type;
      apiClient.default.fetchGet(
        apiEndpoints.API_WEEK__FILTER_LIST,
        filterState,
        (listResponse) => {
          var weekList = listResponse.data.list;
          this.setState({
            weekList: weekList,
          });
        }
      );
    }

    render() {
      var week = this.state.week,
        weekList = this.state.weekList,
        listData = [
          {
            items: utils.default.modifyData(weekList),
          },
        ];
      return React.default.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.default.createElement(
          ReactNative.View,
          {
            style: [
              mainStyles.container,
              "1" === g.darkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          void 0 === weekList
            ? React.default.createElement(LoadingSpinner.default, null)
            : React.default.createElement(
                ReactNative.View,
                {
                  style:
                    "1" === g.darkMode
                      ? mainStyles.contentContainerDark
                      : mainStyles.contentContainer,
                },
                React.default.createElement(AnimatedStatusBar, {
                  backgroundColor: colors.main,
                  translucent: true,
                  barStyle: "light-content",
                  hidden: false,
                }),
                React.default.createElement(HeaderBar.default, {
                  handleBackButtonClick: this.handleBackButtonClick,
                  title: React.default.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        alignItems: "flex-end",
                      },
                    },
                    React.default.createElement(
                      ReactNative.Text,
                      {
                        style: styles.headerTitle,
                      },
                      lang.lang("每週必看A漫")
                    ),
                    React.default.createElement(
                      ReactNative.Text,
                      {
                        style: styles.headerSubtitle,
                      },
                      lang.lang("每週五18:00更新")
                    )
                  ),
                }),
                React.default.createElement(
                  pickerLib.Form,
                  {
                    style: {
                      height: 50,
                    },
                  },
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flex: 1,
                      },
                    },
                    React.default.createElement(
                      pickerLib.Picker,
                      {
                        note: true,
                        mode: "dropdown",
                        style: {
                          width: windowDimensions.default.window.width,
                        },
                        selectedValue: this.state.selected,
                        onValueChange: this.onValueChange,
                        itemStyle: {
                          padding: 5,
                        },
                      },
                      week == null
                        ? void 0
                        : week.categories.map(function (category, index) {
                            return React.default.createElement(pickerLib.Picker.Item, {
                              key: index,
                              label: category.time + " - " + category.title,
                              value: category.id,
                            });
                          })
                    ),
                    "android" === ReactNative.Platform.OS &&
                      React.default.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            width: "100%",
                            height: 50,
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                          },
                        },
                        " "
                      )
                  )
                ),
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: styles.typeBox,
                  },
                  week == null
                    ? void 0
                    : week.type.map((typeItem, index) =>
                        React.default.createElement(
                          ReactNative.TouchableOpacity,
                          {
                            style:
                              typeItem.id === this.state.type && styles.typeActive,
                            key: index,
                            onPress: () => {
                              this.setState(
                                {
                                  type: typeItem.id,
                                },
                                () => this.onTypeChange()
                              );
                            },
                          },
                          React.default.createElement(
                            ReactNative.Text,
                            {
                              style: [
                                styles.type,
                                typeItem.id === this.state.type
                                  ? {
                                      color: colors.secondary,
                                    }
                                  : "1" === g.darkMode
                                  ? {
                                      color: "white",
                                    }
                                  : {
                                      color: "black",
                                    },
                              ],
                            },
                            typeItem.title
                          )
                        )
                      )
                ),
                React.default.createElement(largeList.LargeList, {
                  ref: (ref) => {
                    this.FlatListRef = ref;
                  },
                  data: listData,
                  heightForSection: function () {
                    return 0;
                  },
                  heightForIndexPath: function () {
                    return 255;
                  },
                  renderIndexPath: this._renderIndexPath,
                  loadingFooter: listIndicators.ChineseWithLastDateFooter,
                  refreshHeader: listIndicators.ChineseWithLastDateHeader,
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
                this._renderFloatButtons()
              )
        )
      );
    }
  }

  e.default = WeeklyListScreen;

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
    headerTitle: {
      color: colors.secondary,
      fontSize: 20,
    },
    headerSubtitle: {
      color: "white",
      marginLeft: 20,
    },
    typeBox: {
      flexDirection: "row",
      marginHorizontal: 10,
      marginBottom: 5,
    },
    type: {
      marginHorizontal: 20,
      paddingVertical: 5,
    },
    typeActive: {
      color: colors.secondary,
      borderBottomWidth: 2,
      borderBottomColor: colors.secondary,
    },
  });
}