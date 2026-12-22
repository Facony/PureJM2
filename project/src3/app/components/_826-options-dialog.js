/*!
 * module 826
 * deps: [1,155,156,157,159,162,55,2,810,827,729,852,718,651]
 */
export default function __module_826__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const Icon = interopDefault(r(d[8])).default;
  const Modal = interopDefault(r(d[9])).default;
  const colors = r(d[10]).colors;
  const HtmlContent = interopDefault(r(d[11])).default;
  const windowDimensions = interopDefault(r(d[12])).default;
  const lang = r(d[13]).lang;

  const styles = ReactNative.StyleSheet.create({
    mainContainer: {
      backgroundColor: colors.main,
      maxHeight: "90%",
      borderRadius: 3,
      justifyContent: "center",
      alignItems: "center",
    },
    mainTitle: {
      color: "white",
      fontSize: 18,
      textAlign: "center",
      fontWeight: "bold",
    },
    closeBtn: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 15,
      zIndex: 99,
    },
    optionsButton: {
      backgroundColor: "transparent",
      color: "white",
      padding: 10,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: colors.secondary,
      overflow: "hidden",
    },
    optionsActiveButton: {
      backgroundColor: colors.secondary,
    },
    confirmButton: {
      backgroundColor: colors.secondary,
      color: "white",
      paddingHorizontal: 20,
      paddingVertical: 5,
      borderRadius: 3,
      borderWidth: 1,
      borderColor: colors.secondary,
      overflow: "hidden",
    },
  });

  // 通用选项弹窗：支持选项快选、标题/内容文本、HTML 内容及确认/取消按钮。
  class OptionsDialog extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        currentValue: "",
        ignoreConfirm:
          props.ignoreConfirm != null && props.ignoreConfirm,
      };
      this.onChangeValue = (value) => {
        if (this.state.ignoreConfirm) {
          this.setState({
            currentValue: value,
          });
          this.props.confirmCallback(value);
          this.props.toggleModal();
        } else {
          this.setState({
            currentValue: value,
          });
        }
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this.setState({
        currentValue: this.props.currentValue,
      });
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    componentDidUpdate(prevProps) {
      if (
        prevProps.currentValue !== this.props.currentValue &&
        this.state.currentValue !== this.props.currentValue &&
        this._isMounted
      ) {
        this.setState({
          currentValue: this.props.currentValue,
        });
      }
    }

    render() {
      const props = this.props;
      const isModalVisible = props.isModalVisible;
      const containerStyle = props.containerStyle;
      const titleStyle = props.titleStyle;
      const toggleModal = props.toggleModal;
      const options = props.options;
      const confirmCallback = props.confirmCallback;
      const confirmText = props.confirmText;
      const cancelText = props.cancelText;
      const title = props.title;
      const content = props.content;
      const type = props.type;
      const currentValue = this.state.currentValue;
      const isHtml = type && type === "html";
      return React.createElement(
        Modal,
        {
          isVisible: isModalVisible,
          onSwipeComplete: this.close,
          useNativeDriver: true,
        },
        React.createElement(
          ReactNative.View,
          {
            style: [
              styles.mainContainer,
              containerStyle != null ? containerStyle : {},
            ],
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: toggleModal,
              style: styles.closeBtn,
            },
            React.createElement(Icon, {
              name: "times",
              size: 20,
              color: isHtml ? "black" : "white",
            })
          ),
          title &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  padding: 15,
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.mainTitle,
                    titleStyle != null ? titleStyle : {},
                  ],
                },
                title
              )
            ),
          options &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginVertical: 10,
                  flexWrap: "wrap",
                  paddingHorizontal: 20,
                  justifyContent: "center",
                },
              },
              options.map((option, index) =>
                React.createElement(
                  ReactNative.TouchableHighlight,
                  {
                    key: index,
                    style: {
                      margin: 5,
                    },
                    onPress: () => this.onChangeValue(option.key),
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.optionsButton,
                        option.key === currentValue
                          ? styles.optionsActiveButton
                          : {},
                      ],
                    },
                    option.title
                  )
                )
              )
            ),
          isHtml
            ? React.createElement(
                ReactNative.ScrollView,
                {
                  style: {
                    flexGrow: 1,
                  },
                  contentContainerStyle: {
                    padding: 20,
                  },
                },
                React.createElement(HtmlContent, {
                  source: content,
                  contentWidth: 0.9 * windowDimensions.window.width - 40,
                })
              )
            : content &&
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      padding: 20,
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        {
                          color: "white",
                        },
                      ],
                    },
                    content
                  )
                ),
          type !== "html" &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginVertical: 15,
                },
              },
              !this.state.ignoreConfirm &&
                React.createElement(
                  ReactNative.TouchableHighlight,
                  {
                    style: {
                      marginHorizontal: 5,
                    },
                    onPress: () => confirmCallback(currentValue),
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.confirmButton,
                        cancelText
                          ? {
                              backgroundColor: "transparent",
                            }
                          : {},
                      ],
                    },
                    confirmText != null ? confirmText : lang("確認")
                  )
                ),
              cancelText &&
                React.createElement(
                  ReactNative.TouchableHighlight,
                  {
                    style: {
                      marginHorizontal: 5,
                    },
                    onPress: toggleModal,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.confirmButton,
                    },
                    cancelText != null ? cancelText : lang("取消")
                  )
                )
            )
        )
      );
    }
  }

  e.default = OptionsDialog;
}