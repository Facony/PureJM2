/*!
 * module 1426
 * deps: [1,648,662]
 */
export default function __module_1426__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadHistoryList = function (isLoading, isLoadMore) {
      return {
        type: actionTypes.LOAD_HISTORY_LIST,
        isLoading: isLoading,
        isLoadMore: isLoadMore,
      };
    },
    getHistoryList = function (historyList) {
      return {
        type: actionTypes.GET_HISTORY_LIST,
        historyList: historyList,
      };
    },
    loadRemoveHistoryList = function (isLoading) {
      return {
        type: actionTypes.LOAD_REMOVE_HISTORY_LIST,
        isRemoveHistoryLoading: isLoading,
      };
    },
    getRemoveHistoryResult = function (result) {
      return {
        type: actionTypes.GET_REMOVE_HISTORY_LIST,
        removeHistoryResult: result,
      };
    };

  // 获取观看历史列表；失败时按空列表处理。
  e.history = function (url, params, isLoading, isLoadMore) {
    return function (dispatch) {
      dispatch(loadHistoryList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getHistoryList(response.data));
        },
        function () {
          return dispatch(getHistoryList([]));
        }
      );
    };
  };

  // 删除观看历史：成功时把完整响应传入结果，失败时传空数组。
  e.removeHistory = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadRemoveHistoryList(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(getRemoveHistoryResult(response));
        },
        function () {
          return dispatch(getRemoveHistoryResult([]));
        }
      );
    };
  };
}