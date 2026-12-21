/*!
 * module 1870
 * deps: [1,155,156,157,159,162,55,2,729,1639,651,410]
 */
export default function __module_1870__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    colors = r(d[8]).colors,
    LoginModal = interopDefault(r(d[9])),
    lang = r(d[10]).lang,
    reactRedux = r(d[11]);

  var styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: "row",
      justifyContent: "center",
    },
    button: {
      paddingTop: 8,
      paddingBottom: 8,
      paddingLeft: 15,
      paddingRight: 15,
      backgroundColor: colors.secondary,
      color: "white",
      borderRadius: 6,
      overflow: "hidden",
      borderWidth: 1.1,
    },
  });

  // 会员登录/注册按钮：未登录时显示按钮并弹出登录弹窗，已登录时隐藏。
  class MemberLoginButton extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        isModalVisible: false,
      };
      this.toggleModal = function () {
        this.setState({
          isModalVisible: !this.state.isModalVisible,
        });
      }.bind(this);
    }

    render() {
      var isModalVisible = this.state.isModalVisible;
      var title = this.props.title;
      var member = this.props.Member;
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.container,
            member.isLogin
              ? {
                  display: "none",
                }
              : {},
          ],
        },
        React.createElement(LoginModal.default, {
          isModalVisible: isModalVisible,
          toggleModal: this.toggleModal,
        }),
        React.createElement(
          ReactNative.TouchableHighlight,
          {
            onPress: this.toggleModal,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: styles.button,
            },
            title != null ? title : lang("會員登入/註冊")
          )
        )
      );
    }
  }

  var ConnectedMemberLoginButton = reactRedux.connect(function (state) {
    return {
      Member: state.Member,
    };
  }, {})(MemberLoginButton);
  e.default = ConnectedMemberLoginButton;
}