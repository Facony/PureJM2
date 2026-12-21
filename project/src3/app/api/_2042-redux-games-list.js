/*!
 * module 2042
 * deps: [1,648,662]
 */
export default function __module_2042__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadGamesList = function (isLoading, isLoadMore) {
      return {
        type: actionTypes.LOAD_GAMES_LIST,
        isLoading: isLoading,
        isLoadMore: isLoadMore,
      };
    },
    getGamesList = function (info) {
      return {
        type: actionTypes.GET_GAMES_LIST,
        info: info,
      };
    };

  // 获取游戏列表；第四个参数为是否加载更多，缺省 false。
  e.games = function (url, params, isLoading, isLoadMore) {
    var loadMore = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
    return function (dispatch) {
      dispatch(loadGamesList(isLoading, loadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getGamesList(response.data));
        },
        function (error) {
          dispatch(getGamesList(error));
        }
      );
    };
  };
}