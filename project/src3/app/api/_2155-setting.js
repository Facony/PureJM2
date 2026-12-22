/*!
 * module 2155
 * deps: [1,155,156,157,159,162,55,2,1630,810,718,649,651,410,655]
 */
export default function __module_2155__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const WebView = r(d[8]);
  const Icon = interopDefault(r(d[9]));
  const windowDimensions = interopDefault(r(d[10]));
  const appMeta = r(d[11]);
  const lang = r(d[12]);
  const reactRedux = r(d[13]);
  const theme = r(d[14]);

  // 全屏广告 WebView 页面：进入 3 秒后显示关闭按钮；关闭时先做 iOS 版本强更检查。
  class GameAdScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        showClose: false,
      };
      this.web = React.createRef({});
      this.onClose = this.onClose.bind(this);
      this.onShouldStartLoadWithRequest =
        this.onShouldStartLoadWithRequest.bind(this);
    }

    componentDidMount() {
      this._isMounted = true;
      setTimeout(() => {
        if (this._isMounted) {
          this.setState({
            showClose: true,
          });
        }
      }, 3000);
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    onClose() {
      const Setting = this.props.Setting;
      if (!Setting.isLoading && ReactNative.Platform.OS === "ios") {
        if (
          Setting.info &&
          Setting.info.ios_version &&
          Setting.info.ios_version !== appMeta.ios_version &&
          Setting.info.ios_test_version !== appMeta.ios_version
        ) {
          ReactNative.Alert.alert(
            lang.lang("有新版本！"),
            lang.lang(
              "為配合系統升級並提供最佳體驗，請更新版本至" +
                Setting.info.ios_version +
                "版。"
            ),
            [
              {
                text: lang.lang("關閉"),
                onPress: () => {},
              },
              {
                text: lang.lang("前往更新"),
                onPress: () => {
                  ReactNative.Linking.openURL(Setting.info.ios_store_link);
                },
              },
            ]
          );
        } else {
          this.props.navigation.navigate("Splash");
        }
      }
      if (ReactNative.Platform.OS === "android") {
        this.props.navigation.navigate("Splash");
      }
    }

    // 仅允许 iOS 页面内正常跳转；其它情况（Android 或点击跳转）交给系统浏览器打开。
    onShouldStartLoadWithRequest(request) {
      const url = request.url;
      if (
        ReactNative.Platform.OS !== "ios" ||
        request.navigationType === "click"
      ) {
        ReactNative.Linking.openURL(url);
        if (this.web) this.web.stopLoading();
        return false;
      }
      return true;
    }

    render() {
      const routeParams = this.props.route.params;
      const adGroup = routeParams == null ? undefined : routeParams.group;
      const deviceParam =
        ReactNative.Platform.OS === "ios"
          ? "&device=" + ReactNative.Platform.OS
          : "";
      const adUrl =
        "https://" +
        g.api_host +
        "/ad_template?group=" +
        adGroup +
        "&v=" +
        g.ad_cache_version +
        deviceParam +
        "&lang=" +
        theme.getLanguage() +
        "&ipcountry=" +
        theme.getIpCountry();
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.createElement(WebView.WebView, {
          ref: (ref) => (this.web = ref),
          style: {
            width: windowDimensions.default.window.width,
            height: windowDimensions.default.window.height,
          },
          scalesPageToFit: true,
          onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
          javaScriptEnabled: true,
          source: {
            uri: adUrl,
          },
          allowsFullscreenVideo: false,
          allowsInlineMediaPlayback: true,
        }),
        this.state.showClose &&
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: {
                position: "absolute",
                right: 20,
                top: 50,
                zIndex: 9999,
                width: 36,
                height: 36,
                backgroundColor: "black",
                borderRadius: 30,
                justifyContent: "center",
                alignItems: "center",
              },
              onPress: this.onClose,
            },
            React.createElement(Icon.default, {
              name: "times",
              color: "red",
              size: 20,
            })
          )
      );
    }
  }

  const ConnectedGameAdScreen = reactRedux.connect((state) => ({
    Setting: state.Setting,
  }))(GameAdScreen);
  e.default = ConnectedGameAdScreen;

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: "#f2f2f2",
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });
}
