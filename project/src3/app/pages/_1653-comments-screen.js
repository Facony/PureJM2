/*!
 * module 1653
 * deps: [1,155,156,157,159,162,55,2,810,825,1654,1656,1657,650,410,1655,730,1639,1658,805,729,651,807]
 */
export default function __module_1653__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const Icon = interopDefault(r(d[8])).default;
  const navigation = r(d[9]);
  const ForumPostListItem = interopDefault(r(d[10])).default;
  const InlinePromo = interopDefault(r(d[11])).default;
  const CommentFooterInput = interopDefault(r(d[12])).default;
  const endpoints = r(d[13]);
  const reactRedux = r(d[14]);
  const forumActions = r(d[15]);
  const FastImage = interopDefault(r(d[16])).default;
  const LoginModal = interopDefault(r(d[17])).default;
  const ReplyInput = interopDefault(r(d[18])).default;
  const LoadingSpinner = interopDefault(r(d[19])).default;
  const colors = r(d[20]).colors;
  const lang = r(d[21]).lang;

  const styles = ReactNative.StyleSheet.create({
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });

  // 通用评论列表组件：支持帖子/回复渲染、内嵌回复输入、分页加载、下拉刷新及评论成功后回到首页。
  class CommentsScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        page: 1,
        list: [],
        isLoading: true,
        isReplyEditing: false,
        isCommentResultLoading: false,
        isRefreshing: false,
        isLoadFinishedAll: false,
        commentText: "",
        commentIndex: 0,
        onEnd: false,
        commentOnEnd: false,
      };
      this.onEndReachedCalledDuringMomentum = false;
      this.toggleLoginModal = () => {
        this.setState({
          isLoginModalVisible: !this.state.isLoginModalVisible,
        });
      };
      this.renderItem = (renderProps) => {
        const item = renderProps.item;
        const index = renderProps.index;
        const props = this.props;
        const hideReplyInput = props.hideReplyInput;
        const commentOpenModal = props.commentOpenModal;
        const Setting = props.Setting;
        const Member = props.Member;
        const Forum = props.Forum;
        const isDarkMode = g.darkMode === "1";
        const avatarBasePath = Setting.info.img_host + "/media/users/";
        return React.createElement(
          ReactNative.View,
          {
            style: [
              {
                flex: 1,
                flexDirection: "column",
                paddingBottom: 5,
                paddingTop: 5,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.primaryDark,
                  }
                : {},
            ],
          },
          index > 0 &&
            index % 7 == 0 &&
            React.createElement(InlinePromo, {
              avatarBasePath,
            }),
          React.createElement(ForumPostListItem, {
            avatarBasePath,
            item,
            isReply: false,
          }),
          item.replys &&
            item.replys.length > 0 &&
            item.replys.map((reply, replyIndex) =>
              React.createElement(ForumPostListItem, {
                avatarBasePath,
                key: replyIndex,
                item: reply,
                isReply: true,
              })
            ),
          !hideReplyInput && commentOpenModal
            ? React.createElement(
                ReactNative.TouchableOpacity,
                {
                  style: [
                    {
                      flexDirection: "row",
                      backgroundColor: "rgba(236, 236, 236, 0.6)",
                      padding: 10,
                      paddingLeft: 15,
                      paddingRight: 15,
                    },
                    isDarkMode
                      ? {
                          backgroundColor: "rgba(200, 200, 200, 0.6)",
                        }
                      : {},
                  ],
                  onPress: () =>
                    Member.isLogin === true
                      ? navigation.navigate("CommentModal", {
                          aid: item.AID,
                        })
                      : this.toggleLoginModal(),
                },
                React.createElement(ReactNative.TextInput, {
                  editable: false,
                  placeholder: lang("給個回應"),
                  dismiss: true,
                  disableFullscreenUI: true,
                  style: {
                    width: "90%",
                    height: 40,
                    borderRadius: 10,
                    paddingLeft: 5,
                    backgroundColor: "white",
                    borderColor: "transparent",
                    borderWidth: 1,
                  },
                }),
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      padding: 3,
                      paddingLeft: 10,
                    },
                  },
                  React.createElement(Icon, {
                    name: "reply",
                    size: 15,
                    color: "#ececec",
                    style: {
                      backgroundColor: "#aaa",
                      borderRadius: 20,
                      padding: 8,
                    },
                  })
                )
              )
            : !hideReplyInput &&
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      {
                        flexDirection: "row",
                        backgroundColor: "rgba(236, 236, 236, 0.6)",
                        padding: 10,
                        paddingLeft: 15,
                        paddingRight: 15,
                      },
                      isDarkMode
                        ? {
                            backgroundColor: "rgba(100, 100, 100, 0.6)",
                          }
                        : {},
                    ],
                  },
                  React.createElement(ReplyInput, {
                    isLogin: Member.isLogin,
                    toggleLoginModal: this.toggleLoginModal,
                    item,
                    sendComment: this.sendComment,
                    isReplyEditing: this.state.isReplyEditing,
                    setReplyEditing: this.setReplyEditing,
                  }),
                  React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      onPress: () =>
                        Member.isLogin
                          ? this.sendComment(item)
                          : this.toggleLoginModal(),
                      disabled: Forum.isCommentResultLoading,
                    },
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          padding: 3,
                          paddingLeft: 10,
                        },
                      },
                      React.createElement(Icon, {
                        name: "reply",
                        size: 15,
                        color: "#ececec",
                        style: {
                          backgroundColor: "#aaa",
                          borderRadius: 20,
                          padding: 8,
                        },
                      })
                    )
                  )
                )
        );
      };
      this.setReplyEditing = (isReplyEditing, commentText) => {
        this.setState({
          isReplyEditing,
          commentText,
        });
      };
      this.renderFooter = () => {
        const footerStyle = this.props.footerInputContainerStyle;
        return React.createElement(CommentFooterInput, {
          initData: () => this.initData(),
          aid: this.props.aid,
          bid: this.props.bid,
          newTheme: true,
          footerInputContainerStyle: footerStyle,
        });
      };
      this.initData = () => {
        const props = this.props;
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
        this.setState(
          {
            isLoading: true,
            page: 1,
            list: [],
          },
          () => forum(endpoints.API_FORUM_LIST, params, true)
        );
      };
      this.sendComment = (item, explicitText) => {
        const props = this.props;
        const comment = props.comment;
        const aid = props.aid;
        const bid = props.bid;
        const payload = {
          comment: explicitText != null ? explicitText : this.state.commentText,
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
        this.setState({
          commentText: "",
          isCommentResultLoading: true,
        });
        comment(endpoints.API_COMMENT_SEND, payload, true);
      };
      this.onRefresh = () => {
        this.setState(
          {
            isRefreshing: true,
          },
          () => {
            this.initData();
            setTimeout(() => {
              return this.setState({
                isRefreshing: false,
                page: 1,
              });
            }, 500);
          }
        );
      };
      this.renderLoadMore = () => {
        const props = this.props;
        const isBlogView = props.isBlogView;
        const isMemberSite = props.isMemberSite;
        const Forum = props.Forum;
        const isLoadFinishedAll = this.state.isLoadFinishedAll;
        const isDarkMode = g.darkMode === "1";
        if (!isMemberSite || isLoadFinishedAll || Forum.isLoading) {
          if (
            isMemberSite &&
            !isLoadFinishedAll &&
            Forum.isLoading &&
            Forum.isLoadMore
          ) {
            return React.createElement(FastImage, {
              source: r(d[22]),
              style: {
                width: 50,
                height: 50,
                alignSelf: "center",
                marginTop: 20,
              },
            });
          }
          if (isMemberSite && isLoadFinishedAll) {
            return React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    flex: 1,
                    alignSelf: "center",
                    alignItems: "center",
                    justifyContent: "center",
                    marginTop: 20,
                  },
                  isDarkMode
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              lang("已經到底啦")
            );
          }
          if (this.state.isLoadFinishedAll) {
            if (this.state.isLoadFinishedAll) {
              return React.createElement(
                ReactNative.Text,
                {
                  style: [
                    {
                      flex: 1,
                      alignSelf: "center",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 20,
                    },
                    isDarkMode
                      ? {
                          color: colors.textPrimaryDark,
                        }
                      : {},
                  ],
                },
                lang("已經到底啦")
              );
            }
            return undefined;
          }
          return React.createElement(FastImage, {
            source: r(d[22]),
            style: [
              {
                width: 50,
                height: 50,
                alignSelf: "center",
                marginTop: 20,
                marginBottom: 40,
              },
              isBlogView && {
                width: 40,
                height: 40,
                marginTop: 10,
                marginBottom: 0,
              },
            ],
          });
        }
        return React.createElement(
          ReactNative.View,
          {
            style: {
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => {
                this.handleLoadMore();
              },
              style: styles.loadMoreButton,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.loadMoreText,
              },
              lang("加載更多")
            )
          )
        );
      };
      this.handleLoadMore = () => {
        const props = this.props;
        const forum = props.forum;
        const mode = props.mode;
        const aid = props.aid;
        const uid = props.uid;
        const bid = props.bid;
        const params = {
          page: this.state.page + 1,
          mode,
        };
        if (!this.state.isLoadFinishedAll) {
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
          this.setState({
            page: this.state.page + 1,
            isLoading: true,
            onEnd: false,
          });
        }
      };
      this.onEndReached = () => {
        const props = this.props;
        const forum = props.forum;
        const mode = props.mode;
        const aid = props.aid;
        const uid = props.uid;
        const bid = props.bid;
        const params = {
          page: this.state.page + 1,
          mode,
        };
        if (!this.state.isLoadFinishedAll && this.state.onEnd) {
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
          this.setState({
            page: this.state.page + 1,
            isLoading: true,
            onEnd: false,
          });
          this.onEndReachedCalledDuringMomentum = true;
        }
        if (!this.onEndReachedCalledDuringMomentum) {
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
          this.setState({
            page: this.state.page + 1,
            isLoading: true,
          });
          this.onEndReachedCalledDuringMomentum = true;
        }
        if (this.state.commentOnEnd) {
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
          this.setState({
            page: this.state.page + 1,
            isLoading: true,
            commentOnEnd: false,
          });
        }
      };
    }

    componentDidUpdate(prevProps) {
      const Forum = this.props.Forum;
      if (
        prevProps.Forum.isLoading &&
        !Forum.isLoading &&
        this.state.isLoading === true
      ) {
        const nextList =
          this.state.list.length !== parseInt(Forum.forumList.total, 10)
            ? this.state.list.concat(Forum.forumList.list)
            : this.state.list;
        if (
          nextList.length !== parseInt(Forum.forumList.total, 10) ||
          this.state.isLoadFinishedAll
        ) {
          this.setState({
            list: nextList,
            isLoading: false,
          });
        } else {
          this.setState({
            list: nextList,
            isLoadFinishedAll: true,
            isLoading: false,
          });
        }
      }
      if (
        prevProps.Forum.isCommentResultLoading &&
        !Forum.isCommentResultLoading &&
        this.state.isCommentResultLoading === true
      ) {
        const message =
          Forum.commentResult.code === 200
            ? Forum.commentResult.data.msg
            : Forum.commentResult.errorMsg;
        const toastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: Forum.commentResult.code !== 200 ? "danger" : "success",
        };
        if (Forum.commentResult.code === 401) {
          this.toggleLoginModal();
        }
        g.toastTop.show(message, toastOptions);
        this.setState(
          {
            isCommentResultLoading: false,
            list: [],
          },
          () => {
            this.initData();
          }
        );
      }
      const favOnEnd = this.props.favOnEnd;
      if (favOnEnd && !prevProps.favOnEnd === favOnEnd) {
        this.setState({
          onEnd: true,
        });
        setTimeout(() => {
          this.onEndReached();
        }, 1000);
      }
      const commentOnEnd = this.props.commentOnEnd;
      if (commentOnEnd && !prevProps.commentOnEnd === commentOnEnd) {
        this.setState({
          commentOnEnd: true,
        });
        setTimeout(() => {
          this.onEndReached();
        }, 1000);
      }
      if (this.props.bid && this.props.bid !== prevProps.bid) {
        this.initData();
      }
    }

    componentDidMount() {
      this.initData();
    }

    render() {
      const props = this.props;
      const hideFooter = props.hideFooter;
      const listHeaderComponent = props.listHeaderComponent;
      const scrollEnabled = props.scrollEnabled;
      const Forum = props.Forum;
      const scroll = props.scroll;
      const isDarkMode = g.darkMode === "1";
      const hasList = this.state.list.length > 0 && this.state.list[0];
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        Forum.isLoading &&
          !Forum.isLoadMore &&
          React.createElement(LoadingSpinner, null),
        (hideFooter && hideFooter === true) || this.state.isReplyEditing
          ? React.createElement(React.Fragment, null)
          : this.renderFooter(),
        hasList &&
          React.createElement(
            ReactNative.View,
            {
              style: [
                {
                  flex: 1,
                },
                isDarkMode
                  ? {
                      backgroundColor: colors.primaryDark,
                    }
                  : {},
              ],
            },
            React.createElement(LoginModal, {
              isModalVisible: this.state.isLoginModalVisible,
              toggleModal: this.toggleLoginModal,
            }),
            React.createElement(ReactNative.FlatList, {
              data: this.state.list,
              ListHeaderComponent:
                listHeaderComponent != null
                  ? listHeaderComponent
                  : React.createElement(React.Fragment, null),
              renderItem: this.renderItem,
              keyExtractor: (item, index) => item.CID + "_" + item.UID + index,
              onEndReached: this.onEndReached,
              onEndReachedThreshold: 0.3,
              onMomentumScrollBegin: () => {
                this.onEndReachedCalledDuringMomentum = false;
              },
              ListFooterComponent: () => this.renderLoadMore(),
              contentContainerStyle: {
                paddingBottom: 20,
              },
              scrollEnabled: scrollEnabled == null || scrollEnabled,
              keyboardDismissMode: "interactive",
              initialNumToRender: 10,
              windowSize: 3,
              removeClippedSubviews: true,
              maxToRenderPerBatch: 10,
              updateCellsBatchingPeriod: 50,
              refreshControl: React.createElement(ReactNative.RefreshControl, {
                refreshing: this.state.isRefreshing,
                onRefresh: this.onRefresh,
                progressViewOffset: 10,
              }),
              onScroll: scroll
                ? ReactNative.Animated.event(
                    [
                      {
                        nativeEvent: {
                          contentOffset: {
                            y: scroll,
                          },
                        },
                      },
                    ],
                    {
                      useNativeDriver: true,
                    }
                  )
                : () => {},
            })
          ),
        !(this.state.list.length > 0) &&
          !Forum.isLoading &&
          React.createElement(
            ReactNative.View,
            {
              style: [
                {
                  height: 65,
                  justifyContent: "center",
                  alignItems: "center",
                },
                isDarkMode
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              },
              lang("目前沒有留言")
            )
          )
      );
    }
  }

  const ConnectedCommentsScreen = reactRedux.connect(
    (state) => ({
      Forum: state.Forum,
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      forum: forumActions.forum,
      comment: forumActions.comment,
    }
  )(CommentsScreen);
  e.default = ConnectedCommentsScreen;
}
