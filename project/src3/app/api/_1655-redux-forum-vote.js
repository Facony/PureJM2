/*!
 * module 1655
 * deps: [1,648,662]
 */
export default function __module_1655__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadForumList = function (isLoading, isLoadMore) {
      return {
        type: actionTypes.LOAD_FORUM_LIST,
        isLoading: isLoading,
        isLoadMore: isLoadMore,
      };
    },
    getForumList = function (forumList) {
      return {
        type: actionTypes.GET_FORUM_LIST,
        forumList: forumList,
      };
    },
    loadCommentData = function (isLoading) {
      return {
        type: actionTypes.LOAD_COMMENT_DATA,
        isCommentResultLoading: isLoading,
      };
    },
    getCommentData = function (commentResult) {
      return {
        type: actionTypes.GET_COMMENT_DATA,
        commentResult: commentResult,
      };
    },
    loadVoteData = function (isLoading) {
      return {
        type: actionTypes.LOAD_FORUM_VOTE_DATA,
        isVoteLoading: isLoading,
      };
    },
    getVoteData = function (voteData) {
      return {
        type: actionTypes.GET_FORUM_VOTE_DATA,
        voteData: voteData,
      };
    };

  // 论坛列表（GET）。
  e.forum = function (url, params, isLoading, isLoadMore) {
    return function (dispatch) {
      dispatch(loadForumList(isLoading, isLoadMore));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getForumList(response.data));
        },
        function () {
          return dispatch(getForumList([]));
        }
      );
    };
  };

  // 发送评论（POST）：成功传入完整响应，失败传入空数组。
  e.comment = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadCommentData(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(getCommentData(response));
        },
        function () {
          return dispatch(getCommentData([]));
        }
      );
    };
  };

  // 评论/帖子投票（POST）：成功传入完整响应，失败传入空数组。
  e.vote = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadVoteData(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(getVoteData(response));
        },
        function () {
          return dispatch(getVoteData([]));
        }
      );
    };
  };
}