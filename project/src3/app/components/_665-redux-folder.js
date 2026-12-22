/*!
 * module 665
 * deps: [1,58,662]
 */
export default function __module_665__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const actionTypes = r(d[2]);
  const initialState = {
    memberInfo: {},
    isLoading: false,
    isLogin: false,
    addFolderInfo: [],
    editFolderInfo: [],
    deleteFolderInfo: [],
    moveFolderInfo: [],
    isAddFolderLoading: false,
    isEditFolderLoading: false,
    isDeleteFolderLoading: false,
    isMoveFolderLoading: false,
  };
  // 会员信息与收藏夹增删改移 reducer。
  e.default = (state = initialState, action) => {
    switch (action.type) {
      case actionTypes.LOAD_MEMBER_INFO:
        return {
          ...state,
          isLoading: action.isLoading,
        };
      case actionTypes.GET_MEMBER_INFO: {
        const isSuccess = action.memberInfo.code === 200;
        return {
          ...state,
          isLoading: false,
          memberInfo: isSuccess
            ? action.memberInfo.data
            : {
                errorMsg: action.memberInfo.errorMsg,
              },
          isLogin: isSuccess,
        };
      }
      case actionTypes.LOAD_ADD_FOLDER:
        return {
          ...state,
          isAddFolderLoading: action.isAddFolderLoading,
        };
      case actionTypes.GET_ADD_FOLDER:
        return {
          ...state,
          isAddFolderLoading: false,
          addFolderInfo: action.addFolderInfo,
        };
      case actionTypes.LOAD_EDIT_FOLDER:
        return {
          ...state,
          isEditFolderLoading: action.isEditFolderLoading,
        };
      case actionTypes.GET_EDIT_FOLDER:
        return {
          ...state,
          isEditFolderLoading: false,
          editFolderInfo: action.editFolderInfo,
        };
      case actionTypes.LOAD_DELETE_FOLDER:
        return {
          ...state,
          isDeleteFolderLoading: action.isDeleteFolderLoading,
        };
      case actionTypes.GET_DELETE_FOLDER:
        return {
          ...state,
          isDeleteFolderLoading: false,
          deleteFolderInfo: action.deleteFolderInfo,
        };
      case actionTypes.LOAD_MOVE_FOLDER:
        return {
          ...state,
          isMoveFolderLoading: action.isMoveFolderLoading,
        };
      case actionTypes.GET_MOVE_FOLDER:
        return {
          ...state,
          isMoveFolderLoading: false,
          moveFolderInfo: action.moveFolderInfo,
        };
      default:
        return state;
    }
  };
}
