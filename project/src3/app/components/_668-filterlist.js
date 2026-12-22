/*!
 * module 668
 * deps: [1,58,662]
 */
export default function __module_668__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    categoriesList: [],
    categoriesFilterList: [],
    isLoading: true,
    isCategoriesFilterLoading: true,
    isCategoriesFilterLoadMore: false,
  };
  // 分类列表与分类筛选列表 reducer（筛选数据按 content 分页拼接）。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_CATEGORIES_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_CATEGORIES_LIST:
        return {
          ...state,
          isLoading: false,
          categoriesList: action.isLoadMore
            ? state.categoriesList.concat(action.categoriesList)
            : action.categoriesList,
        };
      case actionTypes.LOAD_CATEGORIES_FILTER_LIST:
        return {
          ...state,
          isCategoriesFilterLoading: action.isCategoriesFilterLoading,
          isCategoriesFilterLoadMore:
            action.isCategoriesFilterLoadMore != null &&
            action.isCategoriesFilterLoadMore,
        };
      case actionTypes.GET_CATEGORIES_FILTER_LIST: {
        const previousList = state.categoriesFilterList;
        const previousContent =
          previousList.content != null ? previousList.content : [];
        if (state.isCategoriesFilterLoadMore) {
          previousList.content = previousContent.concat(
            action.categoriesFilterList.content
          );
        }
        return {
          ...state,
          isCategoriesFilterLoading: false,
          categoriesFilterList: state.isCategoriesFilterLoadMore
            ? previousList
            : action.categoriesFilterList,
        };
      }
      default:
        return state;
    }
  };
}
