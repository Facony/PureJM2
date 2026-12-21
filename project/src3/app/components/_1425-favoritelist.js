/*!
 * module 1425
 * deps: [1,648,662]
 */
export default function __module_1425__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadFavoriteList = function (isLoading, isLoadMore) {
    return {
      type: actionTypes.LOAD_FAVORITE_LIST,
      isLoading,
      isLoadMore,
    };
  };
  var favoriteListLoaded = function (favoriteList) {
    return {
      type: actionTypes.GET_FAVORITE_LIST,
      favoriteList,
    };
  };
  var loadFavoriteMutation = function (isAddOrRemoveLoading) {
    return {
      type: actionTypes.LOAD_FAVORITE_ADD_REMOVE,
      isAddOrRemoveLoading,
    };
  };
  var favoriteMutationDone = function (addOrRemoveResult) {
    return {
      type: actionTypes.GET_FAVORITE_ADD_REMOVE,
      addOrRemoveResult,
    };
  };
  var loadLikeStart = function (isLikeLoading) {
    return {
      type: actionTypes.LOAD_LIKE_DATA,
      isLikeLoading,
    };
  };
  var likeDone = function (likeResult) {
    return {
      type: actionTypes.GET_LIKE_DATA,
      likeResult,
    };
  };

  // 拉取收藏列表。
  e.favorite = function (url, params, isLoading, isLoadMore) {
    return function (dispatch) {
      dispatch(loadFavoriteList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(favoriteListLoaded(response.data));
        },
        function () {
          return dispatch(favoriteListLoaded([]));
        }
      );
    };
  };

  // 添加或取消收藏。
  e.addOrRemoveFavorite = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadFavoriteMutation(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(favoriteMutationDone(response));
        },
        function () {
          return dispatch(favoriteMutationDone([]));
        }
      );
    };
  };

  // 点赞请求。
  e.like = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadLikeStart(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(likeDone(response));
        },
        function () {
          return dispatch(likeDone([]));
        }
      );
    };
  };
}