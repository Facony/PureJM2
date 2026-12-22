/*!
 * module 2267
 * deps: [1,55,2,651,730,805,810,2159]
 */
export default function __module_2267__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const lang = r(d[3]).lang;
  const FastImage = interopDefault(r(d[4])).default;
  const Loading = interopDefault(r(d[5])).default;
  const Icon = interopDefault(r(d[6])).default;
  const { styles } = r(d[7]);

  // 会员 J罐/充能面板头部：加载占位、头像与二维码入口、用户名/等级、勋章与会员状态。
  const renderChargeJarHeader = ({
    ctx,
    Setting,
    Member,
    isLogin,
    memberInfo,
    adFree,
    adFreeBefore,
  }) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.headerPerson,
      },
      React.createElement(Loading, null),
      isLogin &&
        React.createElement(
          ReactNative.View,
          {
            style: styles.headerPersonRow,
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => {
                ctx.toggleModal(2);
              },
            },
            React.createElement(ReactNative.Image, {
              source: {
                uri: Setting.info.img_host + "/media/users/" + memberInfo.photo,
              },
              style: styles.headerPersonRowAvatar,
              resizeMode: "cover",
            }),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  position: "absolute",
                  right: 0,
                  bottom: 20,
                },
              },
              React.createElement(Icon, {
                name: "qrcode",
                size: 20,
                color: "white",
              })
            )
          ),
          React.createElement(
            ReactNative.View,
            null,
            React.createElement(
              ReactNative.View,
              {
                style: styles.memberInfoContainer,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.memberInfoText,
                },
                "Hi！"
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: [styles.memberInfoText, styles.boldText],
                },
                memberInfo.username + " · "
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: [styles.memberInfoText, styles.secondaryText],
                },
                memberInfo.level_name
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.badgesContainer,
              },
              Member.memberInfo.badges &&
                Member.memberInfo.badges.map((badge, index) =>
                  React.createElement(FastImage, {
                    key: index,
                    source: {
                      uri: Setting.info.img_host + badge.content,
                    },
                    style: styles.badge,
                  })
                )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.statusContainer,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [styles.memberInfoText, styles.boldText],
                },
                lang("狀態：")
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.memberInfoText,
                    styles.secondaryText,
                    styles.boldText,
                  ],
                },
                adFree ? lang("超級JM人") : lang("普通JM人")
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: [
                    styles.statusTimeContainer,
                    !adFree && {
                      backgroundColor: "none",
                    },
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.statusTimeText,
                  },
                  adFree ? adFreeBefore : ""
                )
              )
            )
          )
        )
    );

  e.renderChargeJarHeader = renderChargeJarHeader;
}
