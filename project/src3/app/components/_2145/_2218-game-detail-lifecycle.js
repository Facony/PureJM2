/*!
 * module 2218
 * deps: [2,650]
 */
export default function __module_2218__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);

  // 游戏详情页交互与生命周期：返回键隐藏广告、拉取游戏详情、focus/blur 刷新广告、卸载清理监听。
  const handleBackButtonClick = (ctx) => {
    ctx.setState({
      showAd: false,
    });
  };

  const initData = (ctx) => {
    const game = ctx.props.game;
    const gid = ctx.props.route.params.gid;
    game(endpoints.API_GAME_INFO + "/" + gid, true);
  };

  const didMount = (ctx) => {
    const nav = ctx.props.navigation;
    ctx.initData();
    ctx._unsubscribe = nav.addListener("focus", () => {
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
    nav.addListener("blur", () => {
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

  e.handleBackButtonClick = handleBackButtonClick;
  e.initData = initData;
  e.didMount = didMount;
  e.willUnmount = willUnmount;
}
