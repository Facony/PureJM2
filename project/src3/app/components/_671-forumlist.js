/*!
 * module 671
 * deps: [1,58,662]
 */
export default function __module_671__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var actionTypes = r(d[2]);
  var initialState = {
    forumList: [],
    isLoading: true,
    isLoadMore: false,
    isRefreshing: false,
    isCommentResultLoading: false,
    commentResult: null,
    voteData: null,
    isVoteLoading: false,
  };
  // 论坛列表、评论与投票数据 reducer。
  e.default = function (state = initialState, action) {
    switch (action.type) {
      case actionTypes.LOAD_FORUM_LIST:
        return {
          ...state,
          isLoading: action.isLoading,
          isLoadMore: action.isLoadMore,
          isRefreshing: action.isRefreshing,
        };
      case actionTypes.GET_FORUM_LIST:
        return {
          ...state,
          isLoading: false,
          isRefreshing: false,
          forumList: action.forumList,
        };
      case actionTypes.LOAD_COMMENT_DATA:
        return {
          ...state,
          isCommentResultLoading: action.isCommentResultLoading,
        };
      case actionTypes.GET_COMMENT_DATA:
        return {
          ...state,
          isCommentResultLoading: false,
          commentResult: action.commentResult,
        };
      case actionTypes.LOAD_FORUM_VOTE_DATA:
        return {
          ...state,
          isVoteLoading: action.isVoteLoading,
        };
      case actionTypes.GET_FORUM_VOTE_DATA:
        return {
          ...state,
          isVoteLoading: false,
          voteData: action.voteData,
        };
      default:
        return state;
    }
  };
}