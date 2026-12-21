/*!
 * module 805
 * deps: [1,155,156,157,159,162,55,2,730,806,651,807]
 */
export default function __module_805__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    FastImage = interopDefault(r(d[8])),
    loadingStyle = r(d[9]).loadingStyle,
    lang = r(d[10]).lang;

  // 全屏加载提示：旋转/静态加载图 + “加载中...”文字。
  class LoadingSpinner extends React.Component {
    render() {
      var customStyle = this.props.customStyle;
      return React.createElement(
        ReactNative.View,
        {
          style: [loadingStyle.container, customStyle],
        },
        React.createElement(FastImage.default, {
          source: r(d[11]),
          style: loadingStyle.img,
        }),
        React.createElement(
          ReactNative.Text,
          {
            style: loadingStyle.title,
          },
          lang("加载中...")
        )
      );
    }
  }

  e.default = LoadingSpinner;
}