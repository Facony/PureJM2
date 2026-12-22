/*!
 * module 2267
 * deps: [1,55,2,730,805,2159]
 */
export default function __module_2267__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const FastImage = interopDefault(r(d[3])).default;
  const Loading = interopDefault(r(d[4])).default;
  const { styles } = r(d[5]);

  // 会员 J罐/充能面板头部：加载占位、头像、用户名/等级与勋章。
  const renderChargeJarHeader = ({ Setting, Member, isLogin, memberInfo }) =>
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
          React.createElement(ReactNative.Image, {
            source: {
              uri: Setting.info.img_host + "/media/users/" + memberInfo.photo,
            },
            style: styles.headerPersonRowAvatar,
            resizeMode: "cover",
          }),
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
            )
          )
        )
    );

  e.renderChargeJarHeader = renderChargeJarHeader;
}
