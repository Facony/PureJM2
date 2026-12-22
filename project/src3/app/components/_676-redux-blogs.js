/*!
 * module 676
 * deps: [1,58,662]
 */
export default function __module_676__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    blogs: [],
    isLoading: false,
    isLoadMore: false,
    blog: {},
    isBlogLoading: true,
    isGameLoading: true,
    game: {},
  };
  // 博客列表、博客详情与游戏详情 reducer。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_BLOGS_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
        };
      case actionTypes.GET_BLOGS_LIST: {
        let updatedBlogs = { ...state.blogs };
        if (state.isLoadMore) {
          updatedBlogs.list = updatedBlogs.list.concat(action.blogs.list);
        } else {
          updatedBlogs = action.blogs;
        }
        return {
          ...state,
          isLoading: false,
          blogs: updatedBlogs,
        };
      }
      case actionTypes.LOAD_BLOG_INFO:
        return {
          ...state,
          isBlogLoading: action.isBlogLoading,
        };
      case actionTypes.GET_BLOG_INFO:
        return {
          ...state,
          isBlogLoading: false,
          blog: action.blog,
        };
      case actionTypes.LOAD_GAME_INFO:
        return {
          ...state,
          isGameLoading: action.isGameLoading,
        };
      case actionTypes.GET_GAME_INFO:
        return {
          ...state,
          isGameLoading: false,
          game: action.game,
        };
      default:
        return state;
    }
  };
}
