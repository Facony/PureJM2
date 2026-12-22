/*!
 * module 1424
 * deps: [1,440,155,156,157,159,162,55,2,825,410,827,1425,1426,650,651,729,1427,718,810,648,1429,2158,2196,2197,2198,2241]
 */
export default function __module_1424__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const reactRedux = r(d[10]);
  const favoriteActions = r(d[12]);
  const historyActions = r(d[13]);
  const lang = r(d[15]).lang;
  const {
    setModalState,
    setSelection,
    setModalFileState,
    sendMoveFolder,
    getLastViewData,
    handleFav,
    handleLike,
    onImageLoadEnd,
    onPressRow,
    onChangeCheck,
    onValueChange,
  } = r(d[24]);
  const { didMount, didUpdate } = r(d[25]);
  const { renderComicListItem } = r(d[26]);

  // 漫画列表条目：封面、分类与“更新”角标、点赞/收藏快捷按钮、编辑多选及长按删除/移除收藏操作。
  class ComicListItem extends React.PureComponent {
    constructor(props) {
      super(props);
      this.state = {
        loading: true,
        loadStart: false,
        imageScaleValue: new ReactNative.Animated.Value(0),
        isModalVisible: false,
        actionId: 0,
        checked: false,
        pressed_Like: null,
        pressed_Favorite: null,
        selected: lang("選擇資料夾"),
        folder_list: [],
        isFolderVisible: false,
      };
      this.setModalState = (isModalVisible) =>
        setModalState(this, isModalVisible);
      this.setSelection = (checked) => setSelection(this, checked);
      this.setModalFileState = (isFolderVisible) =>
        setModalFileState(this, isFolderVisible);
      this.sendMoveFolder = () => sendMoveFolder(this);
      this.getLastViewData = () => getLastViewData(this);
      this.handleFav = () => handleFav(this);
      this.handleLike = () => handleLike(this);
      this.onImageLoadEnd = () => onImageLoadEnd(this);
      this.onPressRow = (id, isPushStack) => onPressRow(this, id, isPushStack);
      this.onChangeCheck = () => onChangeCheck(this);
      this.onValueChange = (value) => onValueChange(this, value);
    }

    componentDidUpdate(prevProps) {
      didUpdate(this, prevProps);
    }

    componentDidMount() {
      didMount(this);
    }

    render() {
      return renderComicListItem(this);
    }
  }

  const ConnectedComicListItem = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
      Favorite: state.Favorite,
      History: state.History,
    }),
    {
      favorite: favoriteActions.favorite,
      addOrRemoveFavorite: favoriteActions.addOrRemoveFavorite,
      removeHistory: historyActions.removeHistory,
      history: historyActions.history,
    }
  )(ComicListItem);
  e.default = ConnectedComicListItem;
}
