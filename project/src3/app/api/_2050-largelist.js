/*!
 * module 2050
 * deps: []
 */
export default function __module_2050__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  e.default = void 0;
  const interopDefault = r(d[0]);
  const React = (() => {
    const module = r(d[6]);
    if (module && module.__esModule) return module;
    if (
      module === null ||
      (typeof module !== "object" && typeof module !== "function")
    ) {
      return {
        default: module,
      };
    }
    const namespace = {};
    const getOwnPropertyDescriptor =
      Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (const key in module) {
      if (
        key !== "default" &&
        Object.prototype.hasOwnProperty.call(module, key)
      ) {
        const descriptor = getOwnPropertyDescriptor
          ? Object.getOwnPropertyDescriptor(module, key)
          : null;
        if (descriptor && (descriptor.get || descriptor.set)) {
          Object.defineProperty(namespace, key, descriptor);
        } else {
          namespace[key] = module[key];
        }
      }
    }
    namespace.default = module;
    return namespace;
  })();
  const ReactNative = r(d[7]);
  const HeaderBar = interopDefault(r(d[8]));
  const apiEndpoints = r(d[9]);
  const LoadingSpinner = interopDefault(r(d[10]));
  const mainStyles = r(d[11]).mainStyle;
  const ComicListItem = interopDefault(r(d[12]));
  const Icon = interopDefault(r(d[13]));
  const colors = r(d[14]).colors;
  const largeList = r(d[15]);
  const comicVerticalListStyle = r(d[16]).comicVerticalListStyle;
  const listIndicators = r(d[17]);
  const utils = interopDefault(r(d[18]));
  const lang = r(d[19]);
  const pickerLib = r(d[20]);
  const apiClient = interopDefault(r(d[21]));
  const windowDimensions = interopDefault(r(d[22]));

  const AnimatedStatusBar = ReactNative.Animated.createAnimatedComponent(
    ReactNative.StatusBar
  );

  // 每周更新数据的筛选条件，跨页面实例共享。
  const filterState = {
    page: 0,
  };

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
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
      apiClient.default.fetchGet(
        apiEndpoints.API_WEEK,
        filterState,
        (firstResponse) => {
          const week = firstResponse.data;
          this.setState({
            week: week,
            selected: week.categories[0].id,
          });
          filterState.id = week.categories[0].id;
        }
      );
      apiClient.default.fetchGet(
        apiEndpoints.API_WEEK__FILTER_LIST,
        filterState,
        (listResponse) => {
          const weekList = listResponse.data.list;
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
          const weekList = listResponse.data.list;
          this.setState({
            weekList: weekList,
          });
        }
      );
    }

    _renderIndexPath(indexPathInfo) {
      const row = indexPathInfo.row;
      const weekList = this.state.weekList;
      const groupedList = utils.default.modifyData(weekList);
      const rowItems =
        groupedList &&
        groupedList[row] &&
        groupedList[row].map((item, index) =>
          React.default.createElement(ComicListItem.default, {
            key: index,
            item: item,
            categoryStyle: comicVerticalListStyle.listCategory,
            containerStyle: comicVerticalListStyle.listCardContainer,
          })
        );
      return React.default.createElement(
        ReactNative.View,
        {
          style:
            g.darkMode === "1"
              ? mainStyles.newestColumnDark
              : mainStyles.newestColumn,
        },
        rowItems
      );
    }

    // 右侧悬浮的回到顶部按钮：滚动 200-300 之间渐显。
    _renderFloatButtons() {
      const opacity = this.scroll.interpolate({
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
          const weekList = listResponse.data.list;
          this.setState({
            weekList: weekList,
          });
        }
      );
    }

    render() {
      const week = this.state.week;
      const weekList = this.state.weekList;
      const listData = [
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
              g.darkMode === "1"
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          weekList === undefined
            ? React.default.createElement(LoadingSpinner.default, null)
            : React.default.createElement(
                ReactNative.View,
                {
                  style:
                    g.darkMode === "1"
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
                        : week.categories.map((category, index) =>
                            React.default.createElement(pickerLib.Picker.Item, {
                              key: index,
                              label: category.time + " - " + category.title,
                              value: category.id,
                            })
                          )
                    ),
                    ReactNative.Platform.OS === "android" &&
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
                              typeItem.id === this.state.type &&
                              styles.typeActive,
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
                                  : g.darkMode === "1"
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
                  heightForSection: () => 0,
                  heightForIndexPath: () => 255,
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
}
