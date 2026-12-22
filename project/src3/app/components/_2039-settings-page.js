/*!
 * module 2039
 * deps: [1,440,481,155,156,157,159,162,55,2,810,827,729,826,2040,647,731,410,650,1629,651,825,648,655]
 */
export default function __module_2039__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[8]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[9]);
  const Icon = interopDefault(r(d[10])).default;
  const BottomSheetModal = interopDefault(r(d[11])).default;
  const colors = r(d[12]).colors;
  const OptionsDialog = interopDefault(r(d[13])).default;
  const logoutActions = r(d[14]);
  const apiSettingActions = r(d[15]);
  const memberActions = r(d[16]);
  const reactRedux = r(d[17]);
  const endpoints = r(d[18]);
  const AdBanner = interopDefault(r(d[19])).default;
  const lang = r(d[20]).lang;
  const navigation = r(d[21]);
  const apiClient = interopDefault(r(d[22])).default;
  const appHelpers = r(d[23]);

  const styles = ReactNative.StyleSheet.create({
    infoPanel: {
      backgroundColor: "#ececec",
      flex: 1,
      paddingTop: 15,
      paddingBottom: 40,
    },
    infoRow: {
      flexDirection: "row",
      marginBottom: 1,
      backgroundColor: "white",
      paddingLeft: 5,
      paddingRight: 5,
      justifyContent: "space-between",
    },
    infoRowLeft: {
      padding: 10,
      fontSize: 14,
    },
    infoRowRight: {
      padding: 10,
      fontSize: 14,
    },
    infoRowRightButton: {
      marginLeft: 10,
    },
    infoRowRightButtonText: {
      fontSize: 14,
      padding: 10,
      color: colors.secondary,
    },
    settingRowRightText: {
      fontSize: 14,
      padding: 10,
      color: "#7F7F7F",
    },
    settingRow: {
      marginBottom: 15,
    },
    logoutRow: {
      backgroundColor: "white",
      justifyContent: "center",
      flexDirection: "row",
    },
    logoutItem: {
      justifyContent: "center",
      alignItems: "stretch",
      alignSelf: "stretch",
      flex: 1,
    },
    logoutText: {
      color: colors.secondary,
      textAlign: "center",
      padding: 15,
    },
  });

  // 会员设置页：语言、图源、夜间模式、公告、友情链接、广告入口及退出登录等弹窗与设置项。
  class SettingsScreen extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        isLangsModalVisible: false,
        isShuntVisible: false,
        isLogoutVisible: false,
        isBulletinVisible: false,
        isDarkModeVisible: false,
        isAdShow: false,
        currentShunt: 1,
        currentDarkMode: "0",
        exchange_link: [],
        bulletin: lang("加載中..."),
      };
      this.getAdData = (adConfig) => {
        ReactNative.AsyncStorage.getItem(adConfig.group).then((cachedValue) => {
          const cache = cachedValue ? JSON.parse(cachedValue) : [];
          if (cache.ad_version && cache.ad_version === g.ad_cache_version) {
            const cachedUpdate = {};
            cachedUpdate[adConfig.group] = cache.ad_data;
            this.setState(cachedUpdate);
          } else {
            const type = adConfig.type;
            const group = adConfig.group;
            apiClient.fetchSkipEc(
              endpoints.API_ADVERTISE,
              {
                type,
                group,
                v: g.ad_cache_version,
                lang: appHelpers.getLanguage(),
                ipcountry: appHelpers.getIpCountry(),
              },
              (response) => {
                if (
                  response.data &&
                  ((response.data.adv != null &&
                    response.data.adv.length > 0) ||
                    response.data.content)
                ) {
                  if (
                    response.data.adv != null &&
                    response.data.adv.length > 0
                  ) {
                    const advUpdate = {};
                    advUpdate[group] = response.data.adv;
                    this.setState(advUpdate);
                    this.setAdData({
                      ad_version: g.ad_cache_version,
                      ad_data: response.data.adv,
                      group,
                    });
                  }
                  if (response.data.content) {
                    const contentUpdate = {};
                    contentUpdate[group] = response.data.content;
                    this.setState(contentUpdate);
                    this.setAdData({
                      ad_version: g.ad_cache_version,
                      ad_data: response.data.content,
                      group,
                    });
                  }
                }
              }
            );
          }
        });
      };
      this.setAdData = (adData) => {
        if (adData !== "") {
          ReactNative.AsyncStorage.setItem(
            adData.group,
            JSON.stringify(adData)
          );
        }
      };
      this.toggleModal = (modalKey) => {
        if (
          modalKey === "isBulletinVisible" &&
          !this.state.isBulletinVisible
        ) {
          this.getAdData({
            type: "text",
            group: "bulletin",
            v: g.ad_cache_version,
          });
        }
        this.setState((previousState) => {
          const update = {};
          update[modalKey] = !previousState[modalKey];
          return update;
        });
      };
      this.confirmLangs = (langCode) => {
        ReactNative.AsyncStorage.setItem("lang", langCode).then(() => {
          g.currentLang = langCode;
          this.forceUpdate();
          this.props.onRefresh();
          navigation.navigate("Member");
          const setLang = this.props.setLang;
          const languageParam = langCode === "zh_CN" ? "cn_CS" : "cn_CT";
          setLang(
            endpoints.API_APP_SETTING,
            {
              language: languageParam,
            },
            langCode
          );
        });
      };
      this.getShunt = () => {
        ReactNative.AsyncStorage.getItem("shunt").then((storedShunt) => {
          if (this._isMounted) {
            this.setState({
              currentShunt: parseInt(storedShunt != null ? storedShunt : 1),
            });
          }
        });
      };
      this.confirmShunt = (shunt) => {
        ReactNative.AsyncStorage.setItem("shunt", String(shunt)).then(() => {
          const setting = this.props.setting;
          if (this._isMounted) {
            this.setState({
              currentShunt: parseInt(shunt),
            });
          }
          setting(
            endpoints.API_APP_SETTING,
            {
              app_img_shunt: shunt,
            },
            true
          );
        });
      };
      this.getDarkMode = () => {
        ReactNative.AsyncStorage.getItem("dark_mode").then((storedMode) => {
          if (this._isMounted) {
            this.setState({
              currentDarkMode: storedMode != null ? storedMode : "0",
            });
          }
        });
      };
      this.confirmDarkMode = (mode) => {
        g.darkMode = mode;
        this.forceUpdate();
        this.props.onRefresh();
        navigation.navigate("Splash");
        ReactNative.AsyncStorage.setItem("dark_mode", String(mode)).then(() => {
          if (this._isMounted) {
            this.setState({
              currentDarkMode: mode,
            });
          }
          this.props.setDark(
            endpoints.API_APP_SETTING,
            {
              darkMode: mode,
            },
            mode
          );
        });
      };
      this.confirmLogout = () => {
        const props = this.props;
        const logout = props.logout;
        const setMemberInfo = props.setMemberInfo;
        logout(endpoints.API_MEMBER_LOOUT, {}, true);
        props.onRefresh();
        this.removeAccount();
        setMemberInfo({});
      };
      this.removeAccount = async () => {
        await ReactNative.AsyncStorage.removeItem("loginInfo");
      };
      this.closePopBanner = () => {
        this.setState({
          isAdShow: false,
        });
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this.getShunt();
      this.getAdData({
        type: "link",
        group: "exchange_link",
        v: g.ad_cache_version,
      });
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    componentDidUpdate(prevProps) {
      const Logout = this.props.Logout;
      const setMemberInfo = this.props.setMemberInfo;
      if (prevProps.Logout.isLoading === true && Logout.isLoading) {
        setMemberInfo({});
      }
    }

    render() {
      const state = this.state;
      const isLangsModalVisible = state.isLangsModalVisible;
      const isShuntVisible = state.isShuntVisible;
      const isLogoutVisible = state.isLogoutVisible;
      const isBulletinVisible = state.isBulletinVisible;
      const isAdShow = state.isAdShow;
      const isDarkModeVisible = state.isDarkModeVisible;
      const exchangeLinks = state.exchange_link;
      const bulletin = state.bulletin;
      const props = this.props;
      const Member = props.Member;
      const Setting = props.Setting;
      const languages = [
        {
          title: lang("繁體中文"),
          key: "zh_TW",
        },
        {
          title: lang("簡體中文"),
          key: "zh_CN",
        },
      ];
      const shunts = Setting.info.app_shunts;
      const isLogin = Member.isLogin;
      const bulletinRows = [
        {
          title: lang("查看進版文章"),
          onPress: () => {
            this.toggleModal("isBulletinVisible");
          },
        },
        {
          title: lang("查看JM公告"),
          onPress: () =>
            ReactNative.Linking.openURL("https://trello.com/b/McDZAm8C/"),
        },
        {
          title: lang("查看網址發布頁"),
          onPress: () =>
            ReactNative.Linking.openURL("https://jm365.work/AwNzE2"),
        },
      ];
      const createSettingRow = (row) => {
        const title = row.title;
        const onPress = row.onPress;
        const content = row.content;
        const icon = row.icon;
        const isDarkMode = g.darkMode === "1";
        return React.createElement(
          ReactNative.View,
          {
            key: row.key,
            style: [
              styles.infoRow,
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
                styles.infoRowLeft,
                isDarkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            title
          ),
          React.createElement(
            ReactNative.TouchableHighlight,
            {
              style: styles.infoRowRightButton,
              onPress,
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  alignItems: "center",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: icon
                    ? styles.infoRowRightButtonText
                    : styles.settingRowRightText,
                },
                content
              ),
              icon &&
                React.createElement(Icon, {
                  style: {
                    marginHorizontal: 5,
                  },
                  color: isDarkMode ? "white" : "black",
                  name: "chevron-right",
                  size: 12,
                })
            )
          )
        );
      };
      const isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.infoPanel,
            isDarkMode
              ? {
                  backgroundColor: colors.primaryDark,
                }
              : {},
          ],
        },
        React.createElement(OptionsDialog, {
          title: "" + lang("使用語言"),
          currentValue: "" + g.currentLang,
          isModalVisible: isLangsModalVisible,
          options: languages,
          toggleModal: () => {
            this.toggleModal("isLangsModalVisible");
          },
          confirmCallback: this.confirmLangs,
        }),
        React.createElement(OptionsDialog, {
          title: "" + lang("切換圖源，加速你的體驗"),
          currentValue: this.state.currentShunt,
          cancelText: lang("我覺得現在很快了"),
          ignoreConfirm: true,
          isModalVisible: isShuntVisible,
          options: shunts,
          toggleModal: () => {
            this.toggleModal("isShuntVisible");
          },
          confirmCallback: this.confirmShunt,
        }),
        React.createElement(OptionsDialog, {
          title: "" + lang("夜間模式"),
          currentValue: "" + g.darkMode,
          isModalVisible: isDarkModeVisible,
          options: [
            {
              key: "0",
              title: lang("關閉"),
            },
            {
              key: "1",
              title: lang("開啟"),
            },
          ],
          toggleModal: () => this.toggleModal("isDarkModeVisible"),
          confirmCallback: this.confirmDarkMode,
        }),
        React.createElement(OptionsDialog, {
          cancelText: "" + lang("沒事"),
          isModalVisible: isLogoutVisible,
          content: "" + lang("確認要登出帳號嗎?"),
          toggleModal: () => {
            this.toggleModal("isLogoutVisible");
          },
          confirmCallback: this.confirmLogout,
        }),
        React.createElement(OptionsDialog, {
          titleStyle: {
            color: "black",
          },
          rightCloseColor: "black",
          containerStyle: {
            backgroundColor: "white",
          },
          isModalVisible: isBulletinVisible,
          title: lang("公告"),
          type: "html",
          content: {
            html: bulletin,
          },
          toggleModal: () => {
            this.toggleModal("isBulletinVisible");
          },
        }),
        React.createElement(
          BottomSheetModal,
          {
            isVisible: isAdShow,
            swipeDirection: ["up", "left", "right", "down"],
            useNativeDriver: true,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                padding: 10,
                justifyContent: "center",
                alignItems: "center",
              },
            },
            React.createElement(AdBanner, {
              width: 300,
              height: 250,
              group: "setting-ad",
              closeCallBack: this.closePopBanner,
              isCanClose: true,
            })
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.settingRow,
          },
          bulletinRows.map((row, index) =>
            createSettingRow({
              key: index,
              title: index === 0 && lang("最新消息"),
              onPress: row.onPress,
              content: lang("" + row.title),
            })
          )
        ),
        exchangeLinks.length > 0 &&
          React.createElement(
            ReactNative.View,
            {
              style: styles.settingRow,
            },
            exchangeLinks.map((link, index) =>
              createSettingRow({
                key: index,
                title: index === 0 && lang("友站連結"),
                onPress: () => ReactNative.Linking.openURL(link.link),
                content: lang("" + link.title),
              })
            )
          ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.settingRow,
          },
          createSettingRow({
            title: lang("使用語言"),
            onPress: () => {
              this.toggleModal("isLangsModalVisible");
            },
            content:
              g.currentLang === "zh_CN" ? lang("簡體中文") : lang("繁體中文"),
            icon: true,
          }),
          createSettingRow({
            title: lang("切換圖源"),
            onPress: () => {
              this.toggleModal("isShuntVisible");
            },
            content: lang("切換圖源"),
            icon: true,
          }),
          createSettingRow({
            title: lang("夜間模式"),
            onPress: () => {
              this.toggleModal("isDarkModeVisible");
            },
            content: g.darkMode === "0" ? lang("關閉") : lang("開啟"),
            icon: true,
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.settingRow,
          },
          createSettingRow({
            title: lang("贊助禁漫"),
            onPress: () =>
              ReactNative.Linking.openURL("https://jm365.work/dFTN82"),
            content: lang("打賞禁漫"),
          }),
          createSettingRow({
            title: lang(""),
            onPress: () => {
              this.setState({
                isAdShow: true,
              });
            },
            content: lang("觀看廣告"),
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.settingRow,
          },
          createSettingRow({
            title: lang("聯絡禁漫"),
            onPress: () =>
              ReactNative.Linking.openURL("mailto:www18comic@gmail.com"),
            content: lang("廣告洽詢"),
          })
        ),
        isLogin &&
          React.createElement(
            ReactNative.View,
            {
              style: [
                styles.logoutRow,
                isDarkMode
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
            },
            React.createElement(
              ReactNative.TouchableHighlight,
              {
                style: styles.logoutItem,
                onPress: () => {
                  this.toggleModal("isLogoutVisible");
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.logoutText,
                },
                lang("會員登出")
              )
            )
          )
      );
    }
  }

  const ConnectedSettingsScreen = reactRedux.connect(
    (state) => ({
      Logout: state.Logout,
      Member: state.Member,
      Setting: state.Setting,
    }),
    {
      logout: logoutActions.logout,
      setMemberInfo: memberActions.setMemberInfo,
      setLang: apiSettingActions.setLang,
      setting: apiSettingActions.setting,
      setDark: apiSettingActions.setDark,
    }
  )(SettingsScreen);
  e.default = ConnectedSettingsScreen;
}