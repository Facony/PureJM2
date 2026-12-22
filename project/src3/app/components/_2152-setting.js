/*!
 * module 2152
 * deps: [1,440,155,156,157,159,162,55,1630,2,825,410,536]
 */
export default function __module_2152__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const WebView = r(d[8]).WebView;
  const ReactNative = r(d[9]);
  const navigation = r(d[10]);
  const reactRedux = r(d[11]);
  const analytics = interopDefault(r(d[12])).default;

  // 游戏横幅广告 WebView 页：接收网页消息、拦截外链、记录点击并按返回键关闭广告。
  class GameAdWebViewScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        loaded: false,
      };
      this.web = React.createRef({});
      this.backAction = () => {
        this.web.injectJavaScript("checkCloseAd();");
        return true;
      };
      this.viewedFinished = async () => {
        const now = new Date();
        const utcDate = new Date(now.toUTCString());
        const timestamp = Math.floor(utcDate.getTime() / 1000);
        await ReactNative.AsyncStorage.setItem(
          this.props.route.params.ad_idzone,
          String(timestamp)
        ).then(() => {
          navigation.goBack();
        });
      };
      this.addEvent = async (url) => {
        await analytics().logEvent("GameAdClick", {
          url,
        });
      };
      this.onShouldStartLoadWithRequest = (request) => {
        const url = request.url;
        if (
          ReactNative.Platform.OS === "ios" &&
          request.navigationType !== "click"
        ) {
          return true;
        }
        ReactNative.Linking.openURL(url);
        this.addEvent(url);
        if (this.web) {
          this.web.stopLoading();
        }
        return false;
      };
      this.onWebViewMessage = (event) => {
        const message = JSON.parse(event.nativeEvent.data);
        switch (message.type) {
          case "link":
            if (message.href) {
              this.addEvent(message.href);
            }
            break;
          case "close":
            if (message.viewed && 1 == message.viewed) {
              this.viewedFinished();
            } else {
              navigation.goBack();
            }
        }
      };
    }

    componentDidMount() {
      ReactNative.BackHandler.addEventListener(
        "hardwareBackPress",
        this.backAction
      );
    }

    componentWillUnmount() {
      ReactNative.BackHandler.removeEventListener(
        "hardwareBackPress",
        this.backAction
      );
    }

    render() {
      const windowSize = ReactNative.Dimensions.get("window");
      const height = windowSize.height;
      const width = windowSize.width;
      const Setting = this.props.Setting;
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
            paddingTop: ReactNative.StatusBar.currentHeight,
          },
        },
        React.createElement(WebView, {
          ref: (webView) => (this.web = webView),
          style: {
            width,
            height,
          },
          scalesPageToFit: false,
          onMessage: this.onWebViewMessage,
          onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
          javaScriptEnabled: true,
          injectedJavaScript: "\n\n",
          source: {
            uri: Setting.info.base_url + "/game-ad-iframe.php",
          },
        })
      );
    }
  }

  const ConnectedGameAdWebViewScreen = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
    }),
    {}
  )(GameAdWebViewScreen);
  e.default = ConnectedGameAdWebViewScreen;
}
