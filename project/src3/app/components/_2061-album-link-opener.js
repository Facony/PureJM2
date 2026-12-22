/*!
 * module 2061
 * deps: [1,155,156,157,159,162,55,2,829,810,718,825,2062]
 */
export default function __module_2061__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const AnimatedViewModule = r(d[8]);
  const AnimatedView = AnimatedViewModule.View;
  const Icon = interopDefault(r(d[9])).default;
  const windowDimensions = interopDefault(r(d[10])).default;
  const navigation = r(d[11]);
  const Share = interopDefault(r(d[12])).default;

  // 相册页顶部悬浮操作栏：返回 + 相册标题 + 分享链接。
  class AlbumLinkOpener extends React.Component {
    componentDidMount() {}

    render() {
      const props = this.props;
      const isShow = props.IsShow;
      const album = props.data;
      const topPosition = props.topPosition;
      const paddingTop = props.paddingTop;
      const backgroundColor = props.backgroundColor;
      const Setting = props.Setting;
      const extraPaddingTop = paddingTop != null ? paddingTop : 0;
      return React.createElement(
        AnimatedView,
        {
          animation: isShow ? "slideInDown" : "slideOutUp",
          useNativeDriver: true,
          duration: 100,
          style: {
            position: "absolute",
            top: topPosition,
            zIndex: 2,
            backgroundColor:
              backgroundColor != null
                ? backgroundColor
                : "rgba(35, 35, 35, 0.89)",
            width: windowDimensions.window.width,
            height: 40 + extraPaddingTop,
            flexDirection: "row",
            justifyContent: "space-between",
            paddingLeft: 5,
            paddingRight: 7,
            alignItems: "center",
            paddingTop: extraPaddingTop,
          },
        },
        React.createElement(
          ReactNative.TouchableHighlight,
          {
            style: {
              justifyContent: "center",
              padding: 5,
            },
            onPress: () => {
              navigation.goBack();
            },
          },
          React.createElement(Icon, {
            name: "arrow-left",
            color: "#ececec",
            size: 24,
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              justifyContent: "center",
              width: "80%",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: "white",
              },
              numberOfLines: 1,
            },
            (album && album.name) || ""
          )
        ),
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            onPress: () =>
              Share.open({
                title: album.name,
                url:
                  "https://" +
                  Setting.info.main_web_host +
                  "/album/" +
                  album.id,
              }),
            style: {
              justifyContent: "center",
              padding: 5,
            },
          },
          React.createElement(Icon, {
            name: "share-alt",
            color: "#ececec",
            size: 24,
          })
        )
      );
    }
  }

  e.default = AlbumLinkOpener;
}
