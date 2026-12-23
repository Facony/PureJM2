/*!
 * module 2188
 * deps: [650]
 */
export default function __module_2188__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);

  // 收藏列表状态与选择交互：弹窗/编辑状态切换、收藏项多选与分页触底加载。
  const setIsEditState = (ctx, isEdit) => {
    ctx.setState({
      isEdit,
    });
  };

  const setModalState = (ctx, visible) => {
    ctx.setState({
      isModalVisible: visible,
    });
  };

  const setEditModalFileState = (ctx, visible) => {
    ctx.setState({
      isEditModalFileState: visible,
    });
  };

  const setModalFileState = (ctx, visible) => {
    ctx.setState({
      isModalFileVisible: visible,
    });
  };

  const onPressButton = (ctx, isEdit) => {
    if (!isEdit) {
      ctx.setState({
        itemSelectedList: [],
      });
    }
    ctx.setState({
      isEdit: !isEdit,
    });
  };

  const setItemSelectedList = (ctx, action, id) => {
    const list = Array.isArray(ctx.state.itemSelectedList)
      ? ctx.state.itemSelectedList.slice()
      : [];
    if (action === "add") {
      if (!list.includes(id)) list.push(id);
      ctx.setState({
        itemSelectedList: list,
      });
    } else if (action === "del") {
      const index = list.indexOf(id);
      if (index >= 0) list.splice(index, 1);
      ctx.setState({
        itemSelectedList: list,
      });
    }
  };

  const onEndReached = (ctx) => {
    if (ctx.props.Favorite && ctx.props.Favorite.isLoading) return false;
    const props = ctx.props;
    const Favorite = props.Favorite;
    const favorite = props.favorite;
    const total = parseInt(
      Favorite.favoriteList == null ? undefined : Favorite.favoriteList.total
    );
    const listLength =
      Favorite.favoriteList == null
        ? undefined
        : Favorite.favoriteList.list.length;
    if (listLength >= total) {
      ctx.setState({
        isAllLoaded: true,
      });
      return false;
    }
    const params = {
      page: ctx.state.page + 1,
      folder_id: ctx.state.selected,
      o: ctx.props.sort,
    };
    favorite(endpoints.API_FAVORITE_LIST, params, true, true);
    ctx.setState({
      page: ctx.state.page + 1,
    });
  };

  e.setIsEditState = setIsEditState;
  e.setModalState = setModalState;
  e.setEditModalFileState = setEditModalFileState;
  e.setModalFileState = setModalFileState;
  e.onPressButton = onPressButton;
  e.setItemSelectedList = setItemSelectedList;
  e.onEndReached = onEndReached;
}
