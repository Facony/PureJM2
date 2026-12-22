/*!
 * module 2055
 * deps: [1,648,662]
 */
export default function __module_2055__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadChapterData = (isLoading) => ({
    type: actionTypes.LOAD_CHAPTER_DATA,
    isLoading,
  });
  const getChapterData = (chapter) => ({
    type: actionTypes.GET_CHAPTER_DATA,
    chapter,
  });

  // 获取章节数据；失败时按空数组处理。
  e.chapter = (url, params, isLoading) => (dispatch) => {
    dispatch(loadChapterData(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getChapterData(response.data)),
      () => dispatch(getChapterData([]))
    );
  };
}
