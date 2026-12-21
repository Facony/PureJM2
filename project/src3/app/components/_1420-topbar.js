/*!
 * module 1420
 * deps: [1,155,156,157,159,162,55,2,810,825,651,729,1421]
 */
export default function __module_1420__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Icon = interopDefault(r(d[8])).default,
    navigation = r(d[9]),
    lang = r(d[10]).lang,
    colors = r(d[11]).colors,
    topBarStyle = r(d[12]).topBarStyle;

  // 首页快捷入口栏：最新、热门榜、韩漫、单本、游戏、小电影、书库。
  function HomeQuickBar() {
    var quickActions = [
      {
        icon: "paper-plane",
        title: lang("最新"),
        color: "#ff7a00",
        navigator: function () {
          return navigation.navigate("Categories", {
            order: "",
            cid: 0,
          });
        },
      },
      {
        icon: "fire",
        title: lang("熱門榜"),
        color: "red",
        navigator: function () {
          return navigation.navigate("Categories", {
            slug: "",
            order: "mv",
          });
        },
      },
      {
        icon: "apple-alt",
        title: lang("韓漫"),
        color: "#6300bf",
        navigator: function () {
          return navigation.navigate("Categories", {
            slug: "hanman",
          });
        },
      },
      {
        icon: "book-open",
        title: lang("單本"),
        color: "#70b603",
        navigator: function () {
          return navigation.navigate("Categories", {
            slug: "single",
          });
        },
      },
      {
        icon: "gamepad",
        title: lang("遊戲"),
        color: "#027db4",
        navigator: function () {
          return navigation.navigate("Games");
        },
      },
      {
        icon: "video",
        title: lang("小電影"),
        color: "#555555",
        navigator: function () {
          return navigation.navigate("Video");
        },
      },
      {
        icon: "boxes",
        title: lang("書庫"),
        color: "brown",
        navigator: function () {
          return navigation.navigate("Creator");
        },
      },
    ];
    var isDarkMode = g.darkMode === "1";
    return React.createElement(
      ReactNative.View,
      {
        style: {
          backgroundColor: isDarkMode ? colors.backgroundDark : "white",
          flex: 1,
          flexDirection: "row",
          paddingLeft: 10,
          paddingRight: 10,
          marginBottom: 20,
          minHeight: 50,
        },
      },
      React.createElement(
        ReactNative.View,
        {
          style: [
            topBarStyle.topBar,
            isDarkMode && {
              backgroundColor: colors.backgroundDark,
            },
          ],
        },
        quickActions.map(function (action, index) {
          return React.createElement(
            ReactNative.TouchableHighlight,
            {
              style: {
                flex: 1,
              },
              key: index,
              onPress: action.navigator,
            },
            React.createElement(
              ReactNative.View,
              {
                style: [
                  topBarStyle.topBarItem,
                  isDarkMode && {
                    backgroundColor: colors.backgroundDark,
                  },
                ],
              },
              React.createElement(Icon, {
                name: action.icon,
                size: 15,
                color: action.color,
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    topBarStyle.topBarItemText,
                    isDarkMode && {
                      color: "white",
                    },
                  ],
                },
                lang("" + action.title)
              )
            )
          );
        })
      )
    );
  }

  e.default = HomeQuickBar;
}