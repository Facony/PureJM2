/*!
 * module 1657
 * deps: [1,155,156,157,159,162,55,2,810,825,650,410,1655,1639,651,729]
 */
export default function __module_1657__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const Icon = interopDefault(r(d[8])).default;
  const navigation = r(d[9]);
  const endpoints = r(d[10]);
  const reactRedux = r(d[11]);
  const forumActions = r(d[12]);
  const LoginModal = interopDefault(r(d[13])).default;
  const lang = r(d[14]).lang;
  const colors = r(d[15]).colors;

  // 讨论区底部评论输入栏：支持普通输入发送或显示“开启新话题”入口，未登录时弹出登录框。
  class CommentFooterInput extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        commentText: "",
        isCommentResultLoading: false,
        isLoginModalVisible: false,
      };
      this.toggleLoginModal = () => {
        this.setState({
          isLoginModalVisible: !this.state.isLoginModalVisible,
        });
      };
      this.sendComment = () => {
        const props = this.props;
        const aid = props.aid;
        const bid = props.bid;
        const payload = {
          comment: this.state.commentText,
        };
        if (aid) {
          payload.aid = aid;
        }
        if (bid) {
          payload.bid = bid;
        }
        this.setState({
          commentText: "",
          isCommentResultLoading: true,
        });
        props.comment(endpoints.API_COMMENT_SEND, payload, true);
      };
    }

    componentDidUpdate(prevProps) {
      const Forum = this.props.Forum;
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
        if (Forum.commentResult.code === 200) {
          navigation.goBack();
        }
        this.setState({
          isCommentResultLoading: false,
        });
      }
    }

    componentDidMount() {
      ReactNative.DeviceEventEmitter.addListener("onNewThemeBack", () => {
        this.props.initData();
        ReactNative.DeviceEventEmitter.removeCurrentListener();
      });
    }

    render() {
      const props = this.props;
      const placeholder = props.placeholder;
      const icon = props.icon;
      const newTheme = props.newTheme;
      const aid = props.aid;
      const bid = props.bid;
      const Member = props.Member;
      const footerInputContainerStyle = props.footerInputContainerStyle;
      const iconName = "" + (icon != null ? icon : "paper-plane");
      const hint = placeholder != null ? placeholder : lang("開啟新話題");
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(LoginModal, {
          isModalVisible: this.state.isLoginModalVisible,
          toggleModal: this.toggleLoginModal,
        }),
        newTheme
          ? React.createElement(
              ReactNative.TouchableHighlight,
              {
                onPress: () => {
                  if (Member.isLogin === false) {
                    this.toggleLoginModal();
                  } else {
                    navigation.navigate("NewThemeModal", {
                      aid,
                      bid,
                    });
                  }
                },
                style: [
                  {
                    position: "absolute",
                    bottom: 0,
                    zIndex: 10,
                  },
                  footerInputContainerStyle != null
                    ? footerInputContainerStyle
                    : {},
                ],
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    backgroundColor: "black",
                    padding: 10,
                    paddingHorizontal: 15,
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      width: "87%",
                      height: 40,
                      borderRadius: 5,
                      paddingLeft: 5,
                      backgroundColor: "white",
                      borderColor: "transparent",
                      borderWidth: 1,
                      justifyContent: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        color: colors.tertiary,
                      },
                    },
                    hint
                  )
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      padding: 5,
                      paddingLeft: 10,
                      paddingTop: 3,
                    },
                  },
                  React.createElement(Icon, {
                    name: iconName,
                    size: 20,
                    color: "white",
                    style: {
                      backgroundColor: "#ff7a00",
                      borderRadius: 20,
                      padding: 7,
                    },
                    solid: true,
                  })
                )
              )
            )
          : React.createElement(
              ReactNative.View,
              {
                style: [
                  {
                    position: "absolute",
                    bottom: 0,
                    zIndex: 10,
                  },
                  footerInputContainerStyle != null
                    ? footerInputContainerStyle
                    : {},
                ],
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    marginTop: 5,
                    backgroundColor: "black",
                    padding: 10,
                    paddingLeft: 15,
                    paddingRight: 15,
                    paddingBottom: 5,
                  },
                },
                React.createElement(ReactNative.TextInput, {
                  placeholder: hint,
                  onChangeText: (text) =>
                    this.setState({
                      commentText: text,
                    }),
                  style: {
                    width: "87%",
                    height: 40,
                    borderRadius: 5,
                    paddingLeft: 5,
                    backgroundColor: "white",
                    borderColor: "transparent",
                    borderWidth: 1,
                  },
                }),
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: () => this.sendComment(),
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        padding: 5,
                        paddingLeft: 10,
                        paddingTop: 3,
                      },
                    },
                    React.createElement(Icon, {
                      name: iconName,
                      size: 20,
                      color: "white",
                      style: {
                        backgroundColor: "#ff7a00",
                        borderRadius: 20,
                        padding: 7,
                      },
                      solid: true,
                    })
                  )
                )
              )
            )
      );
    }
  }

  const ConnectedCommentFooterInput = reactRedux.connect(
    (state) => ({
      Forum: state.Forum,
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      forum: forumActions.forum,
      comment: forumActions.comment,
    }
  )(CommentFooterInput);
  e.default = ConnectedCommentFooterInput;
}
