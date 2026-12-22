/*!
 * module 1635
 * deps: [1,155,156,157,159,162,55,2,410,729,650,648,651,730,1636,1638,1639,1646,1647,1648,1649,1650]
 */
export default function __module_1635__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const reactRedux = r(d[8]);
  const colors = r(d[9]).colors;
  const endpoints = r(d[10]);
  const apiClient = interopDefault(r(d[11])).default;
  const lang = r(d[12]).lang;
  const FastImage = interopDefault(r(d[13])).default;
  const LinearGradient = interopDefault(r(d[14])).default;
  const calendarBackground = interopDefault(r(d[15])).default;
  const LoginModal = interopDefault(r(d[16])).default;

  const styles = ReactNative.StyleSheet.create({
    mainContainer: {
      width: "100%",
      height: "100%",
      zIndex: 10,
      backgroundColor: colors.main,
      padding: 20,
      borderRadius: 8,
      overflow: "hidden",
      position: "absolute",
      display: "flex",
    },
    mainContent: {
      flex: 1,
      justifyContent: "center",
    },
    button: {
      padding: 6,
      paddingHorizontal: 35,
      borderRadius: 5,
    },
  });

  // 每日签到日历：月度签到格状态、连续签到进度、奖励展示、立即签到/登录与补签链接。
  class SignInModal extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        signList: [],
        calendarHeight: 0,
      };
      this.getSignList = () => {
        const Member = this.props.Member;
        apiClient.fetchGet(
          endpoints.API_DAILY,
          {
            user_id: Member.memberInfo.uid,
          },
          (response) => {
            const data = response.data;
            this.setState({
              signList: data,
            });
          }
        );
      };
      this.sign = () => {
        const Member = this.props.Member;
        const dailyId = this.state.signList.daily_id;
        if (Member.isLogin) {
          apiClient.fetchPost(
            endpoints.API_DAILY_CHECK,
            {
              user_id: Member.memberInfo.uid,
              daily_id: dailyId,
            },
            (response) => {
              if (response.code === 200) {
                const message = response.data.msg;
                g.toastTop.show(message, {
                  duration: 3000,
                  style: {
                    padding: 0,
                    zIndex: 9999,
                  },
                  textStyle: {
                    fontSize: 16,
                  },
                  type: "success",
                });
                this.getSignList();
              }
            }
          );
        } else {
          this.toggleModal();
        }
      };
      this.openLink = () => {
        const Setting = this.props.Setting;
        const signList = this.state.signList;
        const url = "https://" + Setting.info.main_web_host + signList.bonus;
        ReactNative.Linking.openURL(url);
      };
      this.onLayout = (event) => {
        const layout = event.nativeEvent.layout;
        this.setState({
          width: layout.width,
          calendarHeight: layout.height,
        });
      };
      this.toggleModal = () => {
        this.setState({
          isModalVisible: !this.state.isModalVisible,
        });
      };
    }

    componentDidUpdate(prevProps) {
      const Member = this.props.Member;
      if (prevProps.Member.isLogin !== Member.isLogin) {
        this.getSignList();
      }
    }

    componentDidMount() {
      const Member = this.props.Member;
      if (Member.isLogin && this.state.signList.length === 0) {
        this.getSignList();
      }
    }

    render() {
      const props = this.props;
      const isVisible = props.isVisible;
      const Member = props.Member;
      const Setting = props.Setting;
      const state = this.state;
      const signList = state.signList;
      const isModalVisible = state.isModalVisible;
      const now = new Date();
      const records = signList.record || [];
      const backgroundSource = {
        uri: Setting.info.img_host + signList.background_phone,
      };
      if (!isVisible) {
        return null;
      }
      const calendarWidth = ((this.state.calendarHeight + 10) / 375) * 294;
      return React.createElement(
        ReactNative.ImageBackground,
        {
          source: backgroundSource,
          style: [styles.mainContainer],
        },
        React.createElement(LoginModal, {
          isModalVisible,
          toggleModal: this.toggleModal,
        }),
        React.createElement(
          ReactNative.View,
          {
            style: styles.mainContent,
          },
          React.createElement(
            ReactNative.View,
            {
              onLayout: this.onLayout,
              style: {
                backgroundColor: colors.secondary,
                borderColor: "black",
                borderWidth: 3,
                paddingVertical: 10,
                borderTopLeftRadius: 5,
                borderTopRightRadius: 5,
                alignItems: "center",
                zIndex: 15,
              },
            },
            React.createElement(FastImage, {
              source: r(d[17]),
              style: {
                width: 17.25,
                height: 39.5,
                position: "absolute",
                top: -20,
                left: 30,
              },
            }),
            React.createElement(FastImage, {
              source: r(d[17]),
              style: {
                width: 17.25,
                height: 39.5,
                position: "absolute",
                top: -20,
                right: 30,
              },
            }),
            ReactNative.Platform.OS === "ios" &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    width: calendarWidth,
                    height: this.state.calendarHeight + 10,
                    position: "absolute",
                    left: 50,
                    top: -5,
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 5,
                  },
                },
                React.createElement(FastImage, {
                  source: r(d[18]),
                  style: {
                    width: "100%",
                    height: "100%",
                    position: "absolute",
                  },
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                      fontWeight: "bold",
                      fontSize: 14,
                    },
                  },
                  now.getMonth() + 1 + lang("月")
                )
              ),
            ReactNative.Platform.OS === "android" &&
              React.createElement(
                ReactNative.ImageBackground,
                {
                  source: r(d[18]),
                  style: {
                    width: calendarWidth,
                    height: this.state.calendarHeight + 10,
                    position: "absolute",
                    left: 50,
                    top: -5,
                    justifyContent: "center",
                    alignItems: "center",
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                      fontWeight: "bold",
                      fontSize: 14,
                    },
                  },
                  now.getMonth() + 1 + lang("月")
                )
              ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "50%",
                  marginLeft: calendarWidth,
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    fontSize: 20,
                    color: "white",
                    fontWeight: "bold",
                    textAlign: "center",
                  },
                },
                signList.event_name ? signList.event_name : lang("每日簽到")
              )
            )
          ),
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
                      icon = r(d[19]);
                    } else if (day.signed === true && day.bonus === false) {
                      boxStyle = {
                        backgroundColor: "#933334",
                        borderColor: "#933334",
                      };
                      textStyle = {
                        color: "white",
                      };
                      icon = r(d[20]);
                    } else if (day.signed === null && day.bonus === true) {
                      boxStyle = {
                        backgroundColor: "#fbb3b3",
                        borderColor: "#ef475d",
                      };
                      textStyle = {
                        color: "white",
                      };
                      icon = r(d[19]);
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
                                marginRight:
                                  dayIndex + 1 === week.length ? 0 : 6,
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
                                marginRight:
                                  dayIndex + 1 === week.length ? 0 : 6,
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
                            source: r(d[21]),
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
                            source: r(d[21]),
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
                    onPress: this.sign,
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
                    onPress: this.props.toggleModal,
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
                      onPress: this.openLink,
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
          )
        )
      );
    }
  }

  const ConnectedSignInModal = reactRedux.connect((state) => ({
    Main: state.Main,
    Setting: state.Setting,
    Member: state.Member,
  }))(SignInModal);
  e.default = ConnectedSignInModal;
}
