/*!
 * module 670
 * deps: [1,58,662]
 */
export default function __module_670__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    status: [],
    isLoading: false,
  };
  // 退出登录状态 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_LOGOUT_INFO:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_LOGOUT_INFO:
        return {
          ...state,
          isLoading: false,
          status: action.status,
        };
      default:
        return state;
    }
  };
}