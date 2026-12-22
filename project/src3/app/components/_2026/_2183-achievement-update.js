/*!
 * module 2183
 * deps: [2158]
 */
export default function __module_2183__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const uiHelper = r(d[0]);

  // 成就称号/勋章更新处理：加载完成后标记到底，设置/购买结果 Toast 与刷新。
  const updateAchievement = (ctx, g, prevProps) => {
    const Achievement = ctx.props.Achievement;
    if (
      prevProps.Achievement.isLoading === true &&
      Achievement.isLoading === false &&
      parseInt(Achievement.achievementList.total, 10) ===
        (Achievement.achievementList.list == null
          ? undefined
          : Achievement.achievementList.list.length)
    ) {
      ctx.setState({
        isAllLoaded: true,
      });
    }
    if (
      prevProps.Achievement.isSetTitleLoading &&
      !Achievement.isSetTitleLoading
    ) {
      const titleMessage =
        Achievement.setTitleInfo.code === 200
          ? Achievement.setTitleInfo.data.msg
          : Achievement.setTitleInfo.errorMsg;
      const titleType =
        Achievement.setTitleInfo.code !== 200 ? "danger" : "success";
      const titleToastOptions = uiHelper.createToastOptions(titleType);
      if (titleType === "success") {
        setTimeout(() => ctx.refresh(), 500);
      }
      g.toastTop.show(titleMessage, titleToastOptions);
    }
    if (
      prevProps.Achievement.isBuyTitleLoading &&
      !Achievement.isBuyTitleLoading
    ) {
      const buyMessage =
        Achievement.buyTitleInfo.code === 200
          ? Achievement.buyTitleInfo.data.msg
          : Achievement.buyTitleInfo.errorMsg;
      const buyType =
        Achievement.buyTitleInfo.code !== 200 ? "danger" : "success";
      const buyToastOptions = uiHelper.createToastOptions(buyType);
      if (buyType === "success") {
        setTimeout(() => ctx.refresh(), 500);
      }
      g.toastTop.show(buyMessage, buyToastOptions);
    }
  };

  e.updateAchievement = updateAchievement;
}
