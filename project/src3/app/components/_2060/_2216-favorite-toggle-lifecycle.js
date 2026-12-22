/*!
 * module 2216
 * deps: [651,2158]
 */
export default function __module_2216__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const lang = r(d[0]).lang;
  const uiHelper = r(d[1]);

  // 收藏按钮生命周期：收藏/取消收藏结果、移动文件夹结果与弹层关闭后重置选择。
  const didUpdate = (ctx, prevProps, prevState) => {
    const currentModalVisible = ctx.state.isModalFileVisible;
    const props = ctx.props;
    const Favorite = props.Favorite;
    const Member = props.Member;
    if (
      prevProps.Favorite.isAddOrRemoveLoading === true &&
      !Favorite.isAddOrRemoveLoading &&
      ctx.state.loading
    ) {
      ctx.setState(
        {
          loading: false,
        },
        () => {
          const message =
            Favorite.addOrRemoveResult.code === 200
              ? Favorite.addOrRemoveResult.data.msg
              : Favorite.addOrRemoveResult.errorMsg;
          const toastOptions = uiHelper.createToastOptions(
            Favorite.addOrRemoveResult.errorMsg ||
              Favorite.addOrRemoveResult.data.type === "remove"
              ? "danger"
              : "success"
          );
          switch (Favorite.addOrRemoveResult.data.type) {
            case "add":
              ctx.setState({
                isFavorite: true,
              });
              break;
            case "remove":
              ctx.setState({
                isFavorite: false,
              });
              break;
            case "auth_fail":
              ctx.toggleModal();
          }
          g.toastTop.show(message, toastOptions);
        }
      );
    }
    if (prevProps.Member.isMoveFolderLoading && !Member.isMoveFolderLoading) {
      const message =
        Member.moveFolderInfo.code === 200
          ? Member.moveFolderInfo.data.msg
          : Member.moveFolderInfo.errorMsg;
      const type = Member.moveFolderInfo.code !== 200 ? "danger" : "success";
      const toastOptions = uiHelper.createToastOptions(type);
      if (type === "success") {
        ctx.setModalFileState(false);
      }
      g.toastTop.show(message, toastOptions);
    }
    if (
      prevState.isModalFileVisible === true &&
      currentModalVisible === false
    ) {
      ctx.setState({
        selected: lang("選擇資料夾"),
        selectedTags: [],
      });
    }
  };

  e.didUpdate = didUpdate;
}
