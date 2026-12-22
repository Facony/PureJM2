/*!
 * module 2139
 * deps: [1,440,155,156,157,159,162,55,1630,2,730,2048,650,410,2044,805,2045,1424,729,1629,718,649,651,648,655,679]
 */
export default function __module_2139__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const WebView = r(d[8]).WebView;
  const ReactNative = r(d[9]);
  const FastImage = interopDefault(r(d[10])).default;
  const Header = interopDefault(r(d[11])).default;
  const apiConfig = r(d[12]);
  const reactRedux = r(d[13]);
  const videoActions = r(d[14]);
  const Loading = interopDefault(r(d[15])).default;
  const VideoCard = interopDefault(r(d[16])).default;
  const ComicCard = interopDefault(r(d[17])).default;
  const colors = r(d[18]).colors;
  const AdBanner = interopDefault(r(d[19])).default;
  const Dimensions = interopDefault(r(d[20])).default;
  const appVersion = r(d[21]);
  const lang = r(d[22]).lang;
  const apiClient = interopDefault(r(d[23])).default;
  const utils = r(d[24]);
  const sign = r(d[25]);

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    container: {
      flex: 1,
      backgroundColor: "white",
    },
    title: {
      padding: 10,
      backgroundColor: "white",
    },
    introRowContainer: {
      padding: 10,
    },
    introFlexRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      paddingVertical: 5,
    },
    introRowTitle: {
      fontWeight: "bold",
      fontSize: 15,
      marginRight: 5,
    },
    introRowTag: {
      color: "#7F7F7F",
      borderWidth: 1,
      borderColor: "#7F7F7F",
      marginRight: 10,
      padding: 5,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 12,
      overflow: "hidden",
    },
    introRowTagNoBorder: {
      color: "#7F7F7F",
      fontSize: 14,
      marginLeft: 5,
    },
    moreContainer: {
      paddingHorizontal: 5,
      paddingVertical: 10,
      marginVertical: 20,
      backgroundColor: "white",
    },
    moreText: {
      paddingLeft: 5,
      marginBottom: 10,
    },
    fullUrlView: {
      width: "100%",
      height: 50,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: colors.secondary,
    },
  });

  // 视频详情页：模板 WebView、高清播放入口、视频元信息与标签、系列影片、原作漫画、相关视频及广告位。
  class MovieDetailPage extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        showStatusBar: true,
        showBanner: true,
        showAd: true,
      };
      this.handleBackButtonClick = () => {
        this.setState({
          showAd: false,
        });
      };
      this.onPressHDBtn = (url) => {
        ReactNative.Linking.openURL(url);
        ReactNative.AsyncStorage.getItem("movie_url_check")
          .then(async (cachedTimestamp) => {
            const now = Date.now();
            if (
              cachedTimestamp &&
              !(now - parseInt(cachedTimestamp, 10) >= 3600000)
            ) {
              return;
            }
            const newTimestamp = Date.now().toString();
            try {
              await ReactNative.AsyncStorage.setItem(
                "movie_url_check",
                newTimestamp
              );
            } catch (error) {
              console.error("無法記錄時間戳：", error);
            }
            const response = await fetch(url);
            const responseText = JSON.stringify(response);
            if (response.status !== 200) {
              apiClient.fetchPost(apiConfig.API_ERROR_LOG, {
                message: responseText + ", " + encodeURIComponent(url),
                user_agent: g.ua,
              });
            }
          })
          .catch((error) => {
            console.error("發生錯誤：", error);
          });
      };
    }

    componentDidMount() {
      const props = this.props;
      const video = props.video;
      const route = props.route;
      const navigation = props.navigation;
      video(
        apiConfig.API_VIDEO_INFO,
        {
          id: route.params.id,
          video_type: route.params.video_type,
        },
        true
      );
      this._unsubscribe = navigation.addListener("focus", () => {
        this.setState(
          {
            showStatusBar: !this.state.showStatusBar,
            showBanner: false,
          },
          () => {
            setTimeout(() => {
              this.setState({
                showStatusBar: !this.state.showStatusBar,
                showBanner: true,
              });
            }, 100);
          }
        );
      });
      ReactNative.BackHandler.addEventListener(
        "hardwareBackPress",
        this.handleBackButtonClick
      );
    }

    componentWillUnmount() {
      this._unsubscribe();
      ReactNative.BackHandler.removeEventListener(
        "hardwareBackPress",
        this.handleBackButtonClick
      );
    }

    componentDidUpdate(prevProps) {
      if (prevProps.route.params.id !== this.props.route.params.id) {
        const props = this.props;
        const video = props.video;
        const route = props.route;
        video(
          apiConfig.API_VIDEO_INFO,
          {
            id: route.params.id,
            video_type: route.params.video_type,
          },
          true
        );
      }
    }

    render() {
      const props = this.props;
      const Videos = props.Videos;
      const Setting = props.Setting;
      const showStatusBar = this.state.showStatusBar;
      const params = this.props.route.params;
      const videoId = params.id;
      const videoType = params.video_type;
      const windowWidth = ReactNative.Dimensions.get("window").width;
      const videoInfo = Videos.video == null ? undefined : Videos.video.video;
      const channel = videoInfo == null ? undefined : videoInfo.channel;
      const relatedVideos =
        Videos.video == null ? undefined : Videos.video.related_videos;
      const videoSeries =
        Videos.video == null ? undefined : Videos.video.videoSeries;
      const originalManga =
        Videos.video == null ? undefined : Videos.video.originalManga;
      const now = new Date();
      const utcDate = new Date(now.toUTCString());
      const timestamp = Math.floor(utcDate.getTime() / 1000);
      const videoUrl =
        "https://" +
        g.api_host +
        "/video_template?id=" +
        videoId +
        "&video_type=" +
        videoType;
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        Videos.isVideoLoading || !videoInfo
          ? React.createElement(Loading, null)
          : React.createElement(
              ReactNative.View,
              {
                style: [styles.container],
              },
              showStatusBar &&
                React.createElement(ReactNative.StatusBar, {
                  backgroundColor: "rgba(50, 50, 50,1)",
                  translucent: true,
                  barStyle: "light-content",
                  hidden: false,
                }),
              React.createElement(Header, {
                handleBackButtonClick: this.handleBackButtonClick,
                title: videoInfo.title,
              }),
              React.createElement(
                ReactNative.ScrollView,
                {
                  style: [
                    {
                      paddingTop: 0,
                      backgroundColor: colors.primary,
                    },
                    utils.isDarkMode() && {
                      backgroundColor: colors.primaryDark,
                    },
                  ],
                },
                this.state.showAd &&
                  React.createElement(WebView, {
                    source: {
                      uri: videoUrl,
                      headers: {
                        Tokenparam: timestamp + "," + appVersion.version,
                        Token: sign(String(timestamp) + apiConfig.token),
                        "User-Agent": g.ua,
                      },
                    },
                    style: {
                      height: 300,
                      width: windowWidth,
                      resizeMode: "contain",
                      flex: 1,
                      overflow: "hidden",
                      backgroundColor: "transparent",
                      opacity: 0.99,
                    },
                    scalesPageToFit: false,
                    scrollEnable: false,
                    ref: (node) => (this.webViewRef = node),
                    javaScriptEnabled: true,
                    domStorageEnabled: true,
                    allowsFullscreenVideo: true,
                    showsHorizontalScrollIndicator: false,
                  }),
                !(videoType !== "movie" && channel === "13") &&
                  React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      onPress: () => this.onPressHDBtn(videoInfo.full_url),
                    },
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.fullUrlView,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            color: "white",
                            textAlign: "center",
                          },
                        },
                        lang("立即觀看 高畫質影片")
                      )
                    )
                  ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.introRowContainer,
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.introFlexRow,
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          {
                            color: "#7F7F7F",
                            fontSize: 14,
                          },
                          utils.isDarkMode() && {
                            color: colors.textPrimaryDark,
                          },
                        ],
                      },
                      videoInfo.date ? videoInfo.date + " · " : "",
                      lang("觀看次數:") + (videoInfo.view || 0)
                    )
                  ),
                  videoInfo.factory !== "" &&
                    videoInfo.factory &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.introFlexRow,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.introRowTitle,
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("廠商 :")
                      ),
                      videoInfo.factory !== "" &&
                        (videoInfo.factory !== "無資料"
                          ? React.createElement(
                              ReactNative.TouchableOpacity,
                              {
                                onPress: () =>
                                  this.props.navigation.navigate("VideoList", {
                                    search_query: videoInfo.factory,
                                    video_type: videoType,
                                  }),
                              },
                              React.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    styles.introRowTag,
                                    utils.isDarkMode() && {
                                      backgroundColor: colors.backgroundDark,
                                    },
                                  ],
                                },
                                videoInfo.factory
                              )
                            )
                          : React.createElement(
                              ReactNative.Text,
                              {
                                style: [
                                  styles.introRowTagNoBorder,
                                  utils.isDarkMode() && {
                                    backgroundColor: colors.backgroundDark,
                                  },
                                ],
                              },
                              videoInfo.factory
                            ))
                    ),
                  Boolean(videoInfo.girls) &&
                    videoInfo.girls.length > 0 &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.introFlexRow,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.introRowTitle,
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("女優 :")
                      ),
                      videoInfo.girls.map((name, index) =>
                        name !== "無資料"
                          ? React.createElement(
                              ReactNative.TouchableOpacity,
                              {
                                key: index,
                                onPress: () =>
                                  this.props.navigation.navigate("VideoList", {
                                    search_query: name,
                                    video_type: videoType,
                                  }),
                              },
                              React.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    styles.introRowTag,
                                    utils.isDarkMode() && {
                                      backgroundColor: colors.backgroundDark,
                                    },
                                  ],
                                },
                                name
                              )
                            )
                          : React.createElement(
                              ReactNative.Text,
                              {
                                key: index,
                                style: [
                                  styles.introRowTagNoBorder,
                                  utils.isDarkMode() && {
                                    backgroundColor: colors.backgroundDark,
                                  },
                                ],
                              },
                              name
                            )
                      )
                    ),
                  Boolean(videoInfo.works) &&
                    videoInfo.works.length > 0 &&
                    videoInfo.works.some((work) => work.trim() !== "") &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.introFlexRow,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.introRowTitle,
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("作品 :")
                      ),
                      videoInfo.works.map((work, index) =>
                        work
                          ? React.createElement(
                              ReactNative.TouchableOpacity,
                              {
                                key: index,
                                onPress: () =>
                                  this.props.navigation.navigate("VideoList", {
                                    search_query: work,
                                    video_type: videoType,
                                  }),
                              },
                              React.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    styles.introRowTag,
                                    utils.isDarkMode() && {
                                      backgroundColor: colors.backgroundDark,
                                    },
                                  ],
                                },
                                work
                              )
                            )
                          : null
                      )
                    ),
                  Boolean(videoInfo.characters) &&
                    videoInfo.characters.length > 0 &&
                    videoInfo.characters.some(
                      (character) => character.trim() !== ""
                    ) &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.introFlexRow,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.introRowTitle,
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("角色 :")
                      ),
                      videoInfo.characters.map((character, index) =>
                        character
                          ? React.createElement(
                              ReactNative.TouchableOpacity,
                              {
                                key: index,
                                onPress: () =>
                                  this.props.navigation.navigate("VideoList", {
                                    search_query: character,
                                    video_type: videoType,
                                  }),
                              },
                              React.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    styles.introRowTag,
                                    utils.isDarkMode() && {
                                      backgroundColor: colors.backgroundDark,
                                    },
                                  ],
                                },
                                character
                              )
                            )
                          : null
                      )
                    ),
                  videoInfo.description && videoInfo.description.length > 0
                    ? React.createElement(
                        ReactNative.View,
                        {
                          style: styles.introFlexRow,
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.introRowTitle,
                              utils.isDarkMode() && {
                                color: colors.textPrimaryDark,
                              },
                            ],
                          },
                          lang("描述 :")
                        ),
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: styles.introRowTagNoBorder,
                          },
                          videoInfo.description
                        )
                      )
                    : null,
                  videoInfo.tags &&
                    videoInfo.tags.length > 0 &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.introFlexRow,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.introRowTitle,
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("標籤 :")
                      ),
                      videoInfo.tags.map((tag, index) =>
                        React.createElement(
                          ReactNative.TouchableOpacity,
                          {
                            style: {
                              marginBottom: 5,
                            },
                            key: index,
                            onPress: () =>
                              this.props.navigation.navigate("VideoList", {
                                search_query: tag,
                                video_type: videoType,
                              }),
                          },
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: [
                                styles.introRowTag,
                                utils.isDarkMode() && {
                                  color: colors.textPrimaryDark,
                                  backgroundColor: colors.backgroundDark,
                                },
                              ],
                            },
                            "#" + tag
                          )
                        )
                      )
                    )
                ),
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
                            Setting.info.img_host +
                            seriesItem.photo +
                            g.ad_cache_version;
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
                                this.props.navigation.navigate("VideoView", {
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
                                height:
                                  ((Dimensions.window.width / 2.5) * 9) / 16,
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
                (originalManga == null ? undefined : originalManga.length) >
                  0 &&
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
                (relatedVideos == null ? undefined : relatedVideos.length) >
                  0 &&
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
                  ),
                this.state.showAd &&
                  React.createElement(
                    ReactNative.View,
                    null,
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row",
                        },
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            width: "50%",
                          },
                        },
                        React.createElement(AdBanner, {
                          width: 0.5 * Dimensions.window.width,
                          height: ((0.5 * Dimensions.window.width) / 300) * 250,
                          group: "app_movie_bottom_left_1",
                        })
                      ),
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            width: "50%",
                          },
                        },
                        React.createElement(AdBanner, {
                          width: 0.5 * Dimensions.window.width,
                          height: ((0.5 * Dimensions.window.width) / 300) * 250,
                          group: "app_movie_bottom_right_1",
                        })
                      )
                    ),
                    React.createElement(AdBanner, {
                      width: Dimensions.window.width,
                      height: (Dimensions.window.width / 728) * 90,
                      group: "app_movie_bottom_center",
                    }),
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row",
                        },
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            width: "50%",
                          },
                        },
                        React.createElement(AdBanner, {
                          width: 0.5 * Dimensions.window.width,
                          height: ((0.5 * Dimensions.window.width) / 300) * 250,
                          group: "app_movie_bottom_left_2",
                        })
                      ),
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            width: "50%",
                          },
                        },
                        React.createElement(AdBanner, {
                          width: 0.5 * Dimensions.window.width,
                          height: ((0.5 * Dimensions.window.width) / 300) * 250,
                          group: "app_movie_bottom_right_2",
                        })
                      )
                    )
                  ),
                this.state.showAd &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        marginTop: 10,
                      },
                    },
                    React.createElement(AdBanner, {
                      width: Dimensions.window.width,
                      height: (Dimensions.window.width / 300) * 250,
                      group: "app_movie_bottom",
                    })
                  )
              ),
              React.createElement(AdBanner, {
                width: Dimensions.window.width,
                height: (Dimensions.window.width / 728) * 90,
                group: "app_movie_fixed_bottom",
                isCanClose: true,
              })
            )
      );
    }
  }

  const ConnectedMovieDetailPage = reactRedux.connect(
    (state) => ({
      Videos: state.Videos,
      Setting: state.Setting,
    }),
    {
      video: videoActions.video,
    }
  )(MovieDetailPage);
  e.default = ConnectedMovieDetailPage;
}
