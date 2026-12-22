/*!
 * module 2259
 * deps: [1,55,2,810,729,651,1629,2165]
 */
export default function __module_2259__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const Icon = interopDefault(r(d[3])).default;
  const lang = r(d[5]).lang;
  const AdBanner = interopDefault(r(d[6])).default;
  const { styles } = r(d[7]);

  // 漫画阅读器图源切换弹窗渲染：关闭按钮、广告、快速通道与图源列表。
  const renderReaderSourceModal = ({
    ctx,
    isVisible,
    Setting,
    express,
    currentShunt,
    appShunts,
  }) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.centeredView,
      },
      React.createElement(
        ReactNative.Modal,
        {
          animationType: "slide",
          transparent: true,
          visible: isVisible,
        },
        React.createElement(
          ReactNative.View,
          {
            style: styles.modalView,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                width: "100%",
                flexDirection: "row-reverse",
              },
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                title: "Hide modal",
                onPress: () =>
                  ctx.setState({
                    isVisible: false,
                  }),
              },
              React.createElement(Icon, {
                style: {
                  alignSelf: "flex-start",
                  padding: 10,
                },
                name: "times",
                size: 20,
                color: "white",
              })
            )
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                styles.modalText,
                {
                  marginTop: -30,
                },
              ],
            },
            lang("切換圖源")
          ),
          React.createElement(
            ReactNative.ScrollView,
            {
              style: {
                width: "100%",
                marginVertical: 10,
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  marginLeft: "auto",
                  marginRight: "auto",
                  marginBottom: 20,
                },
              },
              React.createElement(AdBanner, {
                width: 300,
                height: 250,
                group: "app_speed",
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: 300,
                  marginLeft: "auto",
                  marginRight: "auto",
                },
              },
              Boolean(Setting.info.is_cn) &&
                React.createElement(
                  ReactNative.TouchableHighlight,
                  {
                    style: {
                      marginBottom: 10,
                    },
                    onPress: ctx.expressWay,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.optionsButton,
                        ctx.state.express === "on"
                          ? styles.optionsActiveButton
                          : {},
                      ],
                    },
                    lang("快速通道")
                  )
                ),
              appShunts &&
                appShunts.map((shunt, index) =>
                  React.createElement(
                    ReactNative.TouchableHighlight,
                    {
                      key: index,
                      style: {
                        marginBottom: 10,
                      },
                      onPress: () => ctx.onChangeValue(shunt.key),
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.optionsButton,
                          shunt.key === currentShunt && express === "off"
                            ? styles.optionsActiveButton
                            : {},
                        ],
                      },
                      shunt.title
                    )
                  )
                )
            )
          )
        )
      )
    );

  e.renderReaderSourceModal = renderReaderSourceModal;
}
