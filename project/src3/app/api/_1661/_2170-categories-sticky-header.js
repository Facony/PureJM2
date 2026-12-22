/*!
 * module 2170
 * deps: [55,2,729,1662,810,825,809,651,1870]
 */
export default function __module_2170__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const colors = r(d[2]);
  const shadowStyles = r(d[3]);
  const interopDefault = (module) =>
    module && module.default ? module : { default: module };
  const Icon = interopDefault(r(d[4]));
  const navigation = r(d[5]);
  const lang = r(d[7]);
  const MemberWidget = interopDefault(r(d[8]));

  const indicatorConfig = {
    width: 35,
    height: 35,
    color: "#000",
    border: 3,
    radius: 1,
    opacity: 0.2,
    x: -1,
    y: 0,
    side: "left",
  };

  const styles = ReactNative.StyleSheet.create({
    filterListRightIcon: {
      position: "absolute",
      top: 5,
      alignSelf: "center",
      alignItems: "center",
      justifyContent: "center",
    },
    filterListRight: {
      width: 35,
      height: "100%",
      position: "absolute",
      right: 0,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "center",
      backgroundColor: "#323232",
      zIndex: 9999,
    },
    filterList: {
      backgroundColor: "#323232",
      flexDirection: "row",
      borderBottomColor: colors.colors.main,
      borderBottomWidth: 0.2,
      height: 35,
    },
    filterListItem: {
      color: "white",
      padding: 10,
      fontSize: 12,
    },
    active: {
      color: colors.colors.secondary,
    },
    tag: {
      borderWidth: 1,
      borderColor: "black",
      borderRadius: 5,
      paddingHorizontal: 10,
      paddingVertical: 2,
      backgroundColor: "white",
    },
  });

  // 分类页吸顶筛选头部：分类横滑、排序切换、热门标签与我的收藏标签。
  const renderStickeyHeader = (ctx) => {
    const { CategoriesState, route, Member } = ctx.props;
    const { slug, subSlug, showList, myTags } = ctx.state;
    const routeSlug =
      route && route.params && route.params.slug !== undefined
        ? route.params.slug
        : "";
    const tags = CategoriesState.categoriesFilterList.tags || [];
    const myTagsSlice = (myTags && myTags.slice(0, 5)) || [];
    return React.createElement(
      ReactNative.View,
      {
        onLayout: ctx.onLayout,
        style:
          "1" === g.darkMode
            ? {
                backgroundColor: colors.colors.backgroundDark,
              }
            : {
                backgroundColor: "white",
              },
      },
      !CategoriesState.isLoading &&
        React.createElement(
          ReactNative.View,
          {
            style: styles.filterList,
          },
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
              contentContainerStyle: {
                paddingRight: 50,
              },
            },
            CategoriesState.categoriesList &&
              CategoriesState.categoriesList.categories &&
              CategoriesState.categoriesList.categories.map((category, index) =>
                "doujin" === category.slug
                  ? React.createElement(
                      React.Fragment,
                      {
                        key: index,
                      },
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          onPress: () => {
                            ctx.props.navigation.navigate("Creator");
                          },
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: styles.filterListItem,
                          },
                          lang.lang("禁漫書庫")
                        )
                      ),
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          onPress: () => {
                            ctx.props.navigation.navigate("Categories", {
                              slug: category.slug,
                            });
                            ctx.setState({
                              slug: category.slug,
                              subSlug: "",
                              sub_categories:
                                category.sub_categories !== undefined
                                  ? category.sub_categories
                                  : [],
                            });
                          },
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.filterListItem,
                              category.slug === slug
                                ? styles.active
                                : slug || "" !== category.slug
                                ? {}
                                : styles.active,
                            ],
                          },
                          category.name
                        )
                      )
                    )
                  : React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        key: index,
                        onPress: () => {
                          ctx.props.navigation.navigate("Categories", {
                            slug: category.slug,
                          });
                          ctx.setState({
                            slug: category.slug,
                            subSlug: "",
                            sub_categories:
                              category.sub_categories !== undefined
                                ? category.sub_categories
                                : [],
                          });
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.filterListItem,
                            category.slug === slug
                              ? styles.active
                              : slug || "" !== category.slug
                              ? {}
                              : styles.active,
                          ],
                        },
                        category.name
                      )
                    )
              )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.filterListRight,
            },
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                onPress: () => navigation.navigate("MoreCategories"),
              },
              React.createElement(
                shadowStyles.BoxShadow,
                {
                  setting: indicatorConfig,
                },
                React.createElement(Icon.default, {
                  name: "ellipsis-h",
                  color: colors.colors.secondary,
                  size: 20,
                  style: styles.filterListRightIcon,
                })
              )
            )
          )
        ),
      "english_site" !== routeSlug &&
        React.createElement(
          ReactNative.View,
          {
            style: styles.filterList,
          },
          React.createElement(
            ReactNative.TouchableHighlight,
            {
              onPress: () =>
                navigation.setParams({
                  order: "",
                }),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.filterListItem,
                  "" == (route && route.params && route.params.order) ||
                  (route && route.params && route.params.order) === undefined
                    ? styles.active
                    : {},
                ],
              },
              lang.lang("最新")
            )
          ),
          React.createElement(
            ReactNative.TouchableHighlight,
            {
              onPress: () =>
                navigation.setParams({
                  order: "tf",
                }),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.filterListItem,
                  "tf" == (route && route.params && route.params.order) &&
                    styles.active,
                ],
              },
              lang.lang("最多愛心")
            )
          ),
          React.createElement(
            ReactNative.TouchableHighlight,
            {
              onPress: () =>
                navigation.setParams({
                  order: "mv",
                }),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.filterListItem,
                  "mv" == (route && route.params && route.params.order) &&
                    styles.active,
                ],
              },
              lang.lang("總排行")
            )
          ),
          "hanman" !== routeSlug &&
            React.createElement(
              React.Fragment,
              null,
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () =>
                    navigation.setParams({
                      order: "mv_m",
                    }),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.filterListItem,
                      "mv_m" == (route && route.params && route.params.order) &&
                        styles.active,
                    ],
                  },
                  lang.lang("月排行")
                )
              ),
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () =>
                    navigation.setParams({
                      order: "mv_w",
                    }),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.filterListItem,
                      "mv_w" == (route && route.params && route.params.order) &&
                        styles.active,
                    ],
                  },
                  lang.lang("週排行")
                )
              ),
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () =>
                    navigation.setParams({
                      order: "mv_t",
                    }),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.filterListItem,
                      "mv_t" == (route && route.params && route.params.order) &&
                        styles.active,
                    ],
                  },
                  lang.lang("日排行")
                )
              )
            )
        ),
      (ctx.state.sub_categories && ctx.state.sub_categories.length) !== 0 &&
        !CategoriesState.isLoading &&
        React.createElement(
          ReactNative.View,
          {
            style: styles.filterList,
          },
          React.createElement(
            ReactNative.ScrollView,
            {
              horizontal: true,
              showsHorizontalScrollIndicator: false,
              contentContainerStyle: {
                paddingRight: 50,
              },
            },
            ctx.state.sub_categories.map((subCategory, index) =>
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: index,
                  onPress: () => {
                    ctx.props.navigation.navigate("Categories", {
                      slug: ctx.state.slug + "_" + subCategory.slug,
                    });
                    ctx.setState({
                      subSlug: subCategory.slug,
                    });
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.filterListItem,
                      subCategory.slug === subSlug
                        ? styles.active
                        : subSlug || "" !== subCategory.slug
                        ? {}
                        : styles.active,
                    ],
                  },
                  subCategory.name
                )
              )
            )
          )
        ),
      React.createElement(
        ReactNative.View,
        {
          style: [
            {
              marginBottom: 5,
              flexDirection: "row",
              padding: 10,
              alignItems: "center",
            },
            "1" === g.darkMode
              ? {
                  backgroundColor: colors.colors.primaryDark,
                }
              : {
                  backgroundColor: colors.colors.primary,
                },
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style:
              "1" === g.darkMode
                ? {
                    color: colors.colors.textPrimaryDark,
                  }
                : {},
          },
          lang.lang("熱門標籤")
        ),
        React.createElement(
          ReactNative.ScrollView,
          {
            horizontal: true,
            showsHorizontalScrollIndicator: false,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                marginLeft: 15,
              },
            },
            tags.map((tag, index) =>
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: index,
                  style: [
                    styles.tag,
                    {
                      marginRight: 10,
                    },
                    "1" === g.darkMode
                      ? {
                          color: colors.colors.textPrimaryDark,
                          backgroundColor: colors.colors.backgroundDark,
                          borderColor: colors.colors.textPrimaryDark,
                        }
                      : {},
                  ],
                  onPress: () =>
                    navigation.navigate("Search", {
                      searchText: tag,
                    }),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      "1" === g.darkMode
                        ? {
                            color: colors.colors.textPrimaryDark,
                          }
                        : {},
                    ],
                  },
                  "#" + tag
                )
              )
            )
          )
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: [
            {
              marginBottom: 5,
              padding: 10,
            },
            "1" === g.darkMode
              ? {
                  backgroundColor: colors.colors.primaryDark,
                }
              : {
                  backgroundColor: colors.colors.primary,
                },
          ],
        },
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: {
              flexDirection: "row",
            },
            onPress: () =>
              ctx.setState({
                showList: !showList,
              }),
          },
          React.createElement(
            ReactNative.Text,
            {
              style:
                "1" === g.darkMode
                  ? {
                      color: colors.colors.textPrimaryDark,
                    }
                  : {},
            },
            lang.lang("我的收藏標籤")
          ),
          React.createElement(Icon.default, {
            name: showList ? "caret-up" : "caret-down",
            color: colors.colors.secondary,
            size: 20,
            style: {
              marginLeft: "auto",
            },
          })
        ),
        showList &&
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                marginTop: 10,
                flexWrap: "wrap",
              },
            },
            React.createElement(MemberWidget.default, null),
            Member.isLogin &&
              (myTagsSlice.length !== 0
                ? myTagsSlice.map((favorite, index) => {
                    const updatedAt = favorite.updated_at;
                    const tag = favorite.tag;
                    return React.createElement(
                      ReactNative.View,
                      {
                        key: index,
                        style: {
                          marginRight: 10,
                          marginBottom: 10,
                        },
                      },
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          style: [
                            styles.tag,
                            "1" === g.darkMode
                              ? {
                                  color: colors.colors.textPrimaryDark,
                                  backgroundColor: colors.colors.backgroundDark,
                                  borderColor: colors.colors.textPrimaryDark,
                                }
                              : {},
                          ],
                          onPress: () =>
                            navigation.navigate("Search", {
                              searchText: tag,
                            }),
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              {
                                textAlign: "center",
                              },
                              "1" === g.darkMode
                                ? {
                                    color: colors.colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                          },
                          "#" + tag
                        )
                      ),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            fontSize: 10,
                            marginTop: 3,
                            color: "#7F7F7F",
                            marginHorizontal: 2,
                          },
                        },
                        updatedAt + lang.lang("更新")
                      )
                    );
                  })
                : React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        color: "red",
                        marginLeft: "auto",
                        marginRight: "auto",
                        marginVertical: 10,
                      },
                    },
                    lang.lang("無資料，收藏漫畫關注最愛標籤")
                  ))
          )
      )
    );
  };

  e.renderStickeyHeader = renderStickeyHeader;
}
