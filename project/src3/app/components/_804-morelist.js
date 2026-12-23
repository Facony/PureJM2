/*!
 * module 804
 * deps: [1,662,648]
 */
export default function __module_804__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[1]);
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[2]));

  const loadMainList = (isLoading, isLoadMore, isRefreshing) => ({
    type: actionTypes.LOAD_MAIN_LIST,
    isLoading,
    isLoadMore,
    isRefreshing,
  });
  const mainListLoaded = (mainList) => ({
    type: actionTypes.GET_MAIN_LIST,
    mainList,
  });
  const loadLatestList = (isLoading, isLoadMore, isRefreshing) => ({
    type: actionTypes.LOAD_LATEST_LIST,
    isLastLoading: isLoading,
    isLastLoadMore: isLoadMore,
    isLastLoadMoreLoading: isLoadMore,
    isRefreshing,
  });
  const latestListLoaded = (latestList) => ({
    type: actionTypes.GET_LATEST_LIST,
    isLastLoadMoreLoading: false,
    latestList,
  });
  const loadMoreList = (isLoading, isLoadMore, isRefreshing) => ({
    type: actionTypes.LOAD_MORE_LIST,
    isMoreListLoading: isLoading,
    isMoreListLoadMore: isLoadMore,
    isMoreListRefreshing: isRefreshing,
  });
  const moreListLoaded = (moreList) => ({
    type: actionTypes.GET_MORE_LIST,
    isMoreListLoading: false,
    moreList,
  });

  // 首页主列表。
  e.main = (url, params, isLoading, isLoadMore, isRefreshing) => (dispatch) => {
    dispatch(loadMainList(isLoading, isLoadMore, isRefreshing));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => {
        dispatch(mainListLoaded(response.data));
      },
      (error) => {
        dispatch(mainListLoaded([]));
        console.error("載入列表失敗:", error);
      }
    );
  };

  // 最新更新列表。
  e.latest =
    (url, params, isLoading, isLoadMore, isRefreshing) => (dispatch) => {
      dispatch(loadLatestList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => {
          dispatch(latestListLoaded(response.data));
        },
        (error) => {
          dispatch(latestListLoaded([]));
          console.error("載入列表失敗:", error);
        }
      );
    };

  // “更多”列表。
  e.moreList =
    (url, params, isLoading, isLoadMore, isRefreshing) => (dispatch) => {
      dispatch(loadMoreList(isLoading, isLoadMore, isRefreshing));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => {
          dispatch(moreListLoaded(response.data));
        },
        (error) => {
          dispatch(moreListLoaded([]));
          console.error("載入列表失敗:", error);
        }
      );
    };
}
