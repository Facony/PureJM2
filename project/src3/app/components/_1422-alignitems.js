/*!
 * module 1422
 * deps: [1,55,2,1423,1424,825,651,729,655]
 */
export default function __module_1422__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const horizontalListStyle = r(d[3]).comicHorizontalListStyle;
  const ComicListItem = interopDefault(r(d[4]));
  const navigation = r(d[5]);
  const lang = r(d[6]).lang;
  const colors = r(d[7]).colors;
  const theme = r(d[8]);

  const WEEKDAY_TITLES = [
    "週日連載更新",
    "週一連載更新",
    "週二連載更新",
    "週三連載更新",
    "週四連載更新",
    "週五連載更新",
    "週六連載更新",
  ];

  // 横向漫画列表区块：标题栏支持跳转“查看更多”，下方为横向 FlatList。
  const ComicHorizontalListSection = (props) => {
    const section = props.item;
    const isWeeklyUpdate = section.id === "26";
    const displayTitle = isWeeklyUpdate
      ? lang(WEEKDAY_TITLES[new Date().getDay()])
      : section.title;

    const handleMorePress = () => {
      if (section.id === "26") {
        navigation.navigate("SerializationList");
      } else if (section.type === "promote") {
        navigation.navigate("MoreList", {
          id: section.id,
          page: 0,
          title: section.title,
        });
      } else {
        navigation.navigate("Categories", {
          slug: section.slug,
        });
      }
    };

    return React.createElement(
      ReactNative.View,
      {
        style: [
          horizontalListStyle.listBlock,
          theme.isDarkMode() && {
            backgroundColor: colors.backgroundDark,
          },
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: {
            flexDirection: "row",
            alignItems: "center",
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              horizontalListStyle.listTitle,
              theme.isDarkMode() && {
                color: colors.textPrimaryDark,
              },
            ],
          },
          displayTitle
        ),
        section.type &&
          React.createElement(
            ReactNative.Pressable,
            {
              style: {
                marginLeft: "auto",
                paddingHorizontal: 10,
                paddingVertical: 5,
              },
              onPress: handleMorePress,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: colors.secondary,
                },
              },
              lang("查看更多")
            )
          )
      ),
      React.createElement(ReactNative.FlatList, {
        nestedScrollEnabled: true,
        data: section.content,
        renderItem: (renderProps) =>
          React.createElement(ComicListItem.default, {
            showUpdate: isWeeklyUpdate,
            item: renderProps.item,
          }),
        horizontal: true,
        keyExtractor: (item) => item.id,
        showsHorizontalScrollIndicator: false,
      })
    );
  };

  e.default = ComicHorizontalListSection;
}
