/*!
 * module 2266
 * deps: [55,2,729,651,810,805,1629,718,2158,2160,2255]
 */
export default function __module_2266__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = (module) =>
    module && module.default ? module : { default: module };
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const colors = r(d[2]).colors;
  const lang = r(d[3]).lang;
  const Icon = interopDefault(r(d[4])).default;
  const Loading = interopDefault(r(d[5])).default;
  const AdBanner = interopDefault(r(d[6])).default;
  const Dimensions = interopDefault(r(d[7])).default;
  const uiHelper = r(d[8]);
  const { styles } = r(d[9]);
  const { renderSearchRecommendSection } = r(d[10]);

  // 搜索页空结果区块：加载态、热门成人主题、搜索记录、随机推荐与底部广告。
  const renderSearchResults = ({
    ctx,
    g,
    Search,
    listData,
    randomRecommendList,
    searchList,
    hotTags,
    searchHistory,
  }) =>
    Search.isLoading
      ? React.createElement(Loading, null)
      : listData.content.length === 0 &&
        React.createElement(
          ReactNative.ScrollView,
          {
            style: [
              {
                paddingBottom: 50,
              },
              g.darkMode === "1"
                ? {
                    backgroundColor: colors.primaryDark,
                  }
                : {},
            ],
          },
          !Search.isLoading &&
            searchList.search_query &&
            listData.content.length === 0 &&
            React.createElement(
              ReactNative.View,
              {
                style: [
                  {
                    backgroundColor: "white",
                    padding: 15,
                  },
                  g.darkMode === "1"
                    ? {
                        backgroundColor: colors.primaryDark,
                      }
                    : {},
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.noData,
                },
                lang("Ohoh...目前查無資料唷")
              )
            ),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.section,
                uiHelper.getDarkBackgroundStyle(g, colors),
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.sectionTitle,
                  uiHelper.getDarkTextStyle(g, colors),
                ],
              },
              lang("熱門成人主題")
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.hotTags,
              },
              (hotTags == null ? undefined : hotTags.length) > 0 &&
                hotTags.map((tag, index) =>
                  React.createElement(
                    ReactNative.TouchableWithoutFeedback,
                    {
                      key: tag + "_" + index,
                      onPress: () => ctx.onPressTag(tag != null ? tag : ""),
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.rowTag,
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                                backgroundColor: colors.backgroundDark,
                              }
                            : {},
                        ],
                      },
                      "#",
                      tag
                    )
                  )
                )
            )
          ),
          searchHistory &&
            searchHistory.length > 0 &&
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.section,
                  uiHelper.getDarkBackgroundStyle(g, colors),
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.sectionTitle,
                    uiHelper.getDarkTextStyle(g, colors),
                  ],
                },
                lang("搜尋紀錄")
              ),
              searchHistory.map((historyItem, index) =>
                React.createElement(
                  ReactNative.View,
                  {
                    key: index,
                    style: styles.historyRow,
                  },
                  React.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      onPress: () => {
                        const title = historyItem.title;
                        ctx.onPressTag(title != null ? title : "");
                      },
                      style: {
                        padding: 5,
                        flex: 1,
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {
                                color: "#7F7F7F",
                              },
                        ],
                      },
                      historyItem.title
                    )
                  ),
                  React.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      onPress: () => ctx.delHistory(historyItem.title),
                      style: {
                        padding: 5,
                        paddingHorizontal: 10,
                      },
                    },
                    React.createElement(Icon, {
                      name: "times",
                      style: {},
                      size: 18,
                      color: "#7f7f7f",
                    })
                  )
                )
              ),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  style: styles.historyRowClear,
                  onPress: () => ctx.cleanHistory(),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: colors.secondary,
                    },
                  },
                  lang("清除搜尋紀錄")
                )
              )
            ),
          renderSearchRecommendSection({
            g,
            Search,
            listData,
            randomRecommendList,
          }),
          React.createElement(AdBanner, {
            width: Dimensions.window.width,
            height: (Dimensions.window.width / 728) * 90,
            group: "app_search_bottom",
          })
        );

  e.renderSearchResults = renderSearchResults;
}
