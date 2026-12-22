/*!
 * module 2049
 * deps: [1,448,459,55,2,2048,650,805,809,1424,729,1620,651,648,718,655]
 */
export default function __module_2049__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[3]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[4]);
  const PageHeaderBar = interopDefault(r(d[5])).default;
  const endpoints = r(d[6]);
  const LoadingSpinner = interopDefault(r(d[7])).default;
  const mainStyle = r(d[8]).mainStyle;
  const ComicListItem = interopDefault(r(d[9])).default;
  const colors = r(d[10]).colors;
  const verticalListStyle = r(d[11]).comicVerticalListStyle;
  const lang = r(d[12]).lang;
  const apiClient = interopDefault(r(d[13])).default;
  const windowDimensions = interopDefault(r(d[14])).default;
  const theme = r(d[15]);

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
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
    const now = new Date();
    const today = now.getDay();
    const [selectedDay, setSelectedDay] = React.useState(
      today === 0 ? "7" : today.toString()
    );
    const [selectedType, setSelectedType] = React.useState("all");
    const [list, setList] = React.useState([]);
    const [isLoading, setLoading] = React.useState(true);
    const [isRefreshing, setRefreshing] = React.useState(false);
    const [hasMore, setHasMore] = React.useState(true);
    const [isLoadingMore, setLoadingMore] = React.useState(false);

    const daysRef = React.useRef([
      { id: "1", title: lang("週一") },
      { id: "2", title: lang("週二") },
      { id: "3", title: lang("週三") },
      { id: "4", title: lang("週四") },
      { id: "5", title: lang("週五") },
      { id: "6", title: lang("週六") },
      { id: "7", title: lang("週日") },
      { id: "0", title: lang("已完結") },
    ]);
    const typesRef = React.useRef([
      { id: "all", title: lang("全部") },
      { id: "manga", title: lang("日漫") },
      { id: "hanman", title: lang("韓漫") },
    ]);
    const pageRef = React.useRef(1);
    const cacheRef = React.useRef({});
    const lastPageCacheRef = React.useRef({});

    const fetchList = React.useCallback(
      (loadMore = false) => {
        const cacheKey = selectedDay + "_" + selectedType;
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
        const params = {
          date: selectedDay,
          type: selectedType,
          page: loadMore ? pageRef.current + 1 : 1,
        };
        apiClient.fetchGet(endpoints.API_SERIALIZATION, params, (response) => {
          const newItems =
            (response == null || response.data == null
              ? undefined
              : response.data.list) || [];
          if (loadMore) {
            setList((previousList) => {
              const merged = [...previousList, ...newItems];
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

    const handleLoadMore = () => {
      if (!isLoading && !isLoadingMore && hasMore) {
        fetchList(true);
      }
    };

    React.useEffect(() => {
      fetchList();
    }, [fetchList]);

    const isDarkMode = theme.isDarkMode();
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
            daysRef.current.map((day) =>
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: day.id,
                  onPress: () => setSelectedDay(day.id),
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
              )
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.typeBox,
            },
            typesRef.current.map((type) =>
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  key: type.id,
                  onPress: () => setSelectedType(type.id),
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
              )
            )
          ),
          isLoading && !isRefreshing
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(ReactNative.FlatList, {
                data: list,
                style: [
                  {
                    paddingLeft:
                      (0.040000000000000036 * windowDimensions.window.width) /
                      2,
                  },
                  isDarkMode && {
                    backgroundColor: colors.backgroundDark,
                  },
                ],
                keyExtractor: (item) => item.id.toString(),
                numColumns: 3,
                renderItem: (renderProps) => {
                  const item = renderProps.item;
                  return React.createElement(ComicListItem, {
                    showUpdate: true,
                    item,
                    categoryStyle: verticalListStyle.listCategory,
                    containerStyle: verticalListStyle.listCardContainer,
                  });
                },
                ListEmptyComponent: () =>
                  React.createElement(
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
                  ),
                ListFooterComponent: () =>
                  hasMore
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
                      ),
                refreshControl: React.createElement(
                  ReactNative.RefreshControl,
                  {
                    refreshing: isRefreshing,
                    onRefresh: () => {
                      const cacheKey = selectedDay + "_" + selectedType;
                      setRefreshing(true);
                      delete cacheRef.current[cacheKey];
                      delete lastPageCacheRef.current[cacheKey];
                      fetchList();
                    },
                    colors: [colors.secondary],
                  }
                ),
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
