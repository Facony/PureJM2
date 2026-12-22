/*!
 * module 2198
 * deps: [650,2158]
 */
export default function __module_2198__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const uiHelper = r(d[1]);

  // 漫画列表条目生命周期：收藏/历史删除结果刷新与编辑态勾选重置。
  const didUpdate = (ctx, prevProps) => {
    const Favorite = ctx.props.Favorite;
    const History = ctx.props.History;
    if (
      prevProps.Favorite.isAddOrRemoveLoading === true &&
      Favorite.isAddOrRemoveLoading === false &&
      ctx.state.actionId === ctx.props.item.id
    ) {
      const result = Favorite.addOrRemoveResult;
      const message = result.code === 200 ? result.data.msg : result.errorMsg;
      const toastOptions = uiHelper.createToastOptions(
        result.errorMsg ? "danger" : "success"
      );
      ctx.props.favorite(
        endpoints.API_FAVORITE_LIST,
        {
          page: 1,
        },
        true,
        false
      );
      g.toastTop.show(message, toastOptions);
    }
    if (
      prevProps.History.isRemoveHistoryLoading === true &&
      History.isRemoveHistoryLoading === false &&
      ctx.state.actionId === ctx.props.item.id
    ) {
      const removeResult = History.removeHistoryResult;
      const removeMessage =
        removeResult.code === 200
          ? removeResult.data.msg
          : removeResult.errorMsg;
      const removeToastOptions = uiHelper.createToastOptions(
        removeResult.errorMsg ? "danger" : "success"
      );
      ctx.props.history(
        endpoints.API_HISTORY_LIST,
        {
          page: 1,
        },
        true,
        false
      );
      g.toastTop.show(removeMessage, removeToastOptions);
    }
    if (!prevProps.isEdit && ctx.props.isEdit) {
      ctx.setState({
        checked: false,
      });
    }
  };

  const didMount = (ctx) => {
    if (ctx.props.is_favorite) {
      ctx.getLastViewData();
    }
  };

  e.didUpdate = didUpdate;
  e.didMount = didMount;
}
