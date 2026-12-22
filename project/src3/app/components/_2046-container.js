/*!
 * module 2046
 * deps: [1,155,156,157,159,162,55,2,1660,740,810]
 */
export default function __module_2046__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const tabBarStyle = r(d[8]).tabBarStyle;
  const PaperComponents = interopDefault(r(d[9])).default;
  const Icon = interopDefault(r(d[10])).default;

  const styles = ReactNative.StyleSheet.create({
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
  const BottomTabBar = (props) => {
    const state = props.state;
    const descriptors = props.descriptors;
    const navigation = props.navigation;
    const textFontSize = props.textFontSize;
    const activeColor = props.activeColor;
    const textActiveColor = props.textActiveColor;
    const inActiveColor = props.inActiveColor;
    const tabStyle = props.tabStyle;
    const animatedStyle = props.animatedStyle;
    const containerStyle = props.containerStyle;
    const tabsStyle = props.tabsStyle;
    const iconSize = props.iconSize;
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
          state.routes.map((route, index) => {
            const options = descriptors[route.key].options;
            const label =
              options.tabBarLabel !== undefined
                ? options.tabBarLabel
                : options.title !== undefined
                ? options.title
                : route.name;
            const unreadTotal =
              options.unreadTotal != null ? options.unreadTotal : 0;
            const isFocused = state.index === index;
            const iconColor = isFocused
              ? activeColor != null
                ? activeColor
                : "#ff7a00"
              : "#8E8E8E";
            const textColor = isFocused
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
                onPress: () => {
                  const event = navigation.emit({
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
  };

  e.default = BottomTabBar;
}
