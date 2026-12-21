/*!
 * module 2020
 * deps: [1,648,662]
 */
export default function __module_2020__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadAchievementList = function (isLoading) {
      return {
        type: actionTypes.LOAD_ACHIEVEMENT_LIST,
        isLoading: isLoading,
      };
    },
    getAchievementList = function (achievementList) {
      return {
        type: actionTypes.GET_ACHIEVEMENT_LIST,
        achievementList: achievementList,
      };
    },
    loadSetTitle = function (isLoading) {
      return {
        type: actionTypes.LOAD_SET_TITLE,
        isSetTitleLoading: isLoading,
      };
    },
    getSetTitle = function (setTitleInfo) {
      return {
        type: actionTypes.GET_SET_TITLE,
        setTitleInfo: setTitleInfo,
      };
    },
    loadBuyTitle = function (isLoading) {
      return {
        type: actionTypes.LOAD_BUY_TITLE,
        isBuyTitleLoading: isLoading,
      };
    },
    getBuyTitle = function (buyTitleInfo) {
      return {
        type: actionTypes.GET_BUY_TITLE,
        buyTitleInfo: buyTitleInfo,
      };
    };

  // 获取成就列表。
  e.achievement = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadAchievementList(isLoading));
      return apiClient.default.fetchGet(
        url,
        params,
        function (response) {
          return dispatch(getAchievementList(response.data));
        },
        function () {
          return dispatch(getAchievementList([]));
        }
      );
    };
  };

  // 设置称号：成功传入完整响应，失败传入空数组。
  e.setTitle = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadSetTitle(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(getSetTitle(response));
        },
        function () {
          return dispatch(getSetTitle([]));
        }
      );
    };
  };

  // 购买称号：成功传入完整响应，失败传入空数组。
  e.buyTitle = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadBuyTitle(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(getBuyTitle(response));
        },
        function () {
          return dispatch(getBuyTitle([]));
        }
      );
    };
  };
}