/*!
 * module 664
 * deps: [1,58,662]
 */
export default function __module_664__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    detailList: [],
    isLoading: true,
  };
  // 漫画详情列表 reducer：加载更多时拼接旧数据，否则替换。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_COMBICK_DETIAL_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_COMBICK_DETIAL_LIST:
        return {
          ...state,
          isLoading: false,
          detailList: action.isLoadMore
            ? state.detailList.concat(action.detailList)
            : action.detailList,
        };
      default:
        return state;
    }
  };
}