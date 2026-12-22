/*!
 * module 647
 * deps: [1,648,662,2]
 */
export default function __module_647__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);
  const ReactNative = r(d[3]);

  // 设置加载状态 / 设置内容。
  const loadSettingInfo = (isLoading) => ({
    type: actionTypes.LOAD_SETTING_INFO,
    isLoading,
  });
  const getSettingInfo = (info) => ({
    type: actionTypes.GET_SETTING_INFO,
    info,
  });

  // 拉取远程配置：成功结果缓存到本地；失败时回退到上次有效配置，避免 img_host 丢失导致封面空白。
  e.setting = (url, params, isLoading) => (dispatch) => {
    dispatch(loadSettingInfo(isLoading));
    ReactNative.AsyncStorage.getItem("cached_setting_info").then((cached) => {
      if (!cached) return;
      try {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.img_host) dispatch(getSettingInfo(parsed));
      } catch (e) {}
    });
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => {
        const data = response && response.data;
        dispatch(getSettingInfo(data));
        if (data && typeof data === "object" && data.img_host) {
          ReactNative.AsyncStorage.setItem(
            "cached_setting_info",
            JSON.stringify(data)
          );
        }
      },
      (error) => {
        ReactNative.AsyncStorage.getItem("cached_setting_info").then(
          (cached) => {
            let fallback = error;
            if (cached) {
              try {
                const parsed = JSON.parse(cached);
                if (parsed && parsed.img_host) fallback = parsed;
              } catch (e) {}
            }
            dispatch(getSettingInfo(fallback));
          }
        );
      }
    );
  };

  // 切换语言：POST 请求无论成功失败都派发 SET_SETTING_LANG。
  e.setLang = (url, params, lang) => (dispatch) => {
    return apiClient.default.fetchPost(
      url,
      params,
      () =>
        dispatch(() => ({
          type: actionTypes.SET_SETTING_LANG,
          lang,
        })),
      () =>
        dispatch(() => ({
          type: actionTypes.SET_SETTING_LANG,
          lang,
        }))
    );
  };

  // 切换深色模式：POST 请求无论成功失败都派发 SET_SETTING_DARK。
  e.setDark = (url, params, darkMode) => (dispatch) => {
    return apiClient.default.fetchPost(
      url,
      params,
      () =>
        dispatch(() => ({
          type: actionTypes.SET_SETTING_DARK,
          darkMode,
        })),
      () =>
        dispatch(() => ({
          type: actionTypes.SET_SETTING_DARK,
          darkMode,
        }))
    );
  };
}
