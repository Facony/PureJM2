/*!
 * module 2043
 * deps: [1,440,58,155,156,157,159,162,55,2,1600,730,1621,718,729,1418,410,2044,650,1628,2045,805,1629,651,808,655,648]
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
  const FastImage = interopDefault(r(d[11])).default;
  const listFooterComponents = r(d[12]);
  const windowDimensions = interopDefault(r(d[13])).default;
  const colors = r(d[14]).colors;
  const BannerCarousel = interopDefault(r(d[15])).default;
  const reactRedux = r(d[16]);
  const videoActions = r(d[17]);
  const endpoints = r(d[18]);
  const utils = interopDefault(r(d[19])).default;
  const VideoListItem = interopDefault(r(d[20])).default;
  const LoadingSpinner = interopDefault(r(d[21])).default;
  const AdBanner = interopDefault(r(d[22])).default;
  const lang = r(d[23]).lang;
  const AppHeader = interopDefault(r(d[24])).default;
  const theme = r(d[25]);
  const apiClient = interopDefault(r(d[26])).default;

  const listParams = {
    page: 1,
  };

  const styles = ReactNative.StyleSheet.create({
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTab: {
      height: 45,
      marginTop: 45,
      backgroundColor: colors.main,
      flexDirection: "row",
      paddingHorizontal: 5,
    },
    headerTabText: {
      color: "white",
    },
    headerTabButton: {
      margin: 5,
      marginHorizontal: 10,
      justifyContent: "center",
    },
    headerTabButtonActive: {
      borderBottomColor: colors.secondary,
      borderBottomWidth: 3,
    },
    active: {
      color: colors.secondary,
    },
    headerRight: {
      justifyContent: "center",
      width: "13%",
    },
    headerRightText: {
      color: colors.secondary,
      paddingLeft: 15,
      paddingTop: 10,
      paddingRight: 5,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    blockTitle: {
      borderLeftWidth: 4,
      borderLeftColor: colors.secondary,
      marginTop: 10,
    },
  });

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
      this.pressTag = (tag) => {
        const update = {};
        if (tag.video_type) {
          update.video_type = tag.video_type;
        }
        if (tag.search_query) {
          update.search_query = tag.search_query;
        }
        this.setState(update);
      };
      this.stopListLoading = async () => {
        await this.FlatListRef.endLoading();
      };
      this.onEndReach = () => {
        const props = this.props;
        const Videos = props.Videos;
        const videos = props.videos;
        const videoType = this.state.video_type;
        const searchQuery = this.state.search_query;
        if (this.state.isAllLoaded || Videos.isLoading) {
          return;
        }
        const loadedCount =
          Videos.videos == null ? undefined : Videos.videos.list.length;
        const total = Videos.videos == null ? undefined : Videos.videos.total;
        if (loadedCount >= parseInt(total, 10)) {
          this.setState({
            isAllLoaded: true,
          });
        } else {
          listParams.video_type = videoType;
          listParams.page += 1;
          listParams.search_query = searchQuery;
          videos(endpoints.API_VIDEOS_LIST, listParams, true, true);
        }
      };
      this.renderHeader = () => {
        const searchQuery = this.state.search_query;
        const videoType = this.state.video_type;
        const latestHanime = this.state.latestHanime;
        const nav = this.props.navigation;
        const isDarkMode = theme.isDarkMode();
        const categoryTitle =
          videoType === "movie"
            ? lang("成人小電影")
            : videoType === "mosaic"
            ? lang("馬賽克破壞版")
            : videoType === "cos"
            ? lang("COS片")
            : lang("H動漫");
        return React.createElement(
          ReactNative.View,
          {
            style: {
              width: "100%",
              height: "auto",
            },
          },
          React.createElement(BannerCarousel, {
            imageStyle: {
              height: (windowDimensions.window.width / 300) * 250,
            },
            data: {
              type: "img",
              group: "app_movies_top_banner",
              v: g.ad_cache_version,
            },
          }),
          videoType === "video" &&
            React.createElement(
              ReactNative.View,
              null,
              React.createElement(
                ReactNative.View,
                {
                  style: styles.blockTitle,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      {
                        marginLeft: 6,
                      },
                      isDarkMode && {
                        color: "white",
                      },
                    ],
                  },
                  lang("最新裏番")
                )
              ),
              React.createElement(
                ReactNative.ScrollView,
                {
                  horizontal: true,
                  showsHorizontalScrollIndicator: false,
                  style: {
                    paddingVertical: 10,
                  },
                  contentContainerStyle: {
                    paddingHorizontal: 3,
                  },
                },
                latestHanime.map((item, index) =>
                  React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      key: index,
                      onPress: () => {
                        nav.navigate("VideoView", {
                          id: item.id,
                          video_type: "video",
                        });
                      },
                      style: {
                        width: 0.32 * windowDimensions.window.width,
                        marginHorizontal: 3,
                      },
                    },
                    React.createElement(FastImage, {
                      source: {
                        uri: item.photo,
                      },
                      style: {
                        width: "100%",
                        aspectRatio: 0.6802030456852792,
                        borderRadius: 5,
                      },
                      resizeMode: "cover",
                    }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          fontSize: 13,
                          marginTop: 5,
                        },
                      },
                      item == null ? undefined : item.title
                    )
                  )
                )
              )
            ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.blockTitle,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    marginLeft: 6,
                  },
                  isDarkMode && {
                    color: "white",
                  },
                ],
              },
              categoryTitle,
              searchQuery ? " - " + searchQuery : ""
            )
          )
        );
      };
      this.renderIndexPath = (indexPath) => {
        const row = indexPath.row;
        const props = this.props;
        const Setting = props.Setting;
        const Videos = props.Videos;
        const videoType = this.state.video_type;
        const isDarkMode = g.darkMode === "1";
        if (row > 0 && row % 5 == 0) {
          return React.createElement(
            ReactNative.View,
            {
              style: {
                paddingTop: 0,
                marginBottom: 5,
              },
            },
            React.createElement(AdBanner, {
              width: windowDimensions.window.width,
              height: (windowDimensions.window.width / 728) * 90,
              group: "app_movies_ten",
            })
          );
        }
        const groupedVideos = utils.modifyData(Videos.videos.list, 2);
        const cards =
          groupedVideos &&
          groupedVideos[row] &&
          groupedVideos[row].map((item, index) =>
            React.createElement(VideoListItem, {
              pressTag: this.pressTag,
              Setting,
              key: index,
              data: item,
              video_type: videoType,
              containerStyle: isDarkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {
                    backgroundColor: "white",
                  },
              titleStyle: isDarkMode
                ? {
                    color: colors.textPrimaryDark,
                  }
                : {},
            })
          );
        return React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              padding: 6,
            },
          },
          cards
        );
      };
      this.initData = () => {
        const props = this.props;
        const nav = props.navigation;
        const videos = props.videos;
        const state = this.state;
        const videoType = state.video_type;
        const searchQuery = state.search_query;
        const showStatusBar = state.showStatusBar;
        const latestHanime = state.latestHanime;
        videos(
          endpoints.API_VIDEOS_LIST,
          {
            page: 1,
            video_type: videoType,
            search_query: searchQuery,
          },
          true
        );
        this._unsubscribe = nav.addListener("focus", () => {
          this.setState(
            {
              showStatusBar: !showStatusBar,
              showBanner: false,
            },
            () => {
              setTimeout(() => {
                this.setState({
                  showStatusBar: !showStatusBar,
                  showBanner: true,
                });
              }, 100);
            }
          );
        });
        if (videoType === "video" && !latestHanime.length) {
          apiClient.fetchGet(endpoints.API_LATEST_H_ANIME, {}, (response) => {
            this.setState({
              latestHanime: response.data,
            });
          });
        }
      };
    }

    componentDidUpdate(prevProps, prevState) {
      const route = this.props.route;
      const Videos = this.props.Videos;
      if (!Videos.isLoading) {
        const state = this.state;
        const videoType = state.video_type;
        const searchQuery = state.search_query;
        const prevVideoType = prevState.video_type;
        const prevQuery = prevState.search_query;
        if (videoType !== prevVideoType || searchQuery !== prevQuery) {
          this.initData();
        }
        const params = route.params != null ? route.params : {};
        if (
          (params.video_type !== undefined ||
            params.search_query !== undefined) &&
          !(
            params.video_type === videoType &&
            params.search_query === searchQuery
          )
        ) {
          this.setState(
            {
              video_type: params.video_type || videoType,
              search_query:
                params.video_type !== videoType ? "" : params.search_query,
            },
            this.initData
          );
        }
      }
      if (
        Videos.isLoadMore &&
        prevProps.Videos.isLoading &&
        !Videos.isLoading
      ) {
        this.stopListLoading();
      }
    }

    componentDidMount() {
      this.initData();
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
