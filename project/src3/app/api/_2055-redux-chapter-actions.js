/*!
 * module 2055
 * deps: [1,648,662]
 */
export default function __module_2055__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadChapterData = function (isLoading) {
      return {
        type: actionTypes.LOAD_CHAPTER_DATA,
        isLoading: isLoading,
      };
    },
    getChapterData = function (chapter) {
      return {
        type: actionTypes.GET_CHAPTER_DATA,
        chapter: chapter,
      };
    };

  // 获取章节数据；失败时按空数组处理。
  e.chapter = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadChapterData(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getChapterData(response.data));
        },
        function () {
          return dispatch(getChapterData([]));
        }
      );
    };
  };
}