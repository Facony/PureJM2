/*!
 * module 2237
 * deps: [2,650]
 */
export default function __module_2237__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);

  // 首页列表分页状态：接口分别使用 promote/latest 的 loading、loadMore、refresh 标志。
  const isPromoteLoading = true;
  let isLatestLoading = true;
  let isLoadMore = false;
  const isRefreshing = false;
  let isRefreshRequested = false;
  const listParams = {
    page: 0,
  };

  // 首页交互与生命周期：签到弹窗检查、运营位/最新列表请求、focus 状态栏刷新、分页加载与卸载清理。
  const toggleModal = (ctx) => {
    ctx.setState({
      signListVisible: !ctx.state.signListVisible,
    });
  };

  const checkIfComponentShown = async (ctx) => {
    try {
      const now = new Date();
      now.setHours(now.getHours() + 8);
      const cutoff = new Date(2024, 3, 1);
      if (now < cutoff) {
        const lastOpenedDate = await ReactNative.AsyncStorage.getItem(
          "lastOpenedDate"
        );
        const today = now.toLocaleDateString();
        if (!lastOpenedDate || lastOpenedDate !== today) {
          setTimeout(async () => {
            ctx.setState({
              signListVisible: true,
            });
            await ReactNative.AsyncStorage.setItem("lastOpenedDate", today);
          }, 5000);
        }
      }
    } catch (error) {
      console.error("Error checking if component should be shown:", error);
    }
  };

  const initData = (ctx, options) => {
    const props = ctx.props;
    const main = props.main;
    const latest = props.latest;
    if (options) {
      isRefreshRequested = true;
    }
    main(
      endpoints.API_COMBIC_PROMOTE,
      listParams,
      isPromoteLoading,
      isRefreshing,
      isRefreshRequested
    );
    latest(
      endpoints.API_COMBIC_LATEST,
      listParams,
      isLatestLoading,
      isRefreshing,
      isRefreshRequested
    );
    // 刷新标记只在本次请求派发时生效，避免后续普通初始化误带刷新状态。
    if (options) {
      isRefreshRequested = false;
    }
  };

  const onEndReach = (ctx) => {
    if (ctx.props.Main.isLastLoadMoreLoading) {
      return;
    }
    setTimeout(() => {
      ctx.FlatListRef.endLoading();
      isLoadMore = true;
      isLatestLoading = false;
      isRefreshRequested = false;
      listParams.page += 10;
      ctx.props.latest(
        endpoints.API_COMBIC_LATEST,
        listParams,
        isLatestLoading,
        isLoadMore,
        isRefreshRequested
      );
    }, 2000);
  };

  const didMount = (ctx) => {
    const nav = ctx.props.navigation;
    ctx._isMounted = true;
    ctx._unsubscribe = nav.addListener("focus", () => {
      if (ctx._isMounted) {
        ctx.setState(
          {
            showStatusBar: !ctx.state.showStatusBar,
          },
          () => {
            setTimeout(() => {
              if (ctx._isMounted) {
                ctx.setState({
                  showStatusBar: !ctx.state.showStatusBar,
                });
              }
            }, 1);
          }
        );
      }
    });
    ctx.initData();
    ctx.checkIfComponentShown();
  };

  const willUnmount = (ctx) => {
    ctx._isMounted = false;
    ctx._unsubscribe();
  };

  e.toggleModal = toggleModal;
  e.checkIfComponentShown = checkIfComponentShown;
  e.initData = initData;
  e.onEndReach = onEndReach;
  e.didMount = didMount;
  e.willUnmount = willUnmount;
}
