/*!
 * module 2202
 * deps: [1,2,650,648,2158]
 */
export default function __module_2202__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const endpoints = r(d[2]);
  const apiClient = interopDefault(r(d[3])).default;
  const uiHelper = r(d[4]);

  // 每日签到交互：签到列表加载、签到提交、补签链接、日历尺寸记录与弹窗切换。
  const getSignList = (ctx) => {
    const Member = ctx.props.Member;
    apiClient.fetchGet(
      endpoints.API_DAILY,
      {
        user_id: Member.memberInfo.uid,
      },
      (response) => {
        const data = response.data;
        ctx.setState({
          signList: data,
        });
      }
    );
  };

  const sign = (ctx) => {
    const Member = ctx.props.Member;
    const dailyId = ctx.state.signList.daily_id;
    if (Member.isLogin) {
      apiClient.fetchPost(
        endpoints.API_DAILY_CHECK,
        {
          user_id: Member.memberInfo.uid,
          daily_id: dailyId,
        },
        (response) => {
          if (response.code === 200) {
            const message = response.data.msg;
            g.toastTop.show(message, uiHelper.createToastOptions("success"));
            ctx.getSignList();
          }
        }
      );
    } else {
      ctx.toggleModal();
    }
  };

  const openLink = (ctx) => {
    const Setting = ctx.props.Setting;
    const signList = ctx.state.signList;
    const url = "https://" + Setting.info.main_web_host + signList.bonus;
    ReactNative.Linking.openURL(url);
  };

  const onLayout = (ctx, event) => {
    const layout = event.nativeEvent.layout;
    ctx.setState({
      width: layout.width,
      calendarHeight: layout.height,
    });
  };

  const toggleModal = (ctx) => {
    ctx.setState({
      isModalVisible: !ctx.state.isModalVisible,
    });
  };

  e.getSignList = getSignList;
  e.sign = sign;
  e.openLink = openLink;
  e.onLayout = onLayout;
  e.toggleModal = toggleModal;
}
