/*!
 * module 1868
 * deps: [1,648,662]
 */
export default function __module_1868__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadCategoriesStart = (isLoading) => ({
    type: actionTypes.LOAD_CATEGORIES_LIST,
    isLoading,
  });
  const categoriesLoaded = (categoriesList) => ({
    type: actionTypes.GET_CATEGORIES_LIST,
    categoriesList,
  });
  const loadCategoriesFilterStart = (isLoading, isLoadMore = false) => ({
    type: actionTypes.LOAD_CATEGORIES_FILTER_LIST,
    isCategoriesFilterLoadMore: isLoadMore,
    isCategoriesFilterLoading: isLoading,
  });
  const categoriesFilterLoaded = (categoriesFilterList) => ({
    type: actionTypes.GET_CATEGORIES_FILTER_LIST,
    isCategoriesFilterLoading: false,
    categoriesFilterList,
  });

  // 拉取分类列表。
  e.categories = (url, params, isLoading) => (dispatch) => {
    dispatch(loadCategoriesStart(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(categoriesLoaded(response.data)),
      () => dispatch(categoriesLoaded([]))
    );
  };

  // 拉取分类筛选列表；url 为空时仅重置列表状态。
  e.categoriesFilter = (url, params, isLoading, isLoadMore) => {
    if (url === "") {
      return (dispatch) => {
        dispatch(loadCategoriesFilterStart(isLoading));
        dispatch(categoriesFilterLoaded([]));
      };
    }
    return (dispatch) => {
      dispatch(loadCategoriesFilterStart(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => dispatch(categoriesFilterLoaded(response.data)),
        () => dispatch(categoriesFilterLoaded([]))
      );
    };
  };
}
