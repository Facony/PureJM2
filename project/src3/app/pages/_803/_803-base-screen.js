/*!
 * module 803
 * deps: [1,440,155,156,157,159,162,55,2,410,650,804,805,808,809,1418,1420,1422,1598,1424,718,810,729,582,825,1599,1600,1620,1621,1628,1629,651,730,1635,1651,2236,2237]
 */
export default function __module_803__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const reactRedux = r(d[9]);
  const mainActions = r(d[11]);
  const LoadingSpinner = interopDefault(r(d[12])).default;
  const AppHeader = interopDefault(r(d[13])).default;
  const mainStyle = r(d[14]).mainStyle;
  const windowDimensions = interopDefault(r(d[20])).default;
  const colors = r(d[22]).colors;
  const largeList = r(d[26]);
  const listFooterComponents = r(d[28]);
  const listUtils = interopDefault(r(d[29])).default;
  const AdBanner = interopDefault(r(d[30])).default;
  const SignListModal = interopDefault(r(d[33])).default;
  const { renderIndexPath, renderHeader, renderFloatButtons } = r(d[35]);
  const {
    toggleModal,
    checkIfComponentShown,
    initData,
    onEndReach,
    didMount,
    willUnmount,
  } = r(d[36]);

  const AnimatedStatusBar = ReactNative.Animated.createAnimatedComponent(
    ReactNative.StatusBar
  );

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
      this.toggleModal = () => toggleModal(this);
      this.checkIfComponentShown = async () => checkIfComponentShown(this);
      this.initData = (options) => initData(this, options);
      this.renderIndexPath = (indexPath) => renderIndexPath(this, indexPath);
      this.renderHeader = () => renderHeader(this);
      this.renderFloatButtons = () => renderFloatButtons(this);
      this.onEndReach = () => onEndReach(this);
    }

    componentDidMount() {
      didMount(this);
    }

    componentWillUnmount() {
      willUnmount(this);
    }

    render() {
      const props = this.props;
      const Main = props.Main;
      const Setting = props.Setting;
      const signListVisible = this.state.signListVisible;
      const headerOpacity = this.scroll.interpolate({
        inputRange: [0, 200],
        outputRange: ["rgba(35,35,35,1)", "rgba(35,35,35,1)"],
        extrapolate: "clamp",
      });
      const latestList = Main ? Main.latestList : [];
      const data = [
        {
          items: listUtils.modifyData(latestList),
        },
      ];
      const isDarkMode = g.darkMode === "1";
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
            ref: (listRef) => {
              this.FlatListRef = listRef;
            },
            data,
            heightForSection: () =>
              ReactNative.Platform.OS === "ios" ? 60 : 20,
            renderHeader: this.renderHeader,
            heightForIndexPath: () => 255,
            renderIndexPath: this.renderIndexPath,
            loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
            allLoaded: false,
            onLoading: this.onEndReach,
            refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
            onRefresh: () => {
              setTimeout(() => {
                this.initData({
                  onRefresh: true,
                });
                this.FlatListRef.endRefresh();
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
            onMomentumScrollBegin: () => {
              return this.setState({
                visible: false,
              });
            },
            onMomentumScrollEnd: () => {
              return this.setState({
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

  const ConnectedHomeScreen = reactRedux.connect(
    (state) => ({
      Main: state.Main,
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      main: mainActions.main,
      latest: mainActions.latest,
    }
  )(HomeScreen);
  e.default = ConnectedHomeScreen;
}
