/*!
 * module 2143
 * deps: [1,155,156,157,159,162,55,2,730,1629,718,729,651]
 */
export default function __module_2143__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const FastImage = interopDefault(r(d[8])).default;
  const AdBanner = interopDefault(r(d[9])).default;
  const windowDimensions = interopDefault(r(d[10])).default;
  const colors = r(d[11]).colors;
  const lang = r(d[12]).lang;

  // 博客列表页的赞助提示卡片：头像 + 文案 + 横幅广告位。
  const BlogSponsorCard = (props) => {
    const Setting = props.Setting;
    const isDarkMode = g.darkMode === "1";
    return React.createElement(
      ReactNative.View,
      {
        style: [
          {
            backgroundColor: "white",
            height: "100%",
            width: "100%",
            borderRadius: 5,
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
            flexDirection: "row",
            height: 40,
            alignItems: "center",
            marginTop: 5,
            marginBottom: 5,
            paddingRight: 10,
          },
        },
        React.createElement(FastImage, {
          style: {
            width: 35,
            height: 35,
            borderRadius: 35,
            margin: 10,
          },
          source: {
            uri: Setting.info.img_host + "/media/users/nopic-.gif",
          },
        }),
        React.createElement(
          ReactNative.View,
          {
            style: {
              width: "85%",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 13,
                color: colors.secondary,
              },
            },
            lang("贊助JM")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 13,
                },
                isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            lang("點擊救禁漫")
          )
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
            maxHeight: "100%",
          },
        },
        React.createElement(AdBanner, {
          width: windowDimensions.window.width - 20,
          height: ((windowDimensions.window.width - 20) / 728) * 90,
          group: "app_blogs_ten",
        })
      ),
      React.createElement(
        ReactNative.View,
        {
          style: {
            flexDirection: "row",
            justifyContent: "space-between",
            padding: 6,
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: {
              color: "#7F7F7F",
              fontSize: 13,
            },
          },
          lang("喜歡就點點它，看看它")
        )
      )
    );
  };

  e.default = BlogSponsorCard;
}
