/*!
 * module 2102
 * deps: [1,648,662]
 */
export default function __module_2102__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadDetailList = (isLoading) => ({
    type: actionTypes.LOAD_COMBICK_DETIAL_LIST,
    isLoading,
  });
  const getDetailList = (detailList) => ({
    type: actionTypes.GET_COMBICK_DETIAL_LIST,
    detailList,
  });

  // 获取漫画详情；失败时按空列表处理。
  e.detail = (url, params, isLoading) => (dispatch) => {
    dispatch(loadDetailList(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getDetailList(response.data)),
      () => dispatch(getDetailList([]))
    );
  };
}
