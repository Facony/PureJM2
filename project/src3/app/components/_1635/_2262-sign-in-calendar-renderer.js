/*!
 * module 2262
 * deps: [1,55,2,729,651,730,1636,1638,1648,1649,1650,2201]
 */
export default function __module_2262__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const FastImage = interopDefault(r(d[5])).default;
  const LinearGradient = interopDefault(r(d[6])).default;
  const calendarBackground = interopDefault(r(d[7])).default;
  const calendarIconA = r(d[8]);
  const calendarIconB = r(d[9]);
  const rewardImage = r(d[10]);
  const { styles } = r(d[11]);

  // 每日签到日历面板渲染：背景图、月度签到格、连续签到进度、奖励与立即签到/关闭/Bonus 按钮。
  const renderSignInCalendar = ({ ctx, records, signList, Member }) =>
    React.createElement(
      ReactNative.View,
      {
        style: {
          backgroundColor: "white",
          borderColor: "black",
          borderWidth: 3,
          padding: 30,
          paddingVertical: 20,
          borderTopWidth: 0,
          borderBottomLeftRadius: 5,
          borderBottomRightRadius: 5,
          zIndex: 10,
        },
      },
      React.createElement(
        ReactNative.ImageBackground,
        {
          source: calendarBackground,
          resizeMode: "contain",
          style: {
            width: "100%",
          },
          opacity: 0.5,
        },
        records.map((week, weekIndex) => {
          if (week.length < 7) {
            for (let padIndex = week.length; padIndex < 7; padIndex++) {
              week.push({
                date: "00",
                signed: null,
              });
            }
          }
          return React.createElement(
            ReactNative.View,
            {
              key: weekIndex,
              style: {
                flexDirection: "row",
                marginTop: 6,
                justifyContent: "space-between",
              },
            },
            week.map((day, dayIndex) => {
              let boxStyle = {};
              let textStyle = {};
              let icon = null;
              const baseStyle = {
                borderWidth: 2,
                borderRadius: 8,
              };
              const hiddenStyle =
                day.date === "00"
                  ? {
                      opacity: 0,
                    }
                  : {};
              if (day.signed === true && day.bonus === true) {
                boxStyle = {
                  backgroundColor: "#fbb3b3",
                  borderColor: "#933334",
                };
                textStyle = {
                  color: "white",
                };
                icon = calendarIconA;
              } else if (day.signed === true && day.bonus === false) {
                boxStyle = {
                  backgroundColor: "#933334",
                  borderColor: "#933334",
                };
                textStyle = {
                  color: "white",
                };
                icon = calendarIconB;
              } else if (day.signed === null && day.bonus === true) {
                boxStyle = {
                  backgroundColor: "#fbb3b3",
                  borderColor: "#ef475d",
                };
                textStyle = {
                  color: "white",
                };
                icon = calendarIconA;
              } else if (
                day.signed !== null ||
                (day.bonus !== false && day.bonus !== null)
              ) {
                boxStyle = {
                  backgroundColor: "#eaeaea",
                  borderColor: "#c8c8c8",
                  borderStyle: "dashed",
                };
                textStyle = {
                  color: "#c8c8c8",
                };
              } else {
                boxStyle = {
                  backgroundColor: "white",
                  borderColor: "#8c8c8c",
                };
                textStyle = {
                  color: "#777",
                };
              }
              return day.signed === true && day.bonus === true
                ? React.createElement(
                    LinearGradient,
                    {
                      key: dayIndex,
                      style: [
                        baseStyle,
                        boxStyle,
                        hiddenStyle,
                        {
                          marginRight: dayIndex + 1 === week.length ? 0 : 6,
                        },
                      ],
                      colors: ["#9a2534", "#ef475d"],
                    },
                    React.createElement(
                      ReactNative.ImageBackground,
                      {
                        source: icon,
                        imageStyle: {
                          opacity: 0.5,
                        },
                        style: {
                          width: "100%",
                        },
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            padding: 3,
                          },
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              {
                                fontSize: 16,
                                fontWeight: "bold",
                                fontFamily: "Helvetica Neue",
                              },
                              textStyle,
                            ],
                          },
                          day.date
                        )
                      )
                    )
                  )
                : React.createElement(
                    ReactNative.ImageBackground,
                    {
                      key: dayIndex,
                      source: icon,
                      style: [
                        baseStyle,
                        boxStyle,
                        hiddenStyle,
                        {
                          marginRight: dayIndex + 1 === week.length ? 0 : 6,
                        },
                      ],
                    },
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          padding: 3,
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            {
                              fontSize: 16,
                              fontWeight: "bold",
                              fontFamily: "Helvetica Neue",
                            },
                            textStyle,
                          ],
                        },
                        day.date
                      )
                    )
                  );
            })
          );
        }),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              marginTop: 5,
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                marginRight: 20,
              },
            },
            lang("連續簽到")
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    flex: 1,
                    textAlign: "center",
                  },
                },
                lang("3天")
              ),
              React.createElement(ReactNative.Text, null, lang("7天"))
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  height: 12,
                  backgroundColor: "white",
                  borderColor: "black",
                  borderWidth: 2,
                  borderRadius: 10,
                  overflow: "hidden",
                  marginVertical: 5,
                },
              },
              React.createElement(ReactNative.View, {
                style: {
                  width: Member.isLogin ? signList.currentProgress : "0%",
                  height: "100%",
                  backgroundColor: colors.secondary,
                },
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flex: 1,
                    alignItems: "center",
                  },
                },
                signList.three_days_coin &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      null,
                      "+" + signList.three_days_coin
                    ),
                    React.createElement(FastImage, {
                      source: rewardImage,
                      style: {
                        width: 15,
                        height: 15,
                        alignSelf: "center",
                        marginLeft: 3,
                      },
                    })
                  ),
                signList.three_days_exp &&
                  React.createElement(
                    ReactNative.Text,
                    null,
                    "+" + signList.three_days_exp + "exp"
                  )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    alignItems: "flex-end",
                  },
                },
                signList.seven_days_coin &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      null,
                      "+" + signList.seven_days_coin
                    ),
                    React.createElement(FastImage, {
                      source: rewardImage,
                      style: {
                        width: 15,
                        height: 15,
                        alignSelf: "center",
                        marginLeft: 3,
                      },
                    })
                  ),
                signList.seven_days_exp &&
                  React.createElement(
                    ReactNative.Text,
                    null,
                    "+" + signList.seven_days_exp + "exp"
                  )
              )
            )
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              justifyContent: "space-between",
              marginVertical: 5,
            },
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: ctx.sign,
              style: [
                styles.button,
                {
                  backgroundColor: colors.secondary,
                },
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "white",
                  fontWeight: "600",
                },
              },
              Member.isLogin ? lang("立即簽到") : lang("登入")
            )
          ),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: ctx.props.toggleModal,
              style: [
                styles.button,
                {
                  backgroundColor: colors.tertiary,
                },
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "white",
                  fontWeight: "600",
                },
              },
              lang("關閉")
            )
          )
        ),
        signList.bonus
          ? React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: ctx.openLink,
                style: [
                  styles.button,
                  {
                    backgroundColor: "#E64B4B",
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginVertical: 5,
                  },
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                    fontWeight: "600",
                  },
                },
                lang("Bonus!馬上欣賞")
              )
            )
          : React.createElement(
              ReactNative.TouchableOpacity,
              {
                disabled: true,
                style: [
                  styles.button,
                  {
                    backgroundColor: "#eaeaea",
                    borderColor: "#c8c8c8",
                    borderStyle: "dashed",
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginVertical: 5,
                    borderWidth: 2,
                  },
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "#c8c8c8",
                    fontWeight: "600",
                  },
                },
                lang("全簽獎勵")
              )
            ),
        React.createElement(
          ReactNative.Text,
          {
            style: {
              color: "red",
              marginLeft: "auto",
              marginRight: "auto",
              marginTop: 5,
            },
          },
          lang("※整月簽滿，可額外獲得色圖")
        )
      )
    );

  e.renderSignInCalendar = renderSignInCalendar;
}
