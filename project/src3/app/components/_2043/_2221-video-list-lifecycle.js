/*!
 * module 2221
 * deps: [650,648]
 */
export default function __module_2221__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const apiClient = r(d[1]).default || r(d[1]);

  // 视频列表页生命周期：首屏请求、focus 状态栏/Banner 刷新、最新 H 动漫加载、路由参数同步。
  const initData = (ctx) => {
    const props = ctx.props;
    const nav = props.navigation;
    const videos = props.videos;
    const state = ctx.state;
    const videoType = state.video_type;
    const searchQuery = state.search_query;
    const showStatusBar = state.showStatusBar;
    const latestHanime = state.latestHanime;
    videos(
      endpoints.API_VIDEOS_LIST,
      {
        page: 1,
        video_type: videoType,
        search_query: searchQuery,
      },
      true
    );
    ctx._unsubscribe = nav.addListener("focus", () => {
      ctx.setState(
        {
          showStatusBar: !showStatusBar,
          showBanner: false,
        },
        () => {
          setTimeout(() => {
            ctx.setState({
              showStatusBar: !showStatusBar,
              showBanner: true,
            });
          }, 100);
        }
      );
    });
    if (videoType === "video" && !latestHanime.length) {
      apiClient.fetchGet(endpoints.API_LATEST_H_ANIME, {}, (response) => {
        ctx.setState({
          latestHanime: response.data,
        });
      });
    }
  };

  const didUpdate = (ctx, prevProps, prevState) => {
    const route = ctx.props.route;
    const Videos = ctx.props.Videos;
    if (!Videos.isLoading) {
      const state = ctx.state;
      const videoType = state.video_type;
      const searchQuery = state.search_query;
      const prevVideoType = prevState.video_type;
      const prevQuery = prevState.search_query;
      if (videoType !== prevVideoType || searchQuery !== prevQuery) {
        ctx.initData();
      }
      const params = route.params != null ? route.params : {};
      if (
        (params.video_type !== undefined ||
          params.search_query !== undefined) &&
        !(
          params.video_type === videoType && params.search_query === searchQuery
        )
      ) {
        ctx.setState(
          {
            video_type: params.video_type || videoType,
            search_query:
              params.video_type !== videoType ? "" : params.search_query,
          },
          ctx.initData
        );
      }
    }
    if (Videos.isLoadMore && prevProps.Videos.isLoading && !Videos.isLoading) {
      ctx.stopListLoading();
    }
  };

  const didMount = (ctx) => {
    ctx.initData();
  };

  e.initData = initData;
  e.didUpdate = didUpdate;
  e.didMount = didMount;
}
