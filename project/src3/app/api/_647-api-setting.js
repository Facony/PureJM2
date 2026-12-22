/*!
 * module 647
 * deps: [1,648,662]
 */
export default function __module_647__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  // 设置加载状态 / 设置内容。
  const loadSettingInfo = (isLoading) => ({
    type: actionTypes.LOAD_SETTING_INFO,
    isLoading,
  });
  const getSettingInfo = (info) => ({
    type: actionTypes.GET_SETTING_INFO,
    info,
  });

  // 拉取远程配置：先切加载态，再按 GET 结果更新；失败时把错误对象当作 info 传入（保持上游行为）。
  e.setting = (url, params, isLoading) => (dispatch) => {
    dispatch(loadSettingInfo(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getSettingInfo(response.data)),
      (error) => dispatch(getSettingInfo(error))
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
