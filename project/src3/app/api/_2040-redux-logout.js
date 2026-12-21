/*!
 * module 2040
 * deps: [1,648,662]
 */
export default function __module_2040__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadLogoutInfo = function (isLoading) {
      return {
        type: actionTypes.LOAD_LOGOUT_INFO,
        isLoading: isLoading,
      };
    },
    getLogoutInfo = function (response) {
      return {
        type: actionTypes.GET_LOGOUT_INFO,
        status: response.data.status,
      };
    };

  // 退出登录：成功/失败都会把响应传给 GET_LOGOUT_INFO。
  e.logout = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadLogoutInfo(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(getLogoutInfo(response));
        },
        function (response) {
          dispatch(getLogoutInfo(response));
        }
      );
    };
  };
}