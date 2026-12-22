/*!
 * module 1425
 * deps: [1,648,662]
 */
export default function __module_1425__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadFavoriteList = (isLoading, isLoadMore) => ({
    type: actionTypes.LOAD_FAVORITE_LIST,
    isLoading,
    isLoadMore,
  });
  const favoriteListLoaded = (favoriteList) => ({
    type: actionTypes.GET_FAVORITE_LIST,
    favoriteList,
  });
  const loadFavoriteMutation = (isAddOrRemoveLoading) => ({
    type: actionTypes.LOAD_FAVORITE_ADD_REMOVE,
    isAddOrRemoveLoading,
  });
  const favoriteMutationDone = (addOrRemoveResult) => ({
    type: actionTypes.GET_FAVORITE_ADD_REMOVE,
    addOrRemoveResult,
  });
  const loadLikeStart = (isLikeLoading) => ({
    type: actionTypes.LOAD_LIKE_DATA,
    isLikeLoading,
  });
  const likeDone = (likeResult) => ({
    type: actionTypes.GET_LIKE_DATA,
    likeResult,
  });

  // 拉取收藏列表。
  e.favorite = (url, params, isLoading, isLoadMore) => (dispatch) => {
    dispatch(loadFavoriteList(isLoading, isLoadMore));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(favoriteListLoaded(response.data)),
      () => dispatch(favoriteListLoaded([]))
    );
  };

  // 添加或取消收藏。
  e.addOrRemoveFavorite = (url, params, isLoading) => (dispatch) => {
    dispatch(loadFavoriteMutation(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(favoriteMutationDone(response)),
      () => dispatch(favoriteMutationDone([]))
    );
  };

  // 点赞请求。
  e.like = (url, params, isLoading) => (dispatch) => {
    dispatch(loadLikeStart(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(likeDone(response)),
      () => dispatch(likeDone([]))
    );
  };
}
