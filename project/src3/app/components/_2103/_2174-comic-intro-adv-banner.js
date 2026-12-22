/*!
 * module 2174
 * deps: [1,55,2,718,852,729]
 */
export default function __module_2174__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Dimensions = interopDefault(r(d[3])).default;
  const HtmlView = interopDefault(r(d[4])).default;
  const colors = r(d[5]).colors;

  // 漫画简介广告位渲染：随机取一条广告并按比例构建横幅。
  const renderAdvBanner = (ctx) => {
    const bannerData = ctx.state.bannerData;
    const banner =
      bannerData[Math.floor(Math.random() * bannerData.length)] || {};
    const title = banner.title;
    const text = banner.text;
    const recommend = banner.recommend;
    const image = banner.image;
    const link = banner.link;
    const screenWidth = Dimensions.window.width;
    const bannerHeight = (5 * screenWidth) / 9 / 3;
    const badgeSize = Dimensions.window.width / 8;
    const recommendText = recommend
      ? recommend.length > 2
        ? recommend.substring(0, 2) + "\n" + recommend.substring(2)
        : recommend
      : "";
    return React.createElement(
      ReactNative.TouchableOpacity,
      {
        onPress: () => ReactNative.Linking.openURL(link),
        style: {
          flexDirection: "row",
          flex: 1,
          height: bannerHeight,
        },
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 4,
            backgroundColor: "white",
            overflow: "hidden",
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              padding: 8,
              paddingRight: 0.1 * screenWidth + 8,
            },
          },
          React.createElement(HtmlView, {
            source: {
              html: title,
            },
            contentWidth: Dimensions.window.width,
          }),
          React.createElement(HtmlView, {
            source: {
              html: text,
            },
            contentWidth: Dimensions.window.width,
          })
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 5,
          },
        },
        React.createElement(ReactNative.Image, {
          style: {
            width: "100%",
            height: "100%",
          },
          resizeMode: "cover",
          source: {
            uri: image,
          },
        })
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            width: badgeSize,
            height: badgeSize,
            backgroundColor: "white",
            position: "absolute",
            left: (4 * screenWidth) / 9 - (badgeSize / 4) * 3,
            top: bannerHeight / 2 - badgeSize / 2,
            borderRadius: badgeSize / 2,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 5,
            },
            shadowOpacity: 0.34,
            shadowRadius: 6.27,
            elevation: 10,
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              width: badgeSize - 4,
              height: badgeSize - 4,
              backgroundColor: colors.secondary,
              borderRadius: badgeSize / 2,
              alignItems: "center",
              justifyContent: "center",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: "white",
                fontSize: 13,
              },
            },
            recommendText
          )
        )
      )
    );
  };

  e.renderAdvBanner = renderAdvBanner;
}
