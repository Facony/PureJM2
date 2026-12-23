/*!
 * module 2108
 * deps: [55,2,825,410,2109,650,2171,2177,2189,2244]
 */
export default function __module_2108__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const navigation = r(d[2]);
  const reactRedux = r(d[3]);
  const combicActions = r(d[4]);
  const endpoints = r(d[5]);

  const {
    renderSearchHeader,
    renderSearchFloatButtons,
    renderSearchIndexPath,
  } = r(d[6]);
  const {
    initData,
    onRefresh,
    onClear,
    searchSubmit,
    onPressTag,
    onChangeText,
    setHistory,
    delHistory,
    cleanHistory,
    onEndReach,
  } = r(d[7]);
  const { toggleSortModal, confirmSort } = r(d[8]);
  const { renderSearchPage, sortOptions } = r(d[9]);

  // 搜索页：漫画搜索（含排序/分页）、搜索历史与热门标签、随机推荐和搜索技巧弹窗。
  class SearchPage extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.keyboardDidShowListener = {};
      this.searchBarRef = React.createRef();
      this.FlatListRef = React.createRef();
      this.pagination = {
        page: 1,
      };
      this.onEndReachedCalledDuringMomentum = true;
      this.state = {
        text: "",
        searchHistory: [],
        isAllLoaded: false,
        showSortModal: false,
        sort: "",
        isVisible: false,
        hotTags: [],
      };
      this.setModal = (visible) => {
        this.setState({
          isVisible: visible,
        });
      };
      this._renderHeader = (subtitle) =>
        renderSearchHeader(this, g, sortOptions, subtitle);
      this._renderFloatButtons = () => renderSearchFloatButtons(this);
      this.initData = (showLoading = false) => initData(this, showLoading);
      this._onRefresh = () => onRefresh(this, this.pagination);
      this._renderIndexPath = ({ row }) => renderSearchIndexPath(this, row);
      this.onClear = () => onClear(this);
      this.searchSubmit = () => searchSubmit(this);
      this.onPressTag = (tag) => onPressTag(this, tag);
      this.onChangeText = (text) => onChangeText(this, text);
      this.setHistory = (keyword) => setHistory(this, keyword);
      this.delHistory = (keyword) => delHistory(this, keyword);
      this.cleanHistory = () => cleanHistory(this);
      this.toggleSortModal = () => toggleSortModal(this);
      this.confirmSort = (sortKey) => confirmSort(this, sortKey);
      this._onEndReach = () => onEndReach(this, this.pagination);
    }

    componentDidUpdate(prevProps, prevState) {
      const prevSearchText =
        (prevProps.route.params && prevProps.route.params.searchText) || "";
      const currentSearchText =
        (this.props.route.params && this.props.route.params.searchText) || "";
      if (prevSearchText !== currentSearchText) {
        this.pagination.page = 1;
        this.setState({
          isAllLoaded: false,
        });
        const search = this.props.search;
        const route = this.props.route;
        const searchText = route.params && route.params.searchText;
        if (searchText) {
          this.setHistory(searchText);
        }
        search(
          endpoints.API_COMBIC_SEARCH,
          {
            search_query: searchText != null ? searchText : "",
            page: 1,
            o: this.state.sort,
          },
          true
        );
      }
      if (
        prevProps.Search.searchList.redirect_aid !==
          this.props.Search.searchList.redirect_aid &&
        this.props.Search.searchList.redirect_aid !== undefined
      ) {
        navigation.navigate("Detail", {
          id: this.props.Search.searchList.redirect_aid,
        });
      }
      if (
        prevProps.Search.searchList.redirect_aid ===
          this.props.Search.searchList.redirect_aid &&
        this.props.Search.searchList.total !== 0 &&
        this.props.Search.searchList.redirect_aid !== undefined &&
        prevState.text === this.state.text
      ) {
        navigation.navigate("Detail", {
          id: this.props.Search.searchList.redirect_aid,
        });
      }
    }

    componentDidMount() {
      this.initData();
    }

    render() {
      return renderSearchPage(this);
    }
  }

  const ConnectedSearchPage = reactRedux.connect(
    (state) => ({
      Search: state.Search,
    }),
    {
      search: combicActions.search,
      randomRecommend: combicActions.randomRecommend,
    }
  )(SearchPage);
  e.default = ConnectedSearchPage;
}
