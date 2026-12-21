/*!
 * module 2144
 * deps: []
 */
export default function __module_2144__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    colors = r(d[8]).colors,
    Header = interopDefault(r(d[9])).default,
    AdBanner = interopDefault(r(d[10])).default,
    Dimensions = interopDefault(r(d[11])).default,
    WebView = r(d[12]).WebView,
    reactRedux = r(d[13]),
    blogActions = r(d[14]),
    endpoints = r(d[15]),
    Loading = interopDefault(r(d[16])).default,
    Formatter = interopDefault(r(d[17])).default,
    lang = r(d[18]).lang,
    ComicCard = interopDefault(r(d[19])).default,
    Animatable = r(d[20]),
    Icon = interopDefault(r(d[21])).default,
    CommentList = interopDefault(r(d[22])).default,
    navigationActions = r(d[23]),
    likeAction = r(d[24]).like,
    Share = interopDefault(r(d[25])).default,
    RelatedBlogCard = interopDefault(r(d[26])).default,
    utils = r(d[27]);

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    header: {
      borderWidth: 0.5,
      flex: 1,
      flexDirection: "row",
      justifyContent: "space-around",
      borderColor: "#ececec",
    },
    headerItem: {
      borderColor: "#ececec",
      borderWidth: 0.5,
      padding: 7,
      flexGrow: 1,
      textAlign: "center",
      justifyContent: "center",
    },
    headerItemText: {
      textAlign: "center",
      color: "#7F7F7F",
    },
    introRowTags: {
      flexDirection: "row",
      flexWrap: "wrap",
    },
    introRowTag: {
      color: "#7F7F7F",
      marginTop: 10,
      marginRight: 7,
      padding: 5,
      paddingHorizontal: 10,
      borderRadius: 5,
      backgroundColor: "#ececec",
      fontSize: 13,
    },
    active: {
      backgroundColor: colors.secondary,
      color: "white",
    },
  });

  // 博客文章详情：WebView 正文渲染与高度测量、喜欢/评论数、相关文章/漫画、评论区与广告位。
  class BlogDetailPage extends React.Component {
    constructor(props) {
      super(props);
      this.scrollViewRef = React.createRef({});
      this.state = {
        loadMore: false,
        showAd: true,
        height: 0,
        isLiked: false,
        reload: false,
        webViewHeight: 0,
      };
      this.handleBackButtonClick = () => {
        this.setState({
          showAd: false,
        });
      };
      this.initData = () => {
        var props = this.props;
        var loadBlog = props.blog;
        var blogId = props.route.params.id;
        loadBlog(
          endpoints.API_BLOG_INFO,
          {
            id: blogId,
          },
          true
        );
      };
      this.handleWebViewMessage = (event) => {
        var height = Number(event.nativeEvent.data);
        if (!isNaN(height) && height > 0) {
          this.setState({
            webViewHeight: height,
          });
        }
      };
      this.handleWebViewLoadEnd = () => {
        this.webViewRef.injectJavaScript(
          "window.ReactNativeWebView.postMessage(document.body.scrollHeight)"
        );
        this.setState({
          loadEnd: true,
        });
      };
      this.injectJS = () => {
        return "\n            setTimeout(function () {\n                window.ReactNativeWebView.postMessage(document.getElementById('blog_content').offsetHeight);\n            }, 500);\n            ";
      };
    }

    componentDidUpdate(prevProps) {
      var props = this.props;
      var Favorite = props.Favorite;
      var Blogs = props.Blogs;
      if (prevProps.Blogs.isBlogLoading && !this.props.Blogs.isBlogLoading) {
        this.setState({
          isLiked:
            Blogs.blog == null ? undefined : Blogs.blog.info.is_liked,
        });
      }
      if (
        prevProps.Favorite.isLikeLoading === true &&
        Favorite.isLikeLoading === false
      ) {
        var message =
          Favorite.likeResult.code === 200
            ? Favorite.likeResult.data.msg
            : Favorite.likeResult.errorMsg;
        var type = Favorite.likeResult.code !== 200 ? "danger" : "success";
        var toastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type,
        };
        if (type === "success") {
          this.setState({
            isLiked: true,
          });
        }
        g.toastTop.show(message, toastOptions);
      }
    }

    componentDidMount() {
      var self = this;
      var navigation = this.props.navigation;
      this.initData();
      this._unsubscribe = navigation.addListener("focus", function () {
        self.setState(
          {
            reload: true,
          },
          function () {
            setTimeout(function () {
              self.setState({
                reload: false,
                showAd: true,
              });
            }, 100);
          }
        );
      });
      navigation.addListener("blur", function () {
        self.setState({
          showAd: false,
        });
      });
      ReactNative.BackHandler.addEventListener(
        "hardwareBackPress",
        this.handleBackButtonClick
      );
    }

    componentWillUnmount() {
      this._unsubscribe();
      ReactNative.BackHandler.removeEventListener(
        "hardwareBackPress",
        this.handleBackButtonClick
      );
    }

    render() {
      var self = this;
      var props = this.props;
      var Blogs = props.Blogs;
      var Setting = props.Setting;
      var route = props.route;
      var like = props.like;
      var Forum = props.Forum;
      var state = this.state;
      var reload = state.reload;
      var webViewHeight = state.webViewHeight;
      var blogInfo = Blogs.blog == null ? undefined : Blogs.blog.info;
      var blogType = route.params.blog_type;
      var textColor = utils.isDarkMode() ? colors.textPrimaryDark : "black";
      var backgroundColor = utils.isDarkMode() ? colors.backgroundDark : "white";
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
                backgroundColor: colors.primary,
              },
              utils.isDarkMode() && {
                backgroundColor: colors.primaryDark,
              },
            ],
          },
          reload || Blogs.isBlogLoading || !blogInfo
            ? React.createElement(Loading, null)
            : React.createElement(
                React.Fragment,
                null,
                React.createElement(Header, {
                  handleBackButtonClick: this.handleBackButtonClick,
                  headerStyle: {
                    marginBottom: 10,
                  },
                  title: blogInfo.title,
                  rightButtonIcon: "ellipsis-h",
                  rightButtonIconStyle: {
                    color: "white",
                  },
                  rightButtonFunction: function () {
                    return Share.open({
                      title: blogInfo.title,
                      url:
                        "https://" +
                        Setting.info.main_web_host +
                        "/blog/" +
                        blogInfo.id,
                    });
                  },
                }),
                React.createElement(
                  ReactNative.View,
                  {
                    style: [
                      {
                        top: 55,
                        position: "absolute",
                        zIndex: 1,
                        width: Dimensions.window.width,
                        backgroundColor: "white",
                      },
                      utils.isDarkMode() && {
                        backgroundColor: colors.backgroundDark,
                      },
                    ],
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        padding: 10,
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        numberOfLines: 2,
                        style: [
                          {
                            fontSize: 15,
                          },
                          utils.isDarkMode() && {
                            color: colors.textPrimaryDark,
                          },
                        ],
                      },
                      blogInfo.title
                    ),
                    React.createElement(
                      ReactNative.ScrollView,
                      {
                        showsHorizontalScrollIndicator: false,
                        horizontal: true,
                      },
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          disabled: Forum.isLoading,
                          onPress: function () {
                            return navigationActions.navigate("BlogList", {
                              blog_type: blogType,
                            });
                          },
                        },
                        React.createElement(
                          ReactNative.View,
                          {
                            style: styles.introRowTags,
                          },
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: [styles.introRowTag, styles.active],
                            },
                            blogType && blogType === "raiders"
                              ? lang("遊戲文庫")
                              : lang("紳夜食堂")
                          )
                        )
                      ),
                      webViewHeight !== undefined &&
                        blogInfo.tags.length > 0 &&
                        blogInfo.tags[0].split(",").map(function (tag, index) {
                          return React.createElement(
                            ReactNative.TouchableOpacity,
                            {
                              disabled: Forum.isLoading,
                              key: index,
                              onPress: function () {
                                return navigationActions.navigate("Search", {
                                  searchText: tag,
                                });
                              },
                            },
                            React.createElement(
                              ReactNative.View,
                              {
                                style: styles.introRowTags,
                              },
                              React.createElement(
                                ReactNative.Text,
                                {
                                  style: [
                                    styles.introRowTag,
                                    {
                                      fontWeight: "bold",
                                    },
                                  ],
                                },
                                tag
                              )
                            )
                          );
                        })
                    )
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.header,
                    },
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.headerItem,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.headerItemText,
                        },
                        Formatter.fomatFloat(blogInfo.total_likes, 1),
                        " ",
                        lang("喜歡")
                      )
                    ),
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        onPress: function () {
                          return self.scrollViewRef.scrollTo({
                            y: self.state.height - 1500,
                          });
                        },
                        style: {
                          flexGrow: 1,
                        },
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: styles.headerItem,
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: styles.headerItemText,
                          },
                          Formatter.fomatFloat(blogInfo.total_comments, 1),
                          " ",
                          lang("回覆")
                        )
                      )
                    ),
                    React.createElement(
                      ReactNative.TouchableOpacity,
                      {
                        onPress: function () {
                          return like(
                            endpoints.API_LIKE_DATA,
                            {
                              id: blogInfo.id,
                              like_type: "blog",
                            },
                            true
                          );
                        },
                        style: {
                          flexGrow: 1,
                        },
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: styles.headerItem,
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.headerItemText,
                              this.state.isLiked && {
                                color: colors.secondary,
                              },
                            ],
                          },
                          this.state.isLiked ? lang("已喜歡") : lang("給個喜歡")
                        )
                      )
                    )
                  )
                ),
                React.createElement(
                  ReactNative.ScrollView,
                  {
                    ref: function (node) {
                      return (self.scrollViewRef = node);
                    },
                    onContentSizeChange: function (width, height) {
                      return self.setState({
                        height,
                      });
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: [
                        {
                          backgroundColor: "white",
                          padding: 15,
                          marginTop:
                            ReactNative.Platform.OS === "android" ? 135 : 125,
                        },
                        utils.isDarkMode() && {
                          backgroundColor: colors.backgroundDark,
                        },
                      ],
                    },
                    this.state.showAd &&
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            height: webViewHeight,
                          },
                        },
                        React.createElement(WebView, {
                          ref: function (node) {
                            return (self.webViewRef = node);
                          },
                          style: {
                            flex: 1,
                            overflow: "hidden",
                            backgroundColor: "transparent",
                            opacity: 0.99,
                          },
                          containerStyle: [
                            utils.isDarkMode() && {
                              backgroundColor: "black",
                            },
                          ],
                          originWhitelist: ["*"],
                          source: {
                            html:
                              '<meta name="viewport" content="width=device-width, initial-scale=1.0"><style>img{height:auto !important} p{color:' +
                              textColor +
                              " !important} span{color:" +
                              textColor +
                              " !important} body{background-color:" +
                              backgroundColor +
                              " !important}</style>" +
                              blogInfo.content,
                          },
                          onMessage: this.handleWebViewMessage,
                          onLoadEnd: this.handleWebViewLoadEnd,
                          javaScriptEnabled: true,
                          injectedJavaScript:
                            "setTimeout(() => { window.ReactNativeWebView.postMessage(document.body.scrollHeight); }, 100);",
                        })
                      ),
                    webViewHeight === undefined &&
                      React.createElement(ReactNative.ActivityIndicator, {
                        size: "small",
                        style: {
                          marginTop: 10,
                          justifyContent: "center",
                        },
                        color: utils.isDarkMode()
                          ? colors.primary
                          : colors.main,
                      })
                  ),
                  Blogs.blog.related_blogs &&
                    Blogs.blog.related_blogs.length > 0 &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: [
                          {
                            backgroundColor: "white",
                            marginTop: 10,
                            padding: 10,
                          },
                          utils.isDarkMode() && {
                            backgroundColor: colors.backgroundDark,
                          },
                        ],
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            {
                              fontSize: 14,
                            },
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("相關文章")
                      ),
                      React.createElement(
                        ReactNative.ScrollView,
                        {
                          horizontal: true,
                          showsHorizontalScrollIndicator: false,
                          style: {
                            paddingBottom: 10,
                            paddingRight: 10,
                          },
                        },
                        Blogs.blog.related_blogs.map(function (item, index) {
                          return React.createElement(RelatedBlogCard, {
                            key: index,
                            isPushStack: true,
                            Setting,
                            data: item,
                            blog_type: blogType,
                            containerStyle: [
                              {
                                width: 300,
                                height: 250,
                                marginRight: 10,
                              },
                              utils.isDarkMode() && {
                                backgroundColor: colors.backgroundDark,
                              },
                            ],
                            titleStyle: utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          });
                        })
                      ),
                      React.createElement(
                        Animatable.View,
                        {
                          useNativeDriver: true,
                          animation: "slideInRight",
                          iterationCount: "infinite",
                          direction: "alternate",
                          style: {
                            position: "absolute",
                            right: 10,
                            top: "50%",
                          },
                        },
                        React.createElement(Icon, {
                          name: "angle-right",
                          size: 25,
                          color: colors.secondary,
                        })
                      )
                    ),
                  Blogs.blog.related_comics &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: [
                          {
                            backgroundColor: "white",
                            marginTop: 10,
                            padding: 10,
                          },
                          utils.isDarkMode() && {
                            backgroundColor: colors.backgroundDark,
                          },
                        ],
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            {
                              fontSize: 14,
                            },
                            utils.isDarkMode() && {
                              color: colors.textPrimaryDark,
                            },
                          ],
                        },
                        lang("文章推薦漫畫")
                      ),
                      React.createElement(
                        ReactNative.ScrollView,
                        {
                          horizontal: true,
                          showsHorizontalScrollIndicator: false,
                          style: {
                            paddingBottom: 10,
                          },
                        },
                        Blogs.blog.related_comics &&
                          Blogs.blog.related_comics.map(function (item, index) {
                            return React.createElement(ComicCard, {
                              key: index,
                              item,
                              hideCategory: true,
                            });
                          })
                      ),
                      React.createElement(
                        Animatable.View,
                        {
                          useNativeDriver: true,
                          animation: "slideInRight",
                          iterationCount: "infinite",
                          direction: "alternate",
                          style: {
                            position: "absolute",
                            right: 10,
                            top: "50%",
                          },
                        },
                        React.createElement(Icon, {
                          name: "angle-right",
                          size: 25,
                          color: colors.secondary,
                        })
                      )
                    ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        marginTop: 10,
                      },
                    },
                    React.createElement(CommentList, {
                      isBlogView: true,
                      commentOnEnd: this.state.loadMore,
                      hideFooter: false,
                      mode: "blog",
                      bid: blogInfo.id,
                      commentOpenModal: false,
                    }),
                    Forum.isLoading &&
                      React.createElement(ReactNative.ActivityIndicator, {
                        size: "small",
                        style: {
                          marginTop: 10,
                          justifyContent: "center",
                        },
                        color: utils.isDarkMode() ? colors.primary : colors.main,
                      }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          {
                            marginTop: 10,
                            padding: 10,
                            paddingHorizontal: 20,
                            marginLeft: "auto",
                            marginRight: "auto",
                            backgroundColor: "white",
                          },
                          utils.isDarkMode() && {
                            backgroundColor: colors.backgroundDark,
                            color: "white",
                          },
                        ],
                        onPress: function () {
                          self.setState(
                            {
                              loadMore: true,
                            },
                            function () {
                              self.setState({
                                loadMore: false,
                              });
                            }
                          );
                        },
                      },
                      lang("點擊加載更多留言")
                    )
                  ),
                  this.state.showAd &&
                    React.createElement(
                      ReactNative.View,
                      null,
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            flexDirection: "row",
                          },
                        },
                        React.createElement(
                          ReactNative.View,
                          {
                            style: {
                              width: "50%",
                            },
                          },
                          React.createElement(AdBanner, {
                            width: 0.5 * Dimensions.window.width,
                            height:
                              ((0.5 * Dimensions.window.width) / 300) * 250,
                            group: "app_blog_bottom_left_1",
                          })
                        ),
                        React.createElement(
                          ReactNative.View,
                          {
                            style: {
                              width: "50%",
                            },
                          },
                          React.createElement(AdBanner, {
                            width: 0.5 * Dimensions.window.width,
                            height:
                              ((0.5 * Dimensions.window.width) / 300) * 250,
                            group: "app_blog_bottom_right_1",
                          })
                        )
                      ),
                      React.createElement(AdBanner, {
                        width: Dimensions.window.width,
                        height: (Dimensions.window.width / 728) * 90,
                        group: "app_blog_bottom_center",
                      }),
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            flexDirection: "row",
                          },
                        },
                        React.createElement(
                          ReactNative.View,
                          {
                            style: {
                              width: "50%",
                            },
                          },
                          React.createElement(AdBanner, {
                            width: 0.5 * Dimensions.window.width,
                            height:
                              ((0.5 * Dimensions.window.width) / 300) * 250,
                            group: "app_blog_bottom_left_2",
                          })
                        ),
                        React.createElement(
                          ReactNative.View,
                          {
                            style: {
                              width: "50%",
                            },
                          },
                          React.createElement(AdBanner, {
                            width: 0.5 * Dimensions.window.width,
                            height:
                              ((0.5 * Dimensions.window.width) / 300) * 250,
                            group: "app_blog_bottom_right_2",
                          })
                        )
                      )
                    ),
                  this.state.showAd &&
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          marginTop: 10,
                        },
                      },
                      React.createElement(AdBanner, {
                        width: Dimensions.window.width,
                        height: (Dimensions.window.width / 300) * 250,
                        group: "app_blog_bottom",
                      })
                    )
                )
              ),
          React.createElement(AdBanner, {
            width: Dimensions.window.width,
            height: (Dimensions.window.width / 728) * 90,
            group: "app_blog_fixed_bottom",
            isCanClose: true,
          })
        )
      );
    }
  }

  var ConnectedBlogDetailPage = reactRedux.connect(
    function (state) {
      var Forum = state.Forum;
      return {
        Setting: state.Setting,
        Blogs: state.Blogs,
        Favorite: state.Favorite,
        Forum,
      };
    },
    {
      blog: blogActions.blog,
      like: likeAction,
    }
  )(BlogDetailPage);
  e.default = ConnectedBlogDetailPage;
}