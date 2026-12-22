/*!
 * module 1870
 * deps: [1,155,156,157,159,162,55,2,729,1639,651,410]
 */
export default function __module_1870__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const colors = r(d[8]).colors;
  const LoginModal = interopDefault(r(d[9]));
  const lang = r(d[10]).lang;
  const reactRedux = r(d[11]);

  const styles = ReactNative.StyleSheet.create({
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
      this.toggleModal = () => {
        this.setState({
          isModalVisible: !this.state.isModalVisible,
        });
      };
    }

    render() {
      const isModalVisible = this.state.isModalVisible;
      const title = this.props.title;
      const member = this.props.Member;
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
          isModalVisible,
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

  const ConnectedMemberLoginButton = reactRedux.connect(
    (state) => ({
      Member: state.Member,
    }),
    {}
  )(MemberLoginButton);
  e.default = ConnectedMemberLoginButton;
}
