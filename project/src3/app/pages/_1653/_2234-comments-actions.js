/*!
 * module 2234
 * deps: [650,2158]
 */
export default function __module_2234__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const uiHelper = r(d[1]);

  // 通用评论列表页交互与生命周期：登录弹层、回复输入状态、初始加载、发送评论、下拉刷新、加载更多、列表与结果同步。
  const toggleLoginModal = (ctx) => {
    ctx.setState({
      isLoginModalVisible: !ctx.state.isLoginModalVisible,
    });
  };

  const setReplyEditing = (ctx, isReplyEditing, commentText) => {
    ctx.setState({
      isReplyEditing,
      commentText,
    });
  };

  const initData = (ctx) => {
    const props = ctx.props;
    const forum = props.forum;
    const mode = props.mode;
    const aid = props.aid;
    const uid = props.uid;
    const bid = props.bid;
    const params = {
      page: 1,
      mode,
    };
    if (aid) {
      params.aid = aid;
    }
    if (bid) {
      params.bid = bid;
    }
    if (uid && parseInt(uid, 10) > 0) {
      params.uid = uid;
    }
    ctx.setState(
      {
        isLoading: true,
        page: 1,
        list: [],
      },
      () => forum(endpoints.API_FORUM_LIST, params, true)
    );
  };

  const sendComment = (ctx, item, explicitText) => {
    const props = ctx.props;
    const comment = props.comment;
    const aid = props.aid;
    const bid = props.bid;
    const payload = {
      comment: explicitText != null ? explicitText : ctx.state.commentText,
    };
    if (aid) {
      payload.aid = aid;
    }
    if (item.CID) {
      payload.comment_id = parseInt(item.CID, 10);
    }
    if (bid) {
      payload.bid = bid;
    }
    ctx.setState({
      commentText: "",
      isCommentResultLoading: true,
    });
    comment(endpoints.API_COMMENT_SEND, payload, true);
  };

  const onRefresh = (ctx) => {
    ctx.setState(
      {
        isRefreshing: true,
      },
      () => {
        ctx.initData();
        setTimeout(() => {
          if (!ctx._isMounted) return;
          return ctx.setState({
            isRefreshing: false,
            page: 1,
          });
        }, 500);
      }
    );
  };

  const handleLoadMore = (ctx) => {
    const props = ctx.props;
    const forum = props.forum;
    const mode = props.mode;
    const aid = props.aid;
    const uid = props.uid;
    const bid = props.bid;
    const params = {
      page: ctx.state.page + 1,
      mode,
    };
    if (!ctx.state.isLoadFinishedAll) {
      if (aid) {
        params.aid = aid;
      }
      if (parseInt(uid, 10) > 0) {
        params.uid = uid;
      }
      if (bid) {
        params.bid = bid;
      }
      forum(endpoints.API_FORUM_LIST, params, true, true);
      ctx.setState({
        page: ctx.state.page + 1,
        isLoading: true,
        onEnd: false,
      });
    }
  };

  const onEndReached = (ctx) => {
    const props = ctx.props;
    const forum = props.forum;
    const mode = props.mode;
    const aid = props.aid;
    const uid = props.uid;
    const bid = props.bid;
    const params = {
      page: ctx.state.page + 1,
      mode,
    };
    if (!ctx.state.isLoadFinishedAll && ctx.state.onEnd) {
      if (aid) {
        params.aid = aid;
      }
      if (parseInt(uid, 10) > 0) {
        params.uid = uid;
      }
      if (bid) {
        params.bid = bid;
      }
      forum(endpoints.API_FORUM_LIST, params, true, true);
      ctx.setState({
        page: ctx.state.page + 1,
        isLoading: true,
        onEnd: false,
      });
      ctx.onEndReachedCalledDuringMomentum = true;
    }
    if (!ctx.onEndReachedCalledDuringMomentum) {
      if (aid) {
        params.aid = aid;
      }
      if (parseInt(uid) > 0) {
        params.uid = uid;
      }
      if (bid) {
        params.bid = bid;
      }
      forum(endpoints.API_FORUM_LIST, params, true, true);
      ctx.setState({
        page: ctx.state.page + 1,
        isLoading: true,
      });
      ctx.onEndReachedCalledDuringMomentum = true;
    }
    if (ctx.state.commentOnEnd) {
      if (aid) {
        params.aid = aid;
      }
      if (parseInt(uid, 10) > 0) {
        params.uid = uid;
      }
      if (bid) {
        params.bid = bid;
      }
      forum(endpoints.API_FORUM_LIST, params, true, true);
      ctx.setState({
        page: ctx.state.page + 1,
        isLoading: true,
        commentOnEnd: false,
      });
    }
  };

  const didUpdate = (ctx, prevProps) => {
    const Forum = ctx.props.Forum;
    if (
      prevProps.Forum.isLoading &&
      !Forum.isLoading &&
      ctx.state.isLoading === true
    ) {
      const nextList =
        ctx.state.list.length !== parseInt(Forum.forumList.total, 10)
          ? ctx.state.list.concat(Forum.forumList.list)
          : ctx.state.list;
      if (
        nextList.length !== parseInt(Forum.forumList.total, 10) ||
        ctx.state.isLoadFinishedAll
      ) {
        ctx.setState({
          list: nextList,
          isLoading: false,
        });
      } else {
        ctx.setState({
          list: nextList,
          isLoadFinishedAll: true,
          isLoading: false,
        });
      }
    }
    if (
      prevProps.Forum.isCommentResultLoading &&
      !Forum.isCommentResultLoading &&
      ctx.state.isCommentResultLoading === true
    ) {
      const message =
        Forum.commentResult.code === 200
          ? Forum.commentResult.data.msg
          : Forum.commentResult.errorMsg;
      const toastOptions = uiHelper.createToastOptions(
        Forum.commentResult.code !== 200 ? "danger" : "success"
      );
      if (Forum.commentResult.code === 401) {
        ctx.toggleLoginModal();
      }
      g.toastTop.show(message, toastOptions);
      ctx.setState(
        {
          isCommentResultLoading: false,
          list: [],
        },
        () => {
          ctx.initData();
        }
      );
    }
    const favOnEnd = ctx.props.favOnEnd;
    if (!prevProps.favOnEnd && favOnEnd) {
      ctx.setState({
        onEnd: true,
      });
      setTimeout(() => {
        if (ctx._isMounted) ctx.onEndReached();
      }, 1000);
    }
    const commentOnEnd = ctx.props.commentOnEnd;
    if (!prevProps.commentOnEnd && commentOnEnd) {
      ctx.setState({
        commentOnEnd: true,
      });
      setTimeout(() => {
        if (ctx._isMounted) ctx.onEndReached();
      }, 1000);
    }
    if (ctx.props.bid && ctx.props.bid !== prevProps.bid) {
      ctx.initData();
    }
  };

  const didMount = (ctx) => {
    ctx.initData();
  };

  e.toggleLoginModal = toggleLoginModal;
  e.setReplyEditing = setReplyEditing;
  e.initData = initData;
  e.sendComment = sendComment;
  e.onRefresh = onRefresh;
  e.handleLoadMore = handleLoadMore;
  e.onEndReached = onEndReached;
  e.didUpdate = didUpdate;
  e.didMount = didMount;
}
