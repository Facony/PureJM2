/*!
 * module 2169
 * deps: [55,2,730,729,651,582,1650,2158,2161]
 */
export default function __module_2169__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const FastImageModule = r(d[2]);
  const FastImage = FastImageModule.default || FastImageModule;
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const gestureNative = r(d[5]);
  const coinIcon = r(d[6]);
  const uiHelper = r(d[7]);
  const styles = r(d[8]).styles;

  // 成就称号/勋章项渲染：由 AchievementPanel.renderItem 传入组件实例上下文。
  const renderAchievementItem = (ctx, g, item) => {
    const Setting = ctx.props.Setting;
    return React.createElement(
      React.Fragment,
      null,
      ctx.state.selected === "badge"
        ? React.createElement(
            gestureNative.TouchableWithoutFeedback,
            {
              disabled: ctx.state.filter !== "all",
              onPress:
                item.done === false
                  ? () => {
                      ctx.setState(
                        {
                          task_id: item.id,
                        },
                        () => {
                          uiHelper.showConfirmAlert(
                            lang("提示"),
                            lang(
                              "確定花費「" +
                                item.coin +
                                "」J coin購買「" +
                                item.name +
                                "」嗎?"
                            ),
                            () => ctx.sendBuyTitleBadge()
                          );
                        }
                      );
                    }
                  : () => {},
              style:
                item.done === false
                  ? [
                      styles.itemUndone,
                      g.darkMode === "1"
                        ? {
                            backgroundColor: colors.primaryDark,
                          }
                        : {},
                    ]
                  : [styles.item, uiHelper.getDarkBackgroundStyle(g, colors)],
            },
            React.createElement(
              ReactNative.View,
              null,
              React.createElement(FastImage, {
                style: styles.item_icon,
                source: {
                  uri: Setting.info.img_host + item.content,
                },
              })
            ),
            React.createElement(
              ReactNative.View,
              null,
              React.createElement(
                ReactNative.Text,
                {
                  style:
                    item.done === false
                      ? styles.undoneItem_text
                      : styles.item_text,
                },
                item.name
              )
            ),
            item.done === false &&
              item.coin !== "0" &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                  },
                },
                React.createElement(FastImage, {
                  source: coinIcon,
                  style: {
                    width: 15,
                    height: 15,
                    alignSelf: "center",
                    marginRight: 5,
                  },
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.coinText,
                  },
                  item.coin
                )
              )
          )
        : React.createElement(
            ReactNative.View,
            null,
            React.createElement(
              gestureNative.TouchableWithoutFeedback,
              {
                disabled: !ctx.state.isSorting && ctx.state.filter !== "all",
                onPress: ctx.state.isSorting
                  ? () => {
                      ctx.setState({
                        activeCard: item.content,
                        task_id: item.id,
                      });
                    }
                  : ctx.state.filter === "all" && item.done === false
                  ? () => {
                      ctx.setState(
                        {
                          task_id: item.id,
                        },
                        () => {
                          uiHelper.showConfirmAlert(
                            lang("提示"),
                            lang(
                              "確定花費「" +
                                item.coin +
                                "」J coin購買「" +
                                item.content +
                                "」嗎?"
                            ),
                            () => ctx.sendBuyTitleBadge()
                          );
                        }
                      );
                    }
                  : () => {},
                style:
                  item.done === false
                    ? [
                        styles.itemUndone,
                        g.darkMode === "1"
                          ? {
                              backgroundColor: colors.primaryDark,
                            }
                          : {},
                      ]
                    : [styles.item, uiHelper.getDarkBackgroundStyle(g, colors)],
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    alignItems: "center",
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style:
                      ctx.state.activeCard === item.content
                        ? styles.activeTitle
                        : item.done === false
                        ? [styles.undoneTitle]
                        : [styles.title, uiHelper.getDarkTextStyle(g, colors)],
                    numberOfLines: 2,
                  },
                  item.content.indexOf("static") < 0 ? item.content : ""
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style:
                      item.done === false
                        ? styles.undoneItem_text
                        : styles.item_text,
                  },
                  item.name
                )
              ),
              item.done === false &&
                item.coin !== "0" &&
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      flexDirection: "row",
                      marginTop: 5,
                    },
                  },
                  React.createElement(FastImage, {
                    source: coinIcon,
                    style: {
                      width: 15,
                      height: 15,
                      alignSelf: "center",
                      marginRight: 5,
                    },
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.coinText,
                    },
                    item.coin
                  )
                )
            )
          )
    );
  };

  e.renderAchievementItem = renderAchievementItem;
}
