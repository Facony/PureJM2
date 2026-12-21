/*!
 * module 2047
 * deps: [1,155,156,157,159,162,55,2,2048,410,650,804,805,809,1424,810,729,582,1600,1620,1621,1628]
 */
export default function __module_2047__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    PageHeaderBar = interopDefault(r(d[8])).default,
    reactRedux = r(d[9]),
    endpoints = r(d[10]),
    mainListActions = r(d[11]),
    LoadingSpinner = interopDefault(r(d[12])).default,
    mainStyle = r(d[13]).mainStyle,
    ComicListItem = interopDefault(r(d[14])).default,
    Icon = interopDefault(r(d[15])).default,
    colors = r(d[16]).colors,
    largeList = r(d[18]),
    verticalListStyle = r(d[19]).comicVerticalListStyle,
    listFooterComponents = r(d[20]),
    utils = interopDefault(r(d[21])).default;

  var AnimatedStatusBar = ReactNative.Animated.createAnimatedComponent(
    ReactNative.StatusBar
  );
  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
  });

  // 宣传/更多漫画列表分页请求的共享状态（isLoading / isLoadMore / isRefreshing 与页码）。
  var isLoading = true;
  var isLoadMore = false;
  var isRefreshing = false;
  var pageParams = {
    page: 0,
  };

  // “更多”漫画列表页：每行 3 个卡片，支持无限加载与回到顶部悬浮按钮。
  class MoreComicListScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.FlatListRef = React.createRef();
      this.state = {
        showStatusBar: true,
        isAllLoaded: false,
        showBanner: true,
      };
      this.initData = () => {
        var moreList = this.props.moreList;
        var route = this.props.route;
        moreList(
          endpoints.API_COMBIC_PROMOTE_LIST,
          {
            id: route.params.id,
            page: 0,
          },
          isLoading,
          isLoadMore,
          isRefreshing
        );
      };
      this.renderIndexPath = (indexPath) => {
        var row = indexPath.row;
        var Main = this.props.Main;
        var groupedData = utils.modifyData(Main.moreList.list);
        var cards =
          groupedData &&
          groupedData[row] &&
          groupedData[row].map(function (item, index) {
            return React.createElement(ComicListItem, {
              key: index,
              item,
              categoryStyle: verticalListStyle.listCategory,
              containerStyle: verticalListStyle.listCardContainer,
            });
          });
        return React.createElement(
          ReactNative.View,
          {
            style:
              g.darkMode === "1"
                ? mainStyle.newestColumnDark
                : mainStyle.newestColumn,
          },
          cards
        );
      };
      this.renderFloatButtons = () => {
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
              onPress: () => {
                return this.FlatListRef.scrollTo({
                  x: 0,
                  y: 0,
                });
              },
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
      this.onEndReach = () => {
        var Main = this.props.Main;
        var route = this.props.route;
        var loadedCount =
          Main.moreList == null ? undefined : Main.moreList.list.length;
        var total = Main.moreList == null ? undefined : Main.moreList.total;
        if (loadedCount >= parseInt(total)) {
          this.setState({
            isAllLoaded: true,
          });
          return false;
        }
        setTimeout(() => {
          this.FlatListRef.endLoading();
          isLoadMore = true;
          isLoading = false;
          isRefreshing = false;
          pageParams.page += 1;
          pageParams.id = route.params.id;
          this.props.moreList(
            endpoints.API_COMBIC_PROMOTE_LIST,
            pageParams,
            isLoading,
            isLoadMore,
            isRefreshing
          );
        }, 1000);
      };
    }

    componentDidMount() {
      var self = this;
      this._isMounted = true;
      this._unsubscribe = this.props.navigation.addListener("focus", function () {
        if (self._isMounted) {
          self.setState(
            {
              showStatusBar: !self.state.showStatusBar,
              showBanner: false,
            },
            function () {
              setTimeout(function () {
                if (self._isMounted) {
                  self.setState({
                    showStatusBar: !self.state.showStatusBar,
                    showBanner: true,
                  });
                }
              }, 1);
            }
          );
        }
      });
      this.initData();
    }

    componentWillUnmount() {
      this._isMounted = false;
      this._unsubscribe();
    }

    render() {
      var self = this;
      var Main = this.props.Main;
      var route = this.props.route;
      var isAllLoaded = this.state.isAllLoaded;
      var list = Main ? Main.moreList.list : [];
      var data = [
        {
          items: utils.modifyData(list),
        },
      ];
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.createElement(
          ReactNative.View,
          {
            style: [
              mainStyle.container,
              g.darkMode === "1"
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          Main.isMoreListLoading
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(
                ReactNative.View,
                {
                  style:
                    g.darkMode === "1"
                      ? mainStyle.contentContainerDark
                      : mainStyle.contentContainer,
                },
                React.createElement(AnimatedStatusBar, {
                  backgroundColor: colors.main,
                  translucent: true,
                  barStyle: "light-content",
                  hidden: false,
                }),
                React.createElement(PageHeaderBar, {
                  handleBackButtonClick: this.handleBackButtonClick,
                  headerStyle: {
                    marginBottom: 10,
                  },
                  title: route.params.title,
                }),
                React.createElement(largeList.LargeList, {
                  ref: function (listRef) {
                    self.FlatListRef = listRef;
                  },
                  data,
                  heightForSection: function () {
                    return "ios" === ReactNative.Platform.OS ? 60 : 0;
                  },
                  heightForIndexPath: function () {
                    return 255;
                  },
                  renderIndexPath: this.renderIndexPath,
                  loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
                  allLoaded: isAllLoaded,
                  onLoading: this.onEndReach,
                  refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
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
                this.renderFloatButtons()
              )
        )
      );
    }
  }

  var ConnectedMoreComicListScreen = reactRedux.connect(
    function (state) {
      return {
        Main: state.Main,
        Setting: state.Setting,
      };
    },
    {
      moreList: mainListActions.moreList,
    }
  )(MoreComicListScreen);
  e.default = ConnectedMoreComicListScreen;
}