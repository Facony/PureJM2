/*!
 * module 1422
 * deps: [1,55,2,1423,1424,825,651,729,655]
 */
export default function __module_1422__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    React = interopDefault(r(d[1])),
    ReactNative = r(d[2]),
    horizontalListStyle = r(d[3]).comicHorizontalListStyle,
    ComicListItem = interopDefault(r(d[4])),
    navigation = r(d[5]),
    lang = r(d[6]).lang,
    colors = r(d[7]).colors,
    theme = r(d[8]);

  var WEEKDAY_TITLES = [
    "週日連載更新",
    "週一連載更新",
    "週二連載更新",
    "週三連載更新",
    "週四連載更新",
    "週五連載更新",
    "週六連載更新",
  ];

  // 横向漫画列表区块：标题栏支持跳转“查看更多”，下方为横向 FlatList。
  var ComicHorizontalListSection = function (props) {
    var section = props.item;
    var isWeeklyUpdate = section.id === "26";
    var displayTitle = isWeeklyUpdate
      ? lang(WEEKDAY_TITLES[new Date().getDay()])
      : section.title;

    var handleMorePress = function () {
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

    return React.default.createElement(
      ReactNative.View,
      {
        style: [
          horizontalListStyle.listBlock,
          theme.isDarkMode() && {
            backgroundColor: colors.backgroundDark,
          },
        ],
      },
      React.default.createElement(
        ReactNative.View,
        {
          style: {
            flexDirection: "row",
            alignItems: "center",
          },
        },
        React.default.createElement(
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
          React.default.createElement(
            ReactNative.Pressable,
            {
              style: {
                marginLeft: "auto",
                paddingHorizontal: 10,
                paddingVertical: 5,
              },
              onPress: handleMorePress,
            },
            React.default.createElement(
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
      React.default.createElement(ReactNative.FlatList, {
        nestedScrollEnabled: true,
        data: section.content,
        renderItem: function (renderProps) {
          return React.default.createElement(ComicListItem.default, {
            showUpdate: isWeeklyUpdate,
            item: renderProps.item,
          });
        },
        horizontal: true,
        keyExtractor: function (item) {
          return item.id;
        },
        showsHorizontalScrollIndicator: false,
      })
    );
  };

  e.default = ComicHorizontalListSection;
}