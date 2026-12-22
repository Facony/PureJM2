/*!
 * module 2249
 * deps: [1,55,2,729,651,730,1636,1638,1639,2201,1646,1647,1648,1649,1650,2262]
 */
export default function __module_2249__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const FastImage = interopDefault(r(d[5])).default;
  const LoginModal = interopDefault(r(d[8])).default;
  const { styles } = r(d[9]);
  const signTopImage = r(d[10]);
  const signBannerImage = r(d[11]);
  const { renderSignInCalendar } = r(d[15]);

  // 每日签到日历渲染：月度签到格状态、连续签到进度、奖励展示、立即签到/登录与补签链接。
  const renderSignInModal = (ctx) => {
    const props = ctx.props;
    const isVisible = props.isVisible;
    const Member = props.Member;
    const Setting = props.Setting;
    const state = ctx.state;
    const signList = state.signList;
    const isModalVisible = state.isModalVisible;
    const now = new Date();
    const records = signList.record || [];
    const backgroundSource = {
      uri: Setting.info.img_host + signList.background_phone,
    };
    if (!isVisible) {
      return null;
    }
    const calendarWidth = ((ctx.state.calendarHeight + 10) / 375) * 294;
    return React.createElement(
      ReactNative.ImageBackground,
      {
        source: backgroundSource,
        style: [styles.mainContainer],
      },
      React.createElement(LoginModal, {
        isModalVisible,
        toggleModal: ctx.toggleModal,
      }),
      React.createElement(
        ReactNative.View,
        {
          style: styles.mainContent,
        },
        React.createElement(
          ReactNative.View,
          {
            onLayout: ctx.onLayout,
            style: {
              backgroundColor: colors.secondary,
              borderColor: "black",
              borderWidth: 3,
              paddingVertical: 10,
              borderTopLeftRadius: 5,
              borderTopRightRadius: 5,
              alignItems: "center",
              zIndex: 15,
            },
          },
          React.createElement(FastImage, {
            source: signTopImage,
            style: {
              width: 17.25,
              height: 39.5,
              position: "absolute",
              top: -20,
              left: 30,
            },
          }),
          React.createElement(FastImage, {
            source: signTopImage,
            style: {
              width: 17.25,
              height: 39.5,
              position: "absolute",
              top: -20,
              right: 30,
            },
          }),
          ReactNative.Platform.OS === "ios" &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: calendarWidth,
                  height: ctx.state.calendarHeight + 10,
                  position: "absolute",
                  left: 50,
                  top: -5,
                  justifyContent: "center",
                  alignItems: "center",
                  zIndex: 5,
                },
              },
              React.createElement(FastImage, {
                source: signBannerImage,
                style: {
                  width: "100%",
                  height: "100%",
                  position: "absolute",
                },
              }),
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                    fontWeight: "bold",
                    fontSize: 14,
                  },
                },
                now.getMonth() + 1 + lang("月")
              )
            ),
          ReactNative.Platform.OS === "android" &&
            React.createElement(
              ReactNative.ImageBackground,
              {
                source: signBannerImage,
                style: {
                  width: calendarWidth,
                  height: ctx.state.calendarHeight + 10,
                  position: "absolute",
                  left: 50,
                  top: -5,
                  justifyContent: "center",
                  alignItems: "center",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                    fontWeight: "bold",
                    fontSize: 14,
                  },
                },
                now.getMonth() + 1 + lang("月")
              )
            ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                width: "50%",
                marginLeft: calendarWidth,
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  fontSize: 20,
                  color: "white",
                  fontWeight: "bold",
                  textAlign: "center",
                },
              },
              signList.event_name ? signList.event_name : lang("每日簽到")
            )
          )
        ),
        renderSignInCalendar({ ctx, records, signList, Member })
      )
    );
  };

  e.renderSignInModal = renderSignInModal;
}
