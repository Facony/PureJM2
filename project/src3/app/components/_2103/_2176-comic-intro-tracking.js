/*!
 * module 2176
 * deps: [650,648,2158]
 */
export default function __module_2176__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const apiClient = r(d[1]).default;
  const uiHelper = r(d[2]);

  // 漫画追更状态：读取、登录校验切换及登录弹窗控制。
  const getTrackingState = (ctx) => {
    const data = ctx.props.data;
    apiClient.fetchGet(
      endpoints.API_ALBUM_SET_TRACKING,
      { id: data.id },
      (response) => {
        if ((response == null ? undefined : response.data) !== undefined) {
          ctx.setState({ tracking_state: response.data });
        }
      }
    );
  };

  const handleTracking = (ctx, g) => {
    if (ctx.props.Member.isLogin) {
      ctx.setState({ isTrackLoading: true });
      const data = ctx.props.data;
      const nextTrackingState = !ctx.state.tracking_state;
      apiClient.fetchPost(
        endpoints.API_ALBUM_SET_TRACKING,
        { id: data.id },
        (response) => {
          if ((response == null ? undefined : response.data) !== undefined) {
            ctx.setState({
              tracking_state: nextTrackingState,
              isTrackLoading: false,
            });
            const message = response == null ? undefined : response.data;
            g.toastTop.show(
              message,
              uiHelper.createToastOptions(
                nextTrackingState ? "success" : "danger"
              )
            );
          }
        }
      );
    } else {
      ctx.toggleModal();
    }
  };

  const toggleModal = (ctx) => {
    ctx.setState({ loginModalVisible: !ctx.state.loginModalVisible });
  };

  e.getTrackingState = getTrackingState;
  e.handleTracking = handleTracking;
  e.toggleModal = toggleModal;
}
