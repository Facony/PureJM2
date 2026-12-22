/*!
 * module 2041
 * deps: [1,58,155,156,157,159,162,55,2,805,1418,1600,1621,808,1629,410,650,730,810,2042,718,729,651,655,648,2227,2228,2229]
 */
export default function __module_2041__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const LoadingSpinner = interopDefault(r(d[9])).default;
  const largeList = r(d[11]);
  const listFooterComponents = r(d[12]);
  const AppHeader = interopDefault(r(d[13])).default;
  const AdBanner = interopDefault(r(d[14])).default;
  const reactRedux = r(d[15]);
  const gamesModule = r(d[19]);
  const windowDimensions = interopDefault(r(d[20])).default;
  const colors = r(d[21]).colors;
  const theme = r(d[23]);

  const { styles } = r(d[25]);
  const {
    refreshData,
    initData,
    onEndReach,
    didUpdate,
    willUnmount,
    didMount,
  } = r(d[26]);
  const { renderIndexPath, renderRankHeader, renderItem, renderStickyHeader } =
    r(d[27]);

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
      this.refreshData = () => refreshData(this);
      this.initData = () => initData(this);
      this.renderIndexPath = (indexPath) => renderIndexPath(this, indexPath);
      this.renderRankHeader = () => renderRankHeader(this);
      this.renderItem = (renderProps) => renderItem(this, renderProps);
      this.renderStickyHeader = () => renderStickyHeader(this);
      this.onEndReach = () => onEndReach(this);
    }

    componentDidUpdate(prevProps, prevState) {
      didUpdate(this, prevProps, prevState);
    }

    componentWillUnmount() {
      willUnmount(this);
    }

    componentDidMount() {
      didMount(this);
    }

    render() {
      const state = this.state;
      const showStatusBar = state.showStatusBar;
      const isAllLoaded = state.isAllLoaded;
      const gameData = state.gameData;
      const isLoading = state.isLoading;
      const isLoadMore = state.isLoadMore;
      const currentSlug = state.currentSlug;
      const data = [
        {
          items: gameData == null ? undefined : gameData.games,
        },
      ];
      const hasGameTypes =
        currentSlug &&
        gameData != null &&
        gameData.categories != null &&
        gameData.categories.some(
          (category) => category.slug === currentSlug && category.game_types
        );
      const listMarginTop = hasGameTypes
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
              ref: (listRef) => (this.FlatListRef = listRef),
              data,
              renderHeader: this.renderRankHeader,
              renderIndexPath: this.renderIndexPath,
              onLoading: this.onEndReach,
              heightForIndexPath: () => 270,
              allLoaded: isAllLoaded,
              loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
              refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
              onRefresh: () => {
                setTimeout(() => {
                  return this.refreshData();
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

  const ConnectedGameSearchScreen = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
    }),
    {
      games: gamesModule.games,
    }
  )(GameSearchScreen);
  e.default = ConnectedGameSearchScreen;
}
