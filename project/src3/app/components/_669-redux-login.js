/*!
 * module 669
 * deps: [1,58,662]
 */
export default function __module_669__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    info: [],
    isLoading: false,
  };
  // 登录信息 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_LOGIN_INFO:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_LOGIN_INFO:
        return {
          ...state,
          isLoading: false,
          info: action.info,
        };
      default:
        return state;
    }
  };
}