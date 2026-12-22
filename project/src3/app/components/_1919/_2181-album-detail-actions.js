/*!
 * module 2181
 * deps: [1,650,648,2158]
 */
export default function __module_2181__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const endpoints = r(d[1]);
  const apiClient = interopDefault(r(d[2])).default;
  const uiHelper = r(d[3]);

  // 会员 J 罐面板交互：弹窗切换与充能兑换。
  const toggleModal = (ctx, modalIndex) => {
    ctx.setState((state) => ({
      modalVisible: !state.modalVisible,
      currentModal: modalIndex !== undefined ? modalIndex : state.currentModal,
    }));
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
  e.coinBuyCharge = coinBuyCharge;
}
