/*!
 * module 1426
 * deps: [1,648,662]
 */
export default function __module_1426__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadHistoryList = (isLoading, isLoadMore) => ({
    type: actionTypes.LOAD_HISTORY_LIST,
    isLoading,
    isLoadMore,
  });
  const getHistoryList = (historyList) => ({
    type: actionTypes.GET_HISTORY_LIST,
    historyList,
  });
  const loadRemoveHistoryList = (isLoading) => ({
    type: actionTypes.LOAD_REMOVE_HISTORY_LIST,
    isRemoveHistoryLoading: isLoading,
  });
  const getRemoveHistoryResult = (result) => ({
    type: actionTypes.GET_REMOVE_HISTORY_LIST,
    removeHistoryResult: result,
  });

  // 获取观看历史列表；失败时按空列表处理。
  e.history = (url, params, isLoading, isLoadMore) => (dispatch) => {
    dispatch(loadHistoryList(isLoading, isLoadMore));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getHistoryList(response.data)),
      () => dispatch(getHistoryList([]))
    );
  };

  // 删除观看历史：成功时把完整响应传入结果，失败时传空数组。
  e.removeHistory = (url, params, isLoading) => (dispatch) => {
    dispatch(loadRemoveHistoryList(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(getRemoveHistoryResult(response)),
      () => dispatch(getRemoveHistoryResult([]))
    );
  };
}
