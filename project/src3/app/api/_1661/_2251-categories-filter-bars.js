/*!
 * module 2251
 * deps: [55,2]
 */
export default function __module_2251__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);

  // 分类页吸顶筛选头部子区块：排序按钮行与子分类横滑行。
  const renderOrderBar = (params) => {
    const { routeSlug, navigation, route, styles, lang } = params;
    return (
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
      )
    );
  };

  const renderSubCategoryBar = (params) => {
    const { ctx, styles, subSlug, CategoriesState } = params;
    return (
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
      )
    );
  };

  e.renderOrderBar = renderOrderBar;
  e.renderSubCategoryBar = renderSubCategoryBar;
}
