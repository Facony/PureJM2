/*!
 * module 2240
 * deps: [1,55,2,729,2048,1629,1630,805,651,829,810,825,1425,2062,718,730,2217]
 */
export default function __module_2240__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const AppHeader = interopDefault(r(d[4])).default;
  const AdBanner = interopDefault(r(d[5])).default;
  const WebView = r(d[6]).WebView;
  const LoadingSpinner = interopDefault(r(d[7])).default;
  const lang = r(d[8]).lang;
  const animatedViewModule = r(d[9]);
  const Icon = interopDefault(r(d[10])).default;
  const navigation = r(d[11]);
  const BrowserHelper = interopDefault(r(d[13])).default;
  const windowDimensions = interopDefault(r(d[14])).default;
  const FastImage = interopDefault(r(d[15])).default;
  const { styles, safeAreaStyles } = r(d[16]);

  // 游戏详情页渲染：头部、封面/标签/WebView 描述、下载链接、相关游戏横滑、底部广告与加载态。
  const renderGameDetail = (ctx) => {
    const windowSize = ReactNative.Dimensions.get("window");
    const windowWidth = windowSize.width;
    const props = ctx.props;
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
        ctx.state.reload || Blogs.isGameLoading || !gameInfo
          ? React.createElement(LoadingSpinner, null)
          : React.createElement(
              React.Fragment,
              null,
              React.createElement(AppHeader, {
                handleBackButtonClick: ctx.handleBackButtonClick,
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
                      "https://" + Setting.info.main_web_host + "/game/" + gid,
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
                  ref: (scrollView) => (ctx.scrollViewRef = scrollView),
                  onContentSizeChange: (contentWidth, contentHeight) =>
                    ctx.setState({
                      height: contentHeight,
                    }),
                  onScroll: ReactNative.Animated.event(
                    [
                      {
                        nativeEvent: {
                          contentOffset: {
                            y: ctx.scroll,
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
                            ? (gameInfo == null ? undefined : gameInfo.tags) !==
                              ""
                              ? 85
                              : 50
                            : (gameInfo == null ? undefined : gameInfo.tags) !==
                              ""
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
                  ctx.state.showAd &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          height: ctx.state.webViewHeight,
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
                        onMessage: ctx.onWebViewMessage,
                      })
                    ),
                  ctx.state.webViewHeight !== undefined &&
                    (gameInfo == null
                      ? undefined
                      : gameInfo.download_link.split(",").map((link, index) =>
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
                              onPress: () => ReactNative.Linking.openURL(link),
                              title: lang(
                                gameInfo == null
                                  ? undefined
                                  : gameInfo.download_title.split(",")[index]
                              ),
                            })
                          )
                        )),
                  ctx.state.webViewHeight === undefined &&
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
                ctx.state.showAd &&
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
                ctx.state.showAd &&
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
  };

  e.renderGameDetail = renderGameDetail;
}
