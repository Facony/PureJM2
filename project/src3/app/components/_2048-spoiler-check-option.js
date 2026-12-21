/*!
 * module 2048
 * deps: [1,155,156,157,159,162,55,2,810,718,825,729,1427,651]
 */
export default function __module_2048__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Icon = interopDefault(r(d[8])).default,
    windowDimensions = interopDefault(r(d[9])).default,
    navigation = r(d[10]),
    colors = r(d[11]).colors,
    CheckBox = interopDefault(r(d[12])).default,
    lang = r(d[13]).lang;

  var styles = ReactNative.StyleSheet.create({
    header: {
      zIndex: 2,
      backgroundColor: colors.main,
      width: windowDimensions.window.width,
      height: 45,
      flexDirection: "row",
      justifyContent: "space-between",
      paddingLeft: 5,
      paddingRight: 7,
    },
    headerLeft: {
      paddingTop: 10,
      paddingRight: 15,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
    },
    headerTitle: {
      justifyContent: "center",
    },
    headerRight: {
      justifyContent: "center",
      width: "15%",
    },
    headerRightText: {
      color: colors.secondary,
      paddingLeft: 15,
      paddingTop: 10,
      paddingRight: 5,
      paddingBottom: 10,
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
      textAlign: "right",
    },
  });

  // 自定义页面顶部栏：返回按钮、标题、可选“有劇透”复选框及右侧按钮。
  class PageHeaderBar extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        checkBoxValue: false,
      };
      this.onChangeCheck = () => {
        var previousValue = this.state.checkBoxValue;
        this.setState(
          {
            checkBoxValue: !previousValue,
          },
          () => {
            if (!previousValue) {
              this.props.setSpoiled("2");
            }
            if (previousValue) {
              this.props.setSpoiled("1");
            }
          }
        );
      };
    }

    render() {
      var props = this.props;
      var title = props.title;
      var rightButtonFunction = props.rightButtonFunction;
      var rightButtonText = props.rightButtonText;
      var rightButtonIcon = props.rightButtonIcon;
      var rightButtonIconStyle = props.rightButtonIconStyle;
      var headerStyle = props.headerStyle;
      var handleBackButtonClick = props.handleBackButtonClick;
      var checkBox = props.checkBox;
      var checkBoxValue = this.state.checkBoxValue;
      return React.createElement(
        ReactNative.View,
        {
          style: [styles.header, headerStyle != null ? headerStyle : {}],
        },
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: styles.headerLeft,
            onPress: function () {
              if (handleBackButtonClick) {
                handleBackButtonClick();
                setTimeout(function () {
                  return navigation.goBack();
                }, 50);
              } else {
                navigation.goBack();
              }
            },
          },
          React.createElement(Icon, {
            style: {
              marginLeft: 5,
            },
            name: "arrow-left",
            color: "#ececec",
            size: 24,
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: [
              styles.headerTitle,
              {
                width: checkBox ? "50%" : rightButtonFunction ? "75%" : "90%",
              },
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: "white",
              },
              numberOfLines: 1,
            },
            title
          )
        ),
        checkBox &&
          React.createElement(
            React.Fragment,
            null,
            React.createElement(CheckBox, {
              boxType: "square",
              style: {
                marginTop: "auto",
                marginBottom: "auto",
              },
              value: checkBoxValue,
              tintColors: {
                true: "white",
                false: "white",
              },
              onChange: () => this.onChangeCheck(),
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "white",
                  marginTop: "auto",
                  marginBottom: "auto",
                },
              },
              lang("有劇透")
            )
          ),
        rightButtonFunction &&
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: styles.headerRight,
              onPress: function () {
                return rightButtonFunction();
              },
            },
            rightButtonIcon &&
              React.createElement(Icon, {
                size: 24,
                name: "" + rightButtonIcon,
                style: [
                  styles.headerRightText,
                  rightButtonIconStyle != null ? rightButtonIconStyle : {},
                ],
              }),
            rightButtonText &&
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerRightText,
                },
                rightButtonText
              )
          )
      );
    }
  }

  e.default = PageHeaderBar;
}