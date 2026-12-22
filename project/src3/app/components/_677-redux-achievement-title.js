/*!
 * module 677
 * deps: [1,58,662]
 */
export default function __module_677__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    achievementList: [],
    isLoading: true,
    isRefreshing: false,
    isSetTitleLoading: false,
    setTitleInfo: [],
    buyTitleInfo: [],
  };
  // 成就列表与成就称号（佩戴/购买）reducer。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_ACHIEVEMENT_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_ACHIEVEMENT_LIST: {
        const list = action.achievementList.list;
        const updatedAchievementList = {
          total:
            action.achievementList.list == null
              ? undefined
              : action.achievementList.list.length,
          list,
        };
        if (state.isLoadMore) {
          updatedAchievementList.list = state.achievementList.list.concat(list);
        }
        return {
          ...state,
          isLoading: false,
          isRefreshing: false,
          achievementList: updatedAchievementList,
        };
      }
      case actionTypes.LOAD_SET_TITLE:
        return {
          ...state,
          isSetTitleLoading: action.isSetTitleLoading,
        };
      case actionTypes.GET_SET_TITLE:
        return {
          ...state,
          isSetTitleLoading: false,
          setTitleInfo: action.setTitleInfo,
        };
      case actionTypes.LOAD_BUY_TITLE:
        return {
          ...state,
          isBuyTitleLoading: action.isBuyTitleLoading,
        };
      case actionTypes.GET_BUY_TITLE:
        return {
          ...state,
          isBuyTitleLoading: false,
          buyTitleInfo: action.buyTitleInfo,
        };
      default:
        return state;
    }
  };
}
