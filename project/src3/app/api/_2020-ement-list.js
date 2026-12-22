/*!
 * module 2020
 * deps: [1,648,662]
 */
export default function __module_2020__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadAchievementList = (isLoading) => ({
    type: actionTypes.LOAD_ACHIEVEMENT_LIST,
    isLoading,
  });
  const getAchievementList = (achievementList) => ({
    type: actionTypes.GET_ACHIEVEMENT_LIST,
    achievementList,
  });
  const loadSetTitle = (isLoading) => ({
    type: actionTypes.LOAD_SET_TITLE,
    isSetTitleLoading: isLoading,
  });
  const getSetTitle = (setTitleInfo) => ({
    type: actionTypes.GET_SET_TITLE,
    setTitleInfo,
  });
  const loadBuyTitle = (isLoading) => ({
    type: actionTypes.LOAD_BUY_TITLE,
    isBuyTitleLoading: isLoading,
  });
  const getBuyTitle = (buyTitleInfo) => ({
    type: actionTypes.GET_BUY_TITLE,
    buyTitleInfo,
  });

  // 获取成就列表。
  e.achievement = (url, params, isLoading) => (dispatch) => {
    dispatch(loadAchievementList(isLoading));
    return apiClient.default.fetchGet(
      url,
      params,
      (response) => dispatch(getAchievementList(response.data)),
      () => dispatch(getAchievementList([]))
    );
  };

  // 设置称号：成功传入完整响应，失败传入空数组。
  e.setTitle = (url, params, isLoading) => (dispatch) => {
    dispatch(loadSetTitle(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(getSetTitle(response)),
      () => dispatch(getSetTitle([]))
    );
  };

  // 购买称号：成功传入完整响应，失败传入空数组。
  e.buyTitle = (url, params, isLoading) => (dispatch) => {
    dispatch(loadBuyTitle(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(getBuyTitle(response)),
      () => dispatch(getBuyTitle([]))
    );
  };
}
