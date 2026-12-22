/*!
 * module 672
 * deps: [1,58,662]
 */
export default function __module_672__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    favoriteList: [],
    folderList: [],
    isLoading: true,
    isLoadMore: false,
    isRefreshing: false,
    isAddOrRemoveLoading: false,
    isLikeLoading: false,
    likeResult: [],
    addOrRemoveResult: [],
  };
  // 收藏列表、收藏夹与点赞 reducer。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_FAVORITE_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_FAVORITE_LIST: {
        const list = action.favoriteList.list;
        const updatedFavoriteList = {
          total: action.favoriteList.total,
          list,
        };
        if (state.isLoadMore) {
          updatedFavoriteList.list = state.favoriteList.list.concat(list);
        }
        return {
          ...state,
          isLoading: false,
          isRefreshing: false,
          favoriteList: updatedFavoriteList,
          folderList: action.favoriteList.folder_list,
        };
      }
      case actionTypes.LOAD_FAVORITE_ADD_REMOVE:
        return {
          ...state,
          isAddOrRemoveLoading: action.isAddOrRemoveLoading,
        };
      case actionTypes.GET_FAVORITE_ADD_REMOVE:
        return {
          ...state,
          isAddOrRemoveLoading: false,
          addOrRemoveResult: action.addOrRemoveResult,
        };
      case actionTypes.LOAD_LIKE_DATA:
        return {
          ...state,
          isLikeLoading: action.isLikeLoading,
        };
      case actionTypes.GET_LIKE_DATA:
        return {
          ...state,
          isLikeLoading: false,
          likeResult: action.likeResult,
        };
      default:
        return state;
    }
  };
}
