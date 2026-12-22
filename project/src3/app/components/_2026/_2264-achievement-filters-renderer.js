/*!
 * module 2264
 * deps: [55,2,729,651,810,1429]
 */
export default function __module_2264__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const colors = r(d[2]).colors;
  const lang = r(d[3]).lang;
  const Icon = (() => {
    const module = r(d[4]);
    return module && module.default ? module : { default: module };
  })().default;
  const FormComponents = r(d[5]);

  // 成就面板顶部筛选栏：称号/勋章类型选择、我的/全部筛选、完成/取消与编辑/说明按钮。
  const renderAchievementFilters = ({ ctx, isSorting }) =>
    React.createElement(
      ReactNative.View,
      {
        style: {
          flexDirection: "row",
          margin: 5,
        },
      },
      React.createElement(
        FormComponents.Form,
        null,
        React.createElement(
          FormComponents.Picker,
          {
            note: true,
            mode: "dropdown",
            style: {
              width: 100,
            },
            selectedValue: ctx.state.selected,
            onValueChange: ctx.onValueChange.bind(ctx),
          },
          React.createElement(FormComponents.Picker.Item, {
            label: lang("稱號"),
            value: "title",
            key: "title",
          }),
          React.createElement(FormComponents.Picker.Item, {
            label: lang("勳章"),
            value: "badge",
            key: "badge",
          })
        ),
        ReactNative.Platform.OS === "android" &&
          React.createElement(
            ReactNative.Text,
            {
              style: {
                width: "100%",
                height: 60,
                position: "absolute",
                bottom: 0,
                left: 0,
              },
            },
            " "
          )
      ),
      React.createElement(
        FormComponents.Form,
        {
          style: {
            flex: 1,
          },
        },
        ctx.state.selected === "title"
          ? React.createElement(
              FormComponents.Picker,
              {
                note: true,
                mode: "dropdown",
                style: {
                  width: 130,
                },
                selectedValue: ctx.state.filter,
                onValueChange: ctx.onFilterChange.bind(ctx),
              },
              React.createElement(FormComponents.Picker.Item, {
                label: lang("我的稱號"),
                value: "my",
              }),
              React.createElement(FormComponents.Picker.Item, {
                label: lang("全部稱號"),
                value: "all",
              })
            )
          : React.createElement(
              FormComponents.Picker,
              {
                note: true,
                mode: "dropdown",
                style: {
                  width: 130,
                },
                selectedValue: ctx.state.filter,
                onValueChange: ctx.onFilterChange.bind(ctx),
              },
              React.createElement(FormComponents.Picker.Item, {
                label: lang("我的勳章"),
                value: "my",
              }),
              React.createElement(FormComponents.Picker.Item, {
                label: lang("全部勳章"),
                value: "all",
              })
            ),
        ReactNative.Platform.OS === "android" &&
          React.createElement(
            ReactNative.Text,
            {
              style: {
                width: "100%",
                height: 60,
                position: "absolute",
                bottom: 0,
                left: 0,
              },
            },
            " "
          )
      ),
      ctx.state.filter !== "all" &&
        React.createElement(
          React.Fragment,
          null,
          isSorting === true
            ? React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row-reverse",
                    flex: 2,
                  },
                },
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    style: {
                      marginLeft: 25,
                      marginRight: 10,
                      justifyContent: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      onPress: () => ctx._onPressButton(isSorting),
                    },
                    lang("完成")
                  )
                ),
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    style: {
                      marginLeft: 25,
                      marginRight: 10,
                      justifyContent: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      onPress: () => ctx._onPressCancel(isSorting),
                    },
                    lang("取消")
                  )
                )
              )
            : React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    onPress: () => ctx.setModal(true),
                    style: {
                      color: colors.secondary,
                      marginRight: 24,
                      marginTop: "auto",
                      marginBottom: "auto",
                    },
                  },
                  React.createElement(Icon, {
                    name: "exclamation-circle",
                    size: 20,
                  })
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    onPress: () => ctx._onPressButton(isSorting),
                    style: {
                      color: colors.secondary,
                      marginRight: 10,
                      marginTop: "auto",
                      marginBottom: "auto",
                    },
                  },
                  React.createElement(Icon, {
                    name: "edit",
                    size: 20,
                  })
                )
              )
        )
    );

  e.renderAchievementFilters = renderAchievementFilters;
}
