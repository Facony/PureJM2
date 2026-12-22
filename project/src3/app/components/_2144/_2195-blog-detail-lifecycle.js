/*!
 * module 2195
 * deps: [2]
 */
export default function __module_2195__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);

  // 博客详情页生命周期：初始化数据、聚焦/失焦状态切换与返回键监听。
  const didMount = (ctx) => {
    const navigation = ctx.props.navigation;
    ctx.initData();
    ctx._unsubscribe = navigation.addListener("focus", () => {
      ctx.setState(
        {
          reload: true,
        },
        () => {
          setTimeout(() => {
            ctx.setState({
              reload: false,
              showAd: true,
            });
          }, 100);
        }
      );
    });
    navigation.addListener("blur", () => {
      ctx.setState({
        showAd: false,
      });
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

  e.didMount = didMount;
  e.willUnmount = willUnmount;
}
