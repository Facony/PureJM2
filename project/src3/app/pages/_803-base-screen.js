/*!
 * module 803
 * deps: []
 */
export default function __module_803__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    reactRedux = r(d[9]),
    endpoints = r(d[10]),
    mainActions = r(d[11]),
    LoadingSpinner = interopDefault(r(d[12])).default,
    AppHeader = interopDefault(r(d[13])).default,
    mainStyle = r(d[14]).mainStyle,
    HeaderTopComponent = interopDefault(r(d[16])).default,
    NormalEntry = interopDefault(r(d[17])).default,
    LibraryEntry = interopDefault(r(d[18])).default,
    ComicListItem = interopDefault(r(d[19])).default,
    windowDimensions = interopDefault(r(d[20])).default,
    Icon = interopDefault(r(d[21])).default,
    colors = r(d[22]).colors,
    touchables = r(d[23]),
    navigation = r(d[24]),
    randomUtils = interopDefault(r(d[25])).default,
    largeList = r(d[26]),
    comicVerticalListStyle = r(d[27]).comicVerticalListStyle,
    listFooterComponents = r(d[28]),
    listUtils = interopDefault(r(d[29])).default,
    AdBanner = interopDefault(r(d[30])).default,
    lang = r(d[31]).lang,
    BannerImage = interopDefault(r(d[32])).default,
    SignListModal = interopDefault(r(d[33])).default;

  var AnimatedStatusBar = ReactNative.Animated.createAnimatedComponent(
    ReactNative.StatusBar
  );

  // 首页列表分页状态：接口分别使用 promote/latest 的 loading、loadMore、refresh 标志。
  var isPromoteLoading = true;
  var isLatestLoading = true;
  var isLoadMore = false;
  var isRefreshing = false;
  var isRefreshRequested = false;
  var listParams = {
    page: 0,
  };

  // 首页：最新上传三列漫画列表、顶部运营位、悬浮捐赠/抽签/回顶/随机入口及每日签到弹窗检查。
  class HomeScreen extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.scroll = new ReactNative.Animated.Value(0);
      this.FlatListRef = React.createRef();
      this.state = {
        isNavBarHidden: false,
        showStatusBar: true,
        isAllLoaded: false,
        showBanner: true,
        visible: true,
        signListVisible: false,
      };
      this.toggleModal = () => {
        this.setState({
          signListVisible: !this.state.signListVisible,
        });
      };
      this.checkIfComponentShown = async () => {
        try {
          var now = new Date();
          now.setHours(now.getHours() + 8);
          var cutoff = new Date(2024, 3, 1);
          if (now < cutoff) {
            var lastOpenedDate = await ReactNative.AsyncStorage.getItem("lastOpenedDate");
            var today = now.toLocaleDateString();
            if (!lastOpenedDate || lastOpenedDate !== today) {
              setTimeout(async () => {
                this.setState({
                  signListVisible: true,
                });
                await ReactNative.AsyncStorage.setItem("lastOpenedDate", today);
              }, 5000);
            }
          }
        } catch (error) {
          console.error("Error checking if component should be shown:", error);
        }
      };
      this.initData = (options) => {
        var props = this.props;
        var main = props.main;
        var latest = props.latest;
        if (options) {
          isRefreshRequested = true;
        }
        main(
          endpoints.API_COMBIC_PROMOTE,
          listParams,
          isPromoteLoading,
          isRefreshing,
          isRefreshRequested
        );
        latest(
          endpoints.API_COMBIC_LATEST,
          listParams,
          isLatestLoading,
          isRefreshing,
          isRefreshRequested
        );
      };
      this.renderIndexPath = (indexPath) => {
        var row = indexPath.row;
        var Main = this.props.Main;
        var groupedList = listUtils.modifyData(Main.latestList);
        var cards =
          groupedList &&
          groupedList[row] &&
          groupedList[row].map(function (item, index) {
            return React.createElement(ComicListItem, {
              key: index,
              item,
              categoryStyle: comicVerticalListStyle.listCategory,
              containerStyle: comicVerticalListStyle.listCardContainer,
            });
          });
        var isDarkMode = g.darkMode === "1";
        return React.createElement(
          React.Fragment,
          null,
          row === 0 &&
            React.createElement(
              ReactNative.View,
              {
                style: isDarkMode ? mainStyle.newestDark : mainStyle.newest,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: isDarkMode ? mainStyle.newestTitleDark : mainStyle.newestTitle,
                },
                lang("最新上傳")
              )
            ),
          React.createElement(
            ReactNative.View,
            {
              style: isDarkMode ? mainStyle.newestColumnDark : mainStyle.newestColumn,
            },
            cards
          )
        );
      };
      this.renderHeader = () => {
        var Main = this.props.Main;
        var mainList = Main && Main.mainList;
        return React.createElement(
          ReactNative.View,
          null,
          React.createElement(ReactNative.View, {
            style: {
              height: 50,
              backgroundColor: "#ffffff",
            },
          }),
          React.createElement(HeaderTopComponent, null),
          React.createElement(
            touchables.TouchableOpacity,
            {
              style: {
                marginBottom: 10,
              },
              onPress: function () {
                navigation.navigate("Week");
              },
            },
            React.createElement(BannerImage, {
              source: r(d[34]),
              style: {
                width: windowDimensions.window.width,
                height: 0.123 * windowDimensions.window.width,
              },
            })
          ),
          mainList &&
            mainList.map(function (entry, index) {
              return entry.type === "library"
                ? React.createElement(LibraryEntry, {
                    key: index,
                    item: entry,
                  })
                : React.createElement(NormalEntry, {
                    key: index,
                    item: entry,
                  });
            })
        );
      };
      this.renderFloatButtons = () => {
        var opacityTop = this.scroll.interpolate({
          inputRange: [0, 400],
          outputRange: [1, 0],
        });
        var opacityBottom = this.scroll.interpolate({
          inputRange: [400, 500],
          outputRange: [0, 1],
        });
        var props = this.props;
        var Setting = props.Setting;
        var Main = props.Main;
        var visible = this.state.visible;
        var hasLatestList = Main.latestList && Main.latestList.length > 0;
        var randomComic = hasLatestList
          ? Main.latestList[
              randomUtils.getRandom(0, Main.latestList.length)
            ]
          : undefined;
        var randomComicId = hasLatestList
          ? randomComic == null
            ? undefined
            : randomComic.id
          : 10000;
        var hasFloatAd = Setting.info.float_ad;
        return React.createElement(
          ReactNative.View,
          {
            style: {
              position: "absolute",
              right: 10,
              bottom: 70,
            },
          },
          hasFloatAd &&
            React.createElement(
              ReactNative.View,
              {
                style: [
                  {
                    top: 50,
                    width: 50,
                  },
                  visible
                    ? {}
                    : {
                        display: "none",
                      },
                ],
              },
              React.createElement(AdBanner, {
                width: 50,
                height: 50,
                group: "app_home_float",
              })
            ),
          React.createElement(
            ReactNative.Animated.View,
            {
              style: {
                flexDirection: "column",
                justifyContent: "center",
                opacity: opacityTop,
                zIndex: opacityTop,
                top: 60,
              },
            },
            React.createElement(
              touchables.TouchableWithoutFeedback,
              {
                style: {
                  width: 51,
                  height: 51,
                  borderRadius: 25,
                  backgroundColor: colors.secondary,
                  alignItems: "center",
                  justifyContent: "center",
                },
                onPress: function () {
                  var donateUrl =
                    Setting.info == null ? undefined : Setting.info.donate_url;
                  return ReactNative.Linking.openURL(
                    donateUrl ||
                      "https://payment.tianyijulebu.com/payments/order/6aa86c8520484331b19d9e7dfd1078cb"
                  );
                },
              },
              React.createElement(Icon, {
                name: "coffee",
                color: "white",
                size: 24,
              })
            ),
            Setting.info.newYearEvent &&
              React.createElement(
                touchables.TouchableWithoutFeedback,
                {
                  style: {
                    marginTop: 10,
                    width: 51,
                    height: 51,
                    borderRadius: 25,
                    backgroundColor: colors.secondary,
                    alignItems: "center",
                    justifyContent: "center",
                  },
                  onPress: () => {
                    return this.setState({
                      signListVisible: true,
                    });
                  },
                },
                React.createElement(Icon, {
                  name: "calendar",
                  color: "white",
                  size: 24,
                })
              )
          ),
          React.createElement(
            ReactNative.Animated.View,
            {
              style: {
                flexDirection: "column",
                justifyContent: "center",
                opacity: opacityBottom,
                zIndex: opacityBottom,
              },
            },
            React.createElement(
              touchables.TouchableWithoutFeedback,
              {
                onPress: () => {
                  return this.FlatListRef.scrollTo({
                    x: 0,
                    y: 0,
                  });
                },
                style: {
                  marginTop: 10,
                  width: 51,
                  height: 51,
                  borderRadius: 25,
                  backgroundColor: colors.main,
                  alignItems: "center",
                  justifyContent: "center",
                },
              },
              React.createElement(Icon, {
                name: "angle-double-up",
                color: colors.primary,
                size: 22,
              })
            ),
            React.createElement(
              touchables.TouchableWithoutFeedback,
              {
                disabled: !visible,
                onPress: function () {
                  return navigation.navigate("Detail", {
                    id: randomComicId,
                  });
                },
                style: {
                  marginTop: 10,
                  width: 51,
                  height: 51,
                  borderRadius: 25,
                  backgroundColor: colors.main,
                  alignItems: "center",
                  justifyContent: "center",
                },
              },
              React.createElement(Icon, {
                name: "dice",
                color: colors.primary,
                size: 22,
              })
            )
          )
        );
      };
      this.onEndReach = () => {
        if (this.props.Main.isLastLoadMoreLoading) {
          return;
        }
        setTimeout(() => {
          this.FlatListRef.endLoading();
          isLoadMore = true;
          isLatestLoading = false;
          isRefreshRequested = false;
          listParams.page += 10;
          this.props.latest(
            endpoints.API_COMBIC_LATEST,
            listParams,
            isLatestLoading,
            isLoadMore,
            isRefreshRequested
          );
        }, 2000);
      };
    }

    componentDidMount() {
      var self = this;
      var nav = this.props.navigation;
      this._isMounted = true;
      this._unsubscribe = nav.addListener("focus", function () {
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
      this.checkIfComponentShown();
    }

    componentWillUnmount() {
      this._isMounted = false;
      this._unsubscribe();
    }

    render() {
      var self = this;
      var props = this.props;
      var Main = props.Main;
      var Setting = props.Setting;
      var signListVisible = this.state.signListVisible;
      var headerOpacity = this.scroll.interpolate({
        inputRange: [0, 200],
        outputRange: ["rgba(35,35,35,1)", "rgba(35,35,35,1)"],
        extrapolate: "clamp",
      });
      var latestList = Main ? Main.latestList : [];
      var data = [
        {
          items: listUtils.modifyData(latestList),
        },
      ];
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.View,
        {
          style: [
            mainStyle.container,
            isDarkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: [
              {
                marginTop: 0,
                flex: 1,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: colors.primary,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.primaryDark,
                  }
                : {},
            ],
          },
          React.createElement(AnimatedStatusBar, {
            backgroundColor: colors.main,
            translucent: true,
            barStyle: "light-content",
            hidden: false,
          }),
          !signListVisible &&
            React.createElement(AppHeader, {
              backgroundOpacity: headerOpacity,
            }),
          Main.isRefreshing ||
            (Main.isLoading &&
              React.createElement(LoadingSpinner, {
                customStyle: {
                  top: 0,
                  left: 0,
                  width: windowDimensions.window.width,
                  height: windowDimensions.window.height,
                  backgroundColor: "rgba(0,0,0,0.3)",
                  zIndex: 100,
                },
              })),
          React.createElement(largeList.LargeList, {
            ref: function (listRef) {
              self.FlatListRef = listRef;
            },
            data,
            heightForSection: function () {
              return ReactNative.Platform.OS === "ios" ? 60 : 20;
            },
            renderHeader: this.renderHeader,
            heightForIndexPath: function () {
              return 255;
            },
            renderIndexPath: this.renderIndexPath,
            loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
            allLoaded: false,
            onLoading: this.onEndReach,
            refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
            onRefresh: function () {
              setTimeout(function () {
                self.initData({
                  onRefresh: true,
                });
                self.FlatListRef.endRefresh();
              }, 200);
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
            onMomentumScrollBegin: function () {
              return self.setState({
                visible: false,
              });
            },
            onMomentumScrollEnd: function () {
              return self.setState({
                visible: true,
              });
            },
          }),
          this.renderFloatButtons(),
          Setting.info.newYearEvent &&
            React.createElement(SignListModal, {
              isVisible: signListVisible,
              toggleModal: this.toggleModal,
            }),
          this.state.showBanner &&
            React.createElement(AdBanner, {
              width: windowDimensions.window.width,
              height: (windowDimensions.window.width / 728) * 90,
              group: "app_bottom_bar",
              isCanClose: true,
            })
        )
      );
    }
  }

  var ConnectedHomeScreen = reactRedux.connect(
    function (state) {
      return {
        Main: state.Main,
        Setting: state.Setting,
        Member: state.Member,
      };
    },
    {
      main: mainActions.main,
      latest: mainActions.latest,
    }
  )(HomeScreen);
  e.default = ConnectedHomeScreen;
}