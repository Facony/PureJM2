/*!
 * module 2109
 * deps: [1,648,662]
 */
export default function __module_2109__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadSearchList = (isLoading, isLoadMore, isRefreshing = false) => ({
    type: actionTypes.LOAD_SEARCH_LIST,
    isLoading,
    isLoadMore,
    isRefreshing,
  });
  const searchListLoaded = (searchList) => ({
    type: actionTypes.GET_SEARCH_LIST,
    isLoading: false,
    searchList,
  });
  const loadHotTags = (isHotTagsLoading) => ({
    type: actionTypes.LOAD_HOT_TAGS_LIST,
    isHotTagsLoading,
  });
  const hotTagsLoaded = (hotTagsList) => ({
    type: actionTypes.GET_HOT_TAGS_LIST,
    hotTagsList,
  });
  const loadRandomRecommend = (isRandomRecommendLoading) => ({
    type: actionTypes.LOAD_RANDOM_ROCOMMEND_LIST,
    isRandomRecommendLoading,
  });
  const randomRecommendLoaded = (randomRecommendList) => ({
    type: actionTypes.GET_RANDOM_RECOMMEND_LIST,
    randomRecommendList,
  });

  // 搜索列表；搜索关键词为空时直接返回空结果，不发起请求。
  e.search = (
    url,
    params,
    isLoading,
    isLoadMore,
    isRefreshing = false
  ) => {
    if (params && params.search_query === "") {
      return (dispatch) => {
        dispatch(loadSearchList(true, isLoadMore, isRefreshing));
        dispatch(searchListLoaded([]));
      };
    }
    return (dispatch) => {
      dispatch(loadSearchList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => dispatch(searchListLoaded(response.data)),
        () => dispatch(searchListLoaded([]))
      );
    };
  };

  // 热门标签。
  e.hotTags = (url, isLoading) => (dispatch) => {
    dispatch(loadHotTags(isLoading));
    return apiClient.default.fetchGet(
      url,
      {},
      (response) => dispatch(hotTagsLoaded(response.data)),
      () => dispatch(hotTagsLoaded([]))
    );
  };

  // 随机推荐列表。
  e.randomRecommend = (url, params, isLoading) => (dispatch) => {
    dispatch(loadRandomRecommend(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(randomRecommendLoaded(response.data)),
      () => dispatch(randomRecommendLoaded([]))
    );
  };
}