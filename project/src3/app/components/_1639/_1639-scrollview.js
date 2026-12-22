/*!
 * module 1639
 * deps: [1,440,481,58,155,156,157,159,162,55,2,810,827,729,410,731,650,1640,651,648,732,2158,2199,2200,2250]
 */
export default function __module_1639__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[9]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[14]);
  const memberActions = r(d[15]);
  const notificationActions = r(d[20]);

  const { saveAccount, submitLogin, submitLost, submitRegister, didUpdate } = r(
    d[23]
  );
  const { renderLoginModal } = r(d[24]);

  // 登录/注册/找回密码底部弹层：表单切换、协议与年龄校验、登录成功后保存账号并刷新未读数。
  class LoginModal extends React.Component {
    constructor(props) {
      super(props);
      this.toast = React.createRef({});
      this.state = {
        username: "",
        password: "",
        registerMode: false,
        lostMode: false,
        lostMail: "",
        registerUsername: "",
        registerPassword: "",
        password_confirm: "",
        email: "",
        gender: "",
        age: false,
        terms: false,
      };
      this.saveAccount = async () => saveAccount(this);
      this.submitLogin = () => submitLogin(this);
      this.submitLost = () => submitLost(this);
      this.submitRegister = () => submitRegister(this);
    }

    componentDidUpdate(prevProps) {
      didUpdate(this, g, prevProps);
    }

    render() {
      return renderLoginModal(this);
    }
  }

  const ConnectedLoginModal = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Setting: state.Setting,
    }),
    {
      login: memberActions.login,
      notifications: notificationActions.notifications,
    }
  )(LoginModal);
  e.default = ConnectedLoginModal;
}
