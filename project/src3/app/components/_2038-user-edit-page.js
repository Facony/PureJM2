/*!
 * module 2038
 * deps: [1,155,156,157,159,162,55,2,729,1918,651,825]
 */
export default function __module_2038__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    colors = r(d[8]).colors,
    memberStyle = r(d[9]).memberStyle,
    lang = r(d[10]).lang,
    navigation = r(d[11]);

  // 个人中心账号信息面板：展示账号、邮箱，登录后可跳转修改密码。
  function AccountInfoPanel(props) {
    var Member = props.Member;
    var isDarkMode = g.darkMode === "1";
    return React.createElement(
      ReactNative.View,
      {
        style: [
          memberStyle.infoPanel,
          isDarkMode
            ? {
                backgroundColor: colors.primaryDark,
              }
            : {},
        ],
      },
      React.createElement(
        ReactNative.View,
        {
          style: memberStyle.settingRow,
        },
        React.createElement(
          ReactNative.View,
          {
            style: [
              memberStyle.infoRow,
              isDarkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                memberStyle.infoRowLeft,
                isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            lang("帳號")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                memberStyle.infoRowRight,
                isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            Member.isLogin ? Member.memberInfo.username : "-----"
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: [
              memberStyle.infoRow,
              isDarkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          React.createElement(
            ReactNative.Text,
            {
              style: [
                memberStyle.infoRowLeft,
                isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            lang("EMAIL")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: [
                memberStyle.infoRowRight,
                isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            Member.isLogin ? Member.memberInfo.email : "-----"
          )
        ),
        Member.isLogin &&
          React.createElement(
            ReactNative.View,
            {
              style: [
                memberStyle.infoRow,
                isDarkMode
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  memberStyle.infoRowLeft,
                  isDarkMode
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              lang("密碼")
            ),
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                style: memberStyle.infoRowRightButton,
                onPress: function () {
                  return navigation.navigate("UserEdit");
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: memberStyle.infoRowRightButtonText,
                },
                lang("修改")
              )
            )
          )
      )
    );
  }

  e.default = AccountInfoPanel;
}