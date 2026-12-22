/*!
 * module 2057
 * deps: [1,440,155,156,157,159,162,55,2,810,718,729,2058,2059,1653,829,1640,410,2060,650,1425,651,825,1629,647,536,2158,2165,2172,2245]
 */
export default function __module_2057__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const Dimensions = interopDefault(r(d[10])).default;
  const Animatable = r(d[15]);
  const reactRedux = r(d[17]);
  const likeAction = r(d[20]).like;
  const settingAction = r(d[24]).setting;

  Animatable.initializeRegistryWithDefinitions({
    slideInBottomTab: {
      from: {
        translateY: 0,
        opacity: 0,
        zIndex: -1,
      },
      to: {
        translateY:
          -Dimensions.window.height + ReactNative.StatusBar.currentHeight + 150,
        opacity: 1,
        zIndex: 99,
      },
    },
    slideOutBottomTab: {
      from: {
        translateY:
          -Dimensions.window.height + ReactNative.StatusBar.currentHeight + 150,
        opacity: 1,
        zIndex: 99,
      },
      to: {
        translateY: 0,
        opacity: 0,
        zIndex: -1,
      },
    },
  });

  const {
    getShunt,
    confirmShunt,
    expressWay,
    onChangeValue,
    addEvent,
    handleBackButton,
    setShowCurrentPageTimeOut,
  } = r(d[28]);
  const { renderShowChapterList } = r(d[29]);

  // 漫画阅读器底部控制层：阅读进度/翻页滑块、章节列表、评论面板、图源切换、阅读方向与喜欢按钮。
  class ShowChapterList extends React.Component {
    constructor(props) {
      super(props);
      this.handleChapterListRef = {};
      this.handleCommentListRef = {};
      this.CurrentPageTimeoutId = null;
      this.toast = React.createRef();
      this.state = {
        showCurrentPage: false,
        showChapterList: false,
        showCommentList: false,
        footerShowPageNumber: props.currentPage,
        isFavorite: props.data.is_favorite,
        isLiked: props.data.liked,
        isVisible: false,
        express: "off",
      };
      this.getShunt = () => getShunt(this);
      this.confirmShunt = (shunt) => confirmShunt(this, shunt);
      this.expressWay = () => expressWay(this);
      this.onChangeValue = (shunt) => onChangeValue(this, shunt);
      this.addEvent = (value) => addEvent(this, value);
      this.handleBackButton = () => handleBackButton(this);
      this.setShowCurrentPageTimeOut = () => setShowCurrentPageTimeOut(this);
    }

    componentDidMount() {
      this._isMounted = true;
      this.getShunt();
      ReactNative.BackHandler.addEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
    }

    componentWillUnmount() {
      this._isMounted = false;
      ReactNative.BackHandler.removeEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
    }

    componentDidUpdate(prevProps) {
      this.render();
      const Favorite = this.props.Favorite;
      if (
        prevProps.Favorite.isLikeLoading === true &&
        Favorite.isLikeLoading === false &&
        (Favorite.likeResult.code !== 200 ? "danger" : "success") ===
          "success" &&
        this._isMounted
      ) {
        this.setState({
          isLiked: true,
        });
      }
      if (prevProps.currentPage !== this.props.currentPage && this._isMounted) {
        this.setState({
          footerShowPageNumber: this.props.currentPage,
        });
      }
    }

    render() {
      return renderShowChapterList(this);
    }
  }

  const ConnectedShowChapterList = reactRedux.connect(
    (state) => ({
      Favorite: state.Favorite,
      Setting: state.Setting,
    }),
    {
      like: likeAction,
      setting: settingAction,
    }
  )(ShowChapterList);
  e.default = ConnectedShowChapterList;
}
