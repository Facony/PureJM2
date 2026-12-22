/*!
 * module 2228
 * deps: [650,648]
 */
export default function __module_2228__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const apiClient = r(d[1]).default || r(d[1]);

  let listParams = {
    page: 1,
  };

  // 游戏列表/搜索页交互与生命周期：刷新、初始化、分页、slug/子类型变更重新请求和 focus 状态栏刷新。
  const setListParams = (nextParams) => {
    listParams = nextParams;
  };

  const refreshData = (ctx) => {
    ctx.setState({
      isLoading: true,
      isLoadMore: false,
    });
    const state = ctx.state;
    const currentSlug = state.currentSlug;
    const currentSubType = state.currentSubType;
    listParams = currentSubType
      ? {
          page: 1,
          game_type: currentSubType,
        }
      : currentSlug !== ""
      ? {
          page: 1,
          category: currentSlug,
        }
      : {
          page: 1,
        };
    apiClient.fetchGet(endpoints.API_ALL_GAMES_LIST, listParams, (response) => {
      if (response != null && response.data) {
        ctx.setState({
          gameData: response.data,
          isLoading: false,
          isAllLoaded: false,
        });
      }
    });
  };

  const initData = (ctx) => {
    ctx.setState({
      isLoading: true,
      isLoadMore: false,
    });
    apiClient.fetchGet(endpoints.API_ALL_GAMES_LIST, listParams, (response) => {
      if (response != null && response.data) {
        ctx.setState({
          gameData: response.data,
          isLoading: false,
          isAllLoaded: false,
        });
      }
    });
  };

  const onEndReach = (ctx) => {
    ctx.setState({
      isLoadMore: true,
    });
    setTimeout(() => {
      const state = ctx.state;
      const gameData = state.gameData;
      const currentSlug = state.currentSlug;
      ctx.FlatListRef.endLoading();
      listParams.page += 1;
      if (currentSlug !== "") {
        listParams.category = currentSlug;
      }
      apiClient.fetchGet(
        endpoints.API_ALL_GAMES_LIST,
        listParams,
        (response) => {
          if (response != null && response.data) {
            const existingGames =
              (gameData == null ? undefined : gameData.games) || [];
            if (existingGames.length < 18) {
              ctx.setState({
                isAllLoaded: true,
              });
            }
            ctx.setState({
              gameData: Object.assign({}, gameData, {
                games: existingGames.concat(response.data.games),
              }),
            });
          }
        }
      );
    }, 2000);
  };

  const didUpdate = (ctx, prevProps, prevState) => {
    const state = ctx.state;
    const currentSlug = state.currentSlug;
    const currentSubType = state.currentSubType;
    const gameData = state.gameData;
    const activeCategory =
      gameData == null || gameData.categories == null
        ? undefined
        : gameData.categories.find((category) => category.slug === currentSlug);
    const hasGameTypes =
      (activeCategory == null || activeCategory.game_types == null
        ? undefined
        : activeCategory.game_types.length) > 0;
    if (prevState.currentSlug !== currentSlug) {
      ctx.setState({
        currentSubType: null,
      });
      if (!hasGameTypes) {
        listParams = {
          page: 1,
          category: currentSlug,
        };
        if (currentSlug === "") {
          delete listParams.category;
        }
        ctx.initData();
      }
    }
    if (prevState.currentSubType !== currentSubType && currentSubType) {
      listParams = {
        page: 1,
        category: currentSlug,
        game_type: currentSubType,
      };
      ctx.initData();
    }
  };

  const willUnmount = (ctx) => {
    ctx._unsubscribe();
  };

  const didMount = (ctx) => {
    ctx.initData();
    ctx._unsubscribe = ctx.props.navigation.addListener("focus", () => {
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
  };

  e.setListParams = setListParams;
  e.refreshData = refreshData;
  e.initData = initData;
  e.onEndReach = onEndReach;
  e.didUpdate = didUpdate;
  e.willUnmount = willUnmount;
  e.didMount = didMount;
}
