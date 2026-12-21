/*!
 * module 804
 * deps: [1,662,648]
 */
export default function __module_804__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[1]),
    interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[2]));

  var loadMainList = function (isLoading, isLoadMore, isRefreshing) {
    return {
      type: actionTypes.LOAD_MAIN_LIST,
      isLoading,
      isLoadMore,
      isRefreshing,
    };
  };
  var mainListLoaded = function (mainList) {
    return {
      type: actionTypes.GET_MAIN_LIST,
      mainList,
    };
  };
  var loadLatestList = function (isLoading, isLoadMore, isRefreshing) {
    return {
      type: actionTypes.LOAD_LATEST_LIST,
      isLastLoading: isLoading,
      isLastLoadMore: isLoadMore,
      isLastLoadMoreLoading: isLoadMore,
      isRefreshing,
    };
  };
  var latestListLoaded = function (latestList) {
    return {
      type: actionTypes.GET_LATEST_LIST,
      isLastLoadMoreLoading: false,
      latestList,
    };
  };
  var loadMoreList = function (isLoading, isLoadMore, isRefreshing) {
    return {
      type: actionTypes.LOAD_MORE_LIST,
      isMoreListLoading: isLoading,
      isMoreListLoadMore: isLoadMore,
      isMoreListRefreshing: isRefreshing,
    };
  };
  var moreListLoaded = function (moreList) {
    return {
      type: actionTypes.GET_MORE_LIST,
      isMoreListLoading: false,
      moreList,
    };
  };

  // 首页主列表。
  e.main = function (url, params, isLoading, isLoadMore, isRefreshing) {
    return function (dispatch) {
      dispatch(loadMainList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          dispatch(mainListLoaded(response.data));
        },
        function (error) {
          dispatch(mainListLoaded([]));
          console.info("error" + error);
        }
      );
    };
  };

  // 最新更新列表。
  e.latest = function (url, params, isLoading, isLoadMore, isRefreshing) {
    return function (dispatch) {
      dispatch(loadLatestList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          dispatch(latestListLoaded(response.data));
        },
        function (error) {
          dispatch(latestListLoaded([]));
          console.info("error" + error);
        }
      );
    };
  };

  // “更多”列表。
  e.moreList = function (url, params, isLoading, isLoadMore, isRefreshing) {
    return function (dispatch) {
      dispatch(loadMoreList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          dispatch(moreListLoaded(response.data));
        },
        function (error) {
          dispatch(moreListLoaded([]));
          console.info("error" + error);
        }
      );
    };
  };
}