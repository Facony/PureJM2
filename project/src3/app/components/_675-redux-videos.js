/*!
 * module 675
 * deps: [1,58,662]
 */
export default function __module_675__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    videos: [],
    isLoading: false,
    isLoadMore: false,
    video: {},
    isVideoLoading: false,
  };
  // 视频列表与视频详情 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_VIDEOS_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
        };
      case actionTypes.GET_VIDEOS_LIST:
        var updatedVideos = { ...state.videos };
        if (state.isLoadMore) {
          updatedVideos.list = updatedVideos.list.concat(action.videos.list);
        } else {
          updatedVideos = action.videos;
        }
        return {
          ...state,
          isLoading: false,
          videos: updatedVideos,
        };
      case actionTypes.LOAD_VIDEO_INFO:
        return {
          ...state,
          isVideoLoading: action.isVideoLoading,
        };
      case actionTypes.GET_VIDEO_INFO:
        return {
          ...state,
          isVideoLoading: false,
          video: action.video,
        };
      default:
        return state;
    }
  };
}