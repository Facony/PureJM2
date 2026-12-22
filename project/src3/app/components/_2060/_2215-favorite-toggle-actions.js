/*!
 * module 2215
 * deps: [650,648,651,2158]
 */
export default function __module_2215__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const endpoints = r(d[0]);
  const apiClient = r(d[1]).default || r(d[1]);
  const lang = r(d[2]).lang;
  const uiHelper = r(d[3]);

  // 收藏按钮交互：切换收藏弹层、移动文件夹、批量选择标签、热标签勾选与文件夹选择。
  const toggleModal = (ctx) => {
    ctx.setState({
      isModalVisible: !ctx.state.isModalVisible,
    });
  };

  const setModalFileState = (ctx, visible) => {
    ctx.setState({
      isModalFileVisible: visible,
    });
  };

  const sendMoveFolder = (ctx) => {
    const selected = ctx.state.selected;
    const selectedTags = ctx.state.selectedTags;
    const joinedTags = selectedTags.join(",");
    if (selected !== lang("選擇資料夾")) {
      apiClient.fetchPost(
        endpoints.API_FAVORITE_FOLDER,
        {
          type: "move",
          folder_id: ctx.state.selected,
          aid: ctx.props.data.id,
        },
        (response) => {
          const message = response.data.msg;
          const type = response.data.status === "fail" ? "danger" : "success";
          const toastOptions = uiHelper.createToastOptions(type);
          if (type === "success") {
            ctx.setModalFileState(false);
            g.toastTop.show(message, toastOptions);
          }
          if (type === "danger") {
            ctx.toast.show(message, toastOptions);
          }
        }
      );
    }
    if (selectedTags.length > 0) {
      apiClient.fetchPost(
        endpoints.API_TAGS_FAVORITE_UPDATE,
        {
          type: "add",
          tags: joinedTags,
        },
        (response) => {
          const message = response.data.msg;
          const type = response.data.status === "fail" ? "danger" : "success";
          const toastOptions = uiHelper.createToastOptions(type);
          if (type === "success") {
            ctx.setModalFileState(false);
            g.toastTop.show(message, toastOptions);
          }
          if (type === "danger") {
            ctx.toast.show(message, toastOptions);
          }
        }
      );
    }
  };

  const selectAll = (ctx) => {
    const selectAll = ctx.state.select_all;
    const data = ctx.props.data;
    const tags = selectAll ? [] : [].concat(data.tags || [], data.author || []);
    ctx.setState({
      select_all: !selectAll,
      selectedTags: tags,
    });
  };

  const selectTags = (ctx, tag) => {
    const selectedTags = ctx.state.selectedTags;
    const hotTags = ctx.state.hot_tags;
    const nextTags = [].concat(selectedTags);
    const index = nextTags.indexOf(tag);
    if (index === -1) {
      nextTags.push(tag);
    } else {
      nextTags.splice(index, 1);
    }
    ctx.setState({
      selectedTags: nextTags,
    });
    const allSelected = nextTags.length === hotTags.length;
    ctx.setState({
      select_all: allSelected,
    });
  };

  const onValueChange = (ctx, value) => {
    ctx.setState({
      selected: value,
    });
  };

  e.toggleModal = toggleModal;
  e.setModalFileState = setModalFileState;
  e.sendMoveFolder = sendMoveFolder;
  e.selectAll = selectAll;
  e.selectTags = selectTags;
  e.onValueChange = onValueChange;
}
