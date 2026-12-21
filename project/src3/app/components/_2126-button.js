/*!
 * module 2126
 * deps: []
 */
export default function __module_2126__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    Divider = r(d[8]).Divider,
    apiClient = interopDefault(r(d[9])).default,
    endpoints = r(d[10]),
    reactRedux = r(d[11]),
    colors = r(d[12]).colors,
    lang = r(d[13]).lang,
    Header = interopDefault(r(d[14])).default,
    PickerComponents = r(d[15]);

  var styles = ReactNative.StyleSheet.create({
    mainContainer: {
      padding: 10,
      marginTop: 10,
    },
    section: {
      marginHorizontal: 7,
      marginVertical: 10,
    },
    options: {
      fontSize: 16,
      marginVertical: 3,
    },
    input: {
      marginVertical: 5,
      backgroundColor: colors.primary,
      padding: 5,
    },
    inputBlock: {
      marginVertical: 5,
      backgroundColor: colors.primary,
      padding: 5,
      textAlignVertical: "top",
    },
    content: {
      marginVertical: 3,
    },
    repliesContent: {
      marginVertical: 3,
      color: colors.secondary,
    },
  });

  var safeAreaStyles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });

  // 个人资料编辑页：账户/个人信息/位置/随机信息表单，读取用户资料并提交保存。
  class EditProfilePage extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        nickName: null,
        password: null,
        password_confirm: null,
        firstName: null,
        lastName: null,
        gender: null,
        birthYear: null,
        birthMonth: null,
        birthDay: null,
        relations: null,
        sexuality: null,
        website: null,
        birthPlace: null,
        city: null,
        country: null,
        occupation: null,
        company: null,
        school: null,
        aboutMe: null,
        infoHere: null,
        collections: null,
        ideal: null,
        erogenic: null,
        favorite: null,
        hate: null,
      };
      this.send = () => {
        var state = this.state;
        var data = {
          nickName: state.nickName,
          firstName: state.firstName,
          lastName: state.lastName,
          gender: state.gender,
          birthday:
            state.birthYear + "-" + state.birthMonth + "-" + state.birthDay,
          relations: state.relations,
          sexuality: state.sexuality,
          website: state.website,
          birthPlace: state.birthPlace,
          city: state.city,
          country: state.country,
          occupation: state.occupation,
          company: state.company,
          school: state.school,
          aboutMe: state.aboutMe,
          infoHere: state.infoHere,
          collections: state.collections,
          ideal: state.ideal,
          erogenic: state.erogenic,
          favorite: state.favorite,
          hate: state.hate,
        };
        if (state.password !== "" && state.password !== null) {
          data.password = state.password;
        }
        if (
          state.password_confirm !== "" &&
          state.password_confirm !== null
        ) {
          data.password_confirm = state.password_confirm;
        }
        var Member = this.props.Member;
        apiClient.fetchPost(
          endpoints.API_USEREDIT + "/" + Member.memberInfo.uid,
          data,
          function (response) {
            var errorMsg = response.errorMsg;
            var toastOptions = {
              duration: 3000,
              style: {
                padding: 0,
                zIndex: 9999,
              },
              textStyle: {
                fontSize: 16,
              },
              type: response.data.status === "0" ? "danger" : "success",
            };
            g.toastTop.show(errorMsg, toastOptions);
          }
        );
      };
      this.initData = () => {
        var Member = this.props.Member;
        apiClient.fetchGet(
          endpoints.API_USEREDIT + "/" + Member.memberInfo.uid,
          {},
          (response) => {
            var data = response.data;
            var birthday = data.birthday;
            var birthdayParts =
              birthday == null ? undefined : birthday.split("-");
            this.setState({
              nickName: data.nickName,
              firstName: data.firstName,
              lastName: data.lastName,
              gender: data.gender,
              birthYear: birthdayParts[0],
              birthMonth: birthdayParts[1],
              birthDay: birthdayParts[2],
              relations: data.relations,
              sexuality: data.sexuality,
              website: data.website,
              birthPlace: data.birthPlace,
              city: data.city,
              country: data.country,
              occupation: data.occupation,
              company: data.company,
              school: data.school,
              aboutMe: data.aboutMe,
              infoHere: data.infoHere,
              collections: data.collections,
              ideal: data.ideal,
              erogenic: data.erogenic,
              favorite: data.favorite,
              hate: data.hate,
            });
          }
        );
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this.initData();
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    render() {
      var self = this;
      var state = this.state;
      var memberInfo = this.props.Member.memberInfo;
      var isDark = g.darkMode === "1";
      var textDarkStyle = isDark
        ? {
            color: colors.textPrimaryDark,
          }
        : {};
      var inputDarkStyle = isDark
        ? {
            backgroundColor: colors.primaryDark,
            color: "white",
          }
        : {};
      var updateField = function (field) {
        return function (value) {
          var patch = {};
          patch[field] = value;
          self.setState(patch);
        };
      };
      var renderLabel = function (text) {
        return React.createElement(
          ReactNative.Text,
          {
            style: [styles.options, textDarkStyle],
          },
          lang(text)
        );
      };
      var renderInput = function (value, onChangeText) {
        return React.createElement(ReactNative.TextInput, {
          style: [styles.input, inputDarkStyle],
          value,
          onChangeText,
        });
      };
      var renderBlockInput = function (value, onChangeText) {
        return React.createElement(ReactNative.TextInput, {
          numberOfLines: 5,
          multiline: true,
          style: [styles.inputBlock, inputDarkStyle],
          value,
          onChangeText,
        });
      };
      var renderDivider = function () {
        return React.createElement(Divider, {
          style: {
            width: "100%",
            marginLeft: "auto",
            marginRight: "auto",
            marginVertical: 10,
          },
        });
      };
      var renderSectionTitle = function (text) {
        return React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                fontSize: 18,
              },
              textDarkStyle,
            ],
          },
          lang(text)
        );
      };
      var renderPickerItem = function (label, value) {
        return React.createElement(PickerComponents.Picker.Item, {
          label,
          value,
        });
      };
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: safeAreaStyles.AndroidSafeArea,
        },
        React.createElement(Header, {
          title: lang("個人"),
        }),
        React.createElement(
          ReactNative.ScrollView,
          {
            style: [
              isDark
                ? {
                    backgroundColor: colors.primaryDark,
                  }
                : {
                    backgroundColor: colors.primary,
                  },
            ],
          },
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.mainContainer,
                isDark
                  ? {
                      backgroundColor: colors.main,
                    }
                  : {
                      backgroundColor: "white",
                    },
              ],
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.section,
              },
              renderSectionTitle("帳戶信息"),
              renderDivider(),
              renderLabel("用戶名"),
              React.createElement(ReactNative.TextInput, {
                style: [styles.input, inputDarkStyle],
                value: memberInfo.username,
                editable: false,
              }),
              renderLabel("EMAIL"),
              React.createElement(ReactNative.TextInput, {
                style: [styles.input, inputDarkStyle],
                value: memberInfo.email,
                editable: false,
              }),
              renderLabel("暱稱"),
              renderInput(state.nickName, updateField("nickName")),
              renderLabel("密碼"),
              renderInput(state.password, updateField("password")),
              renderLabel("重新輸入密碼"),
              renderInput(
                state.password_confirm,
                updateField("password_confirm")
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.section,
              },
              renderSectionTitle("個人信息"),
              renderDivider(),
              renderLabel("名字"),
              renderInput(state.firstName, updateField("firstName")),
              renderLabel("姓"),
              renderInput(state.lastName, updateField("lastName")),
              renderLabel("生日"),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                React.createElement(ReactNative.TextInput, {
                  style: [styles.input, inputDarkStyle],
                  placeholder: "yyyy",
                  value: state.birthYear,
                  maxLength: 4,
                  onChangeText: updateField("birthYear"),
                  keyboardType: "numeric",
                }),
                React.createElement(ReactNative.Text, null, " - "),
                React.createElement(ReactNative.TextInput, {
                  style: [styles.input, inputDarkStyle],
                  placeholder: "mm",
                  value: state.birthMonth,
                  maxLength: 2,
                  onChangeText: updateField("birthMonth"),
                  keyboardType: "numeric",
                }),
                React.createElement(ReactNative.Text, null, " - "),
                React.createElement(ReactNative.TextInput, {
                  style: [styles.input, inputDarkStyle],
                  placeholder: "dd",
                  value: state.birthDay,
                  maxLength: 2,
                  onChangeText: updateField("birthDay"),
                  keyboardType: "numeric",
                })
              ),
              renderLabel("關係"),
              React.createElement(
                PickerComponents.Picker,
                {
                  selectedValue: state.relations,
                  onValueChange: function (value) {
                    self.setState({
                      relations: value,
                    });
                  },
                },
                renderPickerItem("---", ""),
                renderPickerItem(lang("單身"), "Single"),
                renderPickerItem(lang("非單身"), "Taken"),
                renderPickerItem(lang("開放"), "Open")
              ),
              renderLabel("興趣"),
              React.createElement(
                PickerComponents.Picker,
                {
                  selectedValue: state.sexuality,
                  onValueChange: function (value) {
                    self.setState({
                      sexuality: value,
                    });
                  },
                },
                renderPickerItem("---", ""),
                renderPickerItem(lang("男"), "Guys"),
                renderPickerItem(lang("女"), "Girls"),
                renderPickerItem(lang("男+女"), "Guys + Girls")
              ),
              renderLabel("網站"),
              renderInput(state.website, updateField("website"))
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.section,
              },
              renderSectionTitle("位置信息"),
              renderDivider(),
              renderLabel("出生地"),
              renderInput(state.birthPlace, updateField("birthPlace")),
              renderLabel("城市"),
              renderInput(state.city, updateField("city")),
              renderLabel("國家"),
              renderInput(state.country, updateField("country")),
              renderLabel("職業"),
              renderInput(state.occupation, updateField("occupation")),
              renderLabel("公司"),
              renderInput(state.company, updateField("company")),
              renderLabel("學校"),
              renderInput(state.school, updateField("school"))
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.section,
              },
              renderSectionTitle("隨機信息"),
              renderDivider(),
              renderLabel("關於我"),
              renderBlockInput(state.aboutMe, updateField("aboutMe")),
              renderLabel("這裡的"),
              renderBlockInput(state.infoHere, updateField("infoHere")),
              renderLabel("收藏性類別"),
              renderBlockInput(state.collections, updateField("collections")),
              renderLabel("最喜歡的理想性伴侶"),
              renderBlockInput(state.ideal, updateField("ideal")),
              renderLabel("我的Erogenic區"),
              renderBlockInput(state.erogenic, updateField("erogenic")),
              renderLabel("最喜歡"),
              renderBlockInput(state.favorite, updateField("favorite")),
              renderLabel("最討厭"),
              renderBlockInput(state.hate, updateField("hate"))
            ),
            React.createElement(
              ReactNative.View,
              {
                style: [styles.section],
              },
              React.createElement(ReactNative.Button, {
                title: lang("保存使用偏好"),
                onPress: this.send,
                color: "" + colors.secondary,
              })
            )
          )
        )
      );
    }
  }

  var ConnectedEditProfilePage = reactRedux.connect(function (state) {
    return {
      Member: state.Member,
    };
  })(EditProfilePage);
  e.default = ConnectedEditProfilePage;
}