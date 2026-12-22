/*!
 * module 2022
 * deps: [1,440,448,481,58,459,55,2,729,655,651,730,810,410,648,650,852,718,825,732,1629,2023]
 */
export default function __module_2022__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const colors = r(d[8]).colors;
  const theme = r(d[9]);
  const lang = r(d[10]).lang;
  const FastImage = interopDefault(r(d[11])).default;
  const Icon = interopDefault(r(d[12])).default;
  const reactRedux = r(d[13]);
  const apiClient = interopDefault(r(d[14])).default;
  const endpoints = r(d[15]);
  const HtmlContent = interopDefault(r(d[16])).default;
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

  const styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      paddingBottom: 50,
    },
    filterContainer: {
      flexDirection: "row",
      marginBottom: 10,
      backgroundColor: "white",
      padding: 10,
    },
    filterButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    selectedButton: {
      borderBottomWidth: 2,
      borderBottomColor: colors.secondary,
    },
    filterText: {
      fontWeight: "bold",
    },
    notificationItem: {
      flexDirection: "row",
      padding: 15,
      marginBottom: 10,
      backgroundColor: "white",
    },
    date: {
      fontSize: 14,
    },
    title: {
      marginTop: 5,
      fontSize: 16,
      fontWeight: "bold",
    },
    details: {
      marginTop: 5,
      color: "#999",
    },
    markBtn: {
      flexDirection: "row",
      marginTop: 20,
      marginBottom: 10,
    },
    followBtn: {
      marginRight: 10,
    },
    flexRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    readBtn: {
      color: "#999",
    },
    brightFont: {
      color: "black",
    },
    darkFont: {
      color: "white",
    },
    typeActive: {
      color: colors.secondary,
    },
    unreadBadge: {
      backgroundColor: "red",
      width: 25,
      height: 25,
      borderRadius: 15,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 5,
    },
    unreadText: {
      color: "white",
      fontSize: 12,
      fontWeight: "bold",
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

    React.useEffect(() => {
      if (Member != null && Member.isLogin) {
        fetchNotifications(selectedType).then(() => {});
        return () => {};
      }
    }, [selectedType, Member == null ? undefined : Member.isLogin]);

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
        const response = await apiClient.fetchGet(
          endpoints.API_NOTIFICATIONS,
          {
            type: selectedType,
            page: page + 1,
          }
        );
        const newItems =
          response == null || response.data == null
            ? undefined
            : response.data.length;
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
    const renderNotification = (renderProps) => {
      const item = renderProps.item;
      const isExpanded = expandedMap[item.id];
      const typeLabels = {
        comic_follow: lang("漫畫追蹤通知．"),
        site_notice: lang("站內通知．"),
      };
      const notificationTitle =
        item.type === "comic_follow"
          ? lang("[連載更新]你追蹤的漫畫有" + item.content.length + "本更新")
          : item.title || "";
      const isDarkMode = theme.isDarkMode();
      return React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: () => toggleExpand(item.id),
          style: [
            styles.notificationItem,
            isDarkMode && {
              backgroundColor: colors.backgroundDark,
            },
          ],
        },
        React.createElement(FastImage, {
          source: r(d[21]),
          style: {
            width: 50,
            height: 50,
            borderRadius: 50,
            marginRight: 15,
          },
        }),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.flexRow,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [styles.date, isDarkMode && styles.darkFont],
              },
              typeLabels[item.type] + item.date
            ),
            React.createElement(
              ReactNative.Pressable,
              {
                onPress: () => toggleRead(item.id),
              },
              React.createElement(Icon, {
                name: readMap[item.id] ? "envelope-open" : "envelope",
                size: 20,
                color: colors.secondary,
                style: {
                  marginLeft: 10,
                },
              })
            )
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [styles.title, isDarkMode && styles.darkFont],
            },
            notificationTitle
          ),
          (() => {
            if (item.type === "comic_follow") {
              return (
                isExpanded &&
                React.createElement(
                  ReactNative.View,
                  null,
                  item.content.map((comic) =>
                    React.createElement(
                      ReactNative.Pressable,
                      {
                        key: comic.comicId,
                        onPress: () =>
                          navigation.navigate("Detail", {
                            id: comic.comicId,
                          }),
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.details,
                        },
                        "． ",
                        comic.updateDate
                      ),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            marginTop: 5,
                            color: colors.secondary,
                          },
                        },
                        comic.comicTitle
                      )
                    )
                  )
                )
              );
            }
            if (item.type === "site_notice") {
              const html = item.content;
              const renderers = {
                img: (node) => {
                  const domNode = node.tnode.domNode;
                  const attribs =
                    domNode == null ? undefined : domNode.attribs;
                  const imageUrl =
                    attribs == null ? undefined : attribs.src;
                  const styleString =
                    attribs == null ? undefined : attribs.style;
                  const imageStyle = styleString
                    ? styleString.split(";").reduce((acc, declaration) => {
                        const parts = declaration
                          .split(":")
                          .map((value) => value.trim());
                        const property = parts[0];
                        const value = parts[1];
                        if (!property || !value) {
                          return acc;
                        }
                        const camelProperty = property.replace(
                          /-./g,
                          (match) => match[1].toUpperCase()
                        );
                        const parsedValue = value.endsWith("px")
                          ? parseInt(value, 10)
                          : value;
                        acc[camelProperty] = parsedValue;
                        return acc;
                      }, {})
                    : {};
                  if (!imageUrl || brokenImages[imageUrl]) {
                    return null;
                  }
                  return React.createElement(FastImage, {
                    source: {
                      uri: imageUrl,
                    },
                    style: Object.assign({}, imageStyle, {
                      maxWidth: windowDimensions.window.width - 100,
                      aspectRatio: imageStyle.width / imageStyle.height,
                    }),
                    resizeMode: "contain",
                    onError: () => markImageBroken(imageUrl),
                  });
                },
              };
              return (
                isExpanded &&
                React.createElement(HtmlContent, {
                  contentWidth: windowDimensions.window.width,
                  source: {
                    html: "<p>" + html + "</p>",
                  },
                  tagsStyles: {
                    strong: {
                      color: "#999",
                    },
                    p: {
                      color: "#999",
                    },
                  },
                  renderers,
                })
              );
            }
            return null;
          })(),
          React.createElement(
            ReactNative.View,
            {
              style: styles.markBtn,
            },
            React.createElement(
              ReactNative.Pressable,
              {
                onPress: () => toggleRead(item.id),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [isDarkMode && styles.darkFont],
                },
                readMap[item.id] ? lang("標記未讀．") : lang("標記已讀．")
              )
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.readBtn,
              },
              isExpanded ? lang("縮小訊息") : lang("查看更多")
            )
          )
        )
      );
    };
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