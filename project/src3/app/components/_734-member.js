/*!
 * module 734
 * deps: [1,155,156,157,159,162,55,735,2,803,1652,1661,1871,2041,2043,651,2046,729,410]
 */
export default function __module_734__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    materialTopTabs = r(d[7]),
    ReactNative = r(d[8]),
    HomeScreen = interopDefault(r(d[9])).default,
    ForumScreen = interopDefault(r(d[10])).default,
    CategoriesScreen = interopDefault(r(d[11])).default,
    MemberScreen = interopDefault(r(d[12])).default,
    lang = r(d[15]).lang,
    BottomTabBar = interopDefault(r(d[16])).default,
    colors = r(d[17]).colors,
    reactRedux = r(d[18]);

  var TopTabNavigator = materialTopTabs.createMaterialTopTabNavigator();
  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop: "android" === ReactNative.Platform.OS ? ReactNative.StatusBar.currentHeight : 0,
    },
  });

  // 主界面：底部 Tab 导航（首页、分类、游戏、小电影、讨论区、个人中心）。
  class MainTabs extends React.PureComponent {
    constructor(props) {
      super(props);
      this.scrollableTabView = {};
      this.state = {};
    }

    componentDidMount() {}

    render() {
      var Notifications = this.props.Notifications;
      var Member = this.props.Member;
      var unreadFollow =
        Notifications == null ||
        Notifications.notifications == null
          ? undefined
          : Notifications.notifications.comic_follow;
      var unreadNotice =
        Notifications == null ||
        Notifications.notifications == null
          ? undefined
          : Notifications.notifications.site_notice;
      var unreadTotal = unreadFollow + unreadNotice || 0;
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
          forceInset: {
            top: "never",
          },
        },
        React.createElement(
          TopTabNavigator.Navigator,
          {
            lazy: true,
            tabBarPosition: "bottom",
            swipeEnabled: false,
            removeClippedSubviews: false,
            tabBar: function (tabBarProps) {
              return React.createElement(BottomTabBar, tabBarProps);
            },
          },
          React.createElement(TopTabNavigator.Screen, {
            name: "Home",
            options: {
              title: lang("首頁"),
              icon: "home",
            },
            component: HomeScreen,
          }),
          React.createElement(TopTabNavigator.Screen, {
            name: "Categories",
            options: {
              title: lang("分類"),
              icon: "layer-group",
            },
            component: CategoriesScreen,
          }),
          React.createElement(TopTabNavigator.Screen, {
            name: "Games",
            options: {
              title: lang("遊戲"),
              icon: "gamepad",
            },
            component: function () {
              return null;
            },
          }),
          React.createElement(TopTabNavigator.Screen, {
            name: "Video",
            options: {
              title: lang("小電影"),
              icon: "video",
            },
            component: function () {
              return null;
            },
          }),
          React.createElement(TopTabNavigator.Screen, {
            name: "Forum",
            options: {
              title: lang("討論區"),
              icon: "comment-dots",
            },
            component: ForumScreen,
          }),
          React.createElement(TopTabNavigator.Screen, {
            name: "Member",
            options: {
              title: lang("個人中心"),
              icon: "user-circle",
              unreadTotal: Member.isLogin ? unreadTotal : 0,
            },
            component: MemberScreen,
          })
        )
      );
    }
  }

  var ConnectedMainTabs = reactRedux.connect(function (state) {
    return {
      Notifications: state.Notifications,
      Member: state.Member,
    };
  })(MainTabs);
  e.default = ConnectedMainTabs;
}