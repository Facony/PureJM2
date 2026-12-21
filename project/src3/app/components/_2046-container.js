/*!
 * module 2046
 * deps: [1,155,156,157,159,162,55,2,1660,740,810]
 */
export default function __module_2046__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    tabBarStyle = r(d[8]).tabBarStyle,
    PaperComponents = interopDefault(r(d[9])).default,
    Icon = interopDefault(r(d[10])).default;

  var styles = ReactNative.StyleSheet.create({
    unreadBadge: {
      position: "absolute",
      right: 0,
      top: -5,
      backgroundColor: "red",
      width: 18,
      height: 18,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
    },
    unreadTotal: {
      color: "white",
      fontSize: 10,
      fontWeight: "bold",
    },
  });

  // 底部主 Tab 栏：支持图标、文字、选中配色和未读消息角标。
  function BottomTabBar(props) {
    var state = props.state;
    var descriptors = props.descriptors;
    var navigation = props.navigation;
    var textFontSize = props.textFontSize;
    var activeColor = props.activeColor;
    var textActiveColor = props.textActiveColor;
    var inActiveColor = props.inActiveColor;
    var tabStyle = props.tabStyle;
    var animatedStyle = props.animatedStyle;
    var containerStyle = props.containerStyle;
    var tabsStyle = props.tabsStyle;
    var iconSize = props.iconSize;
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(
        PaperComponents.View,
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
          state.routes.map(function (route, index) {
            var options = descriptors[route.key].options;
            var label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                ? options.title
                : route.name;
            var unreadTotal = options.unreadTotal != null ? options.unreadTotal : 0;
            var isFocused = state.index === index;
            var iconColor = isFocused
              ? activeColor != null
                ? activeColor
                : "#ff7a00"
              : "#8E8E8E";
            var textColor = isFocused
              ? textActiveColor != null
                ? textActiveColor
                : "#ff7a00"
              : inActiveColor != null
              ? inActiveColor
              : "#8E8E8E";
            return React.createElement(
              ReactNative.TouchableOpacity,
              {
                accessibilityRole: "button",
                accessibilityStates: isFocused ? ["selected"] : [],
                accessibilityLabel: options.tabBarAccessibilityLabel,
                testID: options.tabBarTestID,
                onPress: function () {
                  var event = navigation.emit({
                    type: "tabPress",
                    target: route.key,
                  });
                  if (!isFocused && !event.defaultPrevented) {
                    navigation.navigate(route.name);
                  }
                },
                style: tabStyle != null ? tabStyle : tabBarStyle.tab,
                key: index,
              },
              React.createElement(Icon, {
                name: options.icon,
                size: iconSize != null ? iconSize : 20,
                color: iconColor,
                solid: true,
              }),
              unreadTotal > 0 &&
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.unreadBadge,
                  },
                  React.createElement(
                    PaperComponents.Text,
                    {
                      style: styles.unreadTotal,
                    },
                    unreadTotal > 99 ? "99+" : unreadTotal
                  )
                ),
              React.createElement(
                PaperComponents.Text,
                {
                  style: {
                    color: textColor,
                    fontSize: textFontSize != null ? textFontSize : 12,
                    paddingTop: 4,
                  },
                },
                label
              )
            );
          })
        )
      )
    );
  }

  e.default = BottomTabBar;
}