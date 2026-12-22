/*!
 * module 731
 * deps: [1,648,662]
 */
export default function __module_731__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const apiClient = interopDefault(r(d[1]));
  const actionTypes = r(d[2]);

  const loadMemberInfo = (isLoading) => ({
    type: actionTypes.LOAD_MEMBER_INFO,
    isLoading,
  });
  const memberInfoLoaded = (memberInfo) => ({
    type: actionTypes.GET_MEMBER_INFO,
    memberInfo,
  });
  const loadAddFolder = (isAddFolderLoading) => ({
    type: actionTypes.LOAD_ADD_FOLDER,
    isAddFolderLoading,
  });
  const addFolderDone = (addFolderInfo) => ({
    type: actionTypes.GET_ADD_FOLDER,
    addFolderInfo,
  });
  const loadEditFolder = (isEditFolderLoading) => ({
    type: actionTypes.LOAD_EDIT_FOLDER,
    isEditFolderLoading,
  });
  const editFolderDone = (editFolderInfo) => ({
    type: actionTypes.GET_EDIT_FOLDER,
    editFolderInfo,
  });
  const loadDeleteFolder = (isDeleteFolderLoading) => ({
    type: actionTypes.LOAD_DELETE_FOLDER,
    isDeleteFolderLoading,
  });
  const deleteFolderDone = (deleteFolderInfo) => ({
    type: actionTypes.GET_DELETE_FOLDER,
    deleteFolderInfo,
  });
  const loadMoveFolder = (isMoveFolderLoading) => ({
    type: actionTypes.LOAD_MOVE_FOLDER,
    isMoveFolderLoading,
  });
  const moveFolderDone = (moveFolderInfo) => ({
    type: actionTypes.GET_MOVE_FOLDER,
    moveFolderInfo,
  });

  // 登录：返回 Promise，成功 resolve 完整响应，失败 reject 错误对象。
  e.login = (url, params, isLoading) => (dispatch) => {
    dispatch(loadMemberInfo(isLoading));
    return new Promise((resolve, reject) => {
      apiClient.default.fetchPost(
        url,
        params,
        (response) => {
          dispatch(memberInfoLoaded(response));
          resolve(response);
        },
        (error) => {
          dispatch(memberInfoLoaded([]));
          reject(error);
        }
      );
    });
  };

  // 本地写入会员信息，延迟 500ms 以配合过渡动画。
  e.setMemberInfo = (memberInfo) => (dispatch) => {
    dispatch(loadMemberInfo(true));
    return setTimeout(() => dispatch(memberInfoLoaded(memberInfo)), 500);
  };

  // 新建收藏夹。
  e.addFolder = (url, params, isLoading) => (dispatch) => {
    dispatch(loadAddFolder(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(addFolderDone(response)),
      () => dispatch(addFolderDone([]))
    );
  };

  // 编辑收藏夹。
  e.editFolder = (url, params, isLoading) => (dispatch) => {
    dispatch(loadEditFolder(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(editFolderDone(response)),
      () => dispatch(editFolderDone([]))
    );
  };

  // 删除收藏夹。
  e.deleteFolder = (url, params, isLoading) => (dispatch) => {
    dispatch(loadDeleteFolder(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(deleteFolderDone(response)),
      () => dispatch(deleteFolderDone([]))
    );
  };

  // 移动收藏夹。
  e.moveFolder = (url, params, isLoading) => (dispatch) => {
    dispatch(loadMoveFolder(isLoading));
    return apiClient.default.fetchPost(
      url,
      params,
      (response) => dispatch(moveFolderDone(response)),
      () => dispatch(moveFolderDone([]))
    );
  };
}
