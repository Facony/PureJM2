/*!
 * module 678
 * deps: [1,58,662]
 */
export default function __module_678__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    notifications: {},
    isLoading: true,
  };
  // 未读通知数量 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_UNREAD_NOTIFICATION:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_UNREAD_NOTIFICATION:
        return {
          ...state,
          isLoading: false,
          notifications: action.notifications || {},
        };
      default:
        return state;
    }
  };
}