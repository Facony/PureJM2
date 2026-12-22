/*!
 * module 2224
 * deps: [2,650]
 */
export default function __module_2224__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);

  // 会员中心页交互：状态栏切换、拖拽状态、签到列表弹层、自动登录、下拉刷新与退出刷新状态。
  const toggleStatusBar = (ctx) => {
    ctx.setState(
      {
        showStatusBar: !ctx.state.showStatusBar,
      },
      () => {
        setTimeout(() => {
          ctx.setState({
            showStatusBar: !ctx.state.showStatusBar,
          });
        }, 50);
      }
    );
  };

  const setIsDragging = (ctx, isDragging) => {
    ctx.setState({
      isDragging,
    });
  };

  const openSignList = (ctx) => {
    ctx.setState({
      signListVisible: true,
    });
  };

  const toggleModal = (ctx) => {
    ctx.setState({
      signListVisible: !ctx.state.signListVisible,
    });
  };

  const initData = (ctx) => {
    const login = ctx.props.login;
    ReactNative.AsyncStorage.getItem("loginInfo").then((stored) => {
      if (stored) {
        const loginInfo = JSON.parse(stored);
        login(endpoints.API_MEMBER_LOGIN, loginInfo, true);
      }
    });
  };

  const onRefresh = (ctx) => {
    ctx.setState(
      {
        isRefreshing: true,
      },
      () => {
        ctx.initData();
        setTimeout(() => {
          ctx.setState({
            isRefreshing: false,
          });
        }, 500);
      }
    );
  };

  const logoutRefresh = (ctx) => {
    ctx.setState(
      {
        logoutRefreshing: true,
      },
      () => {
        setTimeout(() => {
          ctx.setState({
            logoutRefreshing: false,
          });
        }, 500);
      }
    );
  };

  e.toggleStatusBar = toggleStatusBar;
  e.setIsDragging = setIsDragging;
  e.openSignList = openSignList;
  e.toggleModal = toggleModal;
  e.initData = initData;
  e.onRefresh = onRefresh;
  e.logoutRefresh = logoutRefresh;
}
