/*!
 * module 2222
 * deps: [1,55,2,730,718,729,1418,2045,1629,651,808,1628,2219]
 */
export default function __module_2222__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const FastImage = interopDefault(r(d[3])).default;
  const windowDimensions = interopDefault(r(d[4])).default;
  const colors = r(d[5]).colors;
  const BannerCarousel = interopDefault(r(d[6])).default;
  const VideoListItem = interopDefault(r(d[7])).default;
  const AdBanner = interopDefault(r(d[8])).default;
  const lang = r(d[9]).lang;
  const theme = r(d[10]);
  const utils = interopDefault(r(d[11])).default;
  const { styles } = r(d[12]);

  // 视频列表页渲染：顶部 Banner、最新里番横滑、区块标题，以及两列视频卡片与广告位。
  const renderHeader = (ctx) => {
    const searchQuery = ctx.state.search_query;
    const videoType = ctx.state.video_type;
    const latestHanime = ctx.state.latestHanime;
    const nav = ctx.props.navigation;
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

  const renderIndexPath = (ctx, indexPath) => {
    const row = indexPath.row;
    const props = ctx.props;
    const Setting = props.Setting;
    const Videos = props.Videos;
    const videoType = ctx.state.video_type;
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
          pressTag: ctx.pressTag,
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

  e.renderHeader = renderHeader;
  e.renderIndexPath = renderIndexPath;
}
