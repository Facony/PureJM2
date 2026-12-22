/*!
 * module 2040
 * deps: [1,648,662]
 */
export default function __module_2040__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadLogoutInfo = (isLoading) => ({
    type: actionTypes.LOAD_LOGOUT_INFO,
    isLoading,
  });
  const getLogoutInfo = (response) => ({
    type: actionTypes.GET_LOGOUT_INFO,
    status: response.data.status,
  });

  // 退出登录：成功/失败都会把响应传给 GET_LOGOUT_INFO。
  e.logout = (url, params, isLoading) => (dispatch) => {
    dispatch(loadLogoutInfo(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(getLogoutInfo(response)),
      (response) => {
        dispatch(getLogoutInfo(response));
      }
    );
  };
}
