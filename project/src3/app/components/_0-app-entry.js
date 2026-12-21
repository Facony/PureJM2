/*!
 * module 0
 * deps: [1,2,409,2157]
 */
export default function __module_0__(g, r, i, a, m, e, d) {
  // 应用入口：向 React Native 注册根组件，由原生端按应用名拉起。
  var interopDefault = r(d[0]),
    ReactNative = r(d[1]),
    App = interopDefault(r(d[2])),
    appMeta = r(d[3]);
  ReactNative.AppRegistry.registerComponent(
    "ios" === ReactNative.Platform.OS ? appMeta.ios_name : appMeta.name,
    function () {
      return App.default;
    }
  );
}