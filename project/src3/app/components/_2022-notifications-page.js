/*!
 * module 2022
 * deps: [1,440,448,481,58,459,55,2,729,655,651,730,810,410,648,650,852,718,825,732,1629,2023]
 */
export default function __module_2022__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    colors = r(d[8]).colors,
    theme = r(d[9]),
    lang = r(d[10]).lang,
    FastImage = interopDefault(r(d[11])).default,
    Icon = interopDefault(r(d[12])).default,
    reactRedux = r(d[13]),
    apiClient = interopDefault(r(d[14])).default,
    endpoints = r(d[15]),
    HtmlContent = interopDefault(r(d[16])).default,
    windowDimensions = interopDefault(r(d[17])).default,
    navigation = r(d[18]),
    notificationActions = r(d[19]),
    AdBanner = interopDefault(r(d[20])).default;

  var filterTypes = [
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

  var styles = ReactNative.StyleSheet.create({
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
    var Notifications = props.Notifications;
    var Member = props.Member;
    var notifications = props.notifications;
    var selectedState = React.useState("all");
    var selectedType = selectedState[0];
    var setSelectedType = selectedState[1];
    var listState = React.useState([]);
    var list = listState[0];
    var setList = listState[1];
    var expandedState = React.useState({});
    var expandedMap = expandedState[0];
    var setExpandedMap = expandedState[1];
    var readState = React.useState({});
    var readMap = readState[0];
    var setReadMap = readState[1];
    var unreadCounts =
      (Notifications == null ? undefined : Notifications.notifications) || {};
    var brokenState = React.useState({});
    var brokenImages = brokenState[0];
    var setBrokenImages = brokenState[1];
    var loadingState = React.useState(false);
    var isLoadingMore = loadingState[0];
    var setLoadingMore = loadingState[1];
    var pageState = React.useState(1);
    var page = pageState[0];
    var setPage = pageState[1];
    var hasMoreState = React.useState(true);
    var hasMore = hasMoreState[0];
    var setHasMore = hasMoreState[1];
    var adState = React.useState(false);
    var showAd = adState[0];
    var setShowAd = adState[1];
    var adCloseState = React.useState(false);
    var canCloseAd = adCloseState[0];
    var setCanCloseAd = adCloseState[1];

    var markImageBroken = function (imageUrl) {
      setBrokenImages(function (previous) {
        return Object.assign({}, previous, {
          [imageUrl]: true,
        });
      });
    };
    var fetchNotifications = async function (type) {
      apiClient.fetchGet(
        endpoints.API_NOTIFICATIONS,
        {
          type,
        },
        function (response) {
          if (response && Array.isArray(response.data)) {
            setList(response.data);
          }
        }
      );
    };

    React.useEffect(
      function () {
        if (showAd) {
          setCanCloseAd(false);
          var timer = setTimeout(function () {
            setCanCloseAd(true);
          }, 3000);
          return function () {
            return clearTimeout(timer);
          };
        }
      },
      [showAd]
    );

    React.useEffect(
      function () {
        if (Member != null && Member.isLogin) {
          fetchNotifications(selectedType).then(function () {});
          return function () {};
        }
      },
      [selectedType, Member == null ? undefined : Member.isLogin]
    );

    React.useEffect(
      function () {
        var nextReadMap = {};
        if (Array.isArray(list)) {
          list.forEach(function (item) {
            nextReadMap[item.id] = item.read;
          });
        }
        setReadMap(nextReadMap);
      },
      [list]
    );

    var toggleExpand = function (id) {
      setExpandedMap(function (previous) {
        var nextExpanded = !previous[id];
        if (nextExpanded) {
          markExpanded(id);
          setShowAd(false);
          setTimeout(function () {
            setShowAd(true);
          }, 0);
        }
        return Object.assign({}, previous, {
          [id]: nextExpanded,
        });
      });
    };
    var toggleRead = function (id) {
      setReadMap(function (previous) {
        var nextRead = previous[id] ? 0 : 1;
        updateReadStatus(id, nextRead);
        return Object.assign({}, previous, {
          [id]: nextRead,
        });
      });
    };
    var markExpanded = function (id) {
      setReadMap(function (previous) {
        return Object.assign({}, previous, {
          [id]: true,
        });
      });
    };
    var updateReadStatus = async function (id, read) {
      try {
        await apiClient.fetchPost(
          endpoints.API_NOTIFICATIONS,
          {
            id,
            read,
          },
          function () {
            notifications(endpoints.API_API_NOTIFICATIONS_UNREAD, {}, true);
          }
        );
      } catch (error) {
        console.error("更新通知已讀狀態失敗:", error);
      }
    };
    var loadMore = async function () {
      if (isLoadingMore || !hasMore) {
        return;
      }
      setLoadingMore(true);
      try {
        var response = await apiClient.fetchGet(endpoints.API_NOTIFICATIONS, {
          type: selectedType,
          page: page + 1,
        });
        var newItems =
          response == null || response.data == null
            ? undefined
            : response.data.length;
        if (
          (response == null || response.data == null
            ? undefined
            : response.data.length) > 0
        ) {
          setList(function (previous) {
            return [].concat(previous, response.data);
          });
          setPage(function (previous) {
            return previous + 1;
          });
        } else {
          setHasMore(false);
        }
      } catch (error) {
        console.error("載入更多通知失敗:", error);
      } finally {
        setLoadingMore(false);
      }
    };
    var renderNotification = function (renderProps) {
      var item = renderProps.item;
      var isExpanded = expandedMap[item.id];
      var typeLabels = {
        comic_follow: lang("漫畫追蹤通知．"),
        site_notice: lang("站內通知．"),
      };
      var notificationTitle =
        item.type === "comic_follow"
          ? lang("[連載更新]你追蹤的漫畫有" + item.content.length + "本更新")
          : item.title || "";
      var isDarkMode = theme.isDarkMode();
      return React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: function () {
            return toggleExpand(item.id);
          },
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
                onPress: function () {
                  return toggleRead(item.id);
                },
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
          (function () {
            if (item.type === "comic_follow") {
              return (
                isExpanded &&
                React.createElement(
                  ReactNative.View,
                  null,
                  item.content.map(function (comic) {
                    return React.createElement(
                      ReactNative.Pressable,
                      {
                        key: comic.comicId,
                        onPress: function () {
                          return navigation.navigate("Detail", {
                            id: comic.comicId,
                          });
                        },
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
                    );
                  })
                )
              );
            }
            if (item.type === "site_notice") {
              var html = item.content;
              var renderers = {
                img: function (node) {
                  var domNode = node.tnode.domNode;
                  var attribs = domNode == null ? undefined : domNode.attribs;
                  var imageUrl = attribs == null ? undefined : attribs.src;
                  var styleString = attribs == null ? undefined : attribs.style;
                  var imageStyle = styleString
                    ? styleString.split(";").reduce(function (acc, declaration) {
                        var parts = declaration.split(":").map(function (value) {
                          return value.trim();
                        });
                        var property = parts[0];
                        var value = parts[1];
                        if (!property || !value) {
                          return acc;
                        }
                        var camelProperty = property.replace(
                          /-./g,
                          function (match) {
                            return match[1].toUpperCase();
                          }
                        );
                        var parsedValue = value.endsWith("px")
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
                    onError: function () {
                      return markImageBroken(imageUrl);
                    },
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
                onPress: function () {
                  return toggleRead(item.id);
                },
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
    var isDarkMode = theme.isDarkMode();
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
        filterTypes.map(function (filter) {
          var key = filter.key;
          var label = filter.label;
          var unreadCount =
            key === "all"
              ? Object.values(unreadCounts).reduce(function (total, count) {
                  return total + count;
                }, 0)
              : unreadCounts[key];
          return React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: [
                styles.filterButton,
                selectedType === key && styles.selectedButton,
              ],
              key,
              onPress: function () {
                return setSelectedType(key);
              },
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
        keyExtractor: function (item) {
          return item.id;
        },
        renderItem: function (renderProps) {
          return renderNotification({
            item: renderProps.item,
          });
        },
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
              height:
                ((0.8 * windowDimensions.window.width - 40) / 300) * 250,
              group: "app_user_notice",
            }),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                disabled: !canCloseAd,
                onPress: function () {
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

  var ConnectedNotificationsScreen = reactRedux.connect(
    function (state) {
      return {
        Notifications: state.Notifications,
        Member: state.Member,
      };
    },
    {
      notifications: notificationActions.notifications,
    }
  )(NotificationsScreen);
  e.default = ConnectedNotificationsScreen;
}