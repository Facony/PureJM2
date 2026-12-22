/*!
 * module 666
 * deps: [1,58,662]
 */
export default function __module_666__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    info: {},
    isLoading: true,
    lang: "zh_TW",
    darkMode: "0",
  };
  // 应用设置 reducer：设置信息、语言与深色模式。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_SETTING_INFO:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_SETTING_INFO: {
        const nextInfo =
          action.info && typeof action.info === "object" ? action.info : {};
        const hasOldInfo = state.info && state.info.img_host;
        return {
          ...state,
          isLoading: false,
          // 上游设置接口失败时会传入错误对象；保留上次有效配置，避免 img_host 丢失导致封面空白。
          info: nextInfo.img_host || !hasOldInfo ? nextInfo : state.info,
        };
      }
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
