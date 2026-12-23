/*!
 * module 2024
 * deps: [1,55,2,729,655,651,730,810,410,648,650,825,718,2158]
 */
export default function __module_2024__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[13]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const theme = r(d[4]);
  const lang = r(d[5]).lang;
  const FastImage = interopDefault(r(d[6])).default;
  const Icon = interopDefault(r(d[7])).default;
  const reactRedux = r(d[8]);
  const apiClient = interopDefault(r(d[9])).default;
  const endpoints = r(d[10]);
  const navigation = r(d[11]);
  const windowDimensions = interopDefault(r(d[12])).default;

  const styles = ReactNative.StyleSheet.create({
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
    const Member = props.Member;
    const [list, setList] = React.useState([]);
    const [total, setTotal] = React.useState(0);
    const [isLoading, setLoading] = React.useState(true);
    const [isLoadingMore, setLoadingMore] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [hasMore, setHasMore] = React.useState(true);

    const isMountedRef = React.useRef(true);
    const loadingMoreRef = React.useRef(false);

    React.useEffect(() => {
      return () => {
        isMountedRef.current = false;
      };
    }, []);

    const loadTracking = (pageNumber, reset) => {
      if (loadingMoreRef.current) {
        return;
      }
      if (reset) {
        setLoading(true);
        setPage(1);
      } else {
        loadingMoreRef.current = true;
        setLoadingMore(true);
      }
      apiClient.fetchGet(
        endpoints.API_ALBUM_TRACKING,
        {
          page: pageNumber,
        },
        (response) => {
          loadingMoreRef.current = false;
          if (!isMountedRef.current) return;
          if (response != null && response.data) {
            const items = Array.isArray(response.data.item)
              ? response.data.item
              : [];
            setList((previousList) =>
              reset ? items : previousList.concat(items)
            );
            if (response.data.totalCnt != null) {
              setTotal(response.data.totalCnt);
            }
            setHasMore(items.length === 20);
          }
          setLoading(false);
          setLoadingMore(false);
        },
        (error) => {
          loadingMoreRef.current = false;
          if (!isMountedRef.current) return;
          console.error("載入追蹤列表失敗:", error);
          setLoading(false);
          setLoadingMore(false);
        }
      );
    };

    const isLogin = Member == null ? undefined : Member.isLogin;

    React.useEffect(() => {
      if (isLogin === true) {
        loadTracking(1, true);
      }
      // 沿用上游逻辑：仅在登录状态变化时刷新，避免 loadTracking 每次渲染重建导致重复请求。
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isLogin]);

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
            uiHelper.getDarkBackgroundStyle(g, colors),
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                fontSize: 16,
              },
              uiHelper.getDarkTextStyle(g, colors),
            ],
          },
          lang("請先登入")
        )
      );
    }

    const isDarkMode = theme.isDarkMode();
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
        keyExtractor: (item) => item.id.toString(),
        numColumns: 2,
        renderItem: (renderProps) => {
          const item = renderProps.item;
          const image = item.image;
          const updatedAt = new Date(1000 * item.update_at);
          const now = new Date();
          const isRecentlyUpdated =
            updatedAt > new Date(now.getTime() - 259200000);
          return React.createElement(
            ReactNative.Pressable,
            {
              onPress: () => navigation.navigate("Detail", { id: item.id }),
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
                onPress: () => {
                  const albumId = item.id;
                  apiClient.fetchPost(
                    endpoints.API_ALBUM_SET_TRACKING,
                    {
                      id: albumId,
                    },
                    (response) => {
                      if (
                        (response == null ? undefined : response.data) !==
                        undefined
                      ) {
                        setList((previousList) =>
                          previousList.filter((album) => album.id !== albumId)
                        );
                        setTotal((previousTotal) => previousTotal - 1);
                        const message =
                          response == null ? undefined : response.data;
                        g.toastTop.show(
                          message,
                          uiHelper.createToastOptions("danger")
                        );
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
        ListHeaderComponent: () =>
          React.createElement(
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
              lang(
                "總數：" + total + "／" + Member.memberInfo.album_favorites_max
              )
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: () => {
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
          ),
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
                      onPress: () => {
                        if (hasMore && !isLoadingMore) {
                          const nextPage = page + 1;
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

  const ConnectedAlbumTrackingTab = reactRedux.connect((state) => ({
    Member: state.Member,
    Setting: state.Setting,
  }))(AlbumTrackingTab);
  e.default = ConnectedAlbumTrackingTab;
}
