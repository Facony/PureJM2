/*!
 * module 2213
 * deps: [1,55,2,718,729,730,650,648,655]
 */
export default function __module_2213__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const windowDimensions = interopDefault(r(d[3])).default;
  const colors = r(d[4]).colors;
  const FastImage = interopDefault(r(d[5])).default;
  const endpoints = r(d[6]);
  const apiClient = interopDefault(r(d[7])).default;
  const appHelpers = r(d[8]);

  const BANNER_ITEM_HEIGHT = 80;

  // 启动/年龄确认页交互：广告缓存读取、友情链接请求、初始 URL、自动登录、外链打开与横幅条目渲染。
  const fetchLocalAdData = (ctx, group, stateKey) => {
    ReactNative.AsyncStorage.getItem(group).then((cachedValue) => {
      const cache = cachedValue ? JSON.parse(cachedValue) : [];
      if (
        (cache == null ? undefined : cache.ad_version) === g.ad_cache_version
      ) {
        if (group === "pop1_list") {
          cache.ad_data.sort(() => Math.random() - 0.5);
        }
        const stateUpdate = {};
        stateUpdate[stateKey] = cache.ad_data;
        ctx.setState(stateUpdate);
      } else {
        apiClient.fetchSkipEc(
          endpoints.API_ADVERTISE,
          {
            type: "img",
            group,
            v: g.ad_cache_version,
            lang: appHelpers.getLanguage(),
            ipcountry: appHelpers.getIpCountry(),
          },
          (response) => {
            const adv =
              (response.data == null ? undefined : response.data.adv) || [];
            if (adv.length > 0) {
              const stateUpdate = {};
              stateUpdate[stateKey] = adv;
              ctx.setState(stateUpdate);
              ReactNative.AsyncStorage.setItem(
                group,
                JSON.stringify({
                  ad_version: g.ad_cache_version,
                  ad_data: adv,
                })
              );
            }
          }
        );
      }
    });
  };

  const getAdData = (ctx) => {
    ctx.fetchLocalAdData("pop1_list", "bannerData");
    ctx.fetchLocalAdData("splash_top", "splashTopData");
    if (!g.exchange_link) {
      apiClient.fetchSkipEc(
        endpoints.API_ADVERTISE,
        {
          type: "link",
          group: "exchange_link",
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
              ctx.setState({
                exchange_link: response.data.adv,
              });
            }
            if (response.data.content) {
              ctx.setState({
                exchange_link: response.data.content,
              });
            }
          }
        }
      );
    }
  };

  const getInitialURL = (ctx) => {
    if (ReactNative.Platform.OS !== "android") {
      ReactNative.Linking.getInitialURL().then(
        (url) => url && ctx.redirectToScreen(url)
      );
    }
  };

  const checkLogin = async (ctx) => {
    try {
      const stored = await ReactNative.AsyncStorage.getItem("loginInfo");
      const loginInfo = stored ? JSON.parse(stored) : {};
      const props = ctx.props;
      const login = props.login;
      const notifications = props.notifications;
      if (loginInfo && loginInfo.username && loginInfo.password) {
        const response = await login(
          endpoints.API_MEMBER_LOGIN,
          loginInfo,
          true
        );
        if (response && response.code === 200) {
          await notifications(endpoints.API_API_NOTIFICATIONS_UNREAD, {}, true);
        } else {
          console.warn("Login failed, skipping notifications.");
        }
      }
    } catch (error) {
      console.error("checkLogin error:", error);
    }
  };

  const openURL = (ctx, url) => {
    ReactNative.Linking.openURL(url);
  };

  const renderBannerItem = (renderProps) => {
    const item = renderProps.item;
    return React.createElement(
      ReactNative.TouchableOpacity,
      {
        style: {
          padding: 10,
        },
        onPress: () => ReactNative.Linking.openURL(item.link),
      },
      parseInt(item.adv_type, 10) === 1 &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              backgroundColor: colors.secondary,
              padding: 5,
              position: "absolute",
              zIndex: 1,
              opacity: 0.6,
              borderRadius: 50,
              top: 10,
              left: 10,
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                color: "white",
                fontSize: 16,
              },
            },
            "AD"
          )
        ),
      React.createElement(FastImage, {
        style: {
          width: windowDimensions.window.width - 20,
          borderRadius: 5,
          height: BANNER_ITEM_HEIGHT,
        },
        resizeMode: "stretch",
        resizeMethod: "auto",
        source: {
          uri: item.image,
        },
      })
    );
  };

  e.fetchLocalAdData = fetchLocalAdData;
  e.getAdData = getAdData;
  e.getInitialURL = getInitialURL;
  e.checkLogin = checkLogin;
  e.openURL = openURL;
  e.renderBannerItem = renderBannerItem;
}
