/*!
 * module 2042
 * deps: [1,648,662]
 */
export default function __module_2042__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadGamesList = (isLoading, isLoadMore) => ({
    type: actionTypes.LOAD_GAMES_LIST,
    isLoading,
    isLoadMore,
  });
  const getGamesList = (info) => ({
    type: actionTypes.GET_GAMES_LIST,
    info,
  });

  // 获取游戏列表；第四个参数为是否加载更多，缺省 false。
  e.games =
    (url, params, isLoading, isLoadMore = false) =>
    (dispatch) => {
      dispatch(loadGamesList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => dispatch(getGamesList(response.data)),
        (error) => {
          dispatch(getGamesList(error));
        }
      );
    };
}
