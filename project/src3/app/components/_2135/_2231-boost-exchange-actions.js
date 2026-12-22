/*!
 * module 2231
 * deps: [2,650,648]
 */
export default function __module_2231__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);
  const apiClient = r(d[2]).default || r(d[2]);

  // 免广告权益兑换页交互：重新读取登录信息，以及按所选套餐提交兑换并提示结果。
  const refreshLogin = (loginFn) => {
    ReactNative.AsyncStorage.getItem("loginInfo").then((stored) => {
      if (stored) {
        const loginInfo = JSON.parse(stored);
        loginFn(endpoints.API_MEMBER_LOGIN, loginInfo, true);
      }
    });
  };

  const confirmExchange = (params) => {
    const requestBody =
      params.selectedIndex === 0
        ? {
            type: "month",
          }
        : {
            type: "day",
          };
    apiClient.fetchPost(endpoints.API_AD_FREE, requestBody, (response) => {
      const message = response.data.msg;
      const toastOptions = {
        duration: 3000,
        style: {
          top: 0,
          zIndex: 9999,
        },
        textStyle: {
          fontSize: 16,
        },
        type: response.data.status === "ok" ? "success" : "danger",
      };
      if (response.data.status === "fail") {
        params.toastRef.current.show(message, toastOptions);
      }
      if (response.data.status === "ok") {
        g.toastTop.show(message, toastOptions);
        setTimeout(() => params.toggleModal(), 500);
        params.refreshLogin();
      }
    });
  };

  e.refreshLogin = refreshLogin;
  e.confirmExchange = confirmExchange;
}
