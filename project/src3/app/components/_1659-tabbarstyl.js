/*!
 * module 1659
 * deps: [1,155,156,157,159,162,55,2,810,1660,69]
 */
export default function __module_1659__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Icon = interopDefault(r(d[8])).default,
    tabBarStyle = r(d[9]).tabBarStyle,
    PropTypes = interopDefault(r(d[10])).default;

  // 自定义 Tab 栏：支持图标、文字、下划线指示器和动画容器样式。
  class CustomTabBar extends React.PureComponent {
    setAnimationValue() {}

    componentDidMount() {}

    renderTab(route, index) {
      var self = this;
      var props = this.props;
      var activeType = props.activeType;
      var activeStyle = props.activeStyle;
      var activeColor = props.activeColor;
      var textActiveColor = props.textActiveColor;
      var inActiveColor = props.inActiveColor;
      var textFontSize = props.textFontSize;
      var tabStyle = props.tabStyle;
      var routes = props.routes;
      var navigationState = props.navigationState;
      var activeTab = props.activeTab;
      var selectedIndex = activeTab != null ? activeTab : navigationState.index;
      var iconColor =
        selectedIndex === index
          ? activeColor != null
            ? activeColor
            : "#ff7a00"
          : "#8E8E8E";
      var textColor =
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
          onPress: function () {
            return self.props.goToPage(routes ? route.key : index);
          },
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
      var self = this;
      var props = this.props;
      var containerStyle = props.containerStyle;
      var animatedStyle = props.animatedStyle;
      var tabsStyle = props.tabsStyle;
      var tabs = props.tabs;
      var routes = props.routes;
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
            ? routes.map(function (route, index) {
                return self.renderTab(route, index);
              })
            : tabs.map(function (tab, index) {
                return self.renderTab(tab, index);
              })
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