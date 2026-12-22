/*!
 * module 674
 * deps: [1,58,662]
 */
export default function __module_674__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    info: [],
    isLoading: false,
    isLoadMore: false,
  };
  // 游戏列表 reducer。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_GAMES_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
        };
      case actionTypes.GET_GAMES_LIST: {
        let updatedInfo = { ...state.info };
        if (state.isLoadMore) {
          updatedInfo.games = updatedInfo.games.concat(action.info.games);
        } else {
          updatedInfo = action.info;
        }
        return {
          ...state,
          isLoading: false,
          info: updatedInfo,
        };
      }
      default:
        return state;
    }
  };
}
