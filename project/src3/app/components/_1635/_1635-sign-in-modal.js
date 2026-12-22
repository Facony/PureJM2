/*!
 * module 1635
 * deps: [1,155,156,157,159,162,55,2,410,729,650,648,651,730,1636,1638,1639,1646,1647,1648,1649,1650,2158,2201,2202,2203,2249]
 */
export default function __module_1635__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[8]);
  const { getSignList, sign, openLink, onLayout, toggleModal } = r(d[24]);
  const { didMount, didUpdate } = r(d[25]);
  const { renderSignInModal } = r(d[26]);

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
