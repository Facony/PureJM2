/*!
 * module 1654
 * deps: []
 */
export default function __module_1654__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const Icon = interopDefault(r(d[8])).default;
  const FastImage = interopDefault(r(d[9])).default;
  const colors = r(d[10]).colors;
  const navigation = r(d[11]);
  const endpoints = r(d[12]);
  const reactRedux = r(d[13]);
  const forumActions = r(d[14]);
  const windowDimensions = interopDefault(r(d[15])).default;
  const lang = r(d[16]).lang;
  const HtmlContent = interopDefault(r(d[17])).default;

  const styles = ReactNative.StyleSheet.create({
    container: {
      paddingTop: 10,
      paddingBottom: 10,
      paddingLeft: 15,
      paddingRight: 5,
      backgroundColor: "white",
    },
    comicTitle: {
      fontSize: 12,
      paddingRight: 10,
      color: "#7F7F7F",
      textAlign: "right",
    },
    replyAvatar: {
      width: 30,
      height: 30,
      borderRadius: 30,
      marginRight: 10,
      marginTop: 10,
      marginLeft: 30,
      position: "relative",
      top: -10,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 50,
      marginTop: 10,
      position: "relative",
      backgroundColor: "white",
      top: -10,
    },
    block: {
      flex: 1,
      flexDirection: "column",
    },
    blockHeader: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingRight: 10,
      zIndex: 10,
    },
    blockHeaderInfo: {
      flexDirection: "column",
    },
    blockHeaderUsername: {
      fontSize: 13,
      color: colors.secondary,
      fontWeight: "bold",
    },
    blockHeaderTitle: {
      fontSize: 13,
      color: "#777",
    },
    blockHeaderLevel: {
      fontSize: 13,
      textAlign: "center",
      color: "#777",
    },
    blockHeaderDate: {
      fontSize: 13,
      color: "#7F7F7F",
    },
    blockContent: {
      fontSize: 13,
      color: "#000",
      marginTop: 5,
      zIndex: 0,
    },
  });

  // 论坛评论/帖子条目：展示作者等级徽章、剧透遮挡、点赞与关联漫画入口。
  class ForumPostListItem extends React.Component {
    constructor(props) {
      super(props);
      const item = props.item;
      this.state = {
        voteLoading: false,
        isLiked: item.liked != null && item.liked,
        likeCount: item.likes != null ? item.likes : 0,
        isVisible: false,
        spoiled: item.spoiler,
      };
      this.votingComment = () => {
        const vote = this.props.vote;
        const comment = this.props.item;
        this.setState(
          {
            voteLoading: true,
          },
          () => {
            vote(
              endpoints.API_COMMENT_VOTE,
              {
                c_id: comment.CID,
              },
              true
            );
          }
        );
      };
    }

    componentDidUpdate(prevProps) {
      if (
        prevProps.Forum.isVoteLoading === true &&
        this.props.Forum.isVoteLoading === false &&
        this.state.voteLoading === true
      ) {
        const Forum = this.props.Forum;
        const message =
          Forum.voteData.code === 200
            ? Forum.voteData.data.msg
            : Forum.voteData.errorMsg;
        const type = Forum.voteData.code !== 200 ? "danger" : "success";
        const toastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type,
        };
        const nextState = {
          voteLoading: false,
          isLiked: type === "success",
        };
        if (Forum.voteData.data.status === "1") {
          nextState.likeCount = parseInt(this.state.likeCount) + 1;
        }
        this.setState(nextState);
        g.toastTop.show(message, toastOptions);
      }
    }

    render() {
      const props = this.props;
      const item = props.item;
      const isReply = props.isReply;
      const hideAvatar = props.hideAvatar;
      const avatarBasePath = props.avatarBasePath;
      const Setting = props.Setting;
      const state = this.state;
      const isVisible = state.isVisible;
      const active = state.active;
      const isDarkMode = g.darkMode === "1";
      const textColor = isDarkMode ? colors.textPrimaryDark : "black";
      const tagsStyles = {
        img: {
          height: "auto",
        },
        p: {
          color: "" + textColor,
        },
        span: {
          color: "" + textColor,
        },
        body: {
          backgroundColor: "" + (isDarkMode ? colors.backgroundDark : "white"),
        },
      };
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.container,
            isDarkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
            },
          },
          hideAvatar && hideAvatar === true
            ? React.createElement(React.Fragment, null)
            : React.createElement(
                ReactNative.View,
                {
                  style: {
                    marginRight: 10,
                  },
                },
                React.createElement(ReactNative.Image, {
                  style: isReply ? styles.replyAvatar : styles.avatar,
                  source: {
                    uri: avatarBasePath + item.photo,
                  },
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.blockHeaderLevel,
                  },
                  "Lv.",
                  item.expinfo.level
                )
              ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.block,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.blockHeader,
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.blockHeaderInfo,
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      flexDirection: "row",
                      marginBottom: 5,
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.blockHeaderUsername,
                    },
                    item.username
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.blockHeaderTitle,
                    },
                    " · " + item.expinfo.level_name
                  )
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      width: "100%",
                      flexDirection: "row",
                      marginBottom: 5,
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginRight: "auto",
                      },
                    },
                    item.expinfo.badges &&
                      item.expinfo.badges
                        .slice(0, 5)
                        .map((badge, index) =>
                          React.createElement(
                            ReactNative.View,
                            {
                              key: index,
                              style: {
                                position: "relative",
                              },
                            },
                            React.createElement(
                              ReactNative.TouchableWithoutFeedback,
                              {
                                onPress: () => {
                                  this.setState({
                                    isVisible: true,
                                    active: badge.id,
                                  });
                                },
                              },
                              React.createElement(FastImage, {
                                source: {
                                  uri: Setting.info.img_host + badge.content,
                                },
                                style: {
                                  width: 25,
                                  height: 25,
                                  alignSelf: "center",
                                  marginRight: 10,
                                },
                              })
                            ),
                            React.createElement(
                              ReactNative.View,
                              {
                                style: {
                                  position: "absolute",
                                  left: 26,
                                  top: 26,
                                },
                              },
                              isVisible &&
                                active === badge.id &&
                                React.createElement(
                                  ReactNative.Text,
                                  {
                                    style: {
                                      width: "100%",
                                      paddingHorizontal: 7,
                                      fontSize: 14,
                                      height: 25,
                                      color: "white",
                                      borderWidth: 1,
                                      borderColor: "black",
                                      borderRadius: 7,
                                      borderTopLeftRadius: 0,
                                      backgroundColor: "#232323",
                                      overflow: "hidden",
                                      fontWeight: "bold",
                                    },
                                  },
                                  badge.name
                                )
                            )
                          )
                        )
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        color: "#777",
                        marginLeft: "auto",
                        fontSize: 12,
                        fontWeight: "bold",
                      },
                    },
                    item.addtime
                  )
                )
              )
            ),
            this.state.spoiled === "1" &&
              React.createElement(HtmlContent, {
                source: {
                  html: "<span>" + item.content + "</span>",
                },
                contentWidth: windowDimensions.window.width,
                tagsStyles,
              }),
            this.state.spoiled === "2" &&
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.blockContent,
                    isDarkMode
                      ? {
                          color: colors.primary,
                        }
                      : {},
                  ],
                },
                lang("此篇評論有劇透")
              ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginTop: 10,
                },
              },
              this.state.spoiled === "2" &&
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      zIndex: 0,
                      color: colors.secondary,
                    },
                    onPress: () => {
                      this.setState({
                        spoiled: "1",
                      });
                    },
                  },
                  lang("我還是想看")
                ),
              this.state.spoiled === "1" &&
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: this.votingComment,
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        top: 4,
                      },
                    },
                    this.state.isLiked
                      ? React.createElement(Icon, {
                          name: "heart",
                          solid: true,
                          color: "red",
                        })
                      : React.createElement(Icon, {
                          name: "heart",
                          solid: true,
                          color: colors.secondary,
                        }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          color: this.state.voteLoading
                            ? colors.primary
                            : "#6d6d6d",
                          paddingLeft: 5,
                          position: "relative",
                          top: -4,
                          marginRight: "auto",
                        },
                      },
                      this.state.likeCount
                    ),
                    this.state.voteLoading &&
                      React.createElement(ReactNative.ActivityIndicator, {
                        size: "small",
                        color: colors.secondary,
                      })
                  )
                ),
              item.name !== "" &&
                item.name &&
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    style: {
                      marginLeft: "auto",
                      maxWidth: 0.5 * windowDimensions.window.width,
                    },
                    onPress: () =>
                      navigation.navigate("Detail", {
                        id: item.AID,
                      }),
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.comicTitle,
                      numberOfLines: 1,
                    },
                    item.name
                  )
                )
            )
          )
        )
      );
    }
  }

  const ConnectedForumPostListItem = reactRedux.connect(
    (state) => ({
      Forum: state.Forum,
      Setting: state.Setting,
    }),
    {
      vote: forumActions.vote,
    }
  )(ForumPostListItem);
  e.default = ConnectedForumPostListItem;
}