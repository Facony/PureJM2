/*!
 * module 2184
 * deps: [2,650,648]
 */
export default function __module_2184__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const apiConfig = r(d[1]);
  const apiClientModule = r(d[2]);
  const apiClient =
    apiClientModule && apiClientModule.default
      ? apiClientModule
      : { default: apiClientModule };

  // 视频详情页交互：隐藏底部广告位、高清播放入口打开与访问检查上报。
  const handleBackButtonClick = (ctx) => {
    ctx.setState({
      showAd: false,
    });
  };

  const onPressHDBtn = (ctx, g, url) => {
    ReactNative.Linking.openURL(url);
    ReactNative.AsyncStorage.getItem("movie_url_check")
      .then(async (cachedTimestamp) => {
        const now = Date.now();
        if (
          cachedTimestamp &&
          !(now - parseInt(cachedTimestamp, 10) >= 3600000)
        ) {
          return;
        }
        const newTimestamp = Date.now().toString();
        try {
          await ReactNative.AsyncStorage.setItem(
            "movie_url_check",
            newTimestamp
          );
        } catch (error) {
          console.error("無法記錄時間戳：", error);
        }
        const response = await fetch(url);
        const responseText = JSON.stringify(response);
        if (response.status !== 200) {
          apiClient.default.fetchPost(apiConfig.API_ERROR_LOG, {
            message: responseText + ", " + encodeURIComponent(url),
            user_agent: g.ua,
          });
        }
      })
      .catch((error) => {
        console.error("發生錯誤：", error);
      });
  };

  e.handleBackButtonClick = handleBackButtonClick;
  e.onPressHDBtn = onPressHDBtn;
}
