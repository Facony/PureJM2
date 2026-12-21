/*!
 * module 1657
 * deps: [1,155,156,157,159,162,55,2,810,825,650,410,1655,1639,651,729]
 */
export default function __module_1657__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Icon = interopDefault(r(d[8])).default,
    navigation = r(d[9]),
    endpoints = r(d[10]),
    reactRedux = r(d[11]),
    forumActions = r(d[12]),
    LoginModal = interopDefault(r(d[13])).default,
    lang = r(d[14]).lang,
    colors = r(d[15]).colors;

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
        var props = this.props;
        var aid = props.aid;
        var bid = props.bid;
        var payload = {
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
      var Forum = this.props.Forum;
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
        if (Forum.commentResult.code === 200) {
          navigation.goBack();
        }
        this.setState({
          isCommentResultLoading: false,
        });
      }
    }

    componentDidMount() {
      var self = this;
      ReactNative.DeviceEventEmitter.addListener("onNewThemeBack", function () {
        self.props.initData();
        ReactNative.DeviceEventEmitter.removeCurrentListener();
      });
    }

    render() {
      var self = this;
      var props = this.props;
      var placeholder = props.placeholder;
      var icon = props.icon;
      var newTheme = props.newTheme;
      var aid = props.aid;
      var bid = props.bid;
      var Member = props.Member;
      var footerInputContainerStyle = props.footerInputContainerStyle;
      var iconName = "" + (icon != null ? icon : "paper-plane");
      var hint = placeholder != null ? placeholder : lang("開啟新話題");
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
                onPress: function () {
                  if (Member.isLogin === false) {
                    self.toggleLoginModal();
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
                  footerInputContainerStyle != null ? footerInputContainerStyle : {},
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
                  footerInputContainerStyle != null ? footerInputContainerStyle : {},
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
                  onChangeText: function (text) {
                    return self.setState({
                      commentText: text,
                    });
                  },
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
                    onPress: function () {
                      return self.sendComment();
                    },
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

  var ConnectedCommentFooterInput = reactRedux.connect(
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
  )(CommentFooterInput);
  e.default = ConnectedCommentFooterInput;
}