/*!
 * module 2106
 * deps: [1,55,2,810,718,825,2062,651,729,1636,648,650,2158]
 */
export default function __module_2106__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[12]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const windowDimensions = interopDefault(r(d[4])).default;
  const navigation = r(d[5]);
  const shareHelper = interopDefault(r(d[6])).default;
  const lang = r(d[7]).lang;
  const colors = r(d[8]).colors;
  const LinearGradient = interopDefault(r(d[9])).default;
  const apiClient = interopDefault(r(d[10])).default;
  const endpoints = r(d[11]);
  // 本地破解：跳过客户端金币购买校验，所有“禁漫去碼”漫画均按已购买处理。
  const SKIP_COIN_PURCHASE_CHECK = true;

  const styles = ReactNative.StyleSheet.create({
    imageBackground: {
      width: "100%",
      justifyContent: "space-between",
    },
    linearGradientTop: {
      width: windowDimensions.window.width,
      padding: 10,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    iconButton: {
      margin: 5,
    },
    linearGradientBottom: {
      height: "100%",
      justifyContent: "flex-end",
    },
    infoContainer: {
      paddingHorizontal: 20,
      marginVertical: 10,
    },
    title: {
      color: "white",
      marginBottom: 10,
      fontSize: 15,
      fontWeight: "bold",
    },
    authorContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "baseline",
    },
    author: {
      color: colors.secondary,
      fontSize: 13,
    },
    readButton: {
      fontSize: 16,
      fontWeight: "bold",
      color: "white",
      backgroundColor: colors.secondary,
      textAlign: "center",
      paddingVertical: 15,
    },
  });

  // 漫画详情页头图区：加载阅读历史/最近阅读章节，展示书名作者与开始/继续阅读按钮，并支持金币购买去码章节。
  class ComicDetailBanner extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        currentStorage: [],
        latestViewId: 0,
        modalVisible: false,
      };
      this.getHistoryData = async () => {
        const data = this.props.data;
        if (data.series_id > 0) {
          const historyKey = "series_history_" + data.series_id;
          const latestKey = "series_latest_view_" + data.series_id;
          const historyRaw = await ReactNative.AsyncStorage.getItem(historyKey);
          const latestRaw = await ReactNative.AsyncStorage.getItem(latestKey);
          if (historyRaw) {
            try {
              const parsedHistory = JSON.parse(historyRaw);
              if (this._isMounted) {
                this.setState({
                  currentStorage:
                    Array.isArray(parsedHistory) &&
                    Array.isArray(parsedHistory[0])
                      ? parsedHistory[0]
                      : [],
                });
              }
            } catch (e) {
              // 忽略损坏的本地历史缓存。
            }
          }
          if (latestRaw) {
            if (this._isMounted) {
              this.setState({
                latestViewId: parseInt(latestRaw, 10),
              });
            }
          } else if (this._isMounted) {
            this.setState({
              latestViewId: 0,
            });
          }
        }
      };
      this.handleModal = () => {
        this.props.handleModal();
      };
      this.coinBuyComics = () => {
        const data = this.props.data;
        apiClient.fetchPost(
          endpoints.API_COIN_BUY_COMICS,
          {
            id: data.id,
          },
          (response) => {
            const message = response.data.msg;
            const toastOptions = uiHelper.createToastOptions(
              response.data.status === "fail" ? "danger" : "success"
            );
            if (response.data.status === "fail") {
              this.toast.show(message, toastOptions);
            }
            if (response.data.status === "ok") {
              this.setState({
                modalVisible: !this.state.modalVisible,
              });
              g.toastTop.show(message, toastOptions);
              setTimeout(() => this.props.refreshData(), 1000);
            }
          }
        );
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this.getHistoryData();
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    render() {
      const data = this.props.data;
      const previewImage = this.props.preview_image;
      const Setting = this.props.Setting;
      const backgroundHeight = this.props.backgroundHeight;
      const latestViewId = this.state.latestViewId;
      return React.createElement(
        ReactNative.ImageBackground,
        {
          style: [
            styles.imageBackground,
            {
              height: backgroundHeight,
            },
          ],
          source: {
            uri: previewImage,
          },
        },
        React.createElement(
          LinearGradient,
          {
            style: styles.linearGradientTop,
            colors: ["rgba(0, 0, 0, 0.8)", "rgba(35, 35, 35, 0)"],
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: styles.iconButton,
              onPress: () => navigation.goBack(),
            },
            React.createElement(Icon, {
              name: "arrow-left",
              size: 24,
              color: "white",
            })
          ),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: styles.iconButton,
              onPress: () => {
                shareHelper.open({
                  title: data.name,
                  url:
                    "https://" +
                    Setting.info.main_web_host +
                    "/album/" +
                    data.id,
                });
              },
            },
            React.createElement(Icon, {
              name: "share-alt",
              size: 24,
              color: "white",
            })
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              width: "100%",
              height: 0.7 * backgroundHeight,
            },
          },
          React.createElement(
            LinearGradient,
            {
              style: styles.linearGradientBottom,
              colors: [
                "rgba(35, 35, 35, 0)",
                "rgba(0, 0, 0, 0.6)",
                "rgba(0, 0, 0, 1)",
              ],
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.infoContainer,
              },
              data.is_aids &&
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.title,
                    numberOfLines: 1,
                  },
                  lang("[禁漫去碼]")
                ),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.title,
                  numberOfLines: 2,
                },
                data.name
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.authorContainer,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.author,
                  },
                  data.author
                )
              )
            ),
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                onPress: () => {
                  if (
                    !SKIP_COIN_PURCHASE_CHECK &&
                    data.is_aids &&
                    !data.purchased
                  ) {
                    this.handleModal();
                  } else {
                    navigation.navigate("Chapter", {
                      id: latestViewId > 0 ? latestViewId : data.id,
                    });
                  }
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.readButton,
                },
                latestViewId > 0 ? lang("繼續閱讀") : lang("開始閱讀")
              )
            )
          )
        )
      );
    }
  }

  e.default = ComicDetailBanner;
}
