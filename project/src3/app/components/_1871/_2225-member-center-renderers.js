/*!
 * module 2225
 * deps: [1,55,2,729,730,651,1918,2223]
 */
export default function __module_2225__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const FastImage = interopDefault(r(d[4])).default;
  const lang = r(d[5]).lang;
  const memberStyle = r(d[6]).memberStyle;
  const { styles } = r(d[7]);

  // 会员中心页渲染 helper：Tab 内容容器暗色背景与滚动后显示的会员信息头部。
  const renderContent = (ContentComponent, contentProps = {}) => {
    const backgroundColor =
      g.darkMode === "1"
        ? {
            backgroundColor: colors.backgroundDark,
          }
        : {
            backgroundColor: "#ececec",
          };
    return React.createElement(
      ReactNative.View,
      {
        style: [
          backgroundColor,
          {
            flex: 1,
          },
        ],
      },
      React.createElement(ContentComponent, contentProps)
    );
  };

  const renderHeader = (ctx) => {
    const props = ctx.props;
    const Member = props.Member;
    const Setting = props.Setting;
    const headerOpacity = ctx.state.scroll.interpolate({
      inputRange: [0, 50, 100],
      outputRange: [0, 0, 1],
      extrapolate: "clamp",
      useNativeDriver: false,
    });
    return React.createElement(
      ReactNative.View,
      {
        style: styles.headerWrapper,
      },
      React.createElement(
        ReactNative.Animated.View,
        {
          style: {
            opacity: headerOpacity,
          },
        },
        Member.isLogin
          ? React.createElement(
              ReactNative.View,
              {
                style: memberStyle.headerPersonRow,
              },
              React.createElement(ReactNative.Image, {
                source: {
                  uri:
                    Setting.info.img_host +
                    "/media/users/" +
                    Member.memberInfo.photo,
                },
                style: memberStyle.headerPersonRowAvatar,
                resizeMode: "cover",
              }),
              React.createElement(
                ReactNative.View,
                null,
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.headerTextContainer,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.headerText,
                    },
                    lang("Hi！")
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.headerTextBold,
                    },
                    Member.memberInfo.username + " · "
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.headerTextSecondary,
                    },
                    Member.memberInfo.level_name
                  )
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.headerBadgeContainer,
                  },
                  Member.memberInfo.badges &&
                    Member.memberInfo.badges.map((badge, index) =>
                      React.createElement(FastImage, {
                        key: index,
                        source: {
                          uri: Setting.info.img_host + badge.content,
                        },
                        style: styles.headerBadge,
                      })
                    )
                )
              )
            )
          : React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "white",
                },
              },
              lang("請先登入")
            )
      )
    );
  };

  e.renderContent = renderContent;
  e.renderHeader = renderHeader;
}
