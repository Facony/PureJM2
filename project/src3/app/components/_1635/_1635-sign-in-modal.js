/*!
 * module 1635
 * deps: [55,410,2202,2203,2249]
 */
export default function __module_1635__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[1]);
  const { getSignList, sign, openLink, onLayout, toggleModal } = r(d[2]);
  const { didMount, didUpdate } = r(d[3]);
  const { renderSignInModal } = r(d[4]);

  // 每日签到日历：月度签到格状态、连续签到进度、奖励展示、立即签到/登录与补签链接。
  class SignInModal extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        signList: [],
        calendarHeight: 0,
      };
      this.getSignList = () => getSignList(this);
      this.sign = () => sign(this);
      this.openLink = () => openLink(this);
      this.onLayout = (event) => onLayout(this, event);
      this.toggleModal = () => toggleModal(this);
    }

    componentDidUpdate(prevProps) {
      didUpdate(this, prevProps);
    }

    componentDidMount() {
      didMount(this);
    }

    render() {
      return renderSignInModal(this);
    }
  }

  const ConnectedSignInModal = reactRedux.connect((state) => ({
    Main: state.Main,
    Setting: state.Setting,
    Member: state.Member,
  }))(SignInModal);
  e.default = ConnectedSignInModal;
}
