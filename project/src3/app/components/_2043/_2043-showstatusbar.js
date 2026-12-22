/*!
 * module 2043
 * deps: [1,440,58,155,156,157,159,162,55,2,1600,730,1621,718,729,1418,410,2044,650,1628,2045,805,1629,651,808,655,648,2219,2220,2221,2222]
 */
export default function __module_2043__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[8]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[9]);
  const largeList = r(d[10]);
  const listFooterComponents = r(d[12]);
  const windowDimensions = interopDefault(r(d[13])).default;
  const colors = r(d[14]).colors;
  const reactRedux = r(d[16]);
  const videoActions = r(d[17]);
  const utils = interopDefault(r(d[19])).default;
  const LoadingSpinner = interopDefault(r(d[21])).default;
  const AdBanner = interopDefault(r(d[22])).default;
  const lang = r(d[23]).lang;
  const AppHeader = interopDefault(r(d[24])).default;

  const { styles } = r(d[27]);
  const { pressTag, stopListLoading, onEndReach } = r(d[28]);
  const { initData, didUpdate, didMount } = r(d[29]);
  const { renderHeader, renderIndexPath } = r(d[30]);

  // 视频列表页：顶部横幅、最新里番横滑区、成人小电影/马赛克/H动漫/COS 分类 Tab 与分页列表。
  class VideoListScreen extends React.Component {
    constructor(props) {
      super(props);
      const params = props.route == null ? undefined : props.route.params;
      this.state = {
        showStatusBar: true,
        isAllLoaded: false,
        showBanner: true,
        video_type:
          params == null || params.video_type == null
            ? "movie"
            : params.video_type,
        search_query:
          params == null || params.search_query == null
            ? ""
            : params.search_query,
        latestHanime: [],
      };
      this.pressTag = (tag) => pressTag(this, tag);
      this.stopListLoading = async () => stopListLoading(this);
      this.onEndReach = () => onEndReach(this);
      this.renderHeader = () => renderHeader(this);
      this.renderIndexPath = (indexPath) => renderIndexPath(this, indexPath);
      this.initData = () => initData(this);
    }

    componentDidUpdate(prevProps, prevState) {
      didUpdate(this, prevProps, prevState);
    }

    componentDidMount() {
      didMount(this);
    }

    render() {
      const state = this.state;
      const isAllLoaded = state.isAllLoaded;
      const videoType = state.video_type;
      const searchQuery = state.search_query;
      const props = this.props;
      const Videos = props.Videos;
      const route = props.route;
      const list =
        Videos == null || Videos.videos == null
          ? undefined
          : Videos.videos.list;
      const data = [
        {
          items: utils.modifyData(list, 2),
        },
      ];
      const isDarkMode = g.darkMode === "1";
      const tabs = [
        {
          label: lang("成人小電影"),
          videoType: "movie",
          query: "",
        },
        {
          label: lang("馬賽克破壞版"),
          videoType: "movie",
          query: lang("馬賽克破壞版"),
        },
        {
          label: lang("H動漫"),
          videoType: "video",
          query: "",
        },
        {
          label: lang("COS片"),
          videoType: "cos",
          query: "",
        },
      ];
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: [
            {
              flex: 1,
            },
            route.params
              ? {
                  paddingTop:
                    ReactNative.Platform.OS === "android"
                      ? ReactNative.StatusBar.currentHeight
                      : 0,
                }
              : {},
            isDarkMode
              ? {
                  backgroundColor: colors.primaryDark,
                }
              : {},
          ],
        },
        React.createElement(ReactNative.StatusBar, {
          backgroundColor: colors.main,
          translucent: true,
          barStyle: "light-content",
          hidden: false,
        }),
        !route.params &&
          React.createElement(AppHeader, {
            backgroundOpacity: colors.main,
          }),
        !route.params &&
          React.createElement(
            ReactNative.View,
            {
              style: styles.headerTab,
            },
            tabs.map((tab) => {
              const label = tab.label;
              const tabVideoType = tab.videoType;
              const tabQuery = tab.query;
              const isActive =
                videoType === tabVideoType &&
                (tabQuery ? searchQuery === tabQuery : searchQuery === "");
              return React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: label,
                  onPress: () => {
                    return this.setState({
                      video_type: tabVideoType,
                      search_query: tabQuery,
                    });
                  },
                  style: [
                    styles.headerTabButton,
                    isActive ? styles.headerTabButtonActive : {},
                    {
                      color: colors.secondary,
                    },
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.headerTabText,
                      isActive ? styles.active : {},
                    ],
                    numberOfLines: 1,
                  },
                  label
                )
              );
            })
          ),
        !Videos.isLoadMore && Videos.isLoading
          ? React.createElement(LoadingSpinner, null)
          : React.createElement(largeList.LargeList, {
              style: {
                flex: 1,
              },
              ref: (listRef) => (this.FlatListRef = listRef),
              data,
              renderHeader: this.renderHeader,
              renderFooter: () =>
                React.createElement(
                  ReactNative.View,
                  null,
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        backgroundColor: "white",
                        padding: 10,
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          textAlign: "center",
                          color: colors.secondary,
                        },
                      },
                      lang("往上拉加載更多哦"),
                      "！"
                    )
                  ),
                  React.createElement(AdBanner, {
                    width: windowDimensions.window.width,
                    height: (windowDimensions.window.width / 300) * 250,
                    group: "app_movies_bottom",
                  })
                ),
              heightForIndexPath: (indexPath) => {
                const row = indexPath.row;
                const rowHeight =
                  row > 0 && row % 5 == 0
                    ? ReactNative.Platform.OS === "android"
                      ? 16.7 * ReactNative.PixelRatio.get()
                      : 24 * ReactNative.PixelRatio.get()
                    : 65 * ReactNative.PixelRatio.get();
                return row > 0 && row % 5 == 0
                  ? rowHeight
                  : rowHeight < 240
                  ? 240
                  : rowHeight;
              },
              renderIndexPath: this.renderIndexPath,
              loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
              allLoaded: isAllLoaded,
              onLoading: this.onEndReach,
              refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
              onRefresh: () => {
                setTimeout(() => {
                  return this.initData();
                }, 500);
              },
            }),
        React.createElement(AdBanner, {
          width: windowDimensions.window.width,
          height: (windowDimensions.window.width / 728) * 90,
          group: "app_movies_fixed_bottom",
          isCanClose: true,
        })
      );
    }
  }

  const ConnectedVideoListScreen = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
      Videos: state.Videos,
    }),
    {
      videos: videoActions.videos,
    }
  )(VideoListScreen);
  e.default = ConnectedVideoListScreen;
}
