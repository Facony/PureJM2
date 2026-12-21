/*!
 * module 2111
 * deps: [1,155,156,157,159,162,55,2,729,718,825,2048,650,805,1868,410,651,648]
 */
export default function __module_2111__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var interopDefault = r(d[0]),
    React = (function (module) {
      if (module && module.__esModule) return module;
      if (null === module || ("object" != typeof module && "function" != typeof module))
        return { default: module };
      var namespace = {},
        getOwnPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var key in module)
        if ("default" !== key && Object.prototype.hasOwnProperty.call(module, key)) {
          var descriptor = getOwnPropertyDescriptor
            ? Object.getOwnPropertyDescriptor(module, key)
            : null;
          descriptor && (descriptor.get || descriptor.set)
            ? Object.defineProperty(namespace, key, descriptor)
            : (namespace[key] = module[key]);
        }
      namespace.default = module;
      return namespace;
    })(r(d[6])),
    ReactNative = r(d[7]),
    colors = r(d[8]).colors,
    windowDimensions = interopDefault(r(d[9])),
    navigation = r(d[10]),
    HeaderBar = interopDefault(r(d[11])),
    apiEndpoints = r(d[12]),
    LoadingSpinner = interopDefault(r(d[13])),
    categoryActions = r(d[14]),
    reactRedux = r(d[15]),
    lang = r(d[16]),
    apiClient = interopDefault(r(d[17]));

  // 更多分类页：热门标签、分类入口、排行榜入口以及后台配置的自定义分类块。
  class MoreCategoriesScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        hotTags: [],
      };
    }

    initData() {
      apiClient.default.fetchSkipEc(
        apiEndpoints.API_COMBIC_HOT_TAGS,
        {},
        (response) => {
          if (response.data && response.data.length > 0) {
            this.setState({
              hotTags: response.data,
            });
          }
        },
        function () {}
      );
    }

    componentDidMount() {
      this.props.categories(apiEndpoints.API_CATEGORIES_LIST, {}, true);
      this.initData();
    }

    render() {
      var CategoriesState = this.props.CategoriesState,
        hotTags = this.state.hotTags,
        isDark = "1" === g.darkMode;
      var darkRowStyle = isDark ? { backgroundColor: colors.backgroundDark } : {};
      var darkTextStyle = isDark ? { color: colors.textPrimaryDark } : {};
      return React.default.createElement(
        ReactNative.SafeAreaView,
        {
          style: safeAreaStyles.AndroidSafeArea,
        },
        React.default.createElement(
          ReactNative.View,
          {
            style: [
              styles.container,
              isDark ? { backgroundColor: colors.primaryDark } : {},
            ],
          },
          React.default.createElement(HeaderBar.default, {
            title: lang.lang("更多分類"),
          }),
          CategoriesState.isLoading
            ? React.default.createElement(LoadingSpinner.default, null)
            : React.default.createElement(
                ReactNative.ScrollView,
                {
                  contentContainerStyle: {
                    paddingTop: 20,
                  },
                },
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: [styles.row, darkRowStyle],
                  },
                  React.default.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.rowTitle, darkTextStyle],
                    },
                    lang.lang("熱門成人主題")
                  ),
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: styles.itemBlock,
                    },
                    (hotTags == null ? void 0 : hotTags.length) > 0 &&
                      hotTags.map(function (tag, index) {
                        return React.default.createElement(
                          ReactNative.TouchableOpacity,
                          {
                            key: tag + "_" + index,
                            onPress: function () {
                              return navigation.navigate("Search", {
                                searchText: tag,
                              });
                            },
                          },
                          React.default.createElement(
                            ReactNative.Text,
                            {
                              numberOfLines: 1,
                              style: [styles.item, darkTextStyle],
                            },
                            tag
                          )
                        );
                      })
                  )
                ),
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: [styles.row, darkRowStyle],
                  },
                  React.default.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.rowTitle, darkTextStyle],
                    },
                    lang.lang("類別")
                  ),
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: styles.itemBlock,
                    },
                    CategoriesState.categoriesList &&
                      CategoriesState.categoriesList.categories.map(function (category, index) {
                        return React.default.createElement(
                          ReactNative.TouchableOpacity,
                          {
                            key: category + "_" + index,
                            onPress: function () {
                              "search" === category.type
                                ? navigation.navigate("Search", {
                                    searchText: category.slug,
                                  })
                                : navigation.navigate("Categories", {
                                    slug: category.slug,
                                  });
                            },
                          },
                          React.default.createElement(
                            ReactNative.Text,
                            {
                              style: [styles.item, darkTextStyle],
                            },
                            category.name
                          )
                        );
                      })
                  )
                ),
                React.default.createElement(
                  ReactNative.View,
                  {
                    style: [styles.row, darkRowStyle],
                  },
                  React.default.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.rowTitle, darkTextStyle],
                    },
                    lang.lang("漫畫排行榜")
                  ),
                  React.default.createElement(
                    ReactNative.View,
                    {
                      style: styles.itemBlock,
                    },
                    [
                      { key: "mv", order: "mv", label: "總排行" },
                      { key: "mv_m", order: "mv_m", label: "月排行" },
                      { key: "mv_w", order: "mv_w", label: "週排行" },
                      { key: "mv_t", order: "mv_t", label: "日排行" },
                    ].map(function (ranking) {
                      return React.default.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          key: ranking.key,
                          onPress: function () {
                            return navigation.navigate("Categories", {
                              order: ranking.order,
                            });
                          },
                        },
                        React.default.createElement(
                          ReactNative.Text,
                          {
                            style: [styles.item, darkTextStyle],
                          },
                          lang.lang(ranking.label)
                        )
                      );
                    })
                  )
                ),
                CategoriesState.categoriesList &&
                  CategoriesState.categoriesList.blocks.map(function (block, index) {
                    return React.default.createElement(
                      ReactNative.View,
                      {
                        style: [styles.row, darkRowStyle],
                        key: index,
                      },
                      React.default.createElement(
                        ReactNative.Text,
                        {
                          style: [styles.rowTitle, darkTextStyle],
                        },
                        block.title
                      ),
                      React.default.createElement(
                        ReactNative.View,
                        {
                          style: styles.itemBlock,
                        },
                        block.content.map(function (tag, tagIndex) {
                          return React.default.createElement(
                            ReactNative.TouchableOpacity,
                            {
                              key: tag + "_" + tagIndex,
                              onPress: function () {
                                return navigation.navigate("Search", {
                                  searchText: tag,
                                });
                              },
                            },
                            React.default.createElement(
                              ReactNative.Text,
                              {
                                style: [styles.item, darkTextStyle],
                              },
                              tag
                            )
                          );
                        })
                      )
                    );
                  })
              )
        )
      );
    }
  }

  var ConnectedMoreCategoriesScreen = reactRedux.connect(
    function (state) {
      return {
        CategoriesState: state.CategoriesState,
        Search: state.Search,
      };
    },
    {
      categories: categoryActions.categories,
    }
  )(MoreCategoriesScreen);
  e.default = ConnectedMoreCategoriesScreen;

  var styles = ReactNative.StyleSheet.create({
      container: {
        backgroundColor: colors.primary,
      },
      row: {
        backgroundColor: "white",
        padding: 10,
        marginTop: 10,
      },
      itemBlock: {
        flexDirection: "row",
        flexWrap: "wrap",
      },
      item: {
        borderWidth: 1,
        borderRadius: 5,
        borderColor: colors.primary,
        fontSize: 12,
        padding: 10,
        marginTop: 5,
        marginRight: 5,
        width: windowDimensions.default.window.width / 4 - 10,
        textAlign: "center",
      },
    }),
    safeAreaStyles = ReactNative.StyleSheet.create({
      AndroidSafeArea: {
        flex: 1,
        backgroundColor: colors.main,
        paddingTop:
          "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
      },
    });
}