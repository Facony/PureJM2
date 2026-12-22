/*!
 * module 732
 * deps: [1,648,662]
 */
export default function __module_732__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadUnreadNotification = (isLoading) => ({
    type: actionTypes.LOAD_UNREAD_NOTIFICATION,
    isLoading,
  });
  const getUnreadNotification = (notifications) => ({
    type: actionTypes.GET_UNREAD_NOTIFICATION,
    notifications,
  });

  // 获取未读通知数量：额外返回 Promise 以便调用方等待结果或捕获失败。
  e.notifications = (url, params, isLoading) => (dispatch) => {
    dispatch(loadUnreadNotification(isLoading));
    return new Promise((resolve, reject) => {
      apiClient.default.fetchGet(
        url,
        params,
        (response) => {
          dispatch(getUnreadNotification(response.data));
          resolve(response.data);
        },
        (error) => {
          dispatch(getUnreadNotification([]));
          reject(error);
        }
      );
    });
  };
}
