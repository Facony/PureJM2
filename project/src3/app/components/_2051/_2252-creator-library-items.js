/*!
 * module 2252
 * deps: [1,55,2,729,651,730]
 */
export default function __module_2252__(g, r, i, a, m, e, d) {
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

  // 禁漫书库列表条目渲染：作品卡片与创作者卡片。
  const renderWorkItem = ({
    item,
    Setting,
    isDarkMode,
    styles,
    platformColors,
    navigation,
    navigateAuthor,
  }) => {
    const platformColor = platformColors[item.platform_name] || "transparent";
    return React.createElement(
      ReactNative.Pressable,
      {
        onPress: () =>
          navigation.navigate("CreatorView", {
            workId: item.id,
          }),
        key: item.id,
        style: [
          styles.workCard,
          isDarkMode && {
            backgroundColor: colors.backgroundDark,
          },
        ],
      },
      React.createElement(FastImage, {
        source: {
          uri: Setting.info.img_host + "" + item.work_image,
        },
        style: styles.workImage,
      }),
      React.createElement(
        ReactNative.View,
        {
          style: [
            styles.workPlatformName,
            {
              backgroundColor: platformColor,
            },
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.workPlatformNameText,
          },
          item.platform_name
        )
      ),
      React.createElement(
        ReactNative.Text,
        {
          numberOfLines: 1,
          style: [
            styles.workTitle,
            isDarkMode && {
              color: colors.textPrimaryDark,
            },
          ],
        },
        item.work_title
      ),
      React.createElement(
        ReactNative.Pressable,
        {
          onPress: () => navigateAuthor(item.author_id),
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.workAuthorName,
          },
          item.author_name
        )
      )
    );
  };

  const renderAuthorItem = ({ item, Setting, styles, navigateAuthor }) => {
    return React.createElement(
      ReactNative.Pressable,
      {
        style: styles.authorCard,
        onPress: () => navigateAuthor(item.id),
      },
      React.createElement(FastImage, {
        source: {
          uri: Setting.info.img_host + "" + item.background_image,
        },
        style: styles.authorBackgroundImage,
      }),
      React.createElement(ReactNative.View, {
        style: styles.authorOverlay,
      }),
      React.createElement(FastImage, {
        source: {
          uri: Setting.info.img_host + "" + item.author_avatar,
        },
        style: styles.authorAvatar,
      }),
      React.createElement(
        ReactNative.View,
        {
          style: styles.authorInfo,
        },
        React.createElement(
          ReactNative.Text,
          {
            numberOfLines: 2,
            style: styles.authorName,
          },
          item.author_name
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: styles.authorDate,
          },
          item.update_date + lang("更新")
        )
      )
    );
  };

  e.renderWorkItem = renderWorkItem;
  e.renderAuthorItem = renderAuthorItem;
}
