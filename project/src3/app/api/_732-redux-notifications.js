/*!
 * module 732
 * deps: [1,648,662]
 */
export default function __module_732__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadUnreadNotification = function (isLoading) {
      return {
        type: actionTypes.LOAD_UNREAD_NOTIFICATION,
        isLoading: isLoading,
      };
    },
    getUnreadNotification = function (notifications) {
      return {
        type: actionTypes.GET_UNREAD_NOTIFICATION,
        notifications: notifications,
      };
    };

  // 获取未读通知数量：额外返回 Promise 以便调用方等待结果或捕获失败。
  e.notifications = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadUnreadNotification(isLoading));
      return new Promise(function (resolve, reject) {
        apiClient.default.fetchGet(
          url,
          params,
          function (response) {
            dispatch(getUnreadNotification(response.data));
            resolve(response.data);
          },
          function (error) {
            dispatch(getUnreadNotification([]));
            reject(error);
          }
        );
      });
    };
  };
}