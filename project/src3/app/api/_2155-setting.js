/*!
 * module 2155
 * deps: [1,155,156,157,159,162,55,2,1630,810,718,649,651,410,655]
 */
export default function __module_2155__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var interopDefault = r(d[0]),
    // React 以命名空间方式引入（既使用 React.default.createElement，也直接使用 React.createRef）
    React = (function (module) {
      if (!module || !module.__esModule) {
        if (null === module || ("object" != typeof module && "function" != typeof module))
          return {
            default: module,
          };
        var namespace = {},
          getOwnPropertyDescriptor =
            Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var key in module)
          if ("default" !== key && Object.prototype.hasOwnProperty.call(module, key)) {
            var descriptor = getOwnPropertyDescriptor
              ? Object.getOwnPropertyDescriptor(module, key)
              : null;
            descriptor && (descriptor.get || descriptor.set)
              ? Object.defineProperty(namespace, key, descriptor)
              : (namespace[key] = module[key]);
          }
        namespace.default = module;
        return namespace;
      }
      return module;
    })(r(d[6])),
    ReactNative = r(d[7]),
    WebView = r(d[8]),
    Icon = interopDefault(r(d[9])),
    windowDimensions = interopDefault(r(d[10])),
    appMeta = r(d[11]),
    lang = r(d[12]),
    reactRedux = r(d[13]),
    theme = r(d[14]);

  // 全屏广告 WebView 页面：进入 3 秒后显示关闭按钮；关闭时先做 iOS 版本强更检查。
  class GameAdScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        showClose: false,
      };
      this.web = React.createRef({});
      this.onClose = this.onClose.bind(this);
      this.onShouldStartLoadWithRequest = this.onShouldStartLoadWithRequest.bind(this);
    }

    componentDidMount() {
      var self = this;
      this._isMounted = true;
      setTimeout(function () {
        self._isMounted &&
          self.setState({
            showClose: true,
          });
      }, 3000);
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    onClose() {
      var Setting = this.props.Setting;
      if (
        !Setting.isLoading &&
        "ios" === ReactNative.Platform.OS
      ) {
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
                onPress: function () {},
              },
              {
                text: lang.lang("前往更新"),
                onPress: function () {
                  ReactNative.Linking.openURL(Setting.info.ios_store_link);
                },
              },
            ]
          );
        } else {
          this.props.navigation.navigate("Splash");
        }
      }
      if ("android" === ReactNative.Platform.OS) {
        this.props.navigation.navigate("Splash");
      }
    }

    // 仅允许 iOS 页面内正常跳转；其它情况（Android 或点击跳转）交给系统浏览器打开。
    onShouldStartLoadWithRequest(request) {
      var url = request.url;
      if ("ios" !== ReactNative.Platform.OS || "click" === request.navigationType) {
        ReactNative.Linking.openURL(url);
        if (this.web) this.web.stopLoading();
        return false;
      }
      return true;
    }

    render() {
      var self = this,
        routeParams = this.props.route.params,
        adGroup = routeParams == null ? void 0 : routeParams.group,
        deviceParam = "ios" === ReactNative.Platform.OS ? "&device=" + ReactNative.Platform.OS : "",
        adUrl =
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
          ref: function (ref) {
            return (self.web = ref);
          },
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

  var ConnectedGameAdScreen = reactRedux.connect(function (state) {
    return {
      Setting: state.Setting,
    };
  })(GameAdScreen);
  e.default = ConnectedGameAdScreen;

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: "#f2f2f2",
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
  });
}