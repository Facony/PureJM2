/*!
 * module 2235
 * deps: [1,55,2,810,825,1654,1656,1657,730,729,651,807,2233,1658]
 */
export default function __module_2235__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const navigation = r(d[4]);
  const ForumPostListItem = interopDefault(r(d[5])).default;
  const InlinePromo = interopDefault(r(d[6])).default;
  const CommentFooterInput = interopDefault(r(d[7])).default;
  const FastImage = interopDefault(r(d[8])).default;
  const colors = r(d[9]).colors;
  const lang = r(d[10]).lang;
  const loadingGif = r(d[11]);
  const { styles } = r(d[12]);
  const ReplyInput = interopDefault(r(d[13])).default;

  // 通用评论列表页渲染 helper：帖子/回复条目、评论底部输入框与分页加载更多。
  const renderItem = (ctx, renderProps) => {
    const item = renderProps.item;
    const index = renderProps.index;
    const props = ctx.props;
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
                  : ctx.toggleLoginModal(),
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
                toggleLoginModal: ctx.toggleLoginModal,
                item,
                sendComment: ctx.sendComment,
                isReplyEditing: ctx.state.isReplyEditing,
                setReplyEditing: ctx.setReplyEditing,
              }),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: () =>
                    Member.isLogin
                      ? ctx.sendComment(item)
                      : ctx.toggleLoginModal(),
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

  const renderFooter = (ctx) => {
    const footerStyle = ctx.props.footerInputContainerStyle;
    return React.createElement(CommentFooterInput, {
      initData: () => ctx.initData(),
      aid: ctx.props.aid,
      bid: ctx.props.bid,
      newTheme: true,
      footerInputContainerStyle: footerStyle,
    });
  };

  const renderLoadMore = (ctx) => {
    const props = ctx.props;
    const isBlogView = props.isBlogView;
    const isMemberSite = props.isMemberSite;
    const Forum = props.Forum;
    const isLoadFinishedAll = ctx.state.isLoadFinishedAll;
    const isDarkMode = g.darkMode === "1";
    if (!isMemberSite || isLoadFinishedAll || Forum.isLoading) {
      if (
        isMemberSite &&
        !isLoadFinishedAll &&
        Forum.isLoading &&
        Forum.isLoadMore
      ) {
        return React.createElement(FastImage, {
          source: loadingGif,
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
      if (ctx.state.isLoadFinishedAll) {
        if (ctx.state.isLoadFinishedAll) {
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
        source: loadingGif,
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
            ctx.handleLoadMore();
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

  e.renderItem = renderItem;
  e.renderFooter = renderFooter;
  e.renderLoadMore = renderLoadMore;
}
