/*!
 * module 2141
 * deps: [1,648,662]
 */
export default function __module_2141__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadBlogsList = function (isLoading, isLoadMore) {
      return {
        type: actionTypes.LOAD_BLOGS_LIST,
        isLoading: isLoading,
        isLoadMore: isLoadMore,
      };
    },
    getBlogsList = function (blogs) {
      return {
        type: actionTypes.GET_BLOGS_LIST,
        blogs: blogs,
      };
    },
    loadBlogInfo = function (isLoading) {
      return {
        type: actionTypes.LOAD_BLOG_INFO,
        isBlogLoading: isLoading,
      };
    },
    getBlogInfo = function (blog) {
      return {
        type: actionTypes.GET_BLOG_INFO,
        blog: blog,
      };
    },
    loadGameInfo = function (isLoading) {
      return {
        type: actionTypes.LOAD_GAME_INFO,
        isGameLoading: isLoading,
      };
    },
    getGameInfo = function (game) {
      return {
        type: actionTypes.GET_GAME_INFO,
        game: game,
      };
    };

  // 博客列表；第四个参数为是否加载更多，缺省 false。
  e.blogs = function (url, params, isLoading, isLoadMore) {
    var loadMore = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    return function (dispatch) {
      dispatch(loadBlogsList(isLoading, loadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getBlogsList(response.data));
        },
        function (error) {
          dispatch(getBlogsList(error));
        }
      );
    };
  };

  // 博客详情（GET）。
  e.blog = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadBlogInfo(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getBlogInfo(response.data));
        },
        function (error) {
          dispatch(getBlogInfo(error));
        }
      );
    };
  };

  // 游戏详情（GET）。
  e.game = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadGameInfo(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getGameInfo(response.data));
        },
        function (error) {
          dispatch(getGameInfo(error));
        }
      );
    };
  };
}