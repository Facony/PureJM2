/*!
 * module 2178
 * deps: [650,651,2158]
 */
export default function __module_2178__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const lang = r(d[1]).lang;
  const uiHelper = r(d[2]);

  // 收藏文件夹操作：新增、重命名、删除、移动收藏与移出文件夹。
  const sendAddFolder = (ctx) => {
    const addFolder = ctx.props.addFolder;
    if (ctx.state.folderName !== "") {
      addFolder(
        endpoints.API_FAVORITE_FOLDER,
        {
          type: "add",
          folder_name: ctx.state.folderName,
        },
        true
      );
    } else {
      uiHelper.showOkAlert(lang("提示"), lang("資料夾名稱不得為空"));
    }
  };

  const sendEditFolder = (ctx) => {
    const editFolder = ctx.props.editFolder;
    if (ctx.state.folderName !== "") {
      editFolder(
        endpoints.API_FAVORITE_FOLDER,
        {
          type: "edit",
          folder_id: ctx.state.selected,
          folder_name: ctx.state.folderName,
        },
        true
      );
    } else {
      uiHelper.showOkAlert(lang("提示"), lang("資料夾名稱不得為空"));
    }
  };

  const sendDeleteFolder = (ctx) => {
    const deleteFolder = ctx.props.deleteFolder;
    if (ctx.state.selected !== "") {
      uiHelper.showConfirmAlert(
        lang("提示"),
        lang("確定要刪除嗎?"),
        // 保留原回调的普通函数绑定方式。
        function () {
          return deleteFolder(
            endpoints.API_FAVORITE_FOLDER,
            {
              type: "del",
              folder_id: this.state.selected,
            },
            true
          );
        }
      );
    } else {
      uiHelper.showOkAlert(lang("提示"), lang("資料夾不存在"));
    }
  };

  const sendMoveFolder = (ctx) => {
    const moveFolder = ctx.props.moveFolder;
    if (ctx.state.itemSelectedList.join(",") !== "") {
      moveFolder(
        endpoints.API_FAVORITE_FOLDER,
        {
          type: "move",
          folder_id: ctx.state.selectedMove,
          aid: ctx.state.itemSelectedList.join(","),
        },
        true
      );
    } else {
      uiHelper.showOkAlert(lang("提示"), lang("未選取項目"));
    }
  };

  const sendMoveOutFolder = (ctx) => {
    const moveFolder = ctx.props.moveFolder;
    if (ctx.state.itemSelectedList.join(",") !== "") {
      moveFolder(
        endpoints.API_FAVORITE_FOLDER,
        {
          type: "move",
          folder_id: 0,
          aid: ctx.state.itemSelectedList.join(","),
        },
        true
      );
    } else {
      uiHelper.showOkAlert(lang("提示"), lang("未選取項目"));
    }
  };

  e.sendAddFolder = sendAddFolder;
  e.sendEditFolder = sendEditFolder;
  e.sendDeleteFolder = sendDeleteFolder;
  e.sendMoveFolder = sendMoveFolder;
  e.sendMoveOutFolder = sendMoveOutFolder;
}
