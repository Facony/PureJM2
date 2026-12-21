/*!
 * module 2044
 * deps: [1,648,662]
 */
export default function __module_2044__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadVideosList = function (isLoading, isLoadMore) {
    return {
      type: actionTypes.LOAD_VIDEOS_LIST,
      isLoading,
      isLoadMore,
    };
  };
  var videosLoaded = function (videos) {
    return {
      type: actionTypes.GET_VIDEOS_LIST,
      videos,
    };
  };
  var loadVideoInfoStart = function (isVideoLoading) {
    return {
      type: actionTypes.LOAD_VIDEO_INFO,
      isVideoLoading,
    };
  };
  var videoInfoLoaded = function (video) {
    return {
      type: actionTypes.GET_VIDEO_INFO,
      video,
    };
  };

  // 拉取视频列表；失败时沿用完整响应对象。
  e.videos = function (url, params, isLoading, isLoadMore = false) {
    return function (dispatch) {
      dispatch(loadVideosList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(videosLoaded(response.data));
        },
        function (response) {
          dispatch(videosLoaded(response));
        }
      );
    };
  };

  // 拉取单个视频详情；失败时沿用完整响应对象。
  e.video = function (url, params, isVideoLoading) {
    return function (dispatch) {
      dispatch(loadVideoInfoStart(isVideoLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(videoInfoLoaded(response.data));
        },
        function (response) {
          dispatch(videoInfoLoaded(response));
        }
      );
    };
  };
}