/*!
 * module 731
 * deps: [1,648,662]
 */
export default function __module_731__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    apiClient = interopDefault(r(d[1])),
    actionTypes = r(d[2]);

  var loadMemberInfo = function (isLoading) {
    return {
      type: actionTypes.LOAD_MEMBER_INFO,
      isLoading,
    };
  };
  var memberInfoLoaded = function (memberInfo) {
    return {
      type: actionTypes.GET_MEMBER_INFO,
      memberInfo,
    };
  };
  var loadAddFolder = function (isAddFolderLoading) {
    return {
      type: actionTypes.LOAD_ADD_FOLDER,
      isAddFolderLoading,
    };
  };
  var addFolderDone = function (addFolderInfo) {
    return {
      type: actionTypes.GET_ADD_FOLDER,
      addFolderInfo,
    };
  };
  var loadEditFolder = function (isEditFolderLoading) {
    return {
      type: actionTypes.LOAD_EDIT_FOLDER,
      isEditFolderLoading,
    };
  };
  var editFolderDone = function (editFolderInfo) {
    return {
      type: actionTypes.GET_EDIT_FOLDER,
      editFolderInfo,
    };
  };
  var loadDeleteFolder = function (isDeleteFolderLoading) {
    return {
      type: actionTypes.LOAD_DELETE_FOLDER,
      isDeleteFolderLoading,
    };
  };
  var deleteFolderDone = function (deleteFolderInfo) {
    return {
      type: actionTypes.GET_DELETE_FOLDER,
      deleteFolderInfo,
    };
  };
  var loadMoveFolder = function (isMoveFolderLoading) {
    return {
      type: actionTypes.LOAD_MOVE_FOLDER,
      isMoveFolderLoading,
    };
  };
  var moveFolderDone = function (moveFolderInfo) {
    return {
      type: actionTypes.GET_MOVE_FOLDER,
      moveFolderInfo,
    };
  };

  // 登录：返回 Promise，成功 resolve 完整响应，失败 reject 错误对象。
  e.login = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadMemberInfo(isLoading));
      return new Promise(function (resolve, reject) {
        apiClient.default.fetchPost(
          url,
          params,
          function (response) {
            dispatch(memberInfoLoaded(response));
            resolve(response);
          },
          function (error) {
            dispatch(memberInfoLoaded([]));
            reject(error);
          }
        );
      });
    };
  };

  // 本地写入会员信息，延迟 500ms 以配合过渡动画。
  e.setMemberInfo = function (memberInfo) {
    return function (dispatch) {
      dispatch(loadMemberInfo(true));
      return setTimeout(function () {
        return dispatch(memberInfoLoaded(memberInfo));
      }, 500);
    };
  };

  // 新建收藏夹。
  e.addFolder = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadAddFolder(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(addFolderDone(response));
        },
        function () {
          return dispatch(addFolderDone([]));
        }
      );
    };
  };

  // 编辑收藏夹。
  e.editFolder = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadEditFolder(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(editFolderDone(response));
        },
        function () {
          return dispatch(editFolderDone([]));
        }
      );
    };
  };

  // 删除收藏夹。
  e.deleteFolder = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadDeleteFolder(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(deleteFolderDone(response));
        },
        function () {
          return dispatch(deleteFolderDone([]));
        }
      );
    };
  };

  // 移动收藏夹。
  e.moveFolder = function (url, params, isLoading) {
    return function (dispatch) {
      dispatch(loadMoveFolder(isLoading));
      return apiClient.default.fetchPost(
        url,
        params,
        function (response) {
          return dispatch(moveFolderDone(response));
        },
        function () {
          return dispatch(moveFolderDone([]));
        }
      );
    };
  };
}