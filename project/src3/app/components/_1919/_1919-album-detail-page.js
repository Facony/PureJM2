/*!
 * module 1919
 * deps: [1,459,155,156,157,159,162,55,2,729,1870,651,730,810,827,1920,825,2008,1640,648,650,2014,2015,1650,2016,2158,2159,2168,2181,2246]
 */
export default function __module_1919__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const Icon = interopDefault(r(d[13])).default;
  const { toggleModal, onPressCopy, getNextQuarter, coinBuyCharge } = r(d[28]);

  const styles = r(d[26]).styles;
  const { renderChargeJarPanel } = r(d[29]);

  // 会员 J罐/充能面板：会员信息、充能与 J 罐进度、兑换充能、邀请二维码、FAQ 与兑换确认弹窗。
  class ChargeJarPanel extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        modalVisible: false,
        currentModal: 0,
      };
      this.toggleModal = (modalIndex) => toggleModal(this, modalIndex);
      this.onPressCopy = () => onPressCopy(this);
      this.getNextQuarter = () => getNextQuarter();
      this.renderHeader = (item, expanded, isOpen) =>
        React.createElement(
          ReactNative.View,
          {
            style: styles.headContainer,
          },
          item.title(),
          React.createElement(Icon, {
            name: isOpen ? "angle-up" : "angle-down",
            size: 16,
            color: "white",
          })
        );
      this.renderBody = (item) =>
        React.createElement(
          ReactNative.View,
          {
            style: styles.body,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: styles.bodyText,
            },
            item.body
          )
        );
      this.coinBuyCharge = () => coinBuyCharge(this, g);
    }

    render() {
      return renderChargeJarPanel(this);
    }
  }

  e.default = ChargeJarPanel;
}
