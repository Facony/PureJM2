/*!
 * module 1652
 * deps: [1,58,155,156,157,159,162,55,2,1653,1429,808,1659,651,729]
 */
export default function __module_1652__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const CommentsList = interopDefault(r(d[9])).default;
  const TabViewModule = r(d[10]);
  const HeaderBar = interopDefault(r(d[11])).default;
  const CustomTabBar = interopDefault(r(d[12])).default;
  const lang = r(d[13]).lang;
  const colors = r(d[14]).colors;
  const Tabs = TabViewModule.Tabs;
  const Tab = TabViewModule.Tab;

  const TAB_BASE_PROPS = {
    tabStyle: {
      paddingLeft: 10,
      paddingRight: 10,
    },
    textStyle: {
      color: "white",
    },
    activeTextStyle: {
      color: "white",
    },
  };

  // 讨论区主页：全部 / 漫画评论 / 闲聊大厅三个 Tab，并处理页面聚焦时的状态栏与模糊状态。
  class CommentsTabsScreen extends React.Component {
    constructor(props) {
      super(props);
      this.scroll = new ReactNative.Animated.Value(0);
      this.state = {
        showStatusBar: true,
        showNewThemeModal: false,
        currentIndex: 0,
        isBlur: false,
      };
    }

    componentDidMount() {
      this._isMounted = true;
      const navigation = this.props.navigation;
      this._unsubscribe = navigation.addListener("focus", () => {
        this.setState(
          {
            showStatusBar: !this.state.showStatusBar,
            isBlur: false,
          },
          () => {
            setTimeout(() => {
              this.setState({
                showStatusBar: !this.state.showStatusBar,
              });
            }, 50);
          }
        );
      });
      this._onBlur = navigation.addListener("blur", () => {
        if (this._isMounted) {
          this.setState({
            isBlur: true,
          });
        }
      });
    }

    componentWillUnmount() {
      this._unsubscribe();
      this._onBlur();
      this._isMounted = false;
    }

    render() {
      const isDarkMode = g.darkMode === "1";
      const showStatusBar = this.state.showStatusBar;
      if (this.state.isBlur) {
        return null;
      }
      const tabStyle = [
        {
          flex: 1,
          paddingTop: 10,
        },
        isDarkMode
          ? {
              backgroundColor: colors.primaryDark,
            }
          : {},
      ];
      const rulesHeader = React.createElement(
        ReactNative.View,
        {
          style: [
            {
              padding: 10,
            },
            isDarkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style: isDarkMode
              ? {
                  color: colors.textPrimaryDark,
                }
              : {},
          },
          lang("請遵守"),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: colors.secondary,
              },
            },
            lang("《社群規範》")
          ),
          lang(
            "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
          )
        )
      );
      const commentsTabs = [
        {
          heading: lang("顯示全部"),
          mode: "all",
          hideFooter: true,
          commentOpenModal: false,
        },
        {
          heading: lang("漫畫評論"),
          mode: "manhua",
          hideFooter: true,
          commentOpenModal: false,
        },
        {
          heading: lang("閒聊大廳"),
          mode: "chat",
          hideFooter: false,
          listHeaderComponent: rulesHeader,
        },
      ];
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
          },
        },
        showStatusBar &&
          React.createElement(ReactNative.StatusBar, {
            backgroundColor: colors.main,
            translucent: true,
            barStyle: "light-content",
            hidden: false,
          }),
        React.createElement(HeaderBar, {
          backgroundOpacity: colors.main,
        }),
        React.createElement(
          Tabs,
          {
            locked: true,
            onChangeTab: (tab) => {
              this.setState({
                currentIndex: tab.i,
              });
            },
            renderTabBar: () =>
              React.createElement(CustomTabBar, {
                textFontSize: 14,
                containerStyle: {
                  marginTop: 45,
                  height: 45,
                },
                inActiveColor: "white",
                activeType: "underline",
                activeStyle: {
                  width: "100%",
                  height: 3,
                  borderRadius: 0,
                },
                tabsStyle: {
                  paddingTop: 3,
                  paddingBottom: 3,
                  flexDirection: "row",
                },
              }),
          },
          commentsTabs.map((config, index) =>
            React.createElement(
              Tab,
              Object.assign(
                {
                  key: index,
                  heading: config.heading,
                },
                TAB_BASE_PROPS,
                {
                  style: tabStyle,
                }
              ),
              React.createElement(CommentsList, {
                listHeaderComponent: config.listHeaderComponent,
                hideFooter: config.hideFooter,
                mode: config.mode,
                commentOpenModal: config.commentOpenModal,
              })
            )
          )
        )
      );
    }
  }

  e.default = CommentsTabsScreen;
}
