/*!
 * module 1871
 * deps: [1,155,156,157,159,162,55,2,1872,410,731,1425,1918,729,718,1919,2017,2021,2022,2024,2025,2033,2035,2037,2038,2039,1629,730,650,805,651,1635]
 */
export default function __module_1871__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const ParallaxView = interopDefault(r(d[8])).default;
  const reactRedux = r(d[9]);
  const memberActions = r(d[10]);
  const favoriteActions = r(d[11]);
  const memberStyle = r(d[12]).memberStyle;
  const colors = r(d[13]).colors;
  const windowDimensions = interopDefault(r(d[14])).default;
  const MemberHeader = interopDefault(r(d[15])).default;
  const FavoriteList = interopDefault(r(d[16])).default;
  const FavoriteTags = interopDefault(r(d[17])).default;
  const NotificationsScreen = interopDefault(r(d[18])).default;
  const FollowingSerial = interopDefault(r(d[19])).default;
  const AchievementsScreen = interopDefault(r(d[20])).default;
  const SignActivity = interopDefault(r(d[21])).default;
  const History = interopDefault(r(d[22])).default;
  const CommentHistory = interopDefault(r(d[23])).default;
  const UserProfile = interopDefault(r(d[24])).default;
  const SettingsScreen = interopDefault(r(d[25])).default;
  const AdBanner = interopDefault(r(d[26])).default;
  const FastImage = interopDefault(r(d[27])).default;
  const endpoints = r(d[28]);
  const LoadingSpinner = interopDefault(r(d[29])).default;
  const lang = r(d[30]).lang;
  const SignListModal = interopDefault(r(d[31])).default;

  const styles = ReactNative.StyleSheet.create({
    headerWrapper: {
      width: windowDimensions.window.width,
      height: 79,
      backgroundColor: "#323232",
      justifyContent: "center",
      alignItems: "center",
    },
    headerTextContainer: {
      flexDirection: "row",
      marginLeft: 15,
      marginTop: 10,
    },
    headerText: {
      fontSize: 13,
      color: "white",
    },
    headerTextBold: {
      fontSize: 13,
      color: "white",
      fontWeight: "bold",
    },
    headerTextSecondary: {
      fontSize: 13,
      color: colors.secondary,
    },
    headerBadgeContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginTop: 5,
    },
    headerBadge: {
      width: 20,
      height: 20,
      alignSelf: "center",
      marginRight: 7,
    },
    tabText: {
      fontSize: 14,
      lineHeight: 18,
      paddingHorizontal: 12,
      paddingVertical: 8,
      color: "white",
    },
    tabTextContainerStyle: {
      backgroundColor: "transparent",
      borderTopLeftRadius: 7,
      borderTopRightRadius: 7,
    },
    tabTextContainerActiveStyle: {
      backgroundColor: "#232323",
      borderBottomWidth: 3,
      borderBottomColor: colors.secondary,
      borderStyle: "solid",
    },
    tabsWrapper: {
      paddingVertical: 10,
    },
    unreadBadge: {
      backgroundColor: "red",
      width: 25,
      height: 25,
      borderRadius: 15,
      justifyContent: "center",
      alignItems: "center",
      marginLeft: 5,
    },
    unreadText: {
      color: "white",
      fontSize: 12,
      fontWeight: "bold",
    },
  });

  // 会员中心页：顶部会员信息视差区 + 收藏/标签/信箱/连载/成就/签到/纪录/资料/设置多个 Tab。
  class MemberCenterScreen extends React.Component {
    constructor(props) {
      super(props);
      this.parallax = React.createRef();
      this.state = {
        showStatusBar: true,
        isRefreshing: false,
        scroll: new ReactNative.Animated.Value(0),
        favOnEnd: false,
        isDragging: false,
        signListVisible: false,
        logoutRefreshing: false,
      };
      this.toggleStatusBar = () => {
        this.setState(
          {
            showStatusBar: !this.state.showStatusBar,
          },
          () => {
            setTimeout(() => {
              this.setState({
                showStatusBar: !this.state.showStatusBar,
              });
            }, 50);
          }
        );
      };
      this.setIsDragging = (isDragging) => {
        this.setState({
          isDragging,
        });
      };
      this.openSignList = () => {
        this.setState({
          signListVisible: true,
        });
      };
      this.toggleModal = () => {
        this.setState({
          signListVisible: !this.state.signListVisible,
        });
      };
      this.initData = () => {
        const login = this.props.login;
        ReactNative.AsyncStorage.getItem("loginInfo").then((stored) => {
          if (stored) {
            const loginInfo = JSON.parse(stored);
            login(endpoints.API_MEMBER_LOGIN, loginInfo, true);
          }
        });
      };
      this.onRefresh = () => {
        this.setState(
          {
            isRefreshing: true,
          },
          () => {
            this.initData();
            setTimeout(() => {
              this.setState({
                isRefreshing: false,
              });
            }, 500);
          }
        );
      };
      this.logoutRefresh = () => {
        this.setState(
          {
            logoutRefreshing: true,
          },
          () => {
            setTimeout(() => {
              this.setState({
                logoutRefreshing: false,
              });
            }, 500);
          }
        );
      };
      this.renderContent = (ContentComponent, contentProps = {}) => {
        const backgroundColor =
          g.darkMode === "1"
            ? {
                backgroundColor: colors.backgroundDark,
              }
            : {
                backgroundColor: "#ececec",
              };
        return React.createElement(
          ReactNative.View,
          {
            style: [
              backgroundColor,
              {
                flex: 1,
              },
            ],
          },
          React.createElement(ContentComponent, contentProps)
        );
      };
      this.renderHeader = () => {
        const props = this.props;
        const Member = props.Member;
        const Setting = props.Setting;
        const headerOpacity = this.state.scroll.interpolate({
          inputRange: [0, 50, 100],
          outputRange: [0, 0, 1],
          extrapolate: "clamp",
          useNativeDriver: false,
        });
        return React.createElement(
          ReactNative.View,
          {
            style: styles.headerWrapper,
          },
          React.createElement(
            ReactNative.Animated.View,
            {
              style: {
                opacity: headerOpacity,
              },
            },
            Member.isLogin
              ? React.createElement(
                  ReactNative.View,
                  {
                    style: memberStyle.headerPersonRow,
                  },
                  React.createElement(ReactNative.Image, {
                    source: {
                      uri:
                        Setting.info.img_host +
                        "/media/users/" +
                        Member.memberInfo.photo,
                    },
                    style: memberStyle.headerPersonRowAvatar,
                    resizeMode: "cover",
                  }),
                  React.createElement(
                    ReactNative.View,
                    null,
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.headerTextContainer,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.headerText,
                        },
                        lang("Hi！")
                      ),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.headerTextBold,
                        },
                        Member.memberInfo.username + " · "
                      ),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.headerTextSecondary,
                        },
                        Member.memberInfo.level_name
                      )
                    ),
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.headerBadgeContainer,
                      },
                      Member.memberInfo.badges &&
                        Member.memberInfo.badges.map((badge, index) =>
                          React.createElement(FastImage, {
                            key: index,
                            source: {
                              uri: Setting.info.img_host + badge.content,
                            },
                            style: styles.headerBadge,
                          })
                        )
                    )
                  )
                )
              : React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                    },
                  },
                  lang("請先登入")
                )
          )
        );
      };
    }

    componentDidMount() {
      this.state.scroll.addListener((event) => {
        const value = event.value;
        return (this._value = value);
      });
      const nav = this.props.navigation;
      this._unsubscribe = nav.addListener("focus", this.toggleStatusBar);
      if (!this.props.Member.isLogin) {
        this.initData();
      }
      const Notifications = this.props.Notifications;
      const followCount =
        Notifications == null || Notifications.notifications == null
          ? undefined
          : Notifications.notifications.comic_follow;
      const noticeCount =
        Notifications == null || Notifications.notifications == null
          ? undefined
          : Notifications.notifications.site_notice;
      const unreadCount = followCount + noticeCount || 0;
      setTimeout(() => {
        if (unreadCount > 0) {
          this.stickyParallax.goToPage(2);
        }
      }, 1000);
    }

    componentWillUnmount() {
      this._unsubscribe();
    }

    componentDidUpdate() {
      if (this.parallax != null) {
        this.parallax.setNativeProps({
          scrollEnabled: !this.state.isDragging,
        });
      }
    }

    render() {
      const state = this.state;
      const showStatusBar = state.showStatusBar;
      const scroll = state.scroll;
      const isDragging = state.isDragging;
      const signListVisible = state.signListVisible;
      const isRefreshing = state.isRefreshing;
      const logoutRefreshing = state.logoutRefreshing;
      const props = this.props;
      const Member = props.Member;
      const Setting = props.Setting;
      const Logout = props.Logout;
      const Notifications = props.Notifications;
      const followCount =
        Notifications == null || Notifications.notifications == null
          ? undefined
          : Notifications.notifications.comic_follow;
      const noticeCount =
        Notifications == null || Notifications.notifications == null
          ? undefined
          : Notifications.notifications.site_notice;
      const unreadCount = followCount + noticeCount || 0;
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              backgroundColor: colors.primary,
            },
          },
          showStatusBar &&
            React.createElement(ReactNative.StatusBar, {
              backgroundColor: "#323232",
              translucent: true,
              barStyle: "light-content",
              hidden: false,
            }),
          logoutRefreshing
            ? React.createElement(LoadingSpinner, null)
            : React.createElement(ParallaxView, {
                snapToEdge: false,
                onRef: (ref) => {
                  this.stickyParallax = ref;
                },
                scrollRef: (ref) => {
                  this.parallax = ref;
                },
                foreground: React.createElement(MemberHeader, {
                  Member,
                  Setting,
                  Logout,
                  isRefreshing,
                  refreshData: this.onRefresh,
                }),
                header: this.renderHeader(),
                parallaxHeight: 300,
                headerHeight: 79,
                headerSize: () => {},
                disableScroll: isDragging,
                bounces: false,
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
                refreshControl:
                  ReactNative.Platform.OS === "android"
                    ? React.createElement(ReactNative.RefreshControl, {
                        refreshing: isRefreshing,
                        onRefresh: this.onRefresh,
                        progressViewOffset: 10,
                      })
                    : null,
                tabs: [
                  {
                    title: lang("我的收藏"),
                    content: this.renderContent(FavoriteList, {
                      favOnEnd: this.state.favOnEnd,
                    }),
                  },
                  {
                    title: lang("標籤收藏"),
                    content: this.renderContent(FavoriteTags),
                  },
                  {
                    content: this.renderContent(NotificationsScreen),
                    icon: React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row",
                          alignItems: "center",
                          paddingHorizontal: 12,
                          paddingVertical: 4,
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            fontSize: 14,
                            lineHeight: 18,
                            color: "white",
                          },
                        },
                        lang("信箱")
                      ),
                      unreadCount > 0 &&
                        Member.isLogin &&
                        React.createElement(
                          ReactNative.View,
                          {
                            style: styles.unreadBadge,
                          },
                          React.createElement(
                            ReactNative.Text,
                            {
                              style: styles.unreadText,
                            },
                            unreadCount > 99 ? "99+" : unreadCount
                          )
                        )
                    ),
                  },
                  {
                    title: lang("追蹤連載"),
                    content: this.renderContent(FollowingSerial),
                  },
                  {
                    title: lang("成就任務"),
                    content: this.renderContent(AchievementsScreen, {
                      _setIsDragging: this.setIsDragging,
                    }),
                  },
                  {
                    title: lang("簽到活動"),
                    content: this.renderContent(SignActivity, {
                      openSignList: this.openSignList,
                    }),
                  },
                  {
                    title: lang("觀看紀錄"),
                    content: this.renderContent(History),
                  },
                  {
                    title: lang("留言紀錄"),
                    content: this.renderContent(CommentHistory),
                  },
                  {
                    title: lang("個人資料"),
                    content: this.renderContent(UserProfile, {
                      Member,
                      Setting,
                    }),
                  },
                  {
                    title: lang("設定"),
                    content: this.renderContent(SettingsScreen, {
                      onRefresh: this.logoutRefresh,
                      Setting,
                    }),
                  },
                ],
                contentContainerStyles:
                  g.darkMode === "1"
                    ? {
                        backgroundColor: colors.primaryDark,
                      }
                    : {},
                tabTextStyle: styles.tabText,
                tabTextContainerStyle: styles.tabTextContainerStyle,
                tabTextContainerActiveStyle: styles.tabTextContainerActiveStyle,
                tabsContainerBackgroundColor: "#323232",
                tabsWrapperStyle: styles.tabsWrapper,
              }),
          React.createElement(SignListModal, {
            isVisible: signListVisible,
            toggleModal: this.toggleModal,
          }),
          !isRefreshing &&
            React.createElement(AdBanner, {
              width: windowDimensions.window.width,
              height: (windowDimensions.window.width / 728) * 90,
              group: "app_member_tab_top",
              isCanClose: true,
            })
        )
      );
    }
  }

  const ConnectedMemberCenterScreen = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Setting: state.Setting,
      Favorite: state.Favorite,
      Notifications: state.Notifications,
    }),
    (dispatch) => ({
      login: (url, params, force) =>
        dispatch(memberActions.login(url, params, force)),
      favorite: (url, params) =>
        dispatch(favoriteActions.favorite(url, params)),
      setMemberInfo: (memberInfo) =>
        dispatch(memberActions.setMemberInfo(memberInfo)),
    })
  )(MemberCenterScreen);
  e.default = ConnectedMemberCenterScreen;
}
