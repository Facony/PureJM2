/*!
 * module 2173
 * deps: [2158]
 */
export default function __module_2173__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const uiHelper = r(d[0]);

  // 收藏列表更新处理：文件夹新增/重命名/删除/移动完成后的弹窗、状态同步与 Toast。
  const updateFavoriteList = (ctx, g, prevProps, prevState) => {
    const Member = ctx.props.Member;
    if (prevProps.Member.isAddFolderLoading && !Member.isAddFolderLoading) {
      const addMessage =
        Member.addFolderInfo.code === 200
          ? Member.addFolderInfo.data.msg
          : Member.addFolderInfo.errorMsg;
      const addType = Member.addFolderInfo.code !== 200 ? "danger" : "success";
      const addToastOptions = uiHelper.createToastOptions(addType);
      if (addType === "success") {
        ctx.setModalState(false);
        ctx.setIsEditState(false);
        ctx.setState(
          {
            folderName: "",
            selected: 0,
          },
          () => {
            ctx.props.setFolderId(0, () => {
              ctx.props.refreshData();
            });
          }
        );
      }
      g.toastTop.show(addMessage, addToastOptions);
    }
    if (prevProps.Member.isEditFolderLoading && !Member.isEditFolderLoading) {
      const editMessage =
        Member.editFolderInfo.code === 200
          ? Member.editFolderInfo.data.msg
          : Member.editFolderInfo.errorMsg;
      const editType =
        Member.editFolderInfo.code !== 200 ? "danger" : "success";
      const editToastOptions = uiHelper.createToastOptions(editType);
      if (editType === "success") {
        ctx.setEditModalFileState(false);
        ctx.setIsEditState(false);
        ctx.setState(
          {
            folderName: "",
          },
          () => {
            ctx.props.setFolderId(ctx.state.selected, () => {
              ctx.props.refreshData();
            });
          }
        );
      }
      g.toastTop.show(editMessage, editToastOptions);
    }
    if (
      prevProps.Member.isDeleteFolderLoading &&
      !Member.isDeleteFolderLoading
    ) {
      const deleteMessage =
        Member.deleteFolderInfo.code === 200
          ? Member.deleteFolderInfo.data.msg
          : Member.deleteFolderInfo.errorMsg;
      const deleteType =
        Member.deleteFolderInfo.code !== 200 ? "danger" : "success";
      const deleteToastOptions = uiHelper.createToastOptions(deleteType);
      if (deleteType === "success") {
        ctx.setModalFileState(false);
        ctx.setIsEditState(false);
        ctx.setState(
          {
            folderName: "",
            selected: 0,
          },
          () => {
            ctx.props.setFolderId(0, () => {
              ctx.props.refreshData();
            });
          }
        );
      }
      g.toastTop.show(deleteMessage, deleteToastOptions);
    }
    if (prevProps.Member.isMoveFolderLoading && !Member.isMoveFolderLoading) {
      const moveMessage =
        Member.moveFolderInfo.code === 200
          ? Member.moveFolderInfo.data.msg
          : Member.moveFolderInfo.errorMsg;
      const moveType =
        Member.moveFolderInfo.code !== 200 ? "danger" : "success";
      const moveToastOptions = uiHelper.createToastOptions(moveType);
      if (moveType === "success") {
        ctx.setModalFileState(false);
        ctx.setIsEditState(false);
        ctx.setState(
          {
            selected: ctx.state.selectedMove,
          },
          () => {
            ctx.props.setFolderId(ctx.state.selectedMove, () => {
              ctx.props.refreshData();
            });
          }
        );
      }
      g.toastTop.show(moveMessage, moveToastOptions);
    }
    const favOnEnd = ctx.state.favOnEnd;
    if (!prevState.favOnEnd === favOnEnd) {
      ctx.onEndReached();
    }
  };

  e.updateFavoriteList = updateFavoriteList;
}
