/*!
 * module 1639
 * deps: [1,440,481,58,155,156,157,159,162,55,2,810,827,729,410,731,650,1640,651,648,732]
 */
export default function __module_1639__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[9]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[10]);
  const Icon = interopDefault(r(d[11])).default;
  const BottomSheetModal = interopDefault(r(d[12])).default;
  const colors = r(d[13]).colors;
  const reactRedux = r(d[14]);
  const memberActions = r(d[15]);
  const endpoints = r(d[16]);
  const Toast = interopDefault(r(d[17])).default;
  const lang = r(d[18]).lang;
  const apiClient = interopDefault(r(d[19])).default;
  const notificationActions = r(d[20]);

  const styles = ReactNative.StyleSheet.create({
    mainContainer: {
      backgroundColor: "rgba(50, 50, 50, 1)",
      padding: 10,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      borderColor: "rgba(0, 0, 0, 0.1)",
    },
    rightClose: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 20,
      zIndex: 9,
    },
    mainContent: {
      justifyContent: "center",
      width: "100%",
      padding: 20,
    },
    mainTitle: {
      color: "white",
      paddingTop: 10,
      paddingBottom: 15,
      fontSize: 14,
      justifyContent: "center",
      textAlign: "center",
    },
    btn: {
      backgroundColor: colors.secondary,
      borderColor: colors.secondary,
      borderRadius: 5,
      borderWidth: 1,
      paddingHorizontal: 20,
      paddingVertical: 5,
    },
    btnText: {
      color: "white",
      fontSize: 12,
    },
    textInput: {
      paddingVertical: 0,
      paddingLeft: 10,
      borderRadius: 5,
      fontSize: 11,
      backgroundColor: "white",
      height: 30,
      width: "100%",
    },
    itemText: {
      fontSize: 12,
      color: "white",
    },
  });

  let requestParams = {};

  // 登录/注册/找回密码底部弹层：表单切换、协议与年龄校验、登录成功后保存账号并刷新未读数。
  class LoginModal extends React.Component {
    constructor(props) {
      super(props);
      this.toast = React.createRef({});
      this.state = {
        username: "",
        password: "",
        registerMode: false,
        lostMode: false,
        lostMail: "",
        registerUsername: "",
        registerPassword: "",
        password_confirm: "",
        email: "",
        gender: "",
        age: false,
        terms: false,
      };
      this.saveAccount = async () => {
        await ReactNative.AsyncStorage.setItem(
          "loginInfo",
          JSON.stringify({
            username: this.state.username,
            password: this.state.password,
          }),
          () => {
            this.props.toggleModal();
          }
        );
      };
      this.submitLogin = () => {
        const username = this.state.username;
        const password = this.state.password;
        requestParams = {
          username,
          password,
        };
        this.props.login(endpoints.API_MEMBER_LOGIN, requestParams, true);
      };
      this.submitLost = () => {
        const lostMail = this.state.lostMail;
        requestParams = {
          email: lostMail,
        };
        apiClient.fetchPost(
          endpoints.API_MEMBER_FORGOT,
          requestParams,
          (response) => {
            const message = response.data.msg;
            const toastOptions = {
              duration: 3000,
              style: {
                padding: 0,
                zIndex: 9999,
              },
              textStyle: {
                fontSize: 16,
              },
              type: response.data.status === "ok" ? "success" : "danger",
            };
            this.toast.show(message, toastOptions);
            if (response.data.status === "ok") {
              this.setState({
                lostMail: "",
              });
            }
          }
        );
      };
      this.submitRegister = () => {
        const registerUsername = this.state.registerUsername;
        const registerPassword = this.state.registerPassword;
        const passwordConfirm = this.state.password_confirm;
        const email = this.state.email;
        const gender = this.state.gender;
        const age = this.state.age;
        const terms = this.state.terms;
        requestParams = {
          username: registerUsername,
          password: registerPassword,
          password_confirm: passwordConfirm,
          email,
          gender,
        };
        const baseToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
        };
        if (age) {
          if (terms) {
            apiClient.fetchPost(
              endpoints.API_MEMBER_REGISTER,
              requestParams,
              (response) => {
                const message = response.data.msg;
                this.toast.show(
                  message,
                  Object.assign({}, baseToastOptions, {
                    type: response.data.status === "ok" ? "success" : "danger",
                  })
                );
                if (response.data.status === "ok") {
                  this.setState({
                    registerMode: false,
                    registerUsername: "",
                    registerPassword: "",
                    password_confirm: "",
                    email: "",
                    gender: "",
                    age: false,
                    terms: false,
                  });
                }
              }
            );
          } else {
            this.toast.show(
              lang("請確認同意使用條款和隱私政策"),
              Object.assign({}, baseToastOptions, {
                type: "danger",
              })
            );
          }
        } else {
          this.toast.show(
            lang("請確認已滿１８歲"),
            Object.assign({}, baseToastOptions, {
              type: "danger",
            })
          );
        }
      };
    }

    componentDidUpdate(prevProps) {
      const Member = this.props.Member;
      const notifications = this.props.notifications;
      if (
        this.props.isModalVisible &&
        prevProps.Member.isLoading === true &&
        Member.isLoading === false
      ) {
        const message =
          Member.memberInfo.errorMsg != null
            ? Member.memberInfo.errorMsg
            : lang("登入成功!");
        const toastOptions = {
          duration: Member.memberInfo.errorMsg ? 5000 : 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: Member.memberInfo.errorMsg ? "danger" : "success",
          placement: "top",
        };
        if (Member.memberInfo.errorMsg) {
          this.toast.show(message, toastOptions);
        } else {
          this.toast.show(message, toastOptions);
          g.toastTop.show(message, toastOptions);
          this.saveAccount();
          notifications(endpoints.API_API_NOTIFICATIONS_UNREAD, {}, true);
        }
      }
    }

    render() {
      const props = this.props;
      const isModalVisible = props.isModalVisible;
      const toggleModal = props.toggleModal;
      const Member = props.Member;
      const state = this.state;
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
          onSwipeComplete: this.close,
          swipeDirection: ["up", "left", "right", "down"],
          useNativeDriver: true,
        },
        React.createElement(Toast, {
          ref: (toast) => (this.toast = toast),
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
                  const currentRegisterMode = this.state.registerMode;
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
                            this.setState({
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
                      this.setState({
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
                              this.setState({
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
                        this.setState({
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
                        this.setState({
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
                      this.setState({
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
                    onPress: () => this.submitLost(),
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
                      this.setState({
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
                    onPress: () => this.submitLogin(),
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
                      this.setState({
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
                    onPress: () => this.submitRegister(),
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
    }
  }

  const ConnectedLoginModal = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Setting: state.Setting,
    }),
    {
      login: memberActions.login,
      notifications: notificationActions.notifications,
    }
  )(LoginModal);
  e.default = ConnectedLoginModal;
}
