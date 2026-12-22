/*!
 * module 1658
 * deps: [1,155,156,157,159,162,55,2,651,729]
 */
export default function __module_1658__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const lang = r(d[8]).lang;
  const colors = r(d[9]).colors;

  // 评论底部输入栏：未登录点击触发登录弹窗，已登录聚焦输入框。
  class LoginCommentInput extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        commentText: "",
      };
      this.input = React.createRef({});
    }

    handlePress() {
      if (this.props.isLogin) {
        this.input.focus();
      } else {
        this.props.toggleLoginModal();
      }
    }

    handleEndEditing() {
      this.props.setReplyEditing(false, this.state.commentText);
      this.setState({
        commentText: "",
      });
    }

    handleSubmitEditing() {
      this.props.sendComment(this.props.item, this.state.commentText);
      this.setState({
        commentText: "",
      });
    }

    render() {
      const props = this.props;
      const isReplyEditing = props.isReplyEditing;
      const isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: () => this.handlePress(),
          style: {
            width: "90%",
          },
        },
        React.createElement(
          ReactNative.View,
          {
            pointerEvents: isReplyEditing ? "auto" : "none",
          },
          React.createElement(ReactNative.TextInput, {
            ref: (input) => (this.input = input),
            placeholder: lang("給個回應"),
            placeholderTextColor: isDarkMode ? "white" : "black",
            dismiss: true,
            contextMenuHidden: true,
            disableFullscreenUI: true,
            onFocus: () => props.setReplyEditing(true),
            onEndEditing: () => this.handleEndEditing(),
            onChangeText: (text) => {
              this.setState({
                commentText: text,
              });
            },
            onSubmitEditing: () => this.handleSubmitEditing(),
            style: [
              {
                width: "100%",
                height: 40,
                borderRadius: 10,
                paddingLeft: 5,
                backgroundColor: "white",
                borderColor: "transparent",
                borderWidth: 1,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                    color: "white",
                  }
                : {},
            ],
          })
        )
      );
    }
  }

  e.default = LoginCommentInput;
}
