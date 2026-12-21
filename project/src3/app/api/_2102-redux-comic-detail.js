/*!
 * module 2102
 * deps: [1,648,662]
 */
export default function __module_2102__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadDetailList = function (isLoading) {
      return {
        type: actionTypes.LOAD_COMBICK_DETIAL_LIST,
        isLoading: isLoading,
      };
    },
    getDetailList = function (detailList) {
      return {
        type: actionTypes.GET_COMBICK_DETIAL_LIST,
        detailList: detailList,
      };
    };

  // 获取漫画详情；失败时按空列表处理。
  e.detail = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadDetailList(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getDetailList(response.data));
        },
        function () {
          return dispatch(getDetailList([]));
        }
      );
    };
  };
}