/*!
 * module 0
 * deps: [1,2,409,2157]
 */
export default function __module_0__(g, r, i, a, m, e, d) {
  // 应用入口：向 React Native 注册根组件，由原生端按应用名拉起。
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const App = interopDefault(r(d[2]));
  const appMeta = r(d[3]);
  ReactNative.AppRegistry.registerComponent(
    ReactNative.Platform.OS === "ios" ? appMeta.ios_name : appMeta.name,
    () => App.default
  );
}
