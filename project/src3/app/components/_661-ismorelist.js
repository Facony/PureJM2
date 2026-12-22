/*!
 * module 661
 * deps: [1,58,662]
 */
export default function __module_661__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    mainList: [],
    latestList: [],
    moreList: [],
    isLoading: true,
    isLoadMore: false,
    isLastLoading: true,
    isLastLoadMore: false,
    isLastLoadMoreLoading: false,
    isRefreshing: false,
    isMoreListLoadMore: false,
    isMoreListLoading: true,
    isMoreListRefreshing: false,
  };
  // 首页主列表、最新列表与“更多”列表 reducer。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_MAIN_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_MAIN_LIST:
        return {
          ...state,
          isLoading: false,
          isRefreshing: false,
          mainList: state.isLoadMore
            ? state.mainList.concat(action.mainList)
            : action.mainList,
        };
      case actionTypes.LOAD_LATEST_LIST:
        return {
          ...state,
          isLastLoading: action.isLastLoading,
          isLastLoadMore: action.isLastLoadMore,
          isLastLoadMoreLoading: action.isLastLoadMore,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_LATEST_LIST:
        return {
          ...state,
          isLastLoading: false,
          isRefreshing: false,
          isLastLoadMoreLoading: false,
          latestList: state.isLastLoadMore
            ? state.latestList.concat(action.latestList)
            : action.latestList,
        };
      case actionTypes.LOAD_MORE_LIST:
        return {
          ...state,
          isMoreListLoadMore: action.isMoreListLoadMore,
          isMoreListLoading: action.isMoreListLoading,
          isMoreListRefreshing: action.isMoreListRefreshing,
        };
      case actionTypes.GET_MORE_LIST: {
        let updatedMoreList = { ...state.moreList };
        if (state.isMoreListLoadMore) {
          updatedMoreList.list = updatedMoreList.list.concat(
            action.moreList.list
          );
        } else {
          updatedMoreList = action.moreList;
        }
        return {
          ...state,
          isMoreListLoading: false,
          isMoreListRefreshing: false,
          moreList: updatedMoreList,
        };
      }
      default:
        return state;
    }
  };
}
