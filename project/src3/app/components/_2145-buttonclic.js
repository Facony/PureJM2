/*!
 * module 2145
 * deps: []
 */
export default function __module_2145__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const colors = r(d[8]).colors;
  const AppHeader = interopDefault(r(d[9])).default;
  const AdBanner = interopDefault(r(d[10])).default;
  const WebView = r(d[11]).WebView;
  const reactRedux = r(d[12]);
  const gameActions = r(d[13]);
  const endpoints = r(d[14]);
  const LoadingSpinner = interopDefault(r(d[15])).default;
  const lang = r(d[16]).lang;
  const animatedViewModule = r(d[17]);
  const Icon = interopDefault(r(d[18])).default;
  const navigation = r(d[19]);
  const likeActions = r(d[20]);
  const BrowserHelper = interopDefault(r(d[21])).default;
  const windowDimensions = interopDefault(r(d[22])).default;
  const FastImage = interopDefault(r(d[23])).default;

  const styles = ReactNative.StyleSheet.create({
    header: {
      borderWidth: 0.5,
      borderColor: "gray",
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-around",
    },
    headerItem: {
      borderColor: "#ececec",
      borderWidth: 0.5,
      padding: 7,
      flexGrow: 1,
      textAlign: "center",
      justifyContent: "center",
    },
    headerItemText: {
      textAlign: "center",
      color: "#7F7F7F",
    },
    introRowTags: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    introRowTag: {
      color: "#7F7F7F",
      marginTop: 10,
      marginRight: 7,
      padding: 5,
      paddingHorizontal: 10,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 13,
    },
    active: {
      backgroundColor: colors.secondary,
      color: "white",
    },
  });

  const safeAreaStyles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });

  // 游戏详情页：封面/标签/WebView 描述、下载链接、相关游戏横滑、四宫格与底部广告。
  class GameDetailScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.scrollViewRef = React.createRef({});
      this.handleBackButtonClick = () => {
        this.setState({
          showAd: false,
        });
      };
      this.initData = () => {
        const game = this.props.game;
        const gid = this.props.route.params.gid;
        game(endpoints.API_GAME_INFO + "/" + gid, true);
      };
      this.onWebViewMessage = (event) => {
        this.setState({
          webViewHeight: Number(event.nativeEvent.data),
        });
      };
      this.injectJS = () =>
        "\n\n            setTimeout(function () {\n                window.ReactNativeWebView.postMessage(document.getElementById('blog_content').offsetHeight);\n            }, 500);\n            ";
      this.state = {
        showAd: true,
      };
    }

    componentDidMount() {
      const nav = this.props.navigation;
      this.initData();
      this._unsubscribe = nav.addListener("focus", () => {
        this.setState(
          {
            reload: true,
          },
          () => {
            setTimeout(() => {
              this.setState({
                reload: false,
                showAd: true,
              });
            }, 100);
          }
        );
      });
      nav.addListener("blur", () => {
        this.setState({
          showAd: false,
        });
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

    render() {
      const windowSize = ReactNative.Dimensions.get("window");
      const windowWidth = windowSize.width;
      const props = this.props;
      const Blogs = props.Blogs;
      const Setting = props.Setting;
      const route = props.route;
      const game = Blogs.game;
      const gid = route.params.gid;
      const gameInfo = game == null ? undefined : game.info;
      const relatedGames = game == null ? undefined : game.related_games;
      const isDarkMode = g.darkMode === "1";
      const textColor = isDarkMode ? colors.textPrimaryDark : "black";
      const backgroundColor = isDarkMode ? colors.backgroundDark : "white";
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: safeAreaStyles.AndroidSafeArea,
        },
        React.createElement(
          ReactNative.View,
          {
            style: [
              {
                flex: 1,
                backgroundColor: colors.primary,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.primaryDark,
                  }
                : {},
            ],
          },
          this.state.reload || Blogs.isGameLoading || !gameInfo
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(
                React.Fragment,
                null,
                React.createElement(AppHeader, {
                  handleBackButtonClick: this.handleBackButtonClick,
                  headerStyle: {
                    marginBottom: 10,
                  },
                  title: gameInfo.title,
                  rightButtonIcon: "ellipsis-h",
                  rightButtonIconStyle: {
                    color: "white",
                  },
                  rightButtonFunction: () =>
                    BrowserHelper.open({
                      title: gameInfo.title,
                      url:
                        "https://" +
                        Setting.info.main_web_host +
                        "/game/" +
                        gid,
                    }),
                }),
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      {
                        top: 55,
                        position: "absolute",
                        zIndex: 1,
                        width: windowWidth,
                        backgroundColor: "white",
                      },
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
                      style: {
                        padding: 10,
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        numberOfLines: 2,
                        style: [
                          {
                            fontSize: 15,
                          },
                          isDarkMode
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
                        ],
                      },
                      gameInfo == null ? undefined : gameInfo.title
                    ),
                    React.createElement(
                      ReactNative.ScrollView,
                      {
                        showsHorizontalScrollIndicator: false,
                        horizontal: true,
                      },
                      gameInfo.categories.name &&
                        React.createElement(
                          ReactNative.TouchableOpacity,
                          {
                            disabled: true,
                          },
                          React.createElement(
                            ReactNative.View,
                            {
                              style: styles.introRowTags,
                            },
                            React.createElement(
                              ReactNative.Text,
                              {
                                style: [styles.introRowTag, styles.active],
                              },
                              gameInfo.categories.name
                            )
                          )
                        ),
                      (gameInfo == null ? undefined : gameInfo.tags) !== "" &&
                        (gameInfo == null ? undefined : gameInfo.tags)
                          .split(",")
                          .map((tag, index) =>
                            React.createElement(
                              ReactNative.TouchableOpacity,
                              {
                                disabled: true,
                                key: index,
                              },
                              React.createElement(
                                ReactNative.View,
                                {
                                  style: styles.introRowTags,
                                },
                                React.createElement(
                                  ReactNative.Text,
                                  {
                                    style: [
                                      styles.introRowTag,
                                      {
                                        fontWeight: "bold",
                                      },
                                    ],
                                  },
                                  tag
                                )
                              )
                            )
                          )
                    )
                  )
                ),
                React.createElement(
                  ReactNative.ScrollView,
                  {
                    ref: (scrollView) => (this.scrollViewRef = scrollView),
                    onContentSizeChange: (contentWidth, contentHeight) =>
                      this.setState({
                        height: contentHeight,
                      }),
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
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: [
                        {
                          backgroundColor: "white",
                          padding: 15,
                          marginTop:
                            ReactNative.Platform.OS === "android"
                              ? (gameInfo == null
                                  ? undefined
                                  : gameInfo.tags) !== ""
                                ? 85
                                : 50
                              : (gameInfo == null
                                  ? undefined
                                  : gameInfo.tags) !== ""
                              ? 75
                              : 40,
                        },
                        isDarkMode
                          ? {
                              backgroundColor: colors.backgroundDark,
                            }
                          : {},
                      ],
                    },
                    React.createElement(FastImage, {
                      source: {
                        uri: gameInfo.photo,
                      },
                      style: {
                        width: windowDimensions.window.width - 30,
                        height: 200,
                      },
                      resizeMode: "contain",
                    }),
                    this.state.showAd &&
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            height: this.state.webViewHeight,
                          },
                        },
                        React.createElement(WebView, {
                          style: {
                            flex: 1,
                            overflow: "hidden",
                            backgroundColor: "transparent",
                            opacity: 0.99,
                          },
                          containerStyle: [
                            isDarkMode
                              ? {
                                  backgroundColor: "black",
                                }
                              : {},
                          ],
                          originWhitelist: ["*"],
                          source: {
                            html:
                              '<meta name="viewport" content="width=device-width, initial-scale=1.0"><style>img{height:auto !important} p{color:' +
                              textColor +
                              " !important} div{color:" +
                              textColor +
                              " !important} body{background-color:" +
                              backgroundColor +
                              " !important} a{color:" +
                              colors.secondary +
                              " !important}</style><div>" +
                              gameInfo.description +
                              "</div>",
                          },
                          injectedJavaScript:
                            "window.ReactNativeWebView.postMessage(document.documentElement.scrollHeight)",
                          onMessage: this.onWebViewMessage,
                        })
                      ),
                    this.state.webViewHeight !== undefined &&
                      (gameInfo == null
                        ? undefined
                        : gameInfo.download_link
                            .split(",")
                            .map((link, index) =>
                              React.createElement(
                                ReactNative.View,
                                {
                                  style: {
                                    marginTop: 20,
                                  },
                                },
                                React.createElement(ReactNative.Button, {
                                  color: colors.secondary,
                                  style: {
                                    width: 100,
                                  },
                                  onPress: () =>
                                    ReactNative.Linking.openURL(link),
                                  title: lang(
                                    gameInfo == null
                                      ? undefined
                                      : gameInfo.download_title.split(",")[
                                          index
                                        ]
                                  ),
                                })
                              )
                            )),
                    this.state.webViewHeight === undefined &&
                      React.createElement(ReactNative.ActivityIndicator, {
                        size: "small",
                        style: {
                          marginTop: 10,
                          justifyContent: "center",
                        },
                        color: isDarkMode ? colors.primary : colors.main,
                      })
                  ),
                  relatedGames &&
                    relatedGames.length > 0 &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: [
                          {
                            backgroundColor: "white",
                            margin: 10,
                            padding: 10,
                          },
                          isDarkMode
                            ? {
                                backgroundColor: colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            {
                              fontSize: 14,
                              marginHorizontal: 10,
                              marginBottom: 10,
                            },
                            isDarkMode
                              ? {
                                  color: colors.textPrimaryDark,
                                }
                              : {},
                          ],
                        },
                        lang("相關遊戲")
                      ),
                      React.createElement(
                        ReactNative.ScrollView,
                        {
                          horizontal: true,
                          showsHorizontalScrollIndicator: false,
                        },
                        relatedGames.map((relatedGame) =>
                          React.createElement(
                            ReactNative.TouchableOpacity,
                            {
                              onPress: () => {
                                navigation.push("GameView", {
                                  gid: relatedGame.GID,
                                });
                              },
                              style: {
                                width: 0.7 * windowDimensions.window.width,
                                paddingHorizontal: 10,
                              },
                            },
                            React.createElement(FastImage, {
                              source: {
                                uri: relatedGame.photo,
                              },
                              style: {
                                width: "100%",
                                height: 120,
                                borderRadius: 8,
                              },
                              resizeMode: "stretch",
                            }),
                            React.createElement(
                              ReactNative.View,
                              {
                                style: {
                                  paddingTop: 5,
                                  width: "100%",
                                },
                              },
                              React.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    isDarkMode
                                      ? {
                                          color: "white",
                                        }
                                      : {},
                                  ],
                                  numberOfLines: 1,
                                },
                                relatedGame.title
                              ),
                              React.createElement(
                                ReactNative.View,
                                {
                                  style: {
                                    flexDirection: "row",
                                    width: "100%",
                                  },
                                },
                                React.createElement(
                                  ReactNative.Text,
                                  {
                                    style: {
                                      paddingTop: 2,
                                      color: colors.secondary,
                                      flex: 1,
                                    },
                                    numberOfLines: 1,
                                  },
                                  relatedGame.tags
                                )
                              )
                            )
                          )
                        )
                      ),
                      React.createElement(
                        animatedViewModule.View,
                        {
                          useNativeDriver: true,
                          animation: "slideInRight",
                          iterationCount: "infinite",
                          direction: "alternate",
                          style: {
                            position: "absolute",
                            right: 10,
                            top: "50%",
                          },
                        },
                        React.createElement(Icon, {
                          name: "angle-right",
                          size: 25,
                          color: colors.secondary,
                        })
                      )
                    ),
                  this.state.showAd &&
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
                          width: 0.5 * windowDimensions.window.width,
                          height:
                            ((0.5 * windowDimensions.window.width) / 300) * 250,
                          group: "app_blog_bottom_left_1",
                        }),
                        React.createElement(AdBanner, {
                          width: 0.5 * windowDimensions.window.width,
                          height:
                            ((0.5 * windowDimensions.window.width) / 300) * 250,
                          group: "app_blog_bottom_left_2",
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
                          width: 0.5 * windowDimensions.window.width,
                          height:
                            ((0.5 * windowDimensions.window.width) / 300) * 250,
                          group: "app_blog_bottom_right_1",
                        }),
                        React.createElement(AdBanner, {
                          width: 0.5 * windowDimensions.window.width,
                          height:
                            ((0.5 * windowDimensions.window.width) / 300) * 250,
                          group: "app_blog_bottom_right_2",
                        })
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
                        width: windowDimensions.window.width,
                        height: (windowDimensions.window.width / 300) * 250,
                        group: "app_blog_bottom",
                      })
                    )
                )
              ),
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_blog_fixed_bottom",
            isCanClose: true,
          })
        )
      );
    }
  }

  const ConnectedGameDetailScreen = reactRedux.connect(
    (state) => {
      const Forum = state.Forum;
      return {
        Setting: state.Setting,
        Blogs: state.Blogs,
        Favorite: state.Favorite,
        Forum,
      };
    },
    {
      blog: gameActions.blog,
      like: likeActions.like,
      game: gameActions.game,
    }
  )(GameDetailScreen);
  e.default = ConnectedGameDetailScreen;
}