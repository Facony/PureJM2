/*!
 * module 2022
 * deps: [1,440,448,481,58,459,55,2,729,655,651,730,810,410,648,650,852,718,825,732,1629,2023,2158,2204,2208]
 */
export default function __module_2022__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[22]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const colors = r(d[8]).colors;
  const theme = r(d[9]);
  const lang = r(d[10]).lang;
  const reactRedux = r(d[13]);
  const apiClient = interopDefault(r(d[14])).default;
  const endpoints = r(d[15]);
  const windowDimensions = interopDefault(r(d[17])).default;
  const navigation = r(d[18]);
  const notificationActions = r(d[19]);
  const AdBanner = interopDefault(r(d[20])).default;

  const filterTypes = [
    {
      key: "all",
      label: "全部",
    },
    {
      key: "comic_follow",
      label: "漫畫追蹤通知",
    },
    {
      key: "site_notice",
      label: "站內通知",
    },
  ];

  const styles = r(d[23]).styles;
  const { renderNotification: renderNotificationItem } = r(d[24]);

  // 站内通知页：分类筛选与未读角标、通知展开/已读切换、追踪漫画更新列表、HTML 站内公告与分页加载。
  function NotificationsScreen(props) {
    const Notifications = props.Notifications;
    const Member = props.Member;
    const notifications = props.notifications;
    const [selectedType, setSelectedType] = React.useState("all");
    const [list, setList] = React.useState([]);
    const [expandedMap, setExpandedMap] = React.useState({});
    const [readMap, setReadMap] = React.useState({});
    const unreadCounts =
      (Notifications == null ? undefined : Notifications.notifications) || {};
    const [brokenImages, setBrokenImages] = React.useState({});
    const [isLoadingMore, setLoadingMore] = React.useState(false);
    const [page, setPage] = React.useState(1);
    const [hasMore, setHasMore] = React.useState(true);
    const [showAd, setShowAd] = React.useState(false);
    const [canCloseAd, setCanCloseAd] = React.useState(false);

    const markImageBroken = (imageUrl) => {
      setBrokenImages((previous) =>
        Object.assign({}, previous, {
          [imageUrl]: true,
        })
      );
    };
    const fetchNotifications = async (type) => {
      apiClient.fetchGet(
        endpoints.API_NOTIFICATIONS,
        {
          type,
        },
        (response) => {
          if (response && Array.isArray(response.data)) {
            setList(response.data);
          }
        }
      );
    };

    React.useEffect(() => {
      if (showAd) {
        setCanCloseAd(false);
        const timer = setTimeout(() => {
          setCanCloseAd(true);
        }, 3000);
        return () => clearTimeout(timer);
      }
    }, [showAd]);

    const isLogin = Member != null && Member.isLogin;

    React.useEffect(() => {
      if (isLogin) {
        fetchNotifications(selectedType).then(() => {});
        return () => {};
      }
    }, [selectedType, isLogin]);

    React.useEffect(() => {
      const nextReadMap = {};
      if (Array.isArray(list)) {
        list.forEach((item) => {
          nextReadMap[item.id] = item.read;
        });
      }
      setReadMap(nextReadMap);
    }, [list]);

    const toggleExpand = (id) => {
      setExpandedMap((previous) => {
        const nextExpanded = !previous[id];
        if (nextExpanded) {
          markExpanded(id);
          setShowAd(false);
          setTimeout(() => {
            setShowAd(true);
          }, 0);
        }
        return Object.assign({}, previous, {
          [id]: nextExpanded,
        });
      });
    };
    const toggleRead = (id) => {
      setReadMap((previous) => {
        const nextRead = previous[id] ? 0 : 1;
        updateReadStatus(id, nextRead);
        return Object.assign({}, previous, {
          [id]: nextRead,
        });
      });
    };
    const markExpanded = (id) => {
      setReadMap((previous) =>
        Object.assign({}, previous, {
          [id]: true,
        })
      );
    };
    const updateReadStatus = async (id, read) => {
      try {
        await apiClient.fetchPost(
          endpoints.API_NOTIFICATIONS,
          {
            id,
            read,
          },
          () => {
            notifications(endpoints.API_API_NOTIFICATIONS_UNREAD, {}, true);
          }
        );
      } catch (error) {
        console.error("更新通知已讀狀態失敗:", error);
      }
    };
    const loadMore = async () => {
      if (isLoadingMore || !hasMore) {
        return;
      }
      setLoadingMore(true);
      try {
        const response = await apiClient.fetchGet(endpoints.API_NOTIFICATIONS, {
          type: selectedType,
          page: page + 1,
        });
        if (
          (response == null || response.data == null
            ? undefined
            : response.data.length) > 0
        ) {
          setList((previous) => [].concat(previous, response.data));
          setPage((previous) => previous + 1);
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error("載入更多通知失敗:", error);
      } finally {
        setLoadingMore(false);
      }
    };
    const renderNotification = (renderProps) =>
      renderNotificationItem({
        ...renderProps,
        expandedMap,
        readMap,
        brokenImages,
        toggleExpand,
        toggleRead,
        markImageBroken,
        navigation,
        styles,
        imageSource: r(d[21]),
      });

    const isDarkMode = theme.isDarkMode();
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
    return React.createElement(
      ReactNative.View,
      {
        style: [
          styles.container,
          isDarkMode && {
            backgroundColor: "black",
          },
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: [
            styles.filterContainer,
            isDarkMode && {
              backgroundColor: colors.backgroundDark,
            },
          ],
        },
        filterTypes.map((filter) => {
          const key = filter.key;
          const label = filter.label;
          const unreadCount =
            key === "all"
              ? Object.values(unreadCounts).reduce(
                  (total, count) => total + count,
                  0
                )
              : unreadCounts[key];
          return React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: [
                styles.filterButton,
                selectedType === key && styles.selectedButton,
              ],
              key,
              onPress: () => setSelectedType(key),
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    lineHeight: 24,
                  },
                  selectedType === key
                    ? styles.typeActive
                    : isDarkMode
                    ? styles.darkFont
                    : styles.brightFont,
                ],
              },
              label
            ),
            unreadCount > 0 &&
              React.createElement(
                ReactNative.View,
                {
                  style: styles.unreadBadge,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.unreadText,
                  },
                  unreadCount > 99 ? "99+" : unreadCount
                )
              )
          );
        })
      ),
      React.createElement(ReactNative.FlatList, {
        data: list,
        keyExtractor: (item) => item.id,
        renderItem: (renderProps) =>
          renderNotification({
            item: renderProps.item,
          }),
        scrollEnabled: false,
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
                      onPress: loadMore,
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
              lang("沒有更多通知了")
            ),
      }),
      React.createElement(
        ReactNative.Modal,
        {
          visible: showAd,
          transparent: true,
          animationType: "slide",
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0,0,0,0.5)",
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                width: "80%",
                borderRadius: 10,
                padding: 20,
              },
            },
            React.createElement(AdBanner, {
              width: 0.8 * windowDimensions.window.width - 40,
              height: ((0.8 * windowDimensions.window.width - 40) / 300) * 250,
              group: "app_user_notice",
            }),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                disabled: !canCloseAd,
                onPress: () => {
                  if (canCloseAd) {
                    setShowAd(false);
                  }
                },
                style: {
                  marginTop: 20,
                  backgroundColor: canCloseAd ? colors.secondary : "#ccc",
                  padding: 10,
                  borderRadius: 5,
                  alignSelf: "center",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                  },
                },
                canCloseAd ? lang("關閉廣告") : lang("請稍候...")
              )
            )
          )
        )
      )
    );
  }

  const ConnectedNotificationsScreen = reactRedux.connect(
    (state) => ({
      Notifications: state.Notifications,
      Member: state.Member,
    }),
    {
      notifications: notificationActions.notifications,
    }
  )(NotificationsScreen);
  e.default = ConnectedNotificationsScreen;
}
