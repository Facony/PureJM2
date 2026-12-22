/*!
 * module 667
 * deps: [1,58,662]
 */
export default function __module_667__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    searchList: [],
    isLoading: true,
    isLoadMore: false,
    isRefreshing: false,
    hotTagsList: [],
    randomRecommendList: [],
    isHotTagsLoading: true,
    isRandomRecommendLoading: true,
  };
  // 搜索列表、热门标签与随机推荐 reducer（搜索列表按 content 分页拼接）。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_SEARCH_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_SEARCH_LIST: {
        const previousList = state.searchList;
        const previousContent =
          previousList.content != null ? previousList.content : [];
        if (state.isLoadMore) {
          previousList.content = previousContent.concat(
            action.searchList.content
          );
        }
        return {
          ...state,
          isLoading: false,
          searchList: state.isLoadMore ? previousList : action.searchList,
          isRefreshing: false,
        };
      }
      case actionTypes.LOAD_HOT_TAGS_LIST:
        return {
          ...state,
          isHotTagsLoading: action.isHotTagsLoading,
        };
      case actionTypes.GET_HOT_TAGS_LIST:
        return {
          ...state,
          isHotTagsLoading: false,
          hotTagsList: action.hotTagsList,
        };
      case actionTypes.LOAD_RANDOM_ROCOMMEND_LIST:
        return {
          ...state,
          isRandomRecommendLoading: action.isRandomRecommendLoading,
        };
      case actionTypes.GET_RANDOM_RECOMMEND_LIST:
        return {
          ...state,
          isRandomRecommendLoading: false,
          randomRecommendList: action.randomRecommendList,
        };
      default:
        return state;
    }
  };
}
