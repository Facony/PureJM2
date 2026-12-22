/*!
 * module 734
 * deps: [1,55,735,2,803,1652,1661,1871,651,2046,729,410]
 */
export default function __module_734__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const materialTopTabs = r(d[2]);
  const ReactNative = r(d[3]);
  const HomeScreen = interopDefault(r(d[4])).default;
  const ForumScreen = interopDefault(r(d[5])).default;
  const CategoriesScreen = interopDefault(r(d[6])).default;
  const MemberScreen = interopDefault(r(d[7])).default;
  const lang = r(d[8]).lang;
  const BottomTabBar = interopDefault(r(d[9])).default;
  const colors = r(d[10]).colors;
  const reactRedux = r(d[11]);

  const TopTabNavigator = materialTopTabs.createMaterialTopTabNavigator();
  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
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
      const Notifications = this.props.Notifications;
      const Member = this.props.Member;
      const unreadFollow =
        Notifications == null || Notifications.notifications == null
          ? undefined
          : Notifications.notifications.comic_follow;
      const unreadNotice =
        Notifications == null || Notifications.notifications == null
          ? undefined
          : Notifications.notifications.site_notice;
      const unreadTotal = unreadFollow + unreadNotice || 0;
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
            tabBar: (tabBarProps) =>
              React.createElement(BottomTabBar, tabBarProps),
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
            component: () => null,
          }),
          React.createElement(TopTabNavigator.Screen, {
            name: "Video",
            options: {
              title: lang("小電影"),
              icon: "video",
            },
            component: () => null,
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

  const ConnectedMainTabs = reactRedux.connect((state) => ({
    Notifications: state.Notifications,
    Member: state.Member,
  }))(MainTabs);
  e.default = ConnectedMainTabs;
}
