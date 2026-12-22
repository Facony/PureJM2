/*!
 * module 676
 * deps: [662]
 */
export default function __module_676__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[0]);
  const initialState = {
    blogs: [],
    isLoading: false,
    isLoadMore: false,
    blog: {},
    isBlogLoading: true,
  };
  // 博客列表与博客详情 reducer。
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
      default:
        return state;
    }
  };
}
