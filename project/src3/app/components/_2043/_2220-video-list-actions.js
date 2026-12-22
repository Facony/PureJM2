/*!
 * module 2220
 * deps: [650]
 */
export default function __module_2220__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);

  const listParams = {
    page: 1,
  };

  // 视频列表页交互：分类标签更新、列表 loading 收尾与分页加载。
  const pressTag = (ctx, tag) => {
    const update = {};
    if (tag.video_type) {
      update.video_type = tag.video_type;
    }
    if (tag.search_query) {
      update.search_query = tag.search_query;
    }
    ctx.setState(update);
  };

  const stopListLoading = async (ctx) => {
    await ctx.FlatListRef.endLoading();
  };

  const onEndReach = (ctx) => {
    const props = ctx.props;
    const Videos = props.Videos;
    const videos = props.videos;
    const videoType = ctx.state.video_type;
    const searchQuery = ctx.state.search_query;
    if (ctx.state.isAllLoaded || Videos.isLoading) {
      return;
    }
    const loadedCount =
      Videos.videos == null ? undefined : Videos.videos.list.length;
    const total = Videos.videos == null ? undefined : Videos.videos.total;
    if (loadedCount >= parseInt(total, 10)) {
      ctx.setState({
        isAllLoaded: true,
      });
    } else {
      listParams.video_type = videoType;
      listParams.page += 1;
      listParams.search_query = searchQuery;
      videos(endpoints.API_VIDEOS_LIST, listParams, true, true);
    }
  };

  e.pressTag = pressTag;
  e.stopListLoading = stopListLoading;
  e.onEndReach = onEndReach;
}
