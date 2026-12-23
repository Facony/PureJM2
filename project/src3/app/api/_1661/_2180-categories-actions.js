/*!
 * module 2180
 * deps: [650,648]
 */
export default function __module_2180__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const apiEndpoints = r(d[0]);
  const apiClientModule = r(d[1]);
  const apiClient =
    apiClientModule && apiClientModule.default
      ? apiClientModule
      : { default: apiClientModule };

  // 分类页数据与分页：收藏标签加载、分类筛选初始化、触底加载更多。
  const initMyTags = (ctx) => {
    if (ctx._isMounted === false) return;
    ctx.setState({
      isLoading: true,
    });
    apiClient.default.fetchGet(
      apiEndpoints.API_TAGS_FAVORITE,
      "",
      (response) => {
        if (ctx._isMounted === false) return;
        const list =
          response && response.data && Array.isArray(response.data.list)
            ? response.data.list
            : [];
        ctx.setState({
          myTags: list,
          isLoading: false,
        });
      },
      () => {
        if (ctx._isMounted === false) return;
        ctx.setState({
          myTags: [],
          isLoading: false,
        });
      }
    );
  };

  const initData = (ctx, queryState) => {
    const { categories, categoriesFilter, route } = ctx.props;
    const slug =
      route && route.params && route.params.slug ? route.params.slug : 0;
    const order =
      ctx.props.route.params && ctx.props.route.params.order
        ? ctx.props.route.params.order
        : "";
    queryState.c = slug;
    queryState.page = 1;
    queryState.o = order;
    ctx.setState({
      isAllLoaded: false,
    });
    categoriesFilter(apiEndpoints.API_CATEGORIES_FILTER_LIST, queryState, true);
    categories(apiEndpoints.API_CATEGORIES_LIST, {}, true);
  };

  const onEndReach = (ctx, queryState) => {
    setTimeout(() => {
      ctx.FlatListRef.endLoading();
      const { CategoriesState, categoriesFilter, route } = ctx.props;
      if (
        (CategoriesState.searchList &&
          CategoriesState.searchList.content.length) >=
        parseInt(CategoriesState.searchList && CategoriesState.searchList.total)
      ) {
        ctx.setState({
          isAllLoaded: true,
        });
        return false;
      }
      const slug =
        route && route.params && route.params.slug ? route.params.slug : "";
      queryState.c = slug;
      queryState.page += 1;
      categoriesFilter(
        apiEndpoints.API_CATEGORIES_FILTER_LIST,
        queryState,
        true,
        true
      );
      ctx.onEndReachedCalledDuringMomentum = true;
    }, 2000);
  };

  e.initMyTags = initMyTags;
  e.initData = initData;
  e.onEndReach = onEndReach;
}
