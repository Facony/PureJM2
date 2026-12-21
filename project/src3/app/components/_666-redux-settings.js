/*!
 * module 666
 * deps: [1,58,662]
 */
export default function __module_666__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    info: {},
    isLoading: true,
    lang: "zh_TW",
    darkMode: "0",
  };
  // 应用设置 reducer：设置信息、语言与深色模式。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_SETTING_INFO:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_SETTING_INFO:
        return {
          ...state,
          isLoading: false,
          info: action.info,
        };
      case actionTypes.SET_SETTING_LANG:
        return {
          ...state,
          lang: action.lang,
        };
      case actionTypes.SET_SETTING_DARK:
        return {
          ...state,
          darkMode: action.darkMode,
        };
      default:
        return state;
    }
  };
}