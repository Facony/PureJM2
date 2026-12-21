/*!
 * module 2053
 * deps: []
 */
export default function __module_2053__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[3]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[4]),
    WebView = r(d[5]).WebView,
    colors = r(d[6]).colors,
    md5 = interopDefault(r(d[7])).default,
    appMeta = r(d[8]),
    endpoints = r(d[9]),
    FastImage = interopDefault(r(d[10])).default,
    reactRedux = r(d[11]),
    lang = r(d[12]).lang,
    Icon = interopDefault(r(d[13])).default,
    apiClient = interopDefault(r(d[14])).default,
    HeaderBar = interopDefault(r(d[15])).default,
    navigation = r(d[16]);

  var PLATFORM_COLORS = {
    patreon: "#c53e2c",
    fanbox: "#59bde8",
    fantia: "#3f751c",
    boosty: "#b27d0a",
    dlsite: "#0f1883",
    gumroad: "#ff90e8",
    subscribestar: "#56b8ae",
  };

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
    webView: {
      opacity: 0.99,
      minHeight: 500,
      minWidth: 1,
    },
    pressableContainer: {
      flexDirection: "row",
      alignItems: "center",
      padding: 8,
      justifyContent: "space-between",
    },
    containerTitle: {
      fontSize: 14,
      color: "white",
    },
    workCard: {
      width: 100,
      margin: 8,
      backgroundColor: "white",
      overflow: "hidden",
    },
    workImage: {
      width: 100,
      aspectRatio: 1,
    },
    workTitle: {
      padding: 8,
      fontSize: 12,
      fontWeight: "bold",
    },
    workPlatformName: {
      position: "absolute",
      top: 4,
      right: 4,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 8,
    },
    workPlatformNameText: {
      color: "white",
      fontSize: 12,
    },
    loading: {
      width: 100,
      height: 100,
      alignSelf: "center",
    },
    noDataText: {
      color: "white",
      textAlign: "center",
      margin: 8,
    },
  });

  // 相关作品卡片：作品封面、平台色条与标题。
  function RelatedWorkCard(props) {
    var work = props.item;
    var imgHost = props.imgHost;
    var platformColor = PLATFORM_COLORS[work.platform_name] || "transparent";
    return React.createElement(
      ReactNative.Pressable,
      {
        onPress: function () {
          navigation.navigate("CreatorView", {
            workId: work.id,
          });
        },
        style: styles.workCard,
      },
      React.createElement(FastImage, {
        source: {
          uri: "" + imgHost + work.work_image,
        },
        style: styles.workImage,
      }),
      React.createElement(
        ReactNative.View,
        {
          style: [
            styles.workPlatformName,
            {
              backgroundColor: platformColor,
            },
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.workPlatformNameText,
          },
          work.platform_name
        )
      ),
      React.createElement(
        ReactNative.Text,
        {
          numberOfLines: 1,
          style: styles.workTitle,
        },
        work.work_title
      )
    );
  }

  // 相关作品折叠区：默认展开，点击标题可收起。
  function RelatedWorksSection(props) {
    var Setting = props.Setting;
    var workInfo = props.workInfo;
    var isExpandedState = React.useState(true);
    var isExpanded = isExpandedState[0];
    var setIsExpanded = isExpandedState[1];
    var hasRelatedWorks =
      workInfo != null &&
      workInfo.related_works != null &&
      workInfo.related_works.length > 0;
    return React.createElement(
      ReactNative.View,
      null,
      React.createElement(
        ReactNative.Pressable,
        {
          style: styles.pressableContainer,
          onPress: function () {
            return setIsExpanded(!isExpanded);
          },
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.containerTitle,
          },
          lang("相關作品"),
          isExpanded && lang("→右滑看更多→")
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
            },
          },
          isExpanded &&
            React.createElement(
              ReactNative.Text,
              {
                style: styles.containerTitle,
              },
              lang("收合")
            ),
          React.createElement(Icon, {
            name: isExpanded ? "angle-up" : "angle-down",
            size: 16,
            color: "white",
            style: {
              marginLeft: 4,
            },
          })
        )
      ),
      isExpanded &&
        (hasRelatedWorks
          ? React.createElement(ReactNative.FlatList, {
              horizontal: true,
              data: workInfo.related_works,
              renderItem: function (renderProps) {
                return React.createElement(RelatedWorkCard, {
                  item: renderProps.item,
                  imgHost: Setting.info.img_host,
                });
              },
              keyExtractor: function (item) {
                return item.id;
              },
            })
          : React.createElement(
              ReactNative.Text,
              {
                style: styles.noDataText,
              },
              lang("無相關作品")
            ))
    );
  }

  // 创作者作品详情页：WebView 展示作品内容，底部可展开相关作品列表。
  function CreatorWorkDetailScreen(props) {
    var Setting = props.Setting;
    var route = props.route;
    var workId =
      route.params == null || route.params.workId == null ? "" : route.params.workId;
    var workInfoState = React.useState(null);
    var workInfo = workInfoState[0];
    var setWorkInfo = workInfoState[1];
    var loadingState = React.useState(true);
    var isLoading = loadingState[0];
    var setIsLoading = loadingState[1];

    function fetchWorkInfo(id) {
      return new Promise(function (resolve, reject) {
        apiClient.fetchGet(
          endpoints.API_CREATOR_WORK_INFO,
          {
            id,
          },
          function (response) {
            if (response.code === 200) {
              resolve(response.data.data);
            } else {
              reject("Failed to fetch works data");
            }
          }
        );
      });
    }

    React.useEffect(
      function () {
        (async function () {
          setIsLoading(true);
          try {
            var data = await fetchWorkInfo(workId);
            setWorkInfo(data);
          } catch (error) {
          } finally {
            setIsLoading(false);
          }
        })();
      },
      [workId]
    );

    var query = "id=" + workId;
    var webUri = "https://" + g.api_host + "/creator_work_view?" + query;
    var timestamp = Math.floor(new Date().getTime() / 1000);
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(HeaderBar, {
        handleBackButtonClick: function () {},
        title: React.createElement(
          ReactNative.Text,
          {
            style: styles.headerTitle,
          },
          workInfo == null ? undefined : workInfo.work_title
        ),
      }),
      React.createElement(WebView, {
        bounces: false,
        androidLayerType: "hardware",
        style: styles.webView,
        source: {
          uri: webUri,
          headers: {
            Tokenparam: timestamp + "," + appMeta.version,
            Token: md5("" + timestamp + endpoints.token),
            "User-Agent": g.ua,
          },
        },
        scalesPageToFit: true,
        scrollEnabled: true,
        allowsFullscreenVideo: false,
        allowsInlineMediaPlayback: true,
      }),
      isLoading
        ? React.createElement(FastImage, {
            source: r(d[17]),
            style: styles.loading,
          })
        : React.createElement(RelatedWorksSection, {
            Setting: Setting,
            route,
            workInfo,
          })
    );
  }

  var ConnectedCreatorWorkDetailScreen = reactRedux.connect(function (state) {
    return {
      Setting: state.Setting,
    };
  })(CreatorWorkDetailScreen);
  e.default = ConnectedCreatorWorkDetailScreen;
}