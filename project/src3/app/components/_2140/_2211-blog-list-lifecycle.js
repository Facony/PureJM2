/*!
 * module 2211
 * deps: [650,825]
 */
export default function __module_2211__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const navigation = r(d[1]);

  // 博客/游戏文库列表页生命周期与数据初始化：首屏加载、focus 状态栏刷新、路由参数同步、分页结束。
  const initData = (ctx) => {
    const props = ctx.props;
    const nav = props.navigation;
    props.blogs(
      endpoints.API_BLOGS_LIST,
      {
        page: 1,
        blog_type: ctx.state.blog_type,
        search_query: ctx.state.search_query,
      },
      true
    );
    ctx._unsubscribe = nav.addListener("focus", () => {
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

  const didUpdate = (ctx, prevProps, prevState) => {
    const route = ctx.props.route;
    const params = route == null ? undefined : route.params;
    if (
      prevState.blog_type === ctx.state.blog_type &&
      prevState.search_query === ctx.state.search_query &&
      !ctx.props.Blogs.isLoading
    ) {
      ctx.initData();
    }
    if (
      ((params != null && params.blog_type) ||
        (params != null && params.search_query)) &&
      !ctx.props.Blogs.isLoading &&
      (ctx.state.blog_type !== params.blog_type ||
        ctx.state.search_query !== params.search_query)
    ) {
      const nextParams = {
        blog_type:
          ctx.state.blog_type !==
          (params == null ? undefined : params.blog_type)
            ? params.blog_type
            : ctx.state.blog_type,
        search_query:
          ctx.state.blog_type !== params.blog_type ? "" : params.search_query,
      };
      ctx.setState(nextParams);
      navigation.setParams(nextParams);
    }
    if (
      ctx.props.Blogs.isLoadMore &&
      prevProps.Blogs.isLoading &&
      !ctx.props.isLoading
    ) {
      ctx.stopListLoading();
    }
  };

  const didMount = (ctx) => {
    ctx.initData();
  };

  e.initData = initData;
  e.didMount = didMount;
  e.didUpdate = didUpdate;
}
