/*!
 * module 2256
 * deps: [1,55,2,729,730,2044,1424,718,651,655,2190]
 */
export default function __module_2256__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const FastImage = interopDefault(r(d[4])).default;
  const VideoCard = interopDefault(r(d[5])).default;
  const ComicCard = interopDefault(r(d[6])).default;
  const Dimensions = interopDefault(r(d[7])).default;
  const lang = r(d[8]).lang;
  const utils = r(d[9]);
  const { styles } = r(d[10]);

  // 视频详情页关联内容渲染：系列影片、原作漫画与相关视频。
  const renderMovieRelatedSections = ({
    ctx,
    Setting,
    g,
    videoSeries,
    originalManga,
    relatedVideos,
    videoType,
    windowWidth,
  }) =>
    React.createElement(
      React.Fragment,
      null,
      (videoSeries == null ? undefined : videoSeries.length) > 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: styles.introRowContainer,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                borderColor: colors.tertiary,
                borderWidth: 1,
                borderRadius: 5,
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  backgroundColor: colors.tertiary,
                  padding: 10,
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      color: "white",
                      fontSize: 15,
                    },
                    utils.isDarkMode() && {
                      color: colors.textPrimaryDark,
                    },
                  ],
                },
                lang("系列影片")
              ),
              React.createElement(
                ReactNative.View,
                null,
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                      fontSize: 12,
                      marginTop: 5,
                    },
                  },
                  videoSeries.length + lang("部影片")
                )
              )
            ),
            React.createElement(ReactNative.View, null),
            React.createElement(
              ReactNative.ScrollView,
              {
                style: {
                  height: Dimensions.window.height / 5,
                },
                nestedScrollEnabled: true,
              },
              videoSeries.map((seriesItem, index) => {
                const photoUri =
                  Setting.info.img_host + seriesItem.photo + g.ad_cache_version;
                return React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    key: index,
                    style: {
                      flexDirection: "row",
                      padding: 10,
                      alignItems: "center",
                    },
                    onPress: () =>
                      ctx.props.navigation.navigate("VideoView", {
                        id: seriesItem.vid,
                        video_type: "video",
                      }),
                  },
                  React.createElement(FastImage, {
                    source: {
                      uri: photoUri,
                    },
                    style: {
                      width: Dimensions.window.width / 2.5,
                      height: ((Dimensions.window.width / 2.5) * 9) / 16,
                    },
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        {
                          marginLeft: 10,
                          color: colors.secondary,
                        },
                      ],
                    },
                    seriesItem.title
                  )
                );
              })
            )
          )
        ),
      (originalManga == null ? undefined : originalManga.length) > 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: [
              styles.moreContainer,
              utils.isDarkMode() && {
                backgroundColor: colors.backgroundDark,
              },
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.moreText,
                utils.isDarkMode() && {
                  color: colors.textPrimaryDark,
                },
              ],
            },
            lang("原作漫畫")
          ),
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
            },
            relatedVideos.map((comic, index) =>
              React.createElement(ComicCard, {
                item: comic,
                key: index,
              })
            )
          )
        ),
      (relatedVideos == null ? undefined : relatedVideos.length) > 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: [
              styles.moreContainer,
              utils.isDarkMode() && {
                backgroundColor: colors.backgroundDark,
              },
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.moreText,
                utils.isDarkMode() && {
                  color: colors.textPrimaryDark,
                },
              ],
            },
            lang("相關影片")
          ),
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
            },
            relatedVideos.map((item, index) =>
              React.createElement(VideoCard, {
                video_type: videoType,
                key: index,
                Setting,
                data: item,
                containerStyle: {
                  width: windowWidth / 3.1,
                  marginHorizontal: 5,
                },
                hiddenTags: true,
                imageStyle: {
                  height: 100,
                },
                titleStyle: [
                  {
                    fontSize: 13,
                  },
                  utils.isDarkMode() && {
                    color: colors.textPrimaryDark,
                  },
                ],
              })
            )
          )
        )
    );

  e.renderMovieRelatedSections = renderMovieRelatedSections;
}
