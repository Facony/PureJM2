/*!
 * module 673
 * deps: [1,58,662]
 */
export default function __module_673__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    historyList: [],
    isLoading: false,
    isLoadMore: false,
    isRefreshing: false,
    isRemoveHistoryLoading: false,
    removeHistoryResult: [],
  };
  // 观看历史列表与删除历史 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_HISTORY_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_HISTORY_LIST:
        return {
          ...state,
          isLoading: false,
          isRefreshing: false,
          historyList: action.historyList,
        };
      case actionTypes.LOAD_REMOVE_HISTORY_LIST:
        return {
          ...state,
          isRemoveHistoryLoading: action.isRemoveHistoryLoading,
        };
      case actionTypes.GET_REMOVE_HISTORY_LIST:
        return {
          ...state,
          isRemoveHistoryLoading: false,
          removeHistoryResult: action.removeHistoryResult,
        };
      default:
        return state;
    }
  };
}