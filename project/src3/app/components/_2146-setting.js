/*!
 * module 2146
 * deps: [1,155,156,157,159,162,55,410,2,825,649,651]
 */
export default function __module_2146__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    reactRedux = r(d[7]),
    ReactNative = r(d[8]),
    navigation = r(d[9]),
    appMeta = r(d[10]),
    lang = r(d[11]).lang;

  // 版本更新守卫：监听设置信息，Android 自动跳转更新页，iOS 弹窗提示更新。
  class VersionUpdateGuard extends React.Component {
    componentDidUpdate() {
      var Setting = this.props.Setting;
      if (!Setting.isLoading && ReactNative.Platform.OS === "android") {
        if (
          Setting.info &&
          Setting.info.version &&
          Setting.info.version !== appMeta.version &&
          Setting.info.test_version !== appMeta.version
        ) {
          navigation.navigate("UpdateVersion");
        } else {
          var currentRouteName =
            navigation.navigationRef.current && navigation.navigationRef.current.getCurrentRoute
              ? navigation.navigationRef.current.getCurrentRoute().name
              : "";
          if (currentRouteName === "UpdateVersion") {
            navigation.goBack();
          }
        }
      }
      if (!Setting.isLoading && ReactNative.Platform.OS === "ios") {
        if (
          Setting.info &&
          Setting.info.ios_version &&
          Setting.info.ios_version !== appMeta.ios_version &&
          Setting.info.ios_test_version !== appMeta.ios_version
        ) {
          ReactNative.Alert.alert(
            lang("有新版本！"),
            lang(
              "為配合系統升級並提供最佳體驗，請更新版本至" +
                Setting.info.ios_version +
                "版。"
            ),
            [
              {
                text: lang("關閉"),
                onPress: function () {},
              },
              {
                text: lang("前往更新"),
                onPress: function () {
                  ReactNative.Linking.openURL(Setting.info.ios_store_link);
                },
              },
            ]
          );
        }
      }
    }

    render() {
      return React.createElement(React.Fragment, null);
    }
  }

  var ConnectedVersionUpdateGuard = reactRedux.connect(function (state) {
    return {
      Setting: state.Setting,
    };
  }, {})(VersionUpdateGuard);
  e.default = ConnectedVersionUpdateGuard;
}