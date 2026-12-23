/*!
 * module 2047
 * deps: [1,55,2,2048,410,650,804,805,809,1424,810,729,1600,1620,1621,1628,2158]
 */
export default function __module_2047__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[16]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const PageHeaderBar = interopDefault(r(d[3])).default;
  const reactRedux = r(d[4]);
  const endpoints = r(d[5]);
  const mainListActions = r(d[6]);
  const LoadingSpinner = interopDefault(r(d[7])).default;
  const mainStyle = r(d[8]).mainStyle;
  const ComicListItem = interopDefault(r(d[9])).default;
  const Icon = interopDefault(r(d[10])).default;
  const colors = r(d[11]).colors;
  const largeList = r(d[12]);
  const verticalListStyle = r(d[13]).comicVerticalListStyle;
  const listFooterComponents = r(d[14]);
  const utils = interopDefault(r(d[15])).default;

  const AnimatedStatusBar = ReactNative.Animated.createAnimatedComponent(
    ReactNative.StatusBar
  );
  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });

  // “更多”漫画列表页：每行 3 个卡片，支持无限加载与回到顶部悬浮按钮。
  class MoreComicListScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.FlatListRef = React.createRef();
      this._isMounted = false;
      this.isLoading = true;
      this.isLoadMore = false;
      this.isRefreshing = false;
      this.pageParams = {
        id: null,
        page: 0,
      };
      this.state = {
        showStatusBar: true,
        isAllLoaded: false,
      };
      this.initData = () => {
        const moreList = this.props.moreList;
        const route = this.props.route;
        this.isLoading = true;
        this.isLoadMore = false;
        this.isRefreshing = false;
        this.pageParams = {
          id: route.params.id,
          page: 0,
        };
        this.setState({
          isAllLoaded: false,
        });
        moreList(
          endpoints.API_COMBIC_PROMOTE_LIST,
          this.pageParams,
          this.isLoading,
          this.isLoadMore,
          this.isRefreshing
        );
      };
      this.renderIndexPath = (indexPath) => {
        const row = indexPath.row;
        const Main = this.props.Main;
        const groupedData = utils.modifyData(Main.moreList.list);
        const cards =
          groupedData &&
          groupedData[row] &&
          groupedData[row].map((item, index) =>
            React.createElement(ComicListItem, {
              key: index,
              item,
              categoryStyle: verticalListStyle.listCategory,
              containerStyle: verticalListStyle.listCardContainer,
            })
          );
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
        const Main = this.props.Main;
        const route = this.props.route;
        const loadedCount =
          Main.moreList == null ? undefined : Main.moreList.list.length;
        const total = Main.moreList == null ? undefined : Main.moreList.total;
        if (loadedCount >= parseInt(total)) {
          this.setState({
            isAllLoaded: true,
          });
          return false;
        }
        setTimeout(() => {
          if (!this._isMounted || !this.FlatListRef) return;
          this.FlatListRef.endLoading();
          this.isLoadMore = true;
          this.isLoading = false;
          this.isRefreshing = false;
          this.pageParams.page += 1;
          this.pageParams.id = route.params.id;
          this.props.moreList(
            endpoints.API_COMBIC_PROMOTE_LIST,
            this.pageParams,
            this.isLoading,
            this.isLoadMore,
            this.isRefreshing
          );
        }, 1000);
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this._unsubscribe = this.props.navigation.addListener("focus", () => {
        if (this._isMounted) {
          this.setState(
            {
              showStatusBar: !this.state.showStatusBar,
            },
            () => {
              setTimeout(() => {
                if (this._isMounted) {
                  this.setState({
                    showStatusBar: !this.state.showStatusBar,
                  });
                }
              }, 1);
            }
          );
        }
      });
      this.initData();
    }

    componentDidUpdate(prevProps) {
      const prevId =
        prevProps.route && prevProps.route.params
          ? prevProps.route.params.id
          : undefined;
      const currentId =
        this.props.route && this.props.route.params
          ? this.props.route.params.id
          : undefined;
      if (prevId !== currentId) {
        this.initData();
      }
    }

    componentWillUnmount() {
      this._isMounted = false;
      this._unsubscribe();
    }

    render() {
      const Main = this.props.Main;
      const route = this.props.route;
      const isAllLoaded = this.state.isAllLoaded;
      const list = Main ? Main.moreList.list : [];
      const data = [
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
              uiHelper.getDarkBackgroundStyle(g, colors),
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
                  ref: (listRef) => {
                    this.FlatListRef = listRef;
                  },
                  data,
                  heightForSection: () =>
                    ReactNative.Platform.OS === "ios" ? 60 : 0,
                  heightForIndexPath: () => 255,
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

  const ConnectedMoreComicListScreen = reactRedux.connect(
    (state) => ({
      Main: state.Main,
      Setting: state.Setting,
    }),
    {
      moreList: mainListActions.moreList,
    }
  )(MoreComicListScreen);
  e.default = ConnectedMoreComicListScreen;
}
