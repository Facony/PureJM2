/*!
 * module 2101
 * deps: []
 */
export default function __module_2101__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    ParallaxView = interopDefault(r(d[9])).default,
    reactRedux = r(d[10]),
    endpoints = r(d[11]),
    detailActions = r(d[12]),
    LoadingSpinner = interopDefault(r(d[13])).default,
    DetailInfoTabs = interopDefault(r(d[14])).default,
    EpisodeList = interopDefault(r(d[15])).default,
    CommentList = interopDefault(r(d[16])).default,
    ComicDetailBanner = interopDefault(r(d[17])).default,
    windowDimensions = interopDefault(r(d[18])).default,
    analytics = interopDefault(r(d[19])).default,
    AdBanner = interopDefault(r(d[20])).default,
    lang = r(d[21]).lang,
    colors = r(d[22]).colors,
    navigation = r(d[23]),
    CoinBuyModal = interopDefault(r(d[24])).default;

  var detailParams = {
    id: 0,
  };

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
    container: {
      backgroundColor: "#ececec",
      flex: 1,
    },
    darkBackground: {
      backgroundColor: colors.backgroundDark,
    },
    commentContainer: {
      padding: 10,
    },
    darkText: {
      color: colors.textPrimaryDark,
    },
    secondaryText: {
      color: colors.secondary,
    },
    footerInputContainerStyle: {
      position: "relative",
      top: 0,
    },
    flex: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    tabWrapperStyle: {
      paddingVertical: 10,
    },
    tabTextContainerStyle: {
      width: 0.3 * windowDimensions.window.width,
    },
    tabTextContainerActiveStyle: {
      borderBottomWidth: 3,
      borderBottomColor: colors.secondary,
      borderStyle: "solid",
    },
    darkTabText: {
      color: colors.primary,
      fontSize: 14,
      lineHeight: 18,
      paddingVertical: 8,
    },
    lightTabText: {
      color: colors.tertiary,
      fontSize: 14,
      lineHeight: 18,
      paddingVertical: 8,
    },
  });

  // 漫画详情主页面：头图视差区 + “漫畫介紹 / 目錄 / 評論”三个 Tab，并处理刷新、空漫画提示和购买弹窗。
  class ComicDetailScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scrollTabViewRef = React.createRef({});
      this.state = {
        dataSource: {},
        positionY: 0,
        reload: false,
        scroll: new ReactNative.Animated.Value(0),
        commentOnEnd: false,
        isReady: false,
        modalVisible: false,
      };
      this.addEvent = async () => {
        var props = this.props;
        var route = props.route;
        var Detail = props.Detail;
        await analytics().logEvent("ComicDetail", {
          id: route.params.id,
          name: Detail.detailList.name,
        });
      };
      this.renderIntro = () => {
        var detail = this.props.Detail.detailList;
        return React.createElement(
          ReactNative.View,
          {
            style: styles.container,
          },
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_detail_tab_bottom",
          }),
          React.createElement(DetailInfoTabs, {
            goToPage: () => {
              return this.parallax.goToPage(2);
            },
            data: detail || [],
            handleModal: this.handleModal,
          }),
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_detail_introduction_bottom",
          })
        );
      };
      this.renderList = () => {
        var detail = this.props.Detail.detailList;
        var reload = this.state.reload;
        return React.createElement(
          ReactNative.View,
          {
            style: [styles.container, g.darkMode === "1" ? styles.darkBackground : {}],
          },
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_detail_tab_bottom",
          }),
          !reload &&
            React.createElement(EpisodeList, {
              navigation: this.props.navigation,
              data: detail,
              showDefault: true,
            }),
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_detail_introduction_bottom",
          })
        );
      };
      this.renderComment = () => {
        var Detail = this.props.Detail;
        var commentOnEnd = this.state.commentOnEnd;
        var detail = Detail.detailList;
        var isDarkMode = g.darkMode === "1";
        return React.createElement(
          ReactNative.View,
          {
            style: styles.container,
          },
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_detail_tab_bottom",
          }),
          React.createElement(
            ReactNative.View,
            {
              style: [styles.commentContainer, isDarkMode ? styles.darkBackground : {}],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: isDarkMode ? styles.darkText : {},
              },
              lang("請遵守"),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.secondaryText,
                },
                lang("《社群規範》")
              ),
              lang(
                "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
              )
            )
          ),
          React.createElement(CommentList, {
            commentOnEnd,
            bounces: false,
            mode: "manhua",
            aid: detail.id,
            scrollEnabled: false,
            footerInputContainerStyle: styles.footerInputContainerStyle,
          }),
          React.createElement(AdBanner, {
            width: windowDimensions.window.width,
            height: (windowDimensions.window.width / 728) * 90,
            group: "app_detail_introduction_bottom",
          })
        );
      };
      this.renderForeground = () => {
        var props = this.props;
        var Detail = props.Detail;
        var Setting = props.Setting;
        var Member = props.Member;
        var reload = this.state.reload;
        var detail = Detail.detailList;
        var backgroundHeight = Math.floor(0.45 * windowDimensions.window.height);
        var previewImage =
          Setting.info.img_host + "/media/albums/" + detail.id + ".jpg?v=" + detail.addtime;
        return (
          !reload &&
          React.createElement(ComicDetailBanner, {
            navigation: this.props.navigation,
            backgroundHeight,
            preview_image: previewImage,
            data: detail,
            Setting,
            refreshData: this.initData,
            memberCoin:
              Member == null || Member.memberInfo == null
                ? undefined
                : Member.memberInfo.coin,
            handleModal: this.handleModal,
          })
        );
      };
      this.renderHeader = () => {
        return React.createElement(React.Fragment, null);
      };
      this.handleModal = () => {
        this.setState({
          modalVisible: !this.state.modalVisible,
        });
      };
      this.initData = () => {
        detailParams.id = this.props.route.params.id;
        this.props.detail(endpoints.API_COMBIC_DETAIL, detailParams, true);
      };
    }

    componentDidMount() {
      var self = this;
      this.state.scroll.addListener(function (event) {
        var value = event.value;
        return (self._value = value);
      });
      var nav = this.props.navigation;
      detailParams.id = this.props.route.params.id;
      this.initData();
      this._unsubscribe = nav.addListener("focus", function () {
        self.setState(
          {
            reload: true,
          },
          function () {
            setTimeout(function () {
              self.setState({
                reload: false,
              });
            }, 100);
          }
        );
      });
      setTimeout(function () {
        return self.setState({
          isReady: true,
        });
      }, 1000);
    }

    componentWillUnmount() {
      this._unsubscribe && this._unsubscribe();
    }

    componentDidUpdate(prevProps, prevState) {
      var self = this;
      var Detail = this.props.Detail;
      var isReady = this.state.isReady;
      if (prevProps.route.params.id !== this.props.route.params.id) {
        this.initData();
        this.addEvent();
      }
      var previousId =
        prevProps.Detail == null ||
        prevProps.Detail.detailList == null
          ? undefined
          : prevProps.Detail.detailList.id;
      var currentId =
        Detail == null || Detail.detailList == null
          ? undefined
          : Detail.detailList.id;
      if (previousId !== currentId) {
        this.setState(
          {
            reload: true,
          },
          function () {
            setTimeout(function () {
              self.setState({
                reload: false,
              });
            }, 100);
          }
        );
      }
      if (!prevState.isReady && isReady && !Detail.detailList) {
        ReactNative.Alert.alert(
          lang("提示"),
          lang("查無此漫畫"),
          [
            {
              text: "OK",
              onPress: function () {
                return navigation.goBack();
              },
            },
          ],
          {
            cancelable: false,
          }
        );
      }
    }

    render() {
      var self = this;
      var props = this.props;
      var Detail = props.Detail;
      var Member = props.Member;
      var scroll = this.state.scroll;
      var commentOnEnd = this.state.commentOnEnd;
      var isReady = this.state.isReady;
      var modalVisible = this.state.modalVisible;
      var statusBarThreshold = Math.floor(0.35 * windowDimensions.window.height);
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.createElement(CoinBuyModal, {
          modalVisible,
          data: Detail.detailList,
          memberCoin:
            Member == null || Member.memberInfo == null
              ? undefined
              : Member.memberInfo.coin,
          handleModal: this.handleModal,
          refreshData: this.initData,
        }),
        React.createElement(
          ReactNative.View,
          {
            style: [styles.flex, isDarkMode ? styles.darkBackground : {}],
          },
          React.createElement(ReactNative.StatusBar, {
            backgroundColor:
              this.state.positionY >= statusBarThreshold
                ? "rgba(35, 35, 35, 1)"
                : "rgba(35, 35, 35, 0)",
            translucent: true,
            barStyle: "light-content",
            hidden: false,
          }),
          !isReady || Detail.isLoading
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(ParallaxView, {
                onRef: function (ref) {
                  self.parallax = ref;
                },
                scrollRef: function (ref) {
                  self.parallax = ref;
                },
                foreground: this.renderForeground(),
                header: this.renderHeader(),
                parallaxHeight: 0.45 * windowDimensions.window.height,
                headerHeight: 0,
                headerSize: function () {},
                onEndReached: function () {
                  return self.setState({
                    commentOnEnd: !commentOnEnd,
                  });
                },
                bounces: false,
                snapToEdge: false,
                disableScroll: ReactNative.Platform.OS === "android",
                scrollEvent: ReactNative.Animated.event(
                  [
                    {
                      nativeEvent: {
                        contentOffset: {
                          y: scroll,
                        },
                      },
                    },
                  ],
                  {
                    useNativeDriver: false,
                  }
                ),
                tabs: [
                  {
                    title: lang("漫畫介紹"),
                    content: this.renderIntro(),
                  },
                  {
                    title: lang("目錄"),
                    content: this.renderList(),
                  },
                  {
                    title: lang("評論"),
                    content: this.renderComment(),
                  },
                ],
                contentContainerStyles: isDarkMode
                  ? {
                      backgroundColor: colors.primaryDark,
                    }
                  : {},
                tabTextContainerStyle: styles.tabTextContainerStyle,
                tabTextContainerActiveStyle: styles.tabTextContainerActiveStyle,
                tabTextStyle: isDarkMode ? styles.darkTabText : styles.lightTabText,
                tabsContainerBackgroundColor: isDarkMode
                  ? colors.primaryDark
                  : colors.primary,
                tabsWrapperStyle: styles.tabWrapperStyle,
                tabTextActiveStyle: isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {
                      color: "black",
                    },
              })
        )
      );
    }
  }

  var ConnectedComicDetailScreen = reactRedux.connect(
    function (state) {
      return {
        Detail: state.Detail,
        Setting: state.Setting,
        Member: state.Member,
      };
    },
    {
      detail: detailActions.detail,
    }
  )(ComicDetailScreen);
  e.default = ConnectedComicDetailScreen;
}