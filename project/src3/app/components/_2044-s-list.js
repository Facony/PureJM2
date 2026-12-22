/*!
 * module 2044
 * deps: [1,648,662]
 */
export default function __module_2044__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadVideosList = (isLoading, isLoadMore) => ({
    type: actionTypes.LOAD_VIDEOS_LIST,
    isLoading,
    isLoadMore,
  });
  const videosLoaded = (videos) => ({
    type: actionTypes.GET_VIDEOS_LIST,
    videos,
  });
  const loadVideoInfoStart = (isVideoLoading) => ({
    type: actionTypes.LOAD_VIDEO_INFO,
    isVideoLoading,
  });
  const videoInfoLoaded = (video) => ({
    type: actionTypes.GET_VIDEO_INFO,
    video,
  });

  // 拉取视频列表；失败时沿用完整响应对象。
  e.videos =
    (url, params, isLoading, isLoadMore = false) =>
    (dispatch) => {
      dispatch(loadVideosList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        (response) => dispatch(videosLoaded(response.data)),
        (response) => {
          dispatch(videosLoaded(response));
        }
      );
    };

  // 拉取单个视频详情；失败时沿用完整响应对象。
  e.video = (url, params, isVideoLoading) => (dispatch) => {
    dispatch(loadVideoInfoStart(isVideoLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(videoInfoLoaded(response.data)),
      (response) => {
        dispatch(videoInfoLoaded(response));
      }
    );
  };
}
