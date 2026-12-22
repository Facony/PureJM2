/*!
 * module 1871
 * deps: [1,155,156,157,159,162,55,2,1872,410,731,1425,1918,729,718,1919,2017,2021,2022,2024,2025,2033,2035,2037,2038,2039,1629,730,650,805,651,1635,2223,2224,2225,2226]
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
  const LoadingSpinner = interopDefault(r(d[29])).default;
  const lang = r(d[30]).lang;
  const SignListModal = interopDefault(r(d[31])).default;

  const { styles } = r(d[32]);
  const {
    toggleStatusBar,
    setIsDragging,
    openSignList,
    toggleModal,
    initData,
    onRefresh,
    logoutRefresh,
  } = r(d[33]);
  const { renderContent, renderHeader } = r(d[34]);
  const { didMount, willUnmount, didUpdate } = r(d[35]);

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
      this.toggleStatusBar = () => toggleStatusBar(this);
      this.setIsDragging = (isDragging) => setIsDragging(this, isDragging);
      this.openSignList = () => openSignList(this);
      this.toggleModal = () => toggleModal(this);
      this.initData = () => initData(this);
      this.onRefresh = () => onRefresh(this);
      this.logoutRefresh = () => logoutRefresh(this);
      this.renderContent = renderContent;
      this.renderHeader = () => renderHeader(this);
    }

    componentDidMount() {
      didMount(this);
    }

    componentWillUnmount() {
      willUnmount(this);
    }

    componentDidUpdate() {
      didUpdate(this);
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
