/*!
 * module 2206
 * deps: [2,650,825]
 */
export default function __module_2206__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);
  const navigation = r(d[2]);

  // 设置页交互：弹窗切换、语言/图源/夜间模式设置、退出登录。
  const toggleModal = (ctx, modalKey) => {
    ctx.setState((previousState) => {
      const update = {};
      update[modalKey] = !previousState[modalKey];
      return update;
    });
  };

  const confirmLangs = (ctx, langCode) => {
    ReactNative.AsyncStorage.setItem("lang", langCode).then(() => {
      g.currentLang = langCode;
      ctx.forceUpdate();
      ctx.props.onRefresh();
      navigation.navigate("Member");
      const setLang = ctx.props.setLang;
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

  const getShunt = (ctx) => {
    ReactNative.AsyncStorage.getItem("shunt").then((storedShunt) => {
      if (ctx._isMounted) {
        ctx.setState({
          currentShunt: parseInt(storedShunt != null ? storedShunt : 1),
        });
      }
    });
  };

  const confirmShunt = (ctx, shunt) => {
    ReactNative.AsyncStorage.setItem("shunt", String(shunt)).then(() => {
      const setting = ctx.props.setting;
      if (ctx._isMounted) {
        ctx.setState({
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

  const getDarkMode = (ctx) => {
    ReactNative.AsyncStorage.getItem("dark_mode").then((storedMode) => {
      if (ctx._isMounted) {
        ctx.setState({
          currentDarkMode: storedMode != null ? storedMode : "0",
        });
      }
    });
  };

  const confirmDarkMode = (ctx, mode) => {
    g.darkMode = mode;
    ctx.forceUpdate();
    ctx.props.onRefresh();
    navigation.navigate("Main");
    ReactNative.AsyncStorage.setItem("dark_mode", String(mode)).then(() => {
      if (ctx._isMounted) {
        ctx.setState({
          currentDarkMode: mode,
        });
      }
      ctx.props.setDark(
        endpoints.API_APP_SETTING,
        {
          darkMode: mode,
        },
        mode
      );
    });
  };

  const confirmLogout = (ctx) => {
    const props = ctx.props;
    const logout = props.logout;
    const setMemberInfo = props.setMemberInfo;
    logout(endpoints.API_MEMBER_LOOUT, {}, true);
    props.onRefresh();
    ctx.removeAccount();
    setMemberInfo({});
  };

  const removeAccount = async () => {
    await ReactNative.AsyncStorage.removeItem("loginInfo");
  };

  e.toggleModal = toggleModal;
  e.confirmLangs = confirmLangs;
  e.getShunt = getShunt;
  e.confirmShunt = confirmShunt;
  e.getDarkMode = getDarkMode;
  e.confirmDarkMode = confirmDarkMode;
  e.confirmLogout = confirmLogout;
  e.removeAccount = removeAccount;
}
