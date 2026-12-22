/*!
 * module 439
 * deps: [1,440,58,155,156,157,159,162,55,2,441,536,565,647,717,734,2047,2049,2050,2051,2052,2053,2054,2101,1871,2108,1661,2111,2112,2113,2114,2125,2126,2135,2041,2043,2139,2140,2144,2145,825,2146,1640,650,607,2147,1628,2152,2153,2154,2155,648,2156,410,649,651,679,683]
 */
export default function __module_439__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const objectExtend = interopDefault(r(d[2]));
  const ReactModule = r(d[8]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[9]);
  const navigationNative = r(d[10]);
  const analyticsService = interopDefault(r(d[11]));
  const stackInterpolators = r(d[12]);
  const apiSettingActions = r(d[13]);
  const SplashScreen = interopDefault(r(d[14]));
  const MainScreen = interopDefault(r(d[15]));
  const MoreListScreen = interopDefault(r(d[16]));
  const SerializationListScreen = interopDefault(r(d[17]));
  const WeekScreen = interopDefault(r(d[18]));
  const CreatorScreen = interopDefault(r(d[19]));
  const CreatorWorkScreen = interopDefault(r(d[20]));
  const CreatorViewScreen = interopDefault(r(d[21]));
  const ChapterScreen = interopDefault(r(d[22]));
  const DetailScreen = interopDefault(r(d[23]));
  const MemberScreen = interopDefault(r(d[24]));
  const SearchScreen = interopDefault(r(d[25]));
  const CategoriesScreen = interopDefault(r(d[26]));
  const MoreCategoriesScreen = interopDefault(r(d[27]));
  const CommentModal = interopDefault(r(d[28]));
  const NewThemeModal = interopDefault(r(d[29]));
  const UpdateVersionScreen = interopDefault(r(d[30]));
  const ApiSwitcherScreen = interopDefault(r(d[31]));
  const UserEditScreen = interopDefault(r(d[32]));
  const RedeemJChargeScreen = interopDefault(r(d[33]));
  const GamesScreen = interopDefault(r(d[34]));
  const VideoListScreen = interopDefault(r(d[35]));
  const VideoViewScreen = interopDefault(r(d[36]));
  const BlogListScreen = interopDefault(r(d[37]));
  const BlogViewScreen = interopDefault(r(d[38]));
  const GameViewScreen = interopDefault(r(d[39]));
  const navigation = r(d[40]);
  const AppContent = interopDefault(r(d[41]));
  const Toast = interopDefault(r(d[42]));
  const apiEndpoints = r(d[43]);
  const reactNativeScreens = r(d[44]);
  const nativeStack = r(d[45]);
  const utils = interopDefault(r(d[46]));
  const GameAdScreen = interopDefault(r(d[47]));
  const DownloadPageScreen = interopDefault(r(d[48]));
  const exceptionHandler = r(d[49]);
  const FullScreenAdScreen = interopDefault(r(d[50]));
  const apiClient = interopDefault(r(d[51]));
  const webViewHelper = interopDefault(r(d[52]));
  const reactRedux = r(d[53]);
  const appMeta = r(d[54]);
  const lang_1 = r(d[55]);

  g.localStorage = ReactNative.AsyncStorage;
  // 全局导航栈：应用所有页面都注册在这里。
  const StackNavigator = nativeStack.createNativeStackNavigator();
  reactNativeScreens.enableScreens();

  const noopErrorHandler = () => {};

  // 应用根组件：初始化全局参数、拉取远程线路配置、设置全局异常处理与导航栈。
  class AppConfig extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        appState: ReactNative.AppState.currentState,
      };

      // 启动配置加载：优先读取远程线路列表（多个 CDN 源依次回退），再拉取 setting 接口。
      this.getJson = async () => {
        const CryptoJS = r(d[56]);
        const aesHelper = r(d[57]);
        const setting = this.props.setting;
        const timeout = 15000;
        const fallbackConfig =
          "X+bnzYIcwF6C7Rd3T7njPFBvkT4H81EH0c3oUaI+VfY/xrJrbyXX15mkjAS40zqWOl/veJpMfpo30gU8Jw+GyZdefWqj1sPEggG0hWo9ZzphaCAD4gcjiQ64Sj8jSDXMUG+RPgfzUQfRzehRoj5V9j/GsmtvJdfXmaSMBLjTOpY6X+94mkx+mjfSBTwnD4bJl159aqPWw8SCAbSFaj1nOuFOOHvn5SpItImdhUqqPcROFSZZNmyYxKo/7jsWXih4cqQkFJ51CCQ2d2n0c5HmQbnHiWVbocBIrFlJXESb3baxEzIPMTjF/wUMn+yhaGhE28TZfAuel4Qh4D2fOFNEmI2Yw2TzqLIMBOWgjTz2HFsOW/ZBhCU1QTr+X1OryKDED/He2x+gdMJUSjMJsBkG5LmvK1n4lt0S8mAe05jAmT0w9QWEIlXFwvO5gPn8jcJsY=";
        const key = aesHelper.enc.Utf8.parse(
          CryptoJS("diosfjckwpqpdfjkvnqQjsik")
        );
        let shuntParams = {};
        let fallbackData = {};
        const decryptConfig = (text) => {
          try {
            if (!text || typeof text !== "string") {
              return null;
            }
            const trimmed = text.trim().replace(/^\uFEFF/, "");
            const decrypted = aesHelper.AES.decrypt(trimmed, key, {
              mode: aesHelper.mode.ECB,
              padding: aesHelper.pad.Pkcs7,
            }).toString(aesHelper.enc.Utf8);
            return decrypted ? JSON.parse(decrypted) : null;
          } catch (error) {
            return null;
          }
        };
        const fetchWithTimeout = async (url, options) => {
          try {
            const timeoutPromise = new Promise((resolve, reject) => {
              return setTimeout(() => {
                return reject(new Error("請求超時"));
              }, timeout);
            });
            const requestPromise = fetch(url, options);
            return await Promise.race([requestPromise, timeoutPromise]);
          } catch (error) {
            throw error;
          }
        };
        const fetchRemoteConfig = async (url) => {
          try {
            const now = new Date();
            const datePart =
              "" + now.getFullYear() + (now.getMonth() + 1) + now.getDate();
            const requestUrl = url + "?time=" + datePart;
            const response = await fetchWithTimeout(requestUrl);
            if (!response.ok || response.status !== 200) {
              return null;
            }
            const text = await response.text();
            const parsed = decryptConfig(text);
            return parsed;
          } catch (error) {
            return null;
          }
        };

        try {
          const storedShunt = await ReactNative.AsyncStorage.getItem("shunt");
          if (parseInt(storedShunt, 10) > 1) {
            shuntParams = {
              app_shunt: parseInt(storedShunt, 10),
            };
          }
          fallbackData = decryptConfig(fallbackConfig);
          let remoteConfig = await fetchRemoteConfig(
            "https://rup4a04-c02.tos-cn-hongkong.bytepluses.com/newsvr-2025.txt"
          );
          g.api_source = "A";
          if (!remoteConfig) {
            remoteConfig = await fetchRemoteConfig(
              "https://rup4a04-c01.tos-ap-southeast-1.bytepluses.com/newsvr-2025.txt"
            );
            g.api_source = "B";
          }
          if (!remoteConfig) {
            remoteConfig = await fetchRemoteConfig(
              "https://rup4a04-c03.tos-cn-beijing.bytepluses.com.cn/newsvr-2025.txt"
            );
            g.api_source = "C";
          }
          if (!remoteConfig) {
            remoteConfig = fallbackData;
            g.api_source = "back";
          }
          if (
            remoteConfig &&
            remoteConfig.Server &&
            remoteConfig.Server.length > 0
          ) {
            const serverCount = Math.min(4, remoteConfig.Server.length);
            const serverIndex = Math.floor(Math.random() * serverCount);
            g.api_host = remoteConfig.Server[serverIndex];
            g.api_data = remoteConfig;
            g.setting_host = remoteConfig.Setting[0];
            g.api_line_index = serverIndex + 1;
          }
          setting(apiEndpoints.API_APP_SETTING, shuntParams, true);
        } catch (error) {
          if (
            fallbackData &&
            fallbackData.Server &&
            fallbackData.Server.length > 0
          ) {
            const fallbackCount = Math.min(4, fallbackData.Server.length);
            const fallbackIndex = Math.floor(Math.random() * fallbackCount);
            g.api_host = fallbackData.Server[fallbackIndex];
            g.api_data = fallbackData;
            g.setting_host = fallbackData.Setting[0];
            g.api_line_index = fallbackIndex + 1;
          }
          setting(apiEndpoints.API_APP_SETTING, shuntParams, true);
        }
      };

      // 全局 JS 异常处理：弹出错误信息并上报 API_ERROR_LOG。
      this.errorHandler = (error, isFatal) => {
        if (isFatal) {
          noopErrorHandler(error);
          ReactNative.Alert.alert(
            lang_1.lang("發生錯誤"),
            lang_1.lang(
              "Error: " +
                (isFatal ? "Fatal:" : "") +
                " " +
                error.name +
                " " +
                error.message +
                "\n\n目前版本為 " +
                appMeta.version +
                "版，最新版本為 " +
                g.setting_version +
                "版\n\n若仍有問題請截圖到官方Discord群\nhttps://discord.gg/V74p7HM\n#網站與app問題回報\n\n請截圖至網站社群或信箱留言回報問題(Discord 、Telegram ...)\n\n"
            ),
            [
              {
                text: lang_1.lang("關閉"),
                onPress: () => {
                  ReactNative.BackHandler.exitApp();
                },
              },
            ]
          );
          apiClient.default.fetchPost(apiEndpoints.API_ERROR_LOG, {
            message: error.message + ", " + encodeURIComponent(g.current_url),
            user_agent: g.ua,
          });
        }
      };

      // 从 AsyncStorage 读取语言与深色模式，首次启动写入默认值（zh_TW / 0）。
      this.setStorageParams = async () => {
        const langValue = await ReactNative.AsyncStorage.getItem("lang");
        await ReactNative.AsyncStorage.setItem(
          "lang",
          langValue != null ? langValue : "zh_TW"
        );
        g.currentLang = langValue != null ? langValue : "zh_TW";
        const darkMode = await ReactNative.AsyncStorage.getItem("dark_mode");
        await ReactNative.AsyncStorage.setItem(
          "dark_mode",
          darkMode != null ? darkMode : "0"
        );
        g.darkMode = darkMode != null ? darkMode : "0";
      };

      // 前后台切换：从后台回到前台时刷新 setting 与 CN 线路域名。
      this._handleAppStateChange = (nextAppState) => {
        if (
          this.state.appState.match(/inactive|background/) &&
          nextAppState === "active"
        ) {
          const setting = this.props.setting;
          const Setting = this.props.Setting;
          ReactNative.AsyncStorage.getItem("shunt").then((storedShunt) => {
            let params = {};
            if (parseInt(storedShunt, 10) > 1) {
              params = {
                app_shunt: parseInt(storedShunt, 10),
              };
            }
            setting(apiEndpoints.API_APP_SETTING, params, true);
            if (Setting.info.is_cn) {
              const cnHost = Setting.info.cn_base_url.split("/")[2];
              g.api_host = cnHost;
            }
          });
        }
        this.setState({
          appState: nextAppState,
        });
      };

      // DeepLink 跳转：按 URL 路由到对应页面。
      this._handleDeepLink = (event) => {
        utils.default.redirectToScreen(event.url);
      };

      exceptionHandler.setJSExceptionHandler(this.errorHandler, true);
    }

    componentDidMount() {
      this._isMounted = true;
      this.getJson();
      this.setStorageParams();
      this.routeNameRef = React.createRef();
      ReactNative.AppState.addEventListener(
        "change",
        this._handleAppStateChange
      );
      ReactNative.Linking.addEventListener("url", this._handleDeepLink);
      webViewHelper.default
        .getWebViewUserAgent()
        .then((userAgent) => {
          g.ua = userAgent != null ? userAgent : undefined;
        })
        .catch(() => {});
    }

    componentDidUpdate(prevProps) {
      const Setting = this.props.Setting;
      const prevAdVersion =
        prevProps.Setting && prevProps.Setting.info
          ? prevProps.Setting.info.ad_cache_version
          : undefined;
      const currentAdVersion =
        Setting && Setting.info ? Setting.info.ad_cache_version : undefined;
      if (
        prevAdVersion !== currentAdVersion &&
        currentAdVersion !== undefined
      ) {
        const adCacheVersion = this.props.Setting.info.ad_cache_version;
        g.ad_cache_version = adCacheVersion != null ? adCacheVersion : 1;
        g.setting_version = this.props.Setting.info.version;
      }
    }

    componentWillUnmount() {
      this._isMounted = false;
      ReactNative.AppState.removeEventListener(
        "change",
        this._handleAppStateChange
      );
      ReactNative.Linking.removeEventListener("url");
      this.setState = () => false;
    }

    renderScreen(name, component, options) {
      return React.createElement(StackNavigator.Screen, {
        name,
        component,
        options,
      });
    }

    render() {
      const baseOptions = {
        headerShown: false,
        animationEnabled: false,
      };
      const modalOptions = () =>
        objectExtend.default({}, baseOptions, {
          cardStyleInterpolator:
            stackInterpolators.CardStyleInterpolators
              .forRevealFromBottomAndroid,
        });
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          navigationNative.NavigationContainer,
          {
            ref: navigation.navigationRef,
            onReady: () =>
              (this.routeNameRef.current =
                navigation.navigationRef.current.getCurrentRoute().name),
            onStateChange: async () => {
              const previousName = this.routeNameRef.current;
              const currentName =
                navigation.navigationRef.current.getCurrentRoute().name;
              if (previousName !== currentName) {
                await analyticsService.default().logScreenView({
                  screen_name: currentName,
                  screen_class: currentName,
                });
              }
              this.routeNameRef.current = currentName;
            },
          },
          React.createElement(AppContent.default, null),
          React.createElement(
            StackNavigator.Navigator,
            {
              screenOptions: {
                animationEnabled: false,
              },
            },
            this.renderScreen(
              "ApiSwitcher",
              ApiSwitcherScreen.default,
              baseOptions
            ),
            this.renderScreen(
              "FullScreenAd",
              FullScreenAdScreen.default,
              baseOptions
            ),
            this.renderScreen("Splash", SplashScreen.default, baseOptions),
            this.renderScreen("GameAd", GameAdScreen.default, baseOptions),
            this.renderScreen("Main", MainScreen.default, baseOptions),
            this.renderScreen("MoreList", MoreListScreen.default, baseOptions),
            this.renderScreen(
              "SerializationList",
              SerializationListScreen.default,
              baseOptions
            ),
            this.renderScreen("Week", WeekScreen.default, baseOptions),
            this.renderScreen("Creator", CreatorScreen.default, baseOptions),
            this.renderScreen(
              "CreatorWork",
              CreatorWorkScreen.default,
              baseOptions
            ),
            this.renderScreen(
              "CreatorView",
              CreatorViewScreen.default,
              baseOptions
            ),
            this.renderScreen("Detail", DetailScreen.default, baseOptions),
            this.renderScreen("Chapter", ChapterScreen.default, baseOptions),
            this.renderScreen("Member", MemberScreen.default, baseOptions),
            this.renderScreen("Search", SearchScreen.default, baseOptions),
            this.renderScreen(
              "Categories",
              CategoriesScreen.default,
              baseOptions
            ),
            this.renderScreen(
              "MoreCategories",
              MoreCategoriesScreen.default,
              objectExtend.default({}, baseOptions, {
                cardStyleInterpolator:
                  stackInterpolators.CardStyleInterpolators.forHorizontalIOS,
              })
            ),
            this.renderScreen(
              "CommentModal",
              CommentModal.default,
              modalOptions()
            ),
            this.renderScreen(
              "NewThemeModal",
              NewThemeModal.default,
              modalOptions()
            ),
            this.renderScreen(
              "UpdateVersion",
              UpdateVersionScreen.default,
              modalOptions()
            ),
            this.renderScreen("Games", GamesScreen.default, baseOptions),
            this.renderScreen(
              "VideoList",
              VideoListScreen.default,
              baseOptions
            ),
            this.renderScreen(
              "VideoView",
              VideoViewScreen.default,
              baseOptions
            ),
            this.renderScreen("BlogList", BlogListScreen.default, baseOptions),
            this.renderScreen("BlogView", BlogViewScreen.default, baseOptions),
            this.renderScreen("GameView", GameViewScreen.default, baseOptions),
            this.renderScreen(
              "DownloadPage",
              DownloadPageScreen.default,
              baseOptions
            ),
            this.renderScreen("UserEdit", UserEditScreen.default, baseOptions),
            this.renderScreen(
              "RedeemJCharge",
              RedeemJChargeScreen.default,
              baseOptions
            )
          )
        ),
        React.createElement(Toast.default, {
          ref: (toast) => (g.toastTop = toast),
          placement: "top",
        }),
        React.createElement(Toast.default, {
          ref: (toast) => (g.toastBottom = toast),
        })
      );
    }
  }

  const ConnectedAppConfig = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
    }),
    {
      setting: apiSettingActions.setting,
    }
  )(AppConfig);
  e.default = ConnectedAppConfig;
}
