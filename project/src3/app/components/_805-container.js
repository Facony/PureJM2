/*!
 * module 805
 * deps: [1,155,156,157,159,162,55,2,730,806,651,807]
 */
export default function __module_805__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const FastImage = interopDefault(r(d[8]));
  const loadingStyle = r(d[9]).loadingStyle;
  const lang = r(d[10]).lang;

  // 全屏加载提示：旋转/静态加载图 + “加载中...”文字。
  class LoadingSpinner extends React.Component {
    render() {
      const customStyle = this.props.customStyle;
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
