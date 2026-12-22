/*!
 * module 1598
 * deps: [1,55,2,825,651,729,730,655,410,718]
 */
export default function __module_1598__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const React = interopDefault(r(d[1])).default;
  const ReactNative = r(d[2]);
  const navigation = r(d[3]);
  const lang = r(d[4]).lang;
  const colors = r(d[5]).colors;
  const FastImage = interopDefault(r(d[6])).default;
  const theme = r(d[7]);
  const reactRedux = r(d[8]);
  const windowDimensions = interopDefault(r(d[9])).default;

  const styles = ReactNative.StyleSheet.create({
    listBlock: {
      padding: 8,
      backgroundColor: "white",
      overflow: "hidden",
      marginBottom: 20,
    },
    listTitle: {
      paddingLeft: 10,
    },
    workCard: {
      width: 0.32 * windowDimensions.window.width,
      height: "auto",
      paddingTop: 5,
      padding: 3,
    },
    workImage: {
      marginTop: 5,
      width: "100%",
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 16,
      color: colors.tertiary,
    },
    author: {
      padding: 8,
      fontSize: 14,
      color: colors.tertiary,
      textDecorationLine: "underline",
    },
  });

  // 创作者作品区块：标题栏“查看更多”跳转创作者列表，横向展示作品卡片。
  const CreatorWorksBlock = (props) => {
    const Setting = props.Setting;
    const section = props.item;
    const isGlobalDarkMode = g.darkMode === "1";

    const handleMorePress = () => {
      navigation.navigate("Creator");
    };

    return React.createElement(
      ReactNative.View,
      {
        style: [
          styles.listBlock,
          isGlobalDarkMode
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
        React.createElement(
          ReactNative.Text,
          {
            style: [
              styles.listTitle,
              isGlobalDarkMode
                ? {
                    color: colors.textPrimaryDark,
                  }
                : {},
            ],
          },
          section.title
        ),
        React.createElement(
          ReactNative.Text,
          {
            onPress: handleMorePress,
            style: {
              marginLeft: "auto",
              marginRight: 10,
              color: colors.secondary,
            },
          },
          lang("查看更多")
        )
      ),
      React.createElement(ReactNative.FlatList, {
        nestedScrollEnabled: true,
        data: section.content,
        renderItem: (renderProps) => {
          const work = renderProps.item;
          return React.createElement(
            ReactNative.Pressable,
            {
              onPress: () => {
                navigation.navigate("CreatorView", {
                  workId: work.id,
                });
              },
              key: work.id,
              style: [
                styles.workCard,
                theme.isDarkMode() && {
                  backgroundColor: colors.backgroundDark,
                },
              ],
            },
            React.createElement(FastImage, {
              source: {
                uri: Setting.info.img_host + "" + work.image,
              },
              style: styles.workImage,
            }),
            React.createElement(
              ReactNative.Text,
              {
                numberOfLines: 1,
                style: [
                  styles.workTitle,
                  theme.isDarkMode() && {
                    color: colors.textPrimaryDark,
                  },
                ],
              },
              work.name
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.author,
              },
              work.author
            )
          );
        },
        horizontal: true,
        keyExtractor: (item) => item.id,
        showsHorizontalScrollIndicator: false,
      })
    );
  };

  const ConnectedCreatorWorksBlock = reactRedux.connect((state) => ({
    Setting: state.Setting,
  }))(CreatorWorksBlock);
  e.default = ConnectedCreatorWorksBlock;
}
