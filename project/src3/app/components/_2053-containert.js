/*!
 * module 2053
 * deps: [1,55,2,1630,729,679,649,650,730,410,651,810,648,2048,825,807]
 */
export default function __module_2053__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const WebView = r(d[3]).WebView;
  const colors = r(d[4]).colors;
  const md5 = interopDefault(r(d[5])).default;
  const appMeta = r(d[6]);
  const endpoints = r(d[7]);
  const FastImage = interopDefault(r(d[8])).default;
  const reactRedux = r(d[9]);
  const lang = r(d[10]).lang;
  const Icon = interopDefault(r(d[11])).default;
  const apiClient = interopDefault(r(d[12])).default;
  const HeaderBar = interopDefault(r(d[13])).default;
  const navigation = r(d[14]);

  const PLATFORM_COLORS = {
    patreon: "#c53e2c",
    fanbox: "#59bde8",
    fantia: "#3f751c",
    boosty: "#b27d0a",
    dlsite: "#0f1883",
    gumroad: "#ff90e8",
    subscribestar: "#56b8ae",
  };

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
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
  const RelatedWorkCard = (props) => {
    const work = props.item;
    const imgHost = props.imgHost;
    const platformColor = PLATFORM_COLORS[work.platform_name] || "transparent";
    return React.createElement(
      ReactNative.Pressable,
      {
        onPress: () => {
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
  };

  // 相关作品折叠区：默认展开，点击标题可收起。
  const RelatedWorksSection = (props) => {
    const Setting = props.Setting;
    const workInfo = props.workInfo;
    const [isExpanded, setIsExpanded] = React.useState(true);
    const hasRelatedWorks =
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
          onPress: () => setIsExpanded(!isExpanded),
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
              renderItem: (renderProps) =>
                React.createElement(RelatedWorkCard, {
                  item: renderProps.item,
                  imgHost: Setting.info.img_host,
                }),
              keyExtractor: (item) => item.id,
            })
          : React.createElement(
              ReactNative.Text,
              {
                style: styles.noDataText,
              },
              lang("無相關作品")
            ))
    );
  };

  // 创作者作品详情页：WebView 展示作品内容，底部可展开相关作品列表。
  const CreatorWorkDetailScreen = (props) => {
    const Setting = props.Setting;
    const route = props.route;
    const workId =
      route.params == null || route.params.workId == null
        ? ""
        : route.params.workId;
    const [workInfo, setWorkInfo] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(true);

    const fetchWorkInfo = (id) =>
      new Promise((resolve, reject) => {
        apiClient.fetchGet(
          endpoints.API_CREATOR_WORK_INFO,
          {
            id,
          },
          (response) => {
            if (response && response.code === 200 && response.data) {
              resolve(response.data.data);
            } else {
              reject(new Error("Failed to fetch works data"));
            }
          },
          (error) => reject(error)
        );
      });

    React.useEffect(() => {
      let cancelled = false;
      (async () => {
        setIsLoading(true);
        try {
          const data = await fetchWorkInfo(workId);
          if (!cancelled) setWorkInfo(data);
        } catch (error) {
          if (!cancelled) setWorkInfo(null);
        } finally {
          if (!cancelled) setIsLoading(false);
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [workId]);

    const query = "id=" + workId;
    const webUri = "https://" + g.api_host + "/creator_work_view?" + query;
    const timestamp = Math.floor(new Date().getTime() / 1000);
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(HeaderBar, {
        handleBackButtonClick: () => {},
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
            source: r(d[15]),
            style: styles.loading,
          })
        : React.createElement(RelatedWorksSection, {
            Setting,
            route,
            workInfo,
          })
    );
  };

  const ConnectedCreatorWorkDetailScreen = reactRedux.connect((state) => ({
    Setting: state.Setting,
  }))(CreatorWorkDetailScreen);
  e.default = ConnectedCreatorWorkDetailScreen;
}
