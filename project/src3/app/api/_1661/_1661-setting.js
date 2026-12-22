/*!
 * module 1661
 * deps: [1,155,156,157,159,162,55,2,808,1424,729,1662,810,825,1868,410,650,1620,1621,1628,1600,805,1629,718,809,651,1869,1630,1870,648,2170]
 */
export default function __module_1661__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const HeaderBar = interopDefault(r(d[8]));
  const ComicListItem = interopDefault(r(d[9]));
  const colors = r(d[10]);
  const categoryActions = r(d[14]);
  const reactRedux = r(d[15]);
  const apiEndpoints = r(d[16]);
  const comicListStyles = r(d[17]);
  const listIndicators = r(d[18]);
  const utils = interopDefault(r(d[19]));
  const largeList = r(d[20]);
  const LoadingSpinner = interopDefault(r(d[21]));
  const AdBanner = interopDefault(r(d[22]));
  const windowDimensions = interopDefault(r(d[23]));
  const commonStyles = r(d[24]);
  const mainScrollHandler = r(d[26]);
  const webView = r(d[27]);
  const apiClient = interopDefault(r(d[29]));
  const renderStickeyHeader = r(d[30]).renderStickeyHeader;

  // 分类页：展示分类筛选列表，支持排序、收藏标签管理、分页加载与底部广告位。
  // 加载指示器配置与当前列表筛选状态（跨实例共享分页参数）。
  const queryState = {
    page: 1,
    order: "",
  };

  class CategoriesScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.state = {
        showStatusBar: true,
        isAllLoaded: false,
        showBanner: true,
        sub_categories: [],
        showList: true,
        headerHeight: 0,
        myTags: [],
      };
      // 登录后加载「我的收藏标签」，用于顶部标签快捷筛选。
      this.initMyTags = () => {
        this.setState({
          isLoading: true,
        });
        apiClient.default.fetchGet(
          apiEndpoints.API_TAGS_FAVORITE,
          "",
          (response) => {
            const list = response.data.list;
            this.setState({
              myTags: list,
            });
          }
        );
      };
      // 按路由参数（slug/order）与分页状态加载分类列表与筛选列表。
      this.initData = () => {
        const { categories, categoriesFilter, route } = this.props;
        const slug =
          route && route.params && route.params.slug ? route.params.slug : 0;
        const order =
          this.props.route.params && this.props.route.params.order
            ? this.props.route.params.order
            : "";
        queryState.c = slug;
        queryState.page = 1;
        queryState.o = order;
        categoriesFilter(
          apiEndpoints.API_CATEGORIES_FILTER_LIST,
          queryState,
          true
        );
        categories(apiEndpoints.API_CATEGORIES_LIST, {}, true);
      };
      this.renderEngSite = () =>
        React.createElement(
          ReactNative.View,
          {
            style:
              "1" === g.darkMode
                ? {
                    backgroundColor: colors.colors.backgroundDark,
                  }
                : {
                    backgroundColor: "white",
                  },
          },
          React.createElement(webView.WebView, {
            ref: (node) => (this.web = node),
            style: {
              width: windowDimensions.default.window.width,
              height: windowDimensions.default.window.height,
            },
            scalesPageToFit: true,
            onShouldStartLoadWithRequest: this.onShouldStartLoadWithRequest,
            javaScriptEnabled: true,
            source: {
              uri: "https://6bq9.cc/2nkRDn",
            },
            allowsFullscreenVideo: false,
            allowsInlineMediaPlayback: true,
          })
        );
      this._renderIndexPath = (info) => {
        const row = info.row;
        const CategoriesState = this.props.CategoriesState;
        let content =
          CategoriesState && CategoriesState.categoriesFilterList.content
            ? CategoriesState.categoriesFilterList.content
            : [];
        content = utils.default.modifyData(content);
        const items =
          content &&
          content[row] &&
          content[row].map((item, index) =>
            React.createElement(ComicListItem.default, {
              key: index,
              item,
              categoryStyle:
                comicListStyles.comicVerticalListStyle.listCategory,
              containerStyle:
                comicListStyles.comicVerticalListStyle.listCardContainer,
            })
          );
        return React.createElement(
          ReactNative.View,
          {
            style:
              "1" === g.darkMode
                ? commonStyles.mainStyle.categoriesListContentDark
                : commonStyles.mainStyle.categoriesListContent,
          },
          items
        );
      };
      this._renderHeader = () =>
        React.createElement(ReactNative.View, {
          style: {
            width: windowDimensions.default.window.width,
          },
        });
      this.onLayout = (event) => {
        const { width, height } = event.nativeEvent.layout;
        this.setState({
          width,
          headerHeight: height,
        });
      };
      this._renderStickeyHeader = () => renderStickeyHeader(this);
      this._onEndReach = () => {
        setTimeout(() => {
          this.FlatListRef.endLoading();
          const { CategoriesState, categoriesFilter, route } = this.props;
          if (
            (CategoriesState.searchList &&
              CategoriesState.searchList.content.length) >=
            parseInt(
              CategoriesState.searchList && CategoriesState.searchList.total
            )
          ) {
            this.setState({
              isAllLoaded: true,
            });
            return false;
          }
          const slug =
            route && route.params && route.params.slug ? route.params.slug : "";
          queryState.c = slug;
          queryState.page += 1;
          categoriesFilter(
            apiEndpoints.API_CATEGORIES_FILTER_LIST,
            queryState,
            true,
            true
          );
          this.onEndReachedCalledDuringMomentum = true;
        }, 2000);
      };
      this.onEndReachedCalledDuringMomentum = true;
      this.FlatListRef = React.createRef();
      this.headerY = ReactNative.Animated.multiply(
        ReactNative.Animated.diffClamp(this.scroll, 0, 45),
        -1
      );
    }

    componentDidUpdate(prevProps) {
      const Member = this.props.Member;
      if (prevProps.route) {
        const prevSlug =
          prevProps.route.params && prevProps.route.params.slug
            ? prevProps.route.params.slug
            : 0;
        const slug =
          this.props.route.params && this.props.route.params.slug
            ? this.props.route.params.slug
            : 0;
        const prevOrder =
          prevProps.route.params && prevProps.route.params.order
            ? prevProps.route.params.order
            : "";
        const order =
          this.props.route.params && this.props.route.params.order
            ? this.props.route.params.order
            : "";
        if (prevSlug !== slug || prevOrder !== order) {
          const categoriesFilter = this.props.categoriesFilter;
          categoriesFilter("", {}, true, false);
          queryState.c = slug;
          queryState.page = 1;
          queryState.o = order;
          categoriesFilter(
            apiEndpoints.API_CATEGORIES_FILTER_LIST,
            queryState,
            true,
            false
          );
        }
        if (
          slug !== 0 &&
          slug.indexOf("_") === -1 &&
          this.state.slug !== slug
        ) {
          this.setState({
            slug,
            sub_categories: [],
          });
        }
      }
      if (!prevProps.Member.isLogin && Member.isLogin) {
        this.initMyTags();
      }
    }

    // 挂载：监听页面 focus 事件切换状态栏/广告位显示，并加载列表与收藏标签。
    componentDidMount() {
      const Member = this.props.Member;
      this._unsubscribe = this.props.navigation.addListener("focus", () => {
        this.setState(
          {
            showStatusBar: !this.state.showStatusBar,
            showBanner: false,
          },
          () => {
            setTimeout(() => {
              this.setState({
                showStatusBar: !this.state.showStatusBar,
                showBanner: true,
              });
            }, 100);
          }
        );
      });
      this.initData();
      if (Member.isLogin) {
        this.initMyTags();
      }
    }

    componentWillUnmount() {
      this._unsubscribe();
    }

    render() {
      const { showStatusBar, isAllLoaded, headerHeight } = this.state;
      const { CategoriesState, route } = this.props;
      const filterContent =
        CategoriesState && CategoriesState.categoriesFilterList.content
          ? CategoriesState.categoriesFilterList.content
          : [];
      const data = [
        {
          items: utils.default.modifyData(filterContent),
        },
      ];
      const slug =
        route && route.params && route.params.slug !== undefined
          ? route.params.slug
          : "";
      return React.createElement(
        ReactNative.View,
        {
          style: [
            commonStyles.mainStyle.container,
            "1" === g.darkMode
              ? {
                  backgroundColor: colors.colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(HeaderBar.default, {
          backgroundOpacity: colors.colors.main,
        }),
        showStatusBar &&
          React.createElement(ReactNative.StatusBar, {
            backgroundColor: colors.colors.main,
            translucent: true,
            barStyle: "light-content",
            hidden: false,
          }),
        CategoriesState.isLoading
          ? React.createElement(LoadingSpinner.default, null)
          : React.createElement(largeList.LargeList, {
              scrollEnabled: "english_site" !== slug,
              style: {
                flex: 1,
                paddingTop: 45,
              },
              initialContentOffset: {
                x: 0,
                y: 0,
              },
              contentStyle: [
                "1" === g.darkMode
                  ? commonStyles.mainStyle.categoriesListDark
                  : commonStyles.mainStyle.categoriesList,
                {},
              ],
              ref: (node) => {
                this.FlatListRef = node;
                mainScrollHandler.setMainScrollHandler(node);
              },
              data:
                "english_site" === slug
                  ? [
                      {
                        items: [[]],
                      },
                    ]
                  : data,
              heightForSection: () =>
                "english_site" === slug
                  ? headerHeight || 40
                  : headerHeight || 115,
              renderSection: this._renderStickeyHeader,
              renderHeader: this._renderHeader,
              heightForIndexPath:
                "english_site" === slug
                  ? "android" === ReactNative.Platform.OS
                    ? () => windowDimensions.default.window.height - 150
                    : () => windowDimensions.default.window.height - 230
                  : () => 255,
              renderIndexPath:
                "english_site" === slug
                  ? this.renderEngSite
                  : this._renderIndexPath,
              loadingFooter:
                "english_site" === slug
                  ? () => React.createElement(React.Fragment, null)
                  : listIndicators.ChineseWithLastDateFooter,
              allLoaded: isAllLoaded,
              onLoading: this._onEndReach,
              refreshHeader: listIndicators.ChineseWithLastDateHeader,
              onRefresh: () => {
                setTimeout(() => {
                  this.initData();
                  this.initMyTags();
                }, 500);
              },
              onScroll: ReactNative.Animated.event(
                [
                  {
                    nativeEvent: {
                      contentOffset: {
                        y: this.scroll,
                      },
                    },
                  },
                ],
                {
                  useNativeDriver: false,
                }
              ),
            }),
        CategoriesState.isCategoriesFilterLoading &&
          React.createElement(LoadingSpinner.default, null),
        this.state.showBanner &&
          React.createElement(AdBanner.default, {
            width: windowDimensions.default.window.width,
            height: (windowDimensions.default.window.width / 728) * 90,
            group: "app_categories_bottom",
            isCanClose: true,
          })
      );
    }
  }

  const ConnectedCategoriesScreen = reactRedux.connect(
    (state) => ({
      CategoriesState: state.CategoriesState,
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      categories: categoryActions.categories,
      categoriesFilter: categoryActions.categoriesFilter,
    }
  )(CategoriesScreen);
  e.default = ConnectedCategoriesScreen;
}
