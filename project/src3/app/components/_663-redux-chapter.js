/*!
 * module 663
 * deps: [1,58,662]
 */
export default function __module_663__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    chapter: [],
    isLoading: true,
  };
  // 章节数据 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_CHAPTER_DATA:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_CHAPTER_DATA:
        return {
          ...state,
          isLoading: false,
          chapter: action.chapter,
        };
      default:
        return state;
    }
  };
}