/*!
 * module 2206
 * deps: [1,2,650,648,655,825]
 */
export default function __module_2206__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactNative = r(d[1]);
  const endpoints = r(d[2]);
  const apiClient = interopDefault(r(d[3])).default;
  const appHelpers = r(d[4]);
  const navigation = r(d[5]);

  // 设置页交互：广告数据缓存读取、弹窗切换、语言/图源/夜间模式设置、退出登录。
  const getAdData = (ctx, adConfig) => {
    ReactNative.AsyncStorage.getItem(adConfig.group).then((cachedValue) => {
      const cache = cachedValue ? JSON.parse(cachedValue) : [];
      if (cache.ad_version && cache.ad_version === g.ad_cache_version) {
        const cachedUpdate = {};
        cachedUpdate[adConfig.group] = cache.ad_data;
        ctx.setState(cachedUpdate);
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
              ((response.data.adv != null && response.data.adv.length > 0) ||
                response.data.content)
            ) {
              if (response.data.adv != null && response.data.adv.length > 0) {
                const advUpdate = {};
                advUpdate[group] = response.data.adv;
                ctx.setState(advUpdate);
                ctx.setAdData({
                  ad_version: g.ad_cache_version,
                  ad_data: response.data.adv,
                  group,
                });
              }
              if (response.data.content) {
                const contentUpdate = {};
                contentUpdate[group] = response.data.content;
                ctx.setState(contentUpdate);
                ctx.setAdData({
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

  const setAdData = (adData) => {
    if (adData !== "") {
      ReactNative.AsyncStorage.setItem(adData.group, JSON.stringify(adData));
    }
  };

  const toggleModal = (ctx, modalKey) => {
    if (modalKey === "isBulletinVisible" && !ctx.state.isBulletinVisible) {
      ctx.getAdData({
        type: "text",
        group: "bulletin",
        v: g.ad_cache_version,
      });
    }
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
    navigation.navigate("Splash");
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

  const closePopBanner = (ctx) => {
    ctx.setState({
      isAdShow: false,
    });
  };

  e.getAdData = getAdData;
  e.setAdData = setAdData;
  e.toggleModal = toggleModal;
  e.confirmLangs = confirmLangs;
  e.getShunt = getShunt;
  e.confirmShunt = confirmShunt;
  e.getDarkMode = getDarkMode;
  e.confirmDarkMode = confirmDarkMode;
  e.confirmLogout = confirmLogout;
  e.removeAccount = removeAccount;
  e.closePopBanner = closePopBanner;
}
