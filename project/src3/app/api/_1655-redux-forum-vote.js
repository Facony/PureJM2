/*!
 * module 1655
 * deps: [1,648,662]
 */
export default function __module_1655__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadForumList = (isLoading, isLoadMore) => ({
    type: actionTypes.LOAD_FORUM_LIST,
    isLoading,
    isLoadMore,
  });
  const getForumList = (forumList) => ({
    type: actionTypes.GET_FORUM_LIST,
    forumList,
  });
  const loadCommentData = (isLoading) => ({
    type: actionTypes.LOAD_COMMENT_DATA,
    isCommentResultLoading: isLoading,
  });
  const getCommentData = (commentResult) => ({
    type: actionTypes.GET_COMMENT_DATA,
    commentResult,
  });
  const loadVoteData = (isLoading) => ({
    type: actionTypes.LOAD_FORUM_VOTE_DATA,
    isVoteLoading: isLoading,
  });
  const getVoteData = (voteData) => ({
    type: actionTypes.GET_FORUM_VOTE_DATA,
    voteData,
  });

  // 论坛列表（GET）。
  e.forum = (url, params, isLoading, isLoadMore) => (dispatch) => {
    dispatch(loadForumList(isLoading, isLoadMore));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getForumList(response.data)),
      () => dispatch(getForumList([]))
    );
  };

  // 发送评论（POST）：成功传入完整响应，失败传入空数组。
  e.comment = (url, params, isLoading) => (dispatch) => {
    dispatch(loadCommentData(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(getCommentData(response)),
      () => dispatch(getCommentData([]))
    );
  };

  // 评论/帖子投票（POST）：成功传入完整响应，失败传入空数组。
  e.vote = (url, params, isLoading) => (dispatch) => {
    dispatch(loadVoteData(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(getVoteData(response)),
      () => dispatch(getVoteData([]))
    );
  };
}
