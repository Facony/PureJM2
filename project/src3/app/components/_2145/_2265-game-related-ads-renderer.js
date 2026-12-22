/*!
 * module 2265
 * deps: [1,55,2,729,651,730,829,810,1629,718,825]
 */
export default function __module_2265__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const FastImage = interopDefault(r(d[5])).default;
  const animatedViewModule = r(d[6]);
  const Icon = interopDefault(r(d[7])).default;
  const AdBanner = interopDefault(r(d[8])).default;
  const windowDimensions = interopDefault(r(d[9])).default;
  const navigation = r(d[10]);

  // 游戏详情页相关游戏横滑区块。
  const renderGameRelatedGames = ({ relatedGames, isDarkMode }) =>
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
    );

  // 游戏详情页底部广告位。
  const renderGameAds = ({ ctx }) =>
    React.createElement(
      React.Fragment,
      null,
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
              height: ((0.5 * windowDimensions.window.width) / 300) * 250,
              group: "app_blog_bottom_left_1",
            }),
            React.createElement(AdBanner, {
              width: 0.5 * windowDimensions.window.width,
              height: ((0.5 * windowDimensions.window.width) / 300) * 250,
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
              height: ((0.5 * windowDimensions.window.width) / 300) * 250,
              group: "app_blog_bottom_right_1",
            }),
            React.createElement(AdBanner, {
              width: 0.5 * windowDimensions.window.width,
              height: ((0.5 * windowDimensions.window.width) / 300) * 250,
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
    );

  e.renderGameRelatedGames = renderGameRelatedGames;
  e.renderGameAds = renderGameAds;
}
