/*!
 * module 2109
 * deps: [1,648,662]
 */
export default function __module_2109__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadSearchList = function (isLoading, isLoadMore, isRefreshing = false) {
    return {
      type: actionTypes.LOAD_SEARCH_LIST,
      isLoading,
      isLoadMore,
      isRefreshing,
    };
  };
  var searchListLoaded = function (searchList) {
    return {
      type: actionTypes.GET_SEARCH_LIST,
      isLoading: false,
      searchList,
    };
  };
  var loadHotTags = function (isHotTagsLoading) {
    return {
      type: actionTypes.LOAD_HOT_TAGS_LIST,
      isHotTagsLoading,
    };
  };
  var hotTagsLoaded = function (hotTagsList) {
    return {
      type: actionTypes.GET_HOT_TAGS_LIST,
      hotTagsList,
    };
  };
  var loadRandomRecommend = function (isRandomRecommendLoading) {
    return {
      type: actionTypes.LOAD_RANDOM_ROCOMMEND_LIST,
      isRandomRecommendLoading,
    };
  };
  var randomRecommendLoaded = function (randomRecommendList) {
    return {
      type: actionTypes.GET_RANDOM_RECOMMEND_LIST,
      randomRecommendList,
    };
  };

  // 搜索列表；搜索关键词为空时直接返回空结果，不发起请求。
  e.search = function (url, params, isLoading, isLoadMore, isRefreshing = false) {
    if (params && params.search_query === "") {
      return function (dispatch) {
        dispatch(loadSearchList(true, isLoadMore, isRefreshing));
        dispatch(searchListLoaded([]));
      };
    }
    return function (dispatch) {
      dispatch(loadSearchList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(searchListLoaded(response.data));
        },
        function () {
          return dispatch(searchListLoaded([]));
        }
      );
    };
  };

  // 热门标签。
  e.hotTags = function (url, isLoading) {
    return function (dispatch) {
      dispatch(loadHotTags(isLoading));
      return apiClient.default.fetchGet(
        url,
        {},
        function (response) {
          return dispatch(hotTagsLoaded(response.data));
        },
        function () {
          return dispatch(hotTagsLoaded([]));
        }
      );
    };
  };

  // 随机推荐列表。
  e.randomRecommend = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadRandomRecommend(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(randomRecommendLoaded(response.data));
        },
        function () {
          return dispatch(randomRecommendLoaded([]));
        }
      );
    };
  };
}