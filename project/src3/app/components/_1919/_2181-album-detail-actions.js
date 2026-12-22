/*!
 * module 2181
 * deps: [1,2,650,648,2158]
 */
export default function __module_2181__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const endpoints = r(d[2]);
  const apiClient = interopDefault(r(d[3])).default;
  const uiHelper = r(d[4]);

  // 会员 J 罐面板交互：弹窗切换、邀请链接复制、下次季度计算与充能兑换。
  const toggleModal = (ctx, modalIndex) => {
    ctx.setState((state) => ({
      modalVisible: !state.modalVisible,
      currentModal: modalIndex !== undefined ? modalIndex : state.currentModal,
    }));
  };

  const onPressCopy = (ctx) => {
    const Member = ctx.props.Member;
    ReactNative.Clipboard.setString(
      Member.memberInfo == null ? undefined : Member.memberInfo.invitation_url
    );
    ctx.toast.show("已複製到剪貼板", {
      duration: 1000,
      type: "normal",
    });
  };

  const getNextQuarter = () => {
    const month = new Date().getMonth() + 1;
    return (
      ["1月", "4月", "7月", "10月"][(Math.floor((month - 1) / 3) + 1) % 4] +
      "重新計算"
    );
  };

  const coinBuyCharge = (ctx, g) => {
    apiClient.fetchPost(endpoints.API_COIN_BUY_CHARGE, {}, (response) => {
      const message = response.data.msg;
      const toastOptions = uiHelper.createToastOptions(
        response.data.status === "fail" ? "danger" : "success"
      );
      if (response.data.status === "fail") {
        ctx.toast.show(message, toastOptions);
      }
      if (response.data.status === "ok") {
        ctx.toggleModal();
        g.toastTop.show(message, toastOptions);
        setTimeout(() => ctx.props.refreshData(), 1000);
      }
    });
  };

  e.toggleModal = toggleModal;
  e.onPressCopy = onPressCopy;
  e.getNextQuarter = getNextQuarter;
  e.coinBuyCharge = coinBuyCharge;
}
