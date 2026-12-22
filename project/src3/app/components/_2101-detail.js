/*!
 * module 2101
 * deps: [1,440,155,156,157,159,162,55,2,1872,410,650,2102,805,2103,2059,1653,2106,718,536,1629,651,729,825,2107]
 */
export default function __module_2101__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const ParallaxView = interopDefault(r(d[9])).default;
  const reactRedux = r(d[10]);
  const endpoints = r(d[11]);
  const detailActions = r(d[12]);
  const LoadingSpinner = interopDefault(r(d[13])).default;
  const DetailInfoTabs = interopDefault(r(d[14])).default;
  const EpisodeList = interopDefault(r(d[15])).default;
  const CommentList = interopDefault(r(d[16])).default;
  const ComicDetailBanner = interopDefault(r(d[17])).default;
  const windowDimensions = interopDefault(r(d[18])).default;
  const analytics = interopDefault(r(d[19])).default;
  const AdBanner = interopDefault(r(d[20])).default;
  const lang = r(d[21]).lang;
  const colors = r(d[22]).colors;
  const navigation = r(d[23]);
  const CoinBuyModal = interopDefault(r(d[24])).default;

  const detailParams = {
    id: 0,
  };

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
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
        const props = this.props;
        const route = props.route;
        const Detail = props.Detail;
        await analytics().logEvent("ComicDetail", {
          id: route.params.id,
          name: Detail.detailList.name,
        });
      };
      this.renderIntro = () => {
        const detail = this.props.Detail.detailList;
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
            goToPage: () => this.parallax.goToPage(2),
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
        const detail = this.props.Detail.detailList;
        const reload = this.state.reload;
        return React.createElement(
          ReactNative.View,
          {
            style: [
              styles.container,
              g.darkMode === "1" ? styles.darkBackground : {},
            ],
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
        const Detail = this.props.Detail;
        const commentOnEnd = this.state.commentOnEnd;
        const detail = Detail.detailList;
        const isDarkMode = g.darkMode === "1";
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
              style: [
                styles.commentContainer,
                isDarkMode ? styles.darkBackground : {},
              ],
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
        const props = this.props;
        const Detail = props.Detail;
        const Setting = props.Setting;
        const Member = props.Member;
        const reload = this.state.reload;
        const detail = Detail.detailList;
        const backgroundHeight = Math.floor(
          0.45 * windowDimensions.window.height
        );
        const previewImage =
          Setting.info.img_host +
          "/media/albums/" +
          detail.id +
          ".jpg?v=" +
          detail.addtime;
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
      this.renderHeader = () => React.createElement(React.Fragment, null);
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
      this.state.scroll.addListener((event) => {
        const value = event.value;
        return (this._value = value);
      });
      const nav = this.props.navigation;
      detailParams.id = this.props.route.params.id;
      this.initData();
      this._unsubscribe = nav.addListener("focus", () => {
        this.setState(
          {
            reload: true,
          },
          () => {
            setTimeout(() => {
              this.setState({
                reload: false,
              });
            }, 100);
          }
        );
      });
      setTimeout(() => {
        return this.setState({
          isReady: true,
        });
      }, 1000);
    }

    componentWillUnmount() {
      this._unsubscribe && this._unsubscribe();
    }

    componentDidUpdate(prevProps, prevState) {
      const Detail = this.props.Detail;
      const isReady = this.state.isReady;
      if (prevProps.route.params.id !== this.props.route.params.id) {
        this.initData();
        this.addEvent();
      }
      const previousId =
        prevProps.Detail == null || prevProps.Detail.detailList == null
          ? undefined
          : prevProps.Detail.detailList.id;
      const currentId =
        Detail == null || Detail.detailList == null
          ? undefined
          : Detail.detailList.id;
      if (previousId !== currentId) {
        this.setState(
          {
            reload: true,
          },
          () => {
            setTimeout(() => {
              this.setState({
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
              onPress: () => navigation.goBack(),
            },
          ],
          {
            cancelable: false,
          }
        );
      }
    }

    render() {
      const props = this.props;
      const Detail = props.Detail;
      const Member = props.Member;
      const scroll = this.state.scroll;
      const commentOnEnd = this.state.commentOnEnd;
      const isReady = this.state.isReady;
      const modalVisible = this.state.modalVisible;
      const statusBarThreshold = Math.floor(
        0.35 * windowDimensions.window.height
      );
      const isDarkMode = g.darkMode === "1";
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
                onRef: (ref) => {
                  this.parallax = ref;
                },
                scrollRef: (ref) => {
                  this.parallax = ref;
                },
                foreground: this.renderForeground(),
                header: this.renderHeader(),
                parallaxHeight: 0.45 * windowDimensions.window.height,
                headerHeight: 0,
                headerSize: () => {},
                onEndReached: () => {
                  return this.setState({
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
                tabTextStyle: isDarkMode
                  ? styles.darkTabText
                  : styles.lightTabText,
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

  const ConnectedComicDetailScreen = reactRedux.connect(
    (state) => ({
      Detail: state.Detail,
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      detail: detailActions.detail,
    }
  )(ComicDetailScreen);
  e.default = ConnectedComicDetailScreen;
}
