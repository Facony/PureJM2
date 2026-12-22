/*!
 * module 2250
 * deps: [1,55,2,729,651,810,827,1640,2199]
 */
export default function __module_2250__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const Icon = interopDefault(r(d[5])).default;
  const BottomSheetModal = interopDefault(r(d[6])).default;
  const Toast = interopDefault(r(d[7])).default;
  const { styles } = r(d[8]);

  // 登录/注册/找回密码底部弹层渲染：登录表单、注册表单、找回密码表单、协议勾选与 Toast。
  const renderLoginModal = (ctx) => {
    const props = ctx.props;
    const isModalVisible = props.isModalVisible;
    const toggleModal = props.toggleModal;
    const Member = props.Member;
    const state = ctx.state;
    const registerMode = state.registerMode;
    const lostMode = state.lostMode;
    const lostMail = state.lostMail;
    const gender = state.gender;
    const age = state.age;
    const terms = state.terms;
    const fields = [
      {
        key: lang("用戶名"),
        value: "username",
        registerModeOnly: false,
      },
      {
        key: lang("密碼"),
        value: "password",
        registerModeOnly: false,
      },
      {
        key: lang("用戶名"),
        value: "registerUsername",
        registerModeOnly: true,
      },
      {
        key: lang("密碼"),
        value: "registerPassword",
        registerModeOnly: true,
      },
      {
        key: lang("重新輸入密碼"),
        value: "password_confirm",
        registerModeOnly: true,
      },
      {
        key: lang("EMAIL"),
        value: "email",
        registerModeOnly: true,
      },
    ];
    const genderOptions = [
      {
        key: lang("男"),
        value: "Male",
      },
      {
        key: lang("女"),
        value: "Female",
      },
    ];
    return React.createElement(
      BottomSheetModal,
      {
        isVisible: isModalVisible,
        onSwipeComplete: ctx.close,
        swipeDirection: ["up", "left", "right", "down"],
        useNativeDriver: true,
      },
      React.createElement(Toast, {
        ref: (toast) => (ctx.toast = toast),
        placement: "top",
      }),
      React.createElement(
        ReactNative.View,
        {
          style: [
            styles.mainContainer,
            {
              opacity: Member.isLoading ? 0.9 : 1,
            },
          ],
        },
        React.createElement(
          ReactNative.TouchableHighlight,
          {
            onPress: toggleModal,
            style: styles.rightClose,
          },
          React.createElement(Icon, {
            name: "times",
            size: 20,
            color: "white",
          })
        ),
        Member.isLoading &&
          React.createElement(ReactNative.ActivityIndicator, {
            size: "large",
            style: {
              position: "absolute",
              justifyContent: "center",
              zIndex: 11,
            },
            color: colors.primary,
          }),
        React.createElement(
          ReactNative.View,
          {
            style: styles.mainContent,
          },
          React.createElement(
            ReactNative.Text,
            {
              style: styles.mainTitle,
            },
            registerMode
              ? lang("註冊")
              : lostMode
              ? lang("忘記用戶名或密碼")
              : lang("會員登入")
          ),
          React.createElement(
            ReactNative.ScrollView,
            null,
            !lostMode &&
              fields.map((field, index) => {
                const currentRegisterMode = ctx.state.registerMode;
                const fieldName = "" + field.value;
                return currentRegisterMode === field.registerModeOnly
                  ? React.createElement(
                      ReactNative.View,
                      {
                        key: index,
                        style: {
                          width: "100%",
                          marginBottom: 5,
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            {
                              paddingBottom: 8,
                            },
                            styles.itemText,
                          ],
                        },
                        field.key
                      ),
                      React.createElement(ReactNative.TextInput, {
                        onChangeText: (text) => {
                          ctx.setState({
                            [fieldName]: text,
                          });
                        },
                        style: styles.textInput,
                        placeholder: field.key,
                      })
                    )
                  : null;
              }),
            lostMode &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    width: "100%",
                    marginBottom: 5,
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [
                      {
                        paddingBottom: 8,
                      },
                      styles.itemText,
                    ],
                  },
                  lang("請輸入註冊時的EMAIL")
                ),
                React.createElement(ReactNative.TextInput, {
                  onChangeText: (text) => {
                    ctx.setState({
                      lostMail: text,
                    });
                  },
                  style: styles.textInput,
                  placeholder: "EMAIL",
                  value: lostMail,
                })
              ),
            registerMode &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    width: "100%",
                    marginBottom: 5,
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      paddingBottom: 0,
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.itemText],
                    },
                    lang("性別")
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        marginLeft: 10,
                        flexDirection: "row",
                      },
                    },
                    genderOptions.map((option, index) =>
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          key: index,
                          onPress: () => {
                            ctx.setState({
                              gender: option.value,
                            });
                          },
                          style: {
                            padding: 5,
                            marginRight: 10,
                            marginVertical: 3,
                            borderRadius: 3,
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        React.createElement(
                          ReactNative.View,
                          {
                            style: {
                              height: 10,
                              width: 10,
                              borderRadius: 10,
                              backgroundColor: "white",
                              justifyContent: "center",
                              alignItems: "center",
                              marginRight: 8,
                            },
                          },
                          gender === option.value &&
                            React.createElement(ReactNative.View, {
                              style: {
                                height: 5,
                                width: 5,
                                borderRadius: 10,
                                backgroundColor: "black",
                              },
                            })
                        ),
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [styles.itemText],
                          },
                          option.key
                        )
                      )
                    )
                  )
                ),
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: () => {
                      ctx.setState({
                        age: !age,
                      });
                    },
                    style: {
                      padding: 5,
                      paddingLeft: 0,
                      marginVertical: 3,
                      borderRadius: 3,
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        height: 10,
                        width: 10,
                        backgroundColor: "white",
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: 8,
                      },
                    },
                    age &&
                      React.createElement(ReactNative.View, {
                        style: {
                          height: 6,
                          width: 6,
                          backgroundColor: "black",
                        },
                      })
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.itemText,
                    },
                    lang("我保證我已滿１８歲")
                  )
                ),
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    onPress: () => {
                      ctx.setState({
                        terms: !terms,
                      });
                    },
                    style: {
                      padding: 5,
                      paddingLeft: 0,
                      marginVertical: 3,
                      borderRadius: 3,
                      flexDirection: "row",
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        height: 10,
                        width: 10,
                        backgroundColor: "white",
                        justifyContent: "center",
                        alignItems: "center",
                        marginRight: 8,
                      },
                    },
                    terms &&
                      React.createElement(ReactNative.View, {
                        style: {
                          height: 6,
                          width: 6,
                          backgroundColor: "black",
                        },
                      })
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.itemText,
                    },
                    lang("我同意使用條款和隱私政策。")
                  )
                )
              )
          ),
          !registerMode &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "100%",
                  marginBottom: 0,
                },
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: () => {
                    ctx.setState({
                      lostMode: !lostMode,
                    });
                  },
                  style: {
                    marginVertical: 8,
                    borderRadius: 3,
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: [styles.itemText],
                  },
                  lostMode ? lang("返回") : lang("忘記密碼?")
                )
              )
            ),
          lostMode &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginTop: 50,
                  marginBottom: 0,
                  marginLeft: "auto",
                },
              },
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () => ctx.submitLost(),
                  style: styles.btn,
                  disabled: Member.isLoading,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.btnText,
                  },
                  lang("恢復密碼")
                )
              )
            ),
          !registerMode &&
            !lostMode &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginTop: 50,
                  marginBottom: 0,
                  marginLeft: "auto",
                },
              },
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () => {
                    ctx.setState({
                      registerMode: true,
                    });
                  },
                  style: [
                    styles.btn,
                    {
                      marginRight: 10,
                      backgroundColor: "transparent",
                    },
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.btnText,
                  },
                  lang("註冊會員")
                )
              ),
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () => ctx.submitLogin(),
                  style: styles.btn,
                  disabled: Member.isLoading,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.btnText,
                  },
                  lang("會員登入")
                )
              )
            ),
          registerMode &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  marginTop: 50,
                  marginBottom: 0,
                  marginLeft: "auto",
                },
              },
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () => {
                    ctx.setState({
                      registerMode: false,
                    });
                  },
                  style: [
                    styles.btn,
                    {
                      marginRight: 10,
                      backgroundColor: "transparent",
                    },
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.btnText,
                  },
                  lang("會員登入")
                )
              ),
              React.createElement(
                ReactNative.TouchableHighlight,
                {
                  onPress: () => ctx.submitRegister(),
                  style: styles.btn,
                  disabled: Member.isLoading,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.btnText,
                  },
                  lang("註冊會員")
                )
              )
            )
        )
      )
    );
  };

  e.renderLoginModal = renderLoginModal;
}
