/*!
 * module 2024
 * deps: [1,448,459,55,2,729,655,651,730,810,410,648,650,825,718]
 */
export default function __module_2024__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[3]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[4]),
    colors = r(d[5]).colors,
    theme = r(d[6]),
    lang = r(d[7]).lang,
    FastImage = interopDefault(r(d[8])).default,
    Icon = interopDefault(r(d[9])).default,
    reactRedux = r(d[10]),
    apiClient = interopDefault(r(d[11])).default,
    endpoints = r(d[12]),
    navigation = r(d[13]),
    windowDimensions = interopDefault(r(d[14])).default;

  var styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      paddingBottom: 50,
    },
    itemContainer: {
      flex: 1,
      margin: 8,
    },
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });

  // 会员收藏“追蹤”标签页：两列展示追蹤漫画，支持取消追蹤、刷新和加载更多，未登录展示登录提示。
  function AlbumTrackingTab(props) {
    var Member = props.Member;
    var listState = React.useState([]);
    var list = listState[0];
    var setList = listState[1];
    var totalState = React.useState(0);
    var total = totalState[0];
    var setTotal = totalState[1];
    var loadingState = React.useState(true);
    var isLoading = loadingState[0];
    var setLoading = loadingState[1];
    var loadingMoreState = React.useState(false);
    var isLoadingMore = loadingMoreState[0];
    var setLoadingMore = loadingMoreState[1];
    var pageState = React.useState(1);
    var page = pageState[0];
    var setPage = pageState[1];
    var hasMoreState = React.useState(true);
    var hasMore = hasMoreState[0];
    var setHasMore = hasMoreState[1];

    var loadTracking = function (pageNumber, reset) {
      if (isLoadingMore) {
        return;
      }
      if (reset) {
        setLoading(true);
        setPage(1);
      } else {
        setLoadingMore(true);
      }
      apiClient.fetchGet(
        endpoints.API_ALBUM_TRACKING,
        {
          page: pageNumber,
        },
        function (response) {
          if (response != null && response.data) {
            if (response.data.item) {
              setList(
                reset
                  ? response.data.item
                  : [...list, ...(response.data.item == null ? [] : response.data.item)]
              );
            }
            setTotal(response.data.totalCnt);
            var items = response.data.item;
            setHasMore((items == null ? undefined : items.length) === 20);
          }
          setLoading(false);
          setLoadingMore(false);
        }
      );
    };

    React.useEffect(
      function () {
        if (Member && Member.isLogin === true) {
          loadTracking(1, true);
        }
      },
      [Member == null ? undefined : Member.isLogin]
    );

    if (!Member.isLogin) {
      return React.createElement(
        ReactNative.View,
        {
          style: [
            {
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              height: 0.4 * windowDimensions.window.height,
              backgroundColor: "white",
            },
            g.darkMode === "1"
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                fontSize: 16,
              },
              g.darkMode === "1"
                ? {
                    color: colors.textPrimaryDark,
                  }
                : {},
            ],
          },
          lang("請先登入")
        )
      );
    }

    var isDarkMode = theme.isDarkMode();
    return React.createElement(
      ReactNative.View,
      {
        style: [
          styles.container,
          isDarkMode && {
            backgroundColor: colors.backgroundDark,
          },
        ],
      },
      React.createElement(ReactNative.FlatList, {
        data: list,
        keyExtractor: function (item) {
          return item.id.toString();
        },
        numColumns: 2,
        renderItem: function (renderProps) {
          var item = renderProps.item;
          var image = item.image;
          var updatedAt = new Date(1000 * item.update_at);
          var now = new Date();
          var isRecentlyUpdated = updatedAt > new Date(now.getTime() - 259200000);
          return React.createElement(
            ReactNative.Pressable,
            {
              onPress: function () {
                return navigation.navigate("Detail", {
                  id: item.id,
                });
              },
              style: styles.itemContainer,
            },
            isRecentlyUpdated &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    position: "absolute",
                    left: 5,
                    top: 5,
                    zIndex: 1,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    backgroundColor: "red",
                    borderRadius: 4,
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    numberOfLines: 1,
                    style: {
                      color: "white",
                      fontSize: 16,
                    },
                  },
                  lang("更新")
                )
              ),
            React.createElement(
              ReactNative.Pressable,
              {
                style: {
                  position: "absolute",
                  right: 5,
                  top: 5,
                  zIndex: 1,
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                  backgroundColor: colors.tertiary,
                  borderRadius: 20,
                },
                onPress: function () {
                  var albumId = item.id;
                  apiClient.fetchPost(
                    endpoints.API_ALBUM_SET_TRACKING,
                    {
                      id: albumId,
                    },
                    function (response) {
                      if ((response == null ? undefined : response.data) !== undefined) {
                        setList(function (previousList) {
                          return previousList.filter(function (album) {
                            return album.id !== albumId;
                          });
                        });
                        setTotal(function (previousTotal) {
                          return previousTotal - 1;
                        });
                        var message = response == null ? undefined : response.data;
                        g.toastTop.show(message, {
                          duration: 3000,
                          style: {
                            padding: 0,
                            zIndex: 9999,
                          },
                          textStyle: {
                            fontSize: 16,
                          },
                          type: "danger",
                        });
                      }
                    }
                  );
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  numberOfLines: 1,
                  style: {
                    color: "white",
                  },
                },
                lang("取消追蹤")
              )
            ),
            React.createElement(FastImage, {
              source: {
                uri: image,
              },
              style: {
                aspectRatio: 0.75,
              },
            }),
            React.createElement(
              ReactNative.Text,
              {
                numberOfLines: 1,
                style: {
                  color: colors.secondary,
                },
              },
              item.name
            )
          );
        },
        scrollEnabled: false,
        ListHeaderComponent: function () {
          return React.createElement(
            ReactNative.View,
            {
              style: {
                padding: 10,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginHorizontal: 10,
                marginTop: 10,
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: isDarkMode && {
                  color: colors.textPrimaryDark,
                },
              },
              lang("總數：" + total + "／" + Member.memberInfo.album_favorites_max)
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: function () {
                  loadTracking(1, true);
                },
                disabled: isLoading,
              },
              isLoading
                ? React.createElement(ReactNative.ActivityIndicator, {
                    color: "#999999",
                  })
                : React.createElement(Icon, {
                    name: "redo-alt",
                    size: 20,
                    color: colors.secondary,
                  })
            )
          );
        },
        ListFooterComponent: hasMore
          ? React.createElement(
              ReactNative.View,
              {
                style: {
                  paddingVertical: 10,
                  alignItems: "center",
                },
              },
              isLoadingMore
                ? React.createElement(ReactNative.ActivityIndicator, {
                    size: "small",
                    color: isDarkMode ? colors.primary : colors.main,
                  })
                : React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      onPress: function () {
                        if (hasMore && !isLoadingMore) {
                          var nextPage = page + 1;
                          setPage(nextPage);
                          loadTracking(nextPage);
                        }
                      },
                      style: styles.loadMoreButton,
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.loadMoreText,
                      },
                      lang("加載更多")
                    )
                  )
            )
          : React.createElement(
              ReactNative.Text,
              {
                style: {
                  textAlign: "center",
                  paddingVertical: 10,
                  color: "gray",
                },
              },
              lang("沒有更多追蹤了")
            ),
      })
    );
  }

  var ConnectedAlbumTrackingTab = reactRedux.connect(function (state) {
    return {
      Member: state.Member,
      Setting: state.Setting,
    };
  })(AlbumTrackingTab);
  e.default = ConnectedAlbumTrackingTab;
}