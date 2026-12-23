/*!
 * module 2237
 * deps: [650]
 */
export default function __module_2237__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);

  // 首页列表分页状态：每个首页实例独立维护，避免退出重进后残留旧页码和加载标志。
  const getPagingState = (ctx) => {
    if (!ctx._homePaging) {
      ctx._homePaging = {
        isPromoteLoading: true,
        isLatestLoading: true,
        isLoadMore: false,
        isRefreshing: false,
        isRefreshRequested: false,
        listParams: {
          page: 0,
        },
      };
    }
    return ctx._homePaging;
  };

  // 首页交互与生命周期：运营位/最新列表请求、focus 状态栏刷新、分页加载与卸载清理。
  const toggleModal = (ctx) => {
    ctx.setState({
      signListVisible: !ctx.state.signListVisible,
    });
  };

  const initData = (ctx, options) => {
    const props = ctx.props;
    const main = props.main;
    const latest = props.latest;
    const paging = getPagingState(ctx);
    if (options) {
      paging.isRefreshRequested = true;
    }
    main(
      endpoints.API_COMBIC_PROMOTE,
      paging.listParams,
      paging.isPromoteLoading,
      paging.isRefreshing,
      paging.isRefreshRequested
    );
    latest(
      endpoints.API_COMBIC_LATEST,
      paging.listParams,
      paging.isLatestLoading,
      paging.isRefreshing,
      paging.isRefreshRequested
    );
    // 刷新标记只在本次请求派发时生效，避免后续普通初始化误带刷新状态。
    if (options) {
      paging.isRefreshRequested = false;
    }
  };

  const onEndReach = (ctx) => {
    if (ctx.props.Main.isLastLoadMoreLoading) {
      return;
    }
    setTimeout(() => {
      if (!ctx._isMounted || !ctx.FlatListRef) return;
      const paging = getPagingState(ctx);
      ctx.FlatListRef.endLoading();
      paging.isLoadMore = true;
      paging.isLatestLoading = false;
      paging.isRefreshRequested = false;
      paging.listParams.page += 10;
      ctx.props.latest(
        endpoints.API_COMBIC_LATEST,
        paging.listParams,
        paging.isLatestLoading,
        paging.isLoadMore,
        paging.isRefreshRequested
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
  };

  const willUnmount = (ctx) => {
    ctx._isMounted = false;
    ctx._unsubscribe();
  };

  e.toggleModal = toggleModal;
  e.initData = initData;
  e.onEndReach = onEndReach;
  e.didMount = didMount;
  e.willUnmount = willUnmount;
}
