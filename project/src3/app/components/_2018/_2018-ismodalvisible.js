/*!
 * module 2018
 * deps: [1,155,156,157,159,162,55,2,2019,730,1424,729,651,810,827,809,1429,410,731,650,718,1425,807,2158,2173,2178,2182,2188,2247]
 */
export default function __module_2018__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const updateFavoriteList = r(d[24]).updateFavoriteList;
  const {
    sendAddFolder,
    sendEditFolder,
    sendDeleteFolder,
    sendMoveFolder,
    sendMoveOutFolder,
  } = r(d[25]);
  const { renderLoadMore, renderItem } = r(d[26]);
  const {
    setIsEditState,
    setModalState,
    setEditModalFileState,
    setModalFileState,
    onPressButton,
    setItemSelectedList,
    onEndReached,
  } = r(d[27]);
  const { renderFavoriteList } = r(d[28]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const colors = r(d[11]).colors;
  const reactRedux = r(d[17]);
  const favoriteFolderActions = r(d[18]);
  const favoriteAction = r(d[21]).favorite;

  const styles = ReactNative.StyleSheet.create({
    loadMoreButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 8,
      margin: 10,
    },
    loadMoreText: {
      color: "#fff",
    },
  });

  // 收藏列表（漫画）：文件夹筛选、排序、编辑多选、新增/重命名/删除文件夹、移动收藏与分页加载。
  class FavoriteList extends React.Component {
    constructor(props) {
      super(props);
      this.FlatListRef = React.createRef({});
      this.onEndReachedCalledDuringMomentum = true;
      this.state = {
        isEdit: false,
        selected: 0,
        folderName: "",
        itemSelectedList: [],
        favOnEnd: false,
        page: 1,
        isModalVisible: false,
        isEditModalFileState: false,
      };
      this.setIsEditState = (isEdit) => setIsEditState(this, isEdit);
      this.setModalState = (visible) => setModalState(this, visible);
      this.setEditModalFileState = (visible) =>
        setEditModalFileState(this, visible);
      this.setModalFileState = (visible) => setModalFileState(this, visible);
      this._onPressButton = (isEdit) => onPressButton(this, isEdit);
      this.sendAddFolder = () => sendAddFolder(this);
      this.sendEditFolder = () => sendEditFolder(this);
      this.sendDeleteFolder = () => sendDeleteFolder(this);
      this.sendMoveFolder = () => sendMoveFolder(this);
      this.sendMoveOutFolder = () => sendMoveOutFolder(this);
      this._renderLoadMore = () => renderLoadMore(this, g, styles);
      this.setItemSelectedList = (action, id) =>
        setItemSelectedList(this, action, id);
      this._renderItem = ({ item, index }) => renderItem(this, item, index);
      this.onEndReached = () => onEndReached(this);
    }

    onValueChange(value) {
      this.setState({
        selected: value,
        isEdit: false,
        isAllLoaded: false,
      });
      this.props.setFolderId(value);
    }

    onSelectedValueChange(value) {
      this.setState({
        selectedMove: value,
      });
    }

    componentDidUpdate(prevProps, prevState) {
      updateFavoriteList(this, g, prevProps, prevState);
    }

    render() {
      return renderFavoriteList(this);
    }
  }

  const ConnectedFavoriteList = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Favorite: state.Favorite,
    }),
    {
      addFolder: favoriteFolderActions.addFolder,
      editFolder: favoriteFolderActions.editFolder,
      deleteFolder: favoriteFolderActions.deleteFolder,
      moveFolder: favoriteFolderActions.moveFolder,
      favorite: favoriteAction,
    }
  )(FavoriteList);
  e.default = ConnectedFavoriteList;
}
