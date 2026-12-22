/*!
 * module 1656
 * deps: [1,155,156,157,159,162,55,2,730,729,1629,651]
 */
export default function __module_1656__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const FastImage = interopDefault(r(d[8])).default;
  const colors = r(d[9]).colors;
  const AdBanner = interopDefault(r(d[10])).default;
  const lang = r(d[11]).lang;

  const styles = ReactNative.StyleSheet.create({
    container: {
      paddingTop: 5,
      paddingBottom: 10,
      paddingLeft: 15,
      paddingRight: 5,
      backgroundColor: "white",
      marginVertical: 5,
    },
    comicTitle: {
      justifyContent: "flex-end",
      marginLeft: "auto",
      fontSize: 12,
      paddingRight: 10,
      paddingBottom: 5,
      color: "#7F7F7F",
      width: "50%",
      textAlign: "right",
    },
    replyAvatar: {
      width: 30,
      height: 30,
      borderRadius: 30,
      marginRight: 10,
      marginTop: 10,
      marginLeft: 30,
      position: "relative",
      top: -10,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 50,
      marginRight: 10,
      marginTop: 10,
      position: "relative",
      backgroundColor: "white",
      top: -10,
    },
    block: {
      flex: 1,
      flexDirection: "column",
    },
    blockHeader: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingRight: 10,
    },
    blockHeaderInfo: {
      flexDirection: "column",
    },
    blockHeaderUsername: {
      fontSize: 13,
      color: colors.secondary,
    },
    blockHeaderLevel: {
      fontSize: 12,
      paddingTop: 1,
    },
    blockHeaderDate: {
      fontSize: 13,
      color: "#7F7F7F",
    },
    blockContent: {
      color: "#7F7F7F",
    },
  });

  // 论坛回复列表中的赞助广告卡片。
  const ForumReplyAdItem = (props) => {
    const isReply = props.isReply;
    const avatarBasePath = props.avatarBasePath;
    const isDarkMode = g.darkMode === "1";
    return React.createElement(
      ReactNative.View,
      {
        style: [
          styles.container,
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
          },
        },
        React.createElement(FastImage, {
          style: isReply ? styles.replyAvatar : styles.avatar,
          source: {
            uri: avatarBasePath + "nopic-Male.gif",
          },
        }),
        React.createElement(
          ReactNative.View,
          {
            style: styles.block,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.blockHeader,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.blockHeaderInfo,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.blockHeaderUsername,
                },
                lang("贊助JM")
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.blockHeaderLevel,
                    isDarkMode
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                lang("LV100 點擊救禁漫")
              )
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                marginTop: 5,
              },
            },
            React.createElement(AdBanner, {
              width: 300,
              height: 250,
              group: "app_forum_middle",
            })
          )
        )
      )
    );
  };

  e.default = ForumReplyAdItem;
}
