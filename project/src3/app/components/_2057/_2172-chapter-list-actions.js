/*!
 * module 2172
 * deps: [1,2,650,536]
 */
export default function __module_2172__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const endpoints = r(d[2]);
  const Analytics = interopDefault(r(d[3])).default;

  // 阅读器底部控制层交互逻辑：图源读取/切换、极速模式、埋点与返回键处理。
  const getShunt = (ctx) => {
    ReactNative.AsyncStorage.getItem("shunt").then((value) => {
      if (ctx._isMounted) {
        ctx.setState({
          currentShunt: parseInt(value != null ? value : 1, 10),
        });
      }
    });
  };

  const confirmShunt = (ctx, shunt) => {
    ctx.setState({
      isVisible: false,
    });
    ReactNative.AsyncStorage.setItem("shunt", String(shunt)).then(() => {
      const setting = ctx.props.setting;
      if (ctx._isMounted) {
        ctx.setState({
          currentShunt: parseInt(shunt, 10),
        });
      }
      setting(
        endpoints.API_APP_SETTING,
        {
          app_img_shunt: shunt,
        },
        true
      );
    });
    ctx.props.refresh(shunt);
  };

  const expressWay = (ctx) => {
    if (ctx.state.express === "off") {
      ctx.props.expressWayOn("on");
    }
    ctx.setState({
      express: "on",
      isVisible: false,
    });
    ctx.addEvent("express");
  };

  const onChangeValue = (ctx, shunt) => {
    ctx.setState(
      {
        currentShunt: shunt,
      },
      () => ctx.addEvent(shunt)
    );
    ctx.props.expressWayOn("off");
    ctx.setState({
      express: "off",
    });
    ctx.confirmShunt(shunt);
  };

  const addEvent = (ctx, value) =>
    Promise.resolve().then(() => {
      const os = ReactNative.Platform.OS;
      return Analytics().logEvent("shunt_" + value + "_" + os);
    });

  const handleBackButton = (ctx) =>
    (ctx.state.showChapterList === true ||
      ctx.state.showCommentList === true) &&
    (ctx.state.showChapterList &&
      ctx.setState(
        {
          showChapterList: false,
        },
        () => ctx.handleChapterListRef.animate("slideOutBottomTab")
      ),
    ctx.state.showCommentList &&
      ctx.setState(
        {
          showCommentList: false,
        },
        () => ctx.handleCommentListRef.animate("slideOutBottomTab")
      ),
    true);

  const setShowCurrentPageTimeOut = (ctx) =>
    setTimeout(() => {
      if (ctx._isMounted) {
        ctx.setState({
          showCurrentPage: false,
        });
      }
    }, 1000);

  e.getShunt = getShunt;
  e.confirmShunt = confirmShunt;
  e.expressWay = expressWay;
  e.onChangeValue = onChangeValue;
  e.addEvent = addEvent;
  e.handleBackButton = handleBackButton;
  e.setShowCurrentPageTimeOut = setShowCurrentPageTimeOut;
}
