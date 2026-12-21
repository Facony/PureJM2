/*!
 * module 647
 * deps: [1,648,662]
 */
export default function __module_647__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  // 设置加载状态 / 设置内容。
  var loadSettingInfo = function (isLoading) {
      return {
        type: actionTypes.LOAD_SETTING_INFO,
        isLoading: isLoading,
      };
    },
    getSettingInfo = function (info) {
      return {
        type: actionTypes.GET_SETTING_INFO,
        info: info,
      };
    };

  // 拉取远程配置：先切加载态，再按 GET 结果更新；失败时把错误对象当作 info 传入（保持上游行为）。
  e.setting = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadSettingInfo(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getSettingInfo(response.data));
        },
        function (error) {
          return dispatch(getSettingInfo(error));
        }
      );
    };
  };

  // 切换语言：POST 请求无论成功失败都派发 SET_SETTING_LANG。
  e.setLang = function (url, params, lang) {
    return function (dispatch) {
      return apiClient.default.fetchPost(
        url,
        params,
        function () {
          return dispatch(function () {
            return {
              type: actionTypes.SET_SETTING_LANG,
              lang: lang,
            };
          });
        },
        function () {
          return dispatch(function () {
            return {
              type: actionTypes.SET_SETTING_LANG,
              lang: lang,
            };
          });
        }
      );
    };
  };

  // 切换深色模式：POST 请求无论成功失败都派发 SET_SETTING_DARK。
  e.setDark = function (url, params, darkMode) {
    return function (dispatch) {
      return apiClient.default.fetchPost(
        url,
        params,
        function () {
          return dispatch(function () {
            return {
              type: actionTypes.SET_SETTING_DARK,
              darkMode: darkMode,
            };
          });
        },
        function () {
          return dispatch(function () {
            return {
              type: actionTypes.SET_SETTING_DARK,
              darkMode: darkMode,
            };
          });
        }
      );
    };
  };
}