/*!
 * module 2018
 * deps: [55,2,729,410,731,1425,2173,2178,2182,2188,2247]
 */
export default function __module_2018__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const updateFavoriteList = r(d[6]).updateFavoriteList;
  const {
    sendAddFolder,
    sendEditFolder,
    sendDeleteFolder,
    sendMoveFolder,
    sendMoveOutFolder,
  } = r(d[7]);
  const { renderLoadMore, renderItem } = r(d[8]);
  const {
    setIsEditState,
    setModalState,
    setEditModalFileState,
    setModalFileState,
    onPressButton,
    setItemSelectedList,
    onEndReached,
  } = r(d[9]);
  const { renderFavoriteList } = r(d[10]);
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const colors = r(d[2]).colors;
  const reactRedux = r(d[3]);
  const favoriteFolderActions = r(d[4]);
  const favoriteAction = r(d[5]).favorite;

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
