/*!
 * module 2197
 * deps: [1,2,650,648,825,2158]
 */
export default function __module_2197__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const endpoints = r(d[2]);
  const apiClient = interopDefault(r(d[3])).default;
  const navigation = r(d[4]);
  const uiHelper = r(d[5]);

  // 漫画列表条目交互：弹窗状态、移动收藏、最后阅读章节、收藏/点赞、封面动画、导航、多选与文件夹选择。
  const setModalState = (ctx, isModalVisible) => {
    ctx.setState({ isModalVisible });
  };

  const setSelection = (ctx, checked) => {
    ctx.setState({ isSelected: !checked });
  };

  const setModalFileState = (ctx, isFolderVisible) => {
    ctx.setState({ isFolderVisible });
  };

  const sendMoveFolder = (ctx) => {
    const item = ctx.props.item;
    apiClient.fetchPost(
      endpoints.API_FAVORITE_FOLDER,
      {
        type: "move",
        folder_id: ctx.state.selected,
        aid: Number(item.id),
      },
      (response) => {
        const message = response.data.msg;
        const type = response.data.status === "fail" ? "danger" : "success";
        const toastOptions = uiHelper.createToastOptions(type);
        if (type === "success") {
          ctx.setModalFileState(false);
        }
        g.toastTop.show(message, toastOptions);
      }
    );
  };

  const getLastViewData = async (ctx) => {
    const storageKey = "last_viewed_chapter_" + ctx.props.item.id;
    const lastViewed = await ReactNative.AsyncStorage.getItem(storageKey);
    if (lastViewed) {
      ctx.setState({
        last_viewed_chapter: lastViewed,
      });
    }
  };

  const handleFav = (ctx) => {
    const item = ctx.props.item;
    const folderList = ctx.state.folder_list;
    apiClient.fetchPost(
      endpoints.API_FAVORITE_LIST,
      {
        aid: Number(item.id),
      },
      (response) => {
        if (response.code === 401) {
          const errorMessage = response.errorMsg;
          const errorToastOptions = uiHelper.createToastOptions("danger");
          g.toastTop.show(errorMessage, errorToastOptions);
        }
        if (response.code === 200) {
          const message = response.data.msg;
          const toastOptions = uiHelper.createToastOptions(
            response.data.type === "remove" ? "danger" : "success"
          );
          g.toastTop.show(message, toastOptions);
          if (response.data.type === "add") {
            ctx.setState({
              pressed_Favorite: item.id,
              isFolderVisible: true,
            });
            if (folderList.length === 0) {
              apiClient.fetchGet(
                endpoints.API_FAVORITE_LIST,
                {},
                (folderResponse) => {
                  const folderListData = folderResponse.data.folder_list;
                  ctx.setState({
                    folder_list: folderListData,
                  });
                }
              );
            }
          }
          if (response.data.type === "remove") {
            ctx.setState({
              pressed_Favorite: null,
            });
          }
        }
      }
    );
  };

  const handleLike = (ctx) => {
    const item = ctx.props.item;
    apiClient.fetchPost(
      endpoints.API_LIKE_DATA,
      {
        id: Number(item.id),
      },
      (response) => {
        if (response.data.status === "success") {
          const message = response.data.msg;
          const toastOptions = uiHelper.createToastOptions("success");
          g.toastTop.show(message, toastOptions);
          ctx.setState({
            pressed_Like: item.id,
          });
        }
      }
    );
  };

  const onImageLoadEnd = (ctx) => {
    ReactNative.Animated.timing(ctx.state.imageScaleValue, {
      toValue: 1,
      duration: 150,
      delay: 5,
      useNativeDriver: true,
    }).start();
  };

  const onPressRow = (ctx, id, isPushStack) => {
    if (ctx.props.isEdit) {
      return;
    }
    if (isPushStack) {
      navigation.push("Detail", {
        id,
      });
    } else {
      navigation.navigate("Detail", {
        id,
      });
    }
  };

  const onChangeCheck = (ctx) => {
    if (ctx.state.checked) {
      ctx.props.setItemSelectedList("del", ctx.props.item.id);
    } else {
      ctx.props.setItemSelectedList("add", ctx.props.item.id);
    }
    ctx.setState({
      checked: !ctx.state.checked,
    });
  };

  const onValueChange = (ctx, value) => {
    ctx.setState({
      selected: value,
    });
  };

  e.setModalState = setModalState;
  e.setSelection = setSelection;
  e.setModalFileState = setModalFileState;
  e.sendMoveFolder = sendMoveFolder;
  e.getLastViewData = getLastViewData;
  e.handleFav = handleFav;
  e.handleLike = handleLike;
  e.onImageLoadEnd = onImageLoadEnd;
  e.onPressRow = onPressRow;
  e.onChangeCheck = onChangeCheck;
  e.onValueChange = onValueChange;
}
