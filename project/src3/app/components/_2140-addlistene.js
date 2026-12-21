/*!
 * module 2140
 * deps: []
 */
export default function __module_2140__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    Icon = interopDefault(r(d[9])).default,
    largeList = r(d[10]),
    listFooterComponents = r(d[11]),
    windowDimensions = interopDefault(r(d[12])).default,
    colors = r(d[13]).colors,
    navigation = r(d[14]),
    BannerCarousel = interopDefault(r(d[15])).default,
    reactRedux = r(d[16]),
    blogActions = r(d[17]),
    endpoints = r(d[18]),
    BlogCard = interopDefault(r(d[19])).default,
    InlineAdSlot = interopDefault(r(d[20])).default,
    LoadingSpinner = interopDefault(r(d[21])).default,
    FixedBottomAd = interopDefault(r(d[22])).default,
    lang = r(d[23]).lang;

  var listParams = {
    page: 1,
  };

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
  });

  var headerStyles = ReactNative.StyleSheet.create({
    header: {
      position: "absolute",
      zIndex: 2,
      backgroundColor: colors.main,
      width: windowDimensions.window.width,
      height: 45,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingLeft: 5,
      paddingRight: 7,
    },
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTab: {
      justifyContent: "center",
      flexDirection: "row",
    },
    headerTabText: {
      color: "white",
    },
    headerTabButton: {
      margin: 5,
      bottom: 3,
      justifyContent: "center",
    },
    headerTabButtonActive: {
      borderBottomColor: colors.secondary,
      borderBottomWidth: 3,
    },
    active: {
      color: colors.secondary,
    },
    headerRight: {
      justifyContent: "center",
      width: "13%",
    },
    headerRightText: {
      color: colors.secondary,
      paddingLeft: 15,
      paddingTop: 10,
      paddingRight: 5,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
  });

  // 博客/游戏文库列表页：顶部横幅与 Tab 切换、每 5 条插入广告位、分页加载及下拉刷新。
  class BlogListScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        stickied: false,
        showStatusBar: true,
        isAllLoaded: false,
        showBanner: true,
        loadMoreLoading: false,
        blog_type:
          props.route == null || props.route.blog_type == null
            ? "dinner"
            : props.route.blog_type,
        search_query:
          props.route == null || props.route.search_query == null
            ? ""
            : props.route.search_query,
      };
      this.stopListLoading = async () => {
        await this.FlatListRef.endLoading();
      };
      this.onEndReach = () => {
        var props = this.props;
        var Blogs = props.Blogs;
        var blogs = props.blogs;
        var loadedCount =
          Blogs.blogs == null ? undefined : Blogs.blogs.list.length;
        var total = Blogs.blogs == null ? undefined : Blogs.blogs.total;
        if (loadedCount >= parseInt(total)) {
          this.setState({
            isAllLoaded: true,
          });
          return false;
        }
        listParams.blog_type = this.state.blog_type;
        listParams.page += 1;
        listParams.search_query = this.state.search_query;
        blogs(endpoints.API_BLOGS_LIST, listParams, true, true);
      };
      this.renderHeader = () => {
        var blogType = this.state.blog_type;
        var searchQuery = this.state.search_query;
        return React.createElement(
          ReactNative.View,
          null,
          React.createElement(BannerCarousel, {
            imageStyle: {
              height: (windowDimensions.window.width / 300) * 250,
            },
            data: {
              type: "img",
              group: "app_blogs_top_banner",
              v: g.ad_cache_version,
            },
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  marginTop: 10,
                  marginBottom: 0,
                  borderLeftWidth: 4,
                  paddingLeft: 7,
                  borderLeftColor: colors.secondary,
                },
                g.darkMode === "1"
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            (blogType === "dinner" ? lang("紳夜食堂") : lang("遊戲文庫")) +
              (searchQuery ? " - " + searchQuery : "")
          )
        );
      };
      this.renderIndexPath = (indexPath) => {
        var row = indexPath.row;
        var props = this.props;
        var Setting = props.Setting;
        var blog = props.Blogs.blogs.list[row];
        var isDarkMode = g.darkMode === "1";
        var rowStyle = {
          flex: 1,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 10,
        };
        return row > 0 && row % 5 == 0
          ? React.createElement(
              ReactNative.View,
              {
                style: rowStyle,
              },
              React.createElement(InlineAdSlot, {
                Setting,
              })
            )
          : React.createElement(
              ReactNative.View,
              {
                style: rowStyle,
              },
              React.createElement(BlogCard, {
                Setting,
                data: blog,
                blog_type: this.state.blog_type,
                containerStyle: isDarkMode
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
                titleStyle: isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              })
            );
      };
      this.initData = () => {
        var self = this;
        var props = this.props;
        var nav = props.navigation;
        props.blogs(
          endpoints.API_BLOGS_LIST,
          {
            page: 1,
            blog_type: this.state.blog_type,
            search_query: this.state.search_query,
          },
          true
        );
        this._unsubscribe = nav.addListener("focus", function () {
          self.setState(
            {
              showStatusBar: !self.state.showStatusBar,
              showBanner: false,
            },
            function () {
              setTimeout(function () {
                self.setState({
                  showStatusBar: !self.state.showStatusBar,
                  showBanner: true,
                });
              }, 100);
            }
          );
        });
      };
    }

    componentDidUpdate(prevProps, prevState) {
      var route = this.props.route;
      var params = route == null ? undefined : route.params;
      if (
        prevState.blog_type === this.state.blog_type &&
        prevState.search_query === this.state.search_query &&
        !this.props.Blogs.isLoading
      ) {
        this.initData();
      }
      if (
        ((params != null && params.blog_type) ||
          (params != null && params.search_query)) &&
        !this.props.Blogs.isLoading &&
        (this.state.blog_type !== params.blog_type ||
          this.state.search_query !== params.search_query)
      ) {
        var nextParams = {
          blog_type:
            this.state.blog_type !== (params == null ? undefined : params.blog_type)
              ? params.blog_type
              : this.state.blog_type,
          search_query:
            this.state.blog_type !== params.blog_type ? "" : params.search_query,
        };
        this.setState(nextParams);
        navigation.setParams(nextParams);
      }
      if (
        this.props.Blogs.isLoadMore &&
        prevProps.Blogs.isLoading &&
        !this.props.isLoading
      ) {
        this.stopListLoading();
      }
    }

    componentDidMount() {
      this.initData();
    }

    render() {
      var self = this;
      var state = this.state;
      var isAllLoaded = state.isAllLoaded;
      var blogType = state.blog_type;
      var Blogs = this.props.Blogs;
      var data = [
        {
          items: Blogs == null || Blogs.blogs == null ? undefined : Blogs.blogs.list,
        },
      ];
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.createElement(
          ReactNative.View,
          {
            style: [
              {
                flex: 1,
                paddingTop:
                  ReactNative.Platform.OS === "android"
                    ? ReactNative.StatusBar.currentHeight + 25
                    : 45,
                backgroundColor: colors.primary,
              },
              isDarkMode
                ? {
                    backgroundColor: colors.primaryDark,
                  }
                : {},
            ],
          },
          React.createElement(ReactNative.StatusBar, {
            backgroundColor: colors.main,
            translucent: true,
            barStyle: "light-content",
            hidden: false,
          }),
          React.createElement(
            ReactNative.View,
            {
              style: [headerStyles.header],
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: headerStyles.headerLeft,
                onPress: function () {
                  navigation.goBack();
                },
              },
              React.createElement(Icon, {
                style: {
                  marginLeft: 5,
                },
                name: "arrow-left",
                color: "#ececec",
                size: 24,
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: [headerStyles.headerTab],
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: function () {
                    return navigation.navigate("BlogList", {
                      blog_type: "dinner",
                    });
                  },
                  style: [
                    headerStyles.headerTabButton,
                    blogType === "dinner" ? headerStyles.headerTabButtonActive : {},
                    {
                      color: colors.secondary,
                    },
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      headerStyles.headerTabText,
                      blogType === "dinner" ? headerStyles.active : {},
                    ],
                    numberOfLines: 1,
                  },
                  lang("紳夜食堂")
                )
              ),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: function () {
                    return navigation.navigate("BlogList", {
                      blog_type: "raiders",
                    });
                  },
                  style: [
                    headerStyles.headerTabButton,
                    blogType === "raiders" ? headerStyles.headerTabButtonActive : {},
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      headerStyles.headerTabText,
                      blogType === "raiders" ? headerStyles.active : {},
                    ],
                    numberOfLines: 1,
                  },
                  lang("遊戲文庫")
                )
              )
            )
          ),
          !Blogs.isLoadMore && Blogs.isLoading
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(largeList.LargeList, {
                style: {
                  flex: 1,
                },
                ref: function (listRef) {
                  return (self.FlatListRef = listRef);
                },
                data,
                renderHeader: this.renderHeader,
                renderFooter: function () {
                  return React.createElement(
                    ReactNative.View,
                    null,
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          backgroundColor: "white",
                          padding: 10,
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            textAlign: "center",
                            color: colors.secondary,
                          },
                        },
                        lang("往上拉加載更多哦！")
                      )
                    ),
                    React.createElement(FixedBottomAd, {
                      width: windowDimensions.window.width,
                      height: (windowDimensions.window.width / 300) * 250,
                      group: "app_blogs_bottom",
                    })
                  );
                },
                heightForIndexPath: function (indexPath) {
                  var row = indexPath.row;
                  return row > 0 && row % 5 == 0
                    ? (ReactNative.Platform.OS, 90 * ReactNative.PixelRatio.get())
                    : ReactNative.Platform.OS === "android"
                    ? 150 * ReactNative.PixelRatio.get()
                    : 210 * ReactNative.PixelRatio.get();
                },
                renderIndexPath: this.renderIndexPath,
                loadingFooter: listFooterComponents.ChineseWithLastDateFooter,
                allLoaded: isAllLoaded,
                onLoading: this.onEndReach,
                refreshHeader: listFooterComponents.ChineseWithLastDateHeader,
                onRefresh: function () {
                  setTimeout(function () {
                    return self.initData();
                  }, 500);
                },
              }),
          React.createElement(FixedBottomAd, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_blogs_fixed_bottom",
            isCanClose: true,
          })
        )
      );
    }
  }

  var ConnectedBlogListScreen = reactRedux.connect(
    function (state) {
      return {
        Setting: state.Setting,
        Blogs: state.Blogs,
      };
    },
    {
      blogs: blogActions.blogs,
    }
  )(BlogListScreen);
  e.default = ConnectedBlogListScreen;
}