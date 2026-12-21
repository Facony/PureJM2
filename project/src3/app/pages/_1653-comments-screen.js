/*!
 * module 1653
 * deps: []
 */
export default function __module_1653__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Icon = interopDefault(r(d[8])).default,
    navigation = r(d[9]),
    ForumPostListItem = interopDefault(r(d[10])).default,
    InlinePromo = interopDefault(r(d[11])).default,
    CommentFooterInput = interopDefault(r(d[12])).default,
    endpoints = r(d[13]),
    reactRedux = r(d[14]),
    forumActions = r(d[15]),
    FastImage = interopDefault(r(d[16])).default,
    LoginModal = interopDefault(r(d[17])).default,
    ReplyInput = interopDefault(r(d[18])).default,
    LoadingSpinner = interopDefault(r(d[19])).default,
    colors = r(d[20]).colors,
    lang = r(d[21]).lang;

  var styles = ReactNative.StyleSheet.create({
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
        var self = this;
        var item = renderProps.item;
        var index = renderProps.index;
        var props = this.props;
        var hideReplyInput = props.hideReplyInput;
        var commentOpenModal = props.commentOpenModal;
        var Setting = props.Setting;
        var Member = props.Member;
        var Forum = props.Forum;
        var isDarkMode = g.darkMode === "1";
        var avatarBasePath = Setting.info.img_host + "/media/users/";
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
            item.replys.map(function (reply, replyIndex) {
              return React.createElement(ForumPostListItem, {
                avatarBasePath,
                key: replyIndex,
                item: reply,
                isReply: true,
              });
            }),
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
                  onPress: function () {
                    return Member.isLogin === true
                      ? navigation.navigate("CommentModal", {
                          aid: item.AID,
                        })
                      : self.toggleLoginModal();
                  },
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
                      onPress: function () {
                        return Member.isLogin
                          ? self.sendComment(item)
                          : self.toggleLoginModal();
                      },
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
        var footerStyle = this.props.footerInputContainerStyle;
        return React.createElement(CommentFooterInput, {
          initData: () => this.initData(),
          aid: this.props.aid,
          bid: this.props.bid,
          newTheme: true,
          footerInputContainerStyle: footerStyle,
        });
      };
      this.initData = () => {
        var props = this.props;
        var forum = props.forum;
        var mode = props.mode;
        var aid = props.aid;
        var uid = props.uid;
        var bid = props.bid;
        var params = {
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
          function () {
            return forum(endpoints.API_FORUM_LIST, params, true);
          }
        );
      };
      this.sendComment = (item, explicitText) => {
        var props = this.props;
        var comment = props.comment;
        var aid = props.aid;
        var bid = props.bid;
        var payload = {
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
        var props = this.props;
        var isBlogView = props.isBlogView;
        var isMemberSite = props.isMemberSite;
        var Forum = props.Forum;
        var isLoadFinishedAll = this.state.isLoadFinishedAll;
        var isDarkMode = g.darkMode === "1";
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
        var props = this.props;
        var forum = props.forum;
        var mode = props.mode;
        var aid = props.aid;
        var uid = props.uid;
        var bid = props.bid;
        var params = {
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
        var props = this.props;
        var forum = props.forum;
        var mode = props.mode;
        var aid = props.aid;
        var uid = props.uid;
        var bid = props.bid;
        var params = {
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
      var self = this;
      var Forum = this.props.Forum;
      if (
        prevProps.Forum.isLoading &&
        !Forum.isLoading &&
        this.state.isLoading === true
      ) {
        var nextList =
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
        var message =
          Forum.commentResult.code === 200
            ? Forum.commentResult.data.msg
            : Forum.commentResult.errorMsg;
        var toastOptions = {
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
          function () {
            self.initData();
          }
        );
      }
      var favOnEnd = this.props.favOnEnd;
      if (favOnEnd && !prevProps.favOnEnd === favOnEnd) {
        this.setState({
          onEnd: true,
        });
        setTimeout(function () {
          self.onEndReached();
        }, 1000);
      }
      var commentOnEnd = this.props.commentOnEnd;
      if (commentOnEnd && !prevProps.commentOnEnd === commentOnEnd) {
        this.setState({
          commentOnEnd: true,
        });
        setTimeout(function () {
          self.onEndReached();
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
      var self = this;
      var props = this.props;
      var hideFooter = props.hideFooter;
      var listHeaderComponent = props.listHeaderComponent;
      var scrollEnabled = props.scrollEnabled;
      var Forum = props.Forum;
      var scroll = props.scroll;
      var isDarkMode = g.darkMode === "1";
      var hasList = this.state.list.length > 0 && this.state.list[0];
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
              keyExtractor: function (item, index) {
                return item.CID + "_" + item.UID + index;
              },
              onEndReached: this.onEndReached,
              onEndReachedThreshold: 0.3,
              onMomentumScrollBegin: function () {
                self.onEndReachedCalledDuringMomentum = false;
              },
              ListFooterComponent: function () {
                return self.renderLoadMore();
              },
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
                : function () {},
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

  var ConnectedCommentsScreen = reactRedux.connect(
    function (state) {
      return {
        Forum: state.Forum,
        Setting: state.Setting,
        Member: state.Member,
      };
    },
    {
      forum: forumActions.forum,
      comment: forumActions.comment,
    }
  )(CommentsScreen);
  e.default = ConnectedCommentsScreen;
}