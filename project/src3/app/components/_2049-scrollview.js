/*!
 * module 2049
 * deps: [1,448,459,55,2,2048,650,805,809,1424,729,1620,651,648,718,655]
 */
export default function __module_2049__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[3]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[4]),
    PageHeaderBar = interopDefault(r(d[5])).default,
    endpoints = r(d[6]),
    LoadingSpinner = interopDefault(r(d[7])).default,
    mainStyle = r(d[8]).mainStyle,
    ComicListItem = interopDefault(r(d[9])).default,
    colors = r(d[10]).colors,
    verticalListStyle = r(d[11]).comicVerticalListStyle,
    lang = r(d[12]).lang,
    apiClient = interopDefault(r(d[13])).default,
    windowDimensions = interopDefault(r(d[14])).default,
    theme = r(d[15]);

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
    headerTitle: {
      color: colors.secondary,
      fontSize: 20,
    },
    scrollViewContainer: {
      backgroundColor: colors.primary,
      paddingBottom: 20,
    },
    typeBox: {
      backgroundColor: "#323232",
      flexDirection: "row",
      borderBottomColor: colors.main,
      borderBottomWidth: 0.2,
      height: 35,
      alignItems: "center",
    },
    type: {
      color: "white",
      paddingHorizontal: 10,
      fontSize: 12,
    },
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
      alignSelf: "center",
    },
  });

  // 每周连载更新页：按星期与类型筛选，列表带分页缓存、加载更多和下拉刷新。
  function WeeklySerializationScreen() {
    var now = new Date();
    var today = now.getDay();
    var dayState = React.useState(today === 0 ? "7" : today.toString());
    var selectedDay = dayState[0];
    var setSelectedDay = dayState[1];
    var typeState = React.useState("all");
    var selectedType = typeState[0];
    var setSelectedType = typeState[1];
    var listState = React.useState([]);
    var list = listState[0];
    var setList = listState[1];
    var loadingState = React.useState(true);
    var isLoading = loadingState[0];
    var setLoading = loadingState[1];
    var refreshingState = React.useState(false);
    var isRefreshing = refreshingState[0];
    var setRefreshing = refreshingState[1];
    var hasMoreState = React.useState(true);
    var hasMore = hasMoreState[0];
    var setHasMore = hasMoreState[1];
    var loadingMoreState = React.useState(false);
    var isLoadingMore = loadingMoreState[0];
    var setLoadingMore = loadingMoreState[1];

    var daysRef = React.useRef([
      { id: "1", title: lang("週一") },
      { id: "2", title: lang("週二") },
      { id: "3", title: lang("週三") },
      { id: "4", title: lang("週四") },
      { id: "5", title: lang("週五") },
      { id: "6", title: lang("週六") },
      { id: "7", title: lang("週日") },
      { id: "0", title: lang("已完結") },
    ]);
    var typesRef = React.useRef([
      { id: "all", title: lang("全部") },
      { id: "manga", title: lang("日漫") },
      { id: "hanman", title: lang("韓漫") },
    ]);
    var pageRef = React.useRef(1);
    var cacheRef = React.useRef({});
    var lastPageCacheRef = React.useRef({});

    var fetchList = React.useCallback(
      function (loadMore = false) {
        var cacheKey = selectedDay + "_" + selectedType;
        if (!loadMore && cacheRef.current[cacheKey]) {
          setList(cacheRef.current[cacheKey]);
          setLoading(false);
          setRefreshing(false);
          setHasMore(true);
          pageRef.current = lastPageCacheRef.current[cacheKey] || 1;
          return;
        }
        if (loadMore) {
          setLoadingMore(true);
        } else {
          setLoading(true);
          pageRef.current = 1;
          setHasMore(true);
        }
        var params = {
          date: selectedDay,
          type: selectedType,
          page: loadMore ? pageRef.current + 1 : 1,
        };
        apiClient.fetchGet(endpoints.API_SERIALIZATION, params, function (response) {
          var newItems =
            (response == null || response.data == null ? undefined : response.data.list) || [];
          if (loadMore) {
            setList(function (previousList) {
              var merged = [...previousList, ...newItems];
              cacheRef.current[cacheKey] = merged;
              if (newItems.length > 0) {
                pageRef.current += 1;
                lastPageCacheRef.current[cacheKey] = pageRef.current;
              } else {
                setHasMore(false);
              }
              return merged;
            });
          } else {
            setList(newItems);
            cacheRef.current[cacheKey] = newItems;
            lastPageCacheRef.current[cacheKey] = 1;
          }
          setLoading(false);
          setRefreshing(false);
          setLoadingMore(false);
        });
      },
      [selectedDay, selectedType]
    );

    var handleLoadMore = function () {
      if (!isLoading && !isLoadingMore && hasMore) {
        fetchList(true);
      }
    };

    React.useEffect(
      function () {
        fetchList();
      },
      [fetchList]
    );

    var isDarkMode = theme.isDarkMode();
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(
        ReactNative.View,
        {
          style: [
            mainStyle.container,
            isDarkMode && {
              backgroundColor: colors.backgroundDark,
            },
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: isDarkMode
              ? mainStyle.contentContainerDark
              : mainStyle.contentContainer,
          },
          React.createElement(PageHeaderBar, {
            title: React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  alignItems: "flex-end",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerTitle,
                },
                lang("每週連載更新")
              )
            ),
          }),
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.typeBox,
                {
                  justifyContent: "space-between",
                },
              ],
            },
            daysRef.current.map(function (day) {
              return React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: day.id,
                  onPress: function () {
                    return setSelectedDay(day.id);
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.type,
                      day.id === selectedDay
                        ? {
                            color: colors.secondary,
                          }
                        : {
                            color: "white",
                          },
                    ],
                  },
                  day.title
                )
              );
            })
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.typeBox,
            },
            typesRef.current.map(function (type) {
              return React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: type.id,
                  onPress: function () {
                    return setSelectedType(type.id);
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      styles.type,
                      type.id === selectedType
                        ? {
                            color: colors.secondary,
                          }
                        : {
                            color: "white",
                          },
                    ],
                  },
                  type.title
                )
              );
            })
          ),
          isLoading && !isRefreshing
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(ReactNative.FlatList, {
                data: list,
                style: [
                  {
                    paddingLeft: (0.040000000000000036 * windowDimensions.window.width) / 2,
                  },
                  isDarkMode && {
                    backgroundColor: colors.backgroundDark,
                  },
                ],
                keyExtractor: function (item) {
                  return item.id.toString();
                },
                numColumns: 3,
                renderItem: function (renderProps) {
                  var item = renderProps.item;
                  return React.createElement(ComicListItem, {
                    showUpdate: true,
                    item,
                    categoryStyle: verticalListStyle.listCategory,
                    containerStyle: verticalListStyle.listCardContainer,
                  });
                },
                ListEmptyComponent: function () {
                  return React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        padding: 20,
                        alignItems: "center",
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          color: "gray",
                        },
                      },
                      lang("暫無內容")
                    )
                  );
                },
                ListFooterComponent: function () {
                  return hasMore
                    ? React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          onPress: handleLoadMore,
                          disabled: isLoadingMore,
                          style: [
                            styles.loadMoreButton,
                            isLoadingMore && {
                              opacity: 0.5,
                            },
                          ],
                        },
                        isLoadingMore
                          ? React.createElement(ReactNative.ActivityIndicator, {
                              color: colors.secondary,
                            })
                          : React.createElement(
                              ReactNative.Text,
                              {
                                style: {
                                  color: "white",
                                },
                              },
                              lang("加載更多")
                            )
                      )
                    : React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            padding: 15,
                            alignItems: "center",
                          },
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: {
                              color: "gray",
                            },
                          },
                          lang("已經到底啦")
                        )
                      );
                },
                refreshControl: React.createElement(ReactNative.RefreshControl, {
                  refreshing: isRefreshing,
                  onRefresh: function () {
                    var cacheKey = selectedDay + "_" + selectedType;
                    setRefreshing(true);
                    delete cacheRef.current[cacheKey];
                    delete lastPageCacheRef.current[cacheKey];
                    fetchList();
                  },
                  colors: [colors.secondary],
                }),
                contentContainerStyle: [
                  styles.scrollViewContainer,
                  isDarkMode && {
                    backgroundColor: colors.primaryDark,
                  },
                ],
                removeClippedSubviews: true,
              })
        )
      )
    );
  }

  e.default = WeeklySerializationScreen;
}