/*!
 * module 2141
 * deps: [1,648,662]
 */
export default function __module_2141__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadBlogsList = (isLoading, isLoadMore) => ({
    type: actionTypes.LOAD_BLOGS_LIST,
    isLoading,
    isLoadMore,
  });
  const getBlogsList = (blogs) => ({
    type: actionTypes.GET_BLOGS_LIST,
    blogs,
  });
  const loadBlogInfo = (isLoading) => ({
    type: actionTypes.LOAD_BLOG_INFO,
    isBlogLoading: isLoading,
  });
  const getBlogInfo = (blog) => ({
    type: actionTypes.GET_BLOG_INFO,
    blog,
  });
  const loadGameInfo = (isLoading) => ({
    type: actionTypes.LOAD_GAME_INFO,
    isGameLoading: isLoading,
  });
  const getGameInfo = (game) => ({
    type: actionTypes.GET_GAME_INFO,
    game,
  });

  // 博客列表；第四个参数为是否加载更多，缺省 false。
  e.blogs =
    (url, params, isLoading, isLoadMore = false) =>
    (dispatch) => {
      dispatch(loadBlogsList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => dispatch(getBlogsList(response.data)),
        (error) => {
          dispatch(getBlogsList(error));
        }
      );
    };

  // 博客详情（GET）。
  e.blog = (url, params, isLoading) => (dispatch) => {
    dispatch(loadBlogInfo(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getBlogInfo(response.data)),
      (error) => {
        dispatch(getBlogInfo(error));
      }
    );
  };

  // 游戏详情（GET）。
  e.game = (url, params, isLoading) => (dispatch) => {
    dispatch(loadGameInfo(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getGameInfo(response.data)),
      (error) => {
        dispatch(getGameInfo(error));
      }
    );
  };
}
