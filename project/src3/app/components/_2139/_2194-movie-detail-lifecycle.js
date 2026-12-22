/*!
 * module 2194
 * deps: [2,650]
 */
export default function __module_2194__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const apiConfig = r(d[1]);

  // 视频详情页生命周期：视频信息请求、聚焦状态切换与硬件返回键监听。
  const requestVideoInfo = (ctx) => {
    const props = ctx.props;
    const video = props.video;
    const route = props.route;
    video(
      apiConfig.API_VIDEO_INFO,
      {
        id: route.params.id,
        video_type: route.params.video_type,
      },
      true
    );
  };

  const didMount = (ctx) => {
    requestVideoInfo(ctx);
    const navigation = ctx.props.navigation;
    ctx._unsubscribe = navigation.addListener("focus", () => {
      ctx.setState(
        {
          showStatusBar: !ctx.state.showStatusBar,
          showBanner: false,
        },
        () => {
          setTimeout(() => {
            ctx.setState({
              showStatusBar: !ctx.state.showStatusBar,
              showBanner: true,
            });
          }, 100);
        }
      );
    });
    ReactNative.BackHandler.addEventListener(
      "hardwareBackPress",
      ctx.handleBackButtonClick
    );
  };

  const willUnmount = (ctx) => {
    ctx._unsubscribe();
    ReactNative.BackHandler.removeEventListener(
      "hardwareBackPress",
      ctx.handleBackButtonClick
    );
  };

  const didUpdate = (ctx, prevProps) => {
    if (prevProps.route.params.id !== ctx.props.route.params.id) {
      requestVideoInfo(ctx);
    }
  };

  e.didMount = didMount;
  e.willUnmount = willUnmount;
  e.didUpdate = didUpdate;
}
