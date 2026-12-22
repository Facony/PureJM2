/*!
 * module 2186
 * deps: [825]
 */
export default function __module_2186__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const navigationActions = r(d[0]);

  // 漫画简介交互：数值缩写、下载弹窗状态与下载入口判断。
  const fomatFloat = (value, digits) => {
    let suffix = "";
    if (value < 1000) {
      return value;
    }
    suffix = "K";
    value /= 1000;
    if (value > 100) {
      value /= 100;
      suffix = "M";
    }
    return (
      Math.round(value * Math.pow(10, digits)) / Math.pow(10, digits) + suffix
    );
  };

  const setModalState = (ctx, visible) => {
    ctx.setState({
      isModalVisible: visible,
    });
  };

  const handleModal = (ctx) => {
    ctx.props.handleModal();
  };

  const handleDownload = (ctx, skipCoinPurchaseCheck) => {
    const data = ctx.props.data;
    if (!skipCoinPurchaseCheck && data.is_aids && !data.purchased) {
      ctx.handleModal();
    } else if (data.series.length === 0) {
      navigationActions.navigate("DownloadPage", {
        id: data.id,
      });
    } else {
      ctx.setState({
        isModalVisible: true,
        currentModal: 0,
      });
    }
  };

  e.fomatFloat = fomatFloat;
  e.setModalState = setModalState;
  e.handleModal = handleModal;
  e.handleDownload = handleDownload;
}
