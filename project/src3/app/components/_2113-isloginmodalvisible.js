/*!
 * module 2113
 * deps: [1,155,156,157,159,162,55,2,2048,718,650,410,1655,1639,1629,651,729]
 */
export default function __module_2113__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const PageHeaderBar = interopDefault(r(d[8])).default;
  const windowDimensions = interopDefault(r(d[9])).default;
  const apiEndpoints = r(d[10]);
  const reactRedux = r(d[11]);
  const forumActions = r(d[12]);
  const LoginModal = interopDefault(r(d[13])).default;
  const AdBanner = interopDefault(r(d[14])).default;
  const lang = r(d[15]).lang;
  const colors = r(d[16]).colors;

  // 开启新话题页：顶部标题栏提交回复、可选“有劇透”、底部广告位。
  class NewTopicComposer extends React.Component {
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
      this.setSpoiled = (value) => {
        this.setState({
          checkBoxValue: value,
        });
      };
      this.sendComment = () => {
        const props = this.props;
        const route = props.route;
        const payload = {
          comment: this.state.commentText,
          status: this.state.checkBoxValue,
        };
        if (route.params != null && route.params.aid) {
          payload.aid = route.params.aid;
        }
        if (route.params != null && route.params.bid) {
          payload.bid = route.params.bid;
        }
        this.setState({
          commentText: "",
          isCommentResultLoading: true,
        });
        props.comment(apiEndpoints.API_COMMENT_SEND, payload, true);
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
        this.setState(
          {
            isCommentResultLoading: false,
          },
          () => {
            if (Forum.commentResult.code === 200) {
              this.props.navigation.goBack();
            }
          }
        );
      }
    }

    render() {
      const isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.View,
        {
          style: [
            {
              flex: 1,
              flexDirection: "column",
              paddingTop: 35,
            },
            isDarkMode
              ? {
                  backgroundColor: colors.primaryDark,
                }
              : {},
          ],
        },
        React.createElement(PageHeaderBar, {
          title: lang("開啟新話題"),
          checkBox: true,
          rightButtonFunction: () => this.sendComment(),
          rightButtonText: lang("發表"),
          setSpoiled: this.setSpoiled,
        }),
        React.createElement(LoginModal, {
          isModalVisible: this.state.isLoginModalVisible,
          toggleModal: this.toggleLoginModal,
        }),
        React.createElement(
          ReactNative.View,
          {
            style: {
              height: windowDimensions.window.height - 200,
            },
          },
          React.createElement(ReactNative.TextInput, {
            multiline: true,
            onChangeText: (text) => {
              this.setState({
                commentText: text,
              });
            },
            style: [
              {
                width: "100%",
              },
              isDarkMode
                ? {
                    color: colors.textPrimaryDark,
                  }
                : {},
            ],
            placeholder: lang("開啟新話題，說點什麼吧！"),
            placeholderTextColor: isDarkMode ? "white" : "",
          })
        ),
        React.createElement(AdBanner, {
          width: windowDimensions.window.width,
          height: (windowDimensions.window.width / 728) * 90,
          group: "app_forum_new_theme_bottom",
        })
      );
    }
  }

  const ConnectedNewTopicComposer = reactRedux.connect(
    (state) => ({
      Forum: state.Forum,
      Setting: state.Setting,
    }),
    {
      forum: forumActions.forum,
      comment: forumActions.comment,
    }
  )(NewTopicComposer);
  e.default = ConnectedNewTopicComposer;
}
