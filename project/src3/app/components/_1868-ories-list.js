/*!
 * module 1868
 * deps: [1,648,662]
 */
export default function __module_1868__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  function loadCategoriesStart(isLoading) {
    return {
      type: actionTypes.LOAD_CATEGORIES_LIST,
      isLoading,
    };
  }
  function categoriesLoaded(categoriesList) {
    return {
      type: actionTypes.GET_CATEGORIES_LIST,
      categoriesList,
    };
  }
  function loadCategoriesFilterStart(isLoading, isLoadMore = false) {
    return {
      type: actionTypes.LOAD_CATEGORIES_FILTER_LIST,
      isCategoriesFilterLoadMore: isLoadMore,
      isCategoriesFilterLoading: isLoading,
    };
  }
  function categoriesFilterLoaded(categoriesFilterList) {
    return {
      type: actionTypes.GET_CATEGORIES_FILTER_LIST,
      isCategoriesFilterLoading: false,
      categoriesFilterList,
    };
  }

  // 拉取分类列表。
  e.categories = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadCategoriesStart(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(categoriesLoaded(response.data));
        },
        function () {
          return dispatch(categoriesLoaded([]));
        }
      );
    };
  };

  // 拉取分类筛选列表；url 为空时仅重置列表状态。
  e.categoriesFilter = function (url, params, isLoading, isLoadMore) {
    if (url === "") {
      return function (dispatch) {
        dispatch(loadCategoriesFilterStart(isLoading));
        dispatch(categoriesFilterLoaded([]));
      };
    }
    return function (dispatch) {
      dispatch(loadCategoriesFilterStart(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(categoriesFilterLoaded(response.data));
        },
        function () {
          return dispatch(categoriesFilterLoaded([]));
        }
      );
    };
  };
}