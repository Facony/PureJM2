/*!
 * module 1658
 * deps: [1,155,156,157,159,162,55,2,651,729]
 */
export default function __module_1658__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    lang = r(d[8]).lang,
    colors = r(d[9]).colors;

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
      var self = this;
      var props = this.props;
      var isReplyEditing = props.isReplyEditing;
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.TouchableOpacity,
        {
          onPress: function () {
            return self.handlePress();
          },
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
            ref: function (input) {
              return (self.input = input);
            },
            placeholder: lang("給個回應"),
            placeholderTextColor: isDarkMode ? "white" : "black",
            dismiss: true,
            contextMenuHidden: true,
            disableFullscreenUI: true,
            onFocus: function () {
              return props.setReplyEditing(true);
            },
            onEndEditing: function () {
              return self.handleEndEditing();
            },
            onChangeText: function (text) {
              self.setState({
                commentText: text,
              });
            },
            onSubmitEditing: function () {
              return self.handleSubmitEditing();
            },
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