/*!
 * module 1659
 * deps: [1,155,156,157,159,162,55,2,810,1660,69]
 */
export default function __module_1659__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const Icon = interopDefault(r(d[8])).default;
  const tabBarStyle = r(d[9]).tabBarStyle;
  const PropTypes = interopDefault(r(d[10])).default;

  // 自定义 Tab 栏：支持图标、文字、下划线指示器和动画容器样式。
  class CustomTabBar extends React.PureComponent {
    setAnimationValue() {}

    componentDidMount() {}

    renderTab(route, index) {
      const props = this.props;
      const activeType = props.activeType;
      const activeStyle = props.activeStyle;
      const activeColor = props.activeColor;
      const textActiveColor = props.textActiveColor;
      const inActiveColor = props.inActiveColor;
      const textFontSize = props.textFontSize;
      const tabStyle = props.tabStyle;
      const routes = props.routes;
      const navigationState = props.navigationState;
      const activeTab = props.activeTab;
      const selectedIndex =
        activeTab != null ? activeTab : navigationState.index;
      const iconColor =
        selectedIndex === index
          ? activeColor != null
            ? activeColor
            : "#ff7a00"
          : "#8E8E8E";
      const textColor =
        selectedIndex === index
          ? textActiveColor != null
            ? textActiveColor
            : "#ff7a00"
          : inActiveColor != null
          ? inActiveColor
          : "#8E8E8E";
      return React.createElement(
        ReactNative.TouchableOpacity,
        {
          key: index,
          onPress: () => this.props.goToPage(routes ? route.key : index),
          style: [tabStyle != null ? tabStyle : tabBarStyle.tab],
        },
        React.createElement(
          ReactNative.View,
          {
            style: tabBarStyle.item,
          },
          this.props.tabIcons &&
            React.createElement(Icon, {
              name: this.props.tabIcons[index],
              size: 20,
              color: iconColor,
              solid: true,
            }),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: textColor,
                fontSize: textFontSize != null ? textFontSize : 12,
                paddingTop: 4,
              },
            },
            routes ? route.title : route
          ),
          activeType &&
            activeType === "underline" &&
            React.createElement(ReactNative.View, {
              style: [
                {
                  width: 20,
                  height: 4,
                  borderRadius: 10,
                  backgroundColor: iconColor,
                  flexDirection: "column",
                  marginTop: 10,
                  opacity: this.props.activeTab === index ? 1 : 0,
                },
                activeStyle != null ? activeStyle : {},
              ],
            })
        )
      );
    }

    render() {
      const props = this.props;
      const containerStyle = props.containerStyle;
      const animatedStyle = props.animatedStyle;
      const tabsStyle = props.tabsStyle;
      const tabs = props.tabs;
      const routes = props.routes;
      return React.createElement(
        ReactNative.Animated.View,
        {
          style: [
            tabBarStyle.container,
            containerStyle != null ? containerStyle : {},
            animatedStyle != null ? animatedStyle : {},
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: tabsStyle != null ? tabsStyle : tabBarStyle.tabs,
          },
          routes
            ? routes.map((route, index) => this.renderTab(route, index))
            : tabs.map((tab, index) => this.renderTab(tab, index))
        )
      );
    }
  }

  CustomTabBar.propTypes = {
    goToPage: PropTypes.func,
    activeTab: PropTypes.number,
    tabs: PropTypes.array,
    tabNames: PropTypes.array,
    tabIcons: PropTypes.array,
  };
  e.default = CustomTabBar;
}
