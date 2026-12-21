/*!
 * module 439
 * deps: []
 */
export default function __module_439__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    objectExtend = interopDefault(r(d[2])),
    ReactModule = r(d[8]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[9]),
    navigationNative = r(d[10]),
    analyticsService = interopDefault(r(d[11])),
    stackInterpolators = r(d[12]),
    apiSettingActions = r(d[13]),
    SplashScreen = interopDefault(r(d[14])),
    MainScreen = interopDefault(r(d[15])),
    MoreListScreen = interopDefault(r(d[16])),
    SerializationListScreen = interopDefault(r(d[17])),
    WeekScreen = interopDefault(r(d[18])),
    CreatorScreen = interopDefault(r(d[19])),
    CreatorWorkScreen = interopDefault(r(d[20])),
    CreatorViewScreen = interopDefault(r(d[21])),
    ChapterScreen = interopDefault(r(d[22])),
    DetailScreen = interopDefault(r(d[23])),
    MemberScreen = interopDefault(r(d[24])),
    SearchScreen = interopDefault(r(d[25])),
    CategoriesScreen = interopDefault(r(d[26])),
    MoreCategoriesScreen = interopDefault(r(d[27])),
    CommentModal = interopDefault(r(d[28])),
    NewThemeModal = interopDefault(r(d[29])),
    UpdateVersionScreen = interopDefault(r(d[30])),
    ApiSwitcherScreen = interopDefault(r(d[31])),
    UserEditScreen = interopDefault(r(d[32])),
    RedeemJChargeScreen = interopDefault(r(d[33])),
    GamesScreen = interopDefault(r(d[34])),
    VideoListScreen = interopDefault(r(d[35])),
    VideoViewScreen = interopDefault(r(d[36])),
    BlogListScreen = interopDefault(r(d[37])),
    BlogViewScreen = interopDefault(r(d[38])),
    GameViewScreen = interopDefault(r(d[39])),
    navigation = r(d[40]),
    AppContent = interopDefault(r(d[41])),
    Toast = interopDefault(r(d[42])),
    apiEndpoints = r(d[43]),
    reactNativeScreens = r(d[44]),
    nativeStack = r(d[45]),
    utils = interopDefault(r(d[46])),
    GameAdScreen = interopDefault(r(d[47])),
    DownloadPageScreen = interopDefault(r(d[48])),
    exceptionHandler = r(d[49]),
    FullScreenAdScreen = interopDefault(r(d[50])),
    apiClient = interopDefault(r(d[51])),
    webViewHelper = interopDefault(r(d[52])),
    reactRedux = r(d[53]),
    appMeta = r(d[54]),
    lang_1 = r(d[55]);

  g.localStorage = ReactNative.AsyncStorage;
  // 全局导航栈：应用所有页面都注册在这里。
  var StackNavigator = nativeStack.createNativeStackNavigator();
  reactNativeScreens.enableScreens();

  var noopErrorHandler = function (error) {};

  // 应用根组件：初始化全局参数、拉取远程线路配置、设置全局异常处理与导航栈。
  class AppConfig extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        appState: ReactNative.AppState.currentState,
      };

      // 启动配置加载：优先读取远程线路列表（多个 CDN 源依次回退），再拉取 setting 接口。
      this.getJson = async () => {
        var CryptoJS = r(d[56]);
        var aesHelper = r(d[57]);
        var setting = this.props.setting;
        var timeout = 15000;
        var fallbackConfig =
          "X+bnzYIcwF6C7Rd3T7njPFBvkT4H81EH0c3oUaI+VfY/xrJrbyXX15mkjAS40zqWOl/veJpMfpo30gU8Jw+GyZdefWqj1sPEggG0hWo9ZzphaCAD4gcjiQ64Sj8jSDXMUG+RPgfzUQfRzehRoj5V9j/GsmtvJdfXmaSMBLjTOpY6X+94mkx+mjfSBTwnD4bJl159aqPWw8SCAbSFaj1nOuFOOHvn5SpItImdhUqqPcROFSZZNmyYxKo/7jsWXih4cqQkFJ51CCQ2d2n0c5HmQbnHiWVbocBIrFlJXESb3baxEzIPMTjF/wUMn+yhaGhE28TZfAuel4Qh4D2fOFNEmI2Yw2TzqLIMBOWgjTz2HFsOW/ZBhCU1QTr+X1OryKDED/He2x+gdMJUSjMJsBkG5LmvK1n4lt0S8mAe05jAmT0w9QWEIlXFwvO5gPn8jcJsY=";
        var key = aesHelper.enc.Utf8.parse(
          CryptoJS("diosfjckwpqpdfjkvnqQjsik")
        );
        var shuntParams = {};
        var fallbackData = {};
        var decryptConfig = function (text) {
          try {
            if (!text || typeof text !== "string") {
              return null;
            }
            var trimmed = text.trim().replace(/^\uFEFF/, "");
            var decrypted = aesHelper.AES.decrypt(trimmed, key, {
              mode: aesHelper.mode.ECB,
              padding: aesHelper.pad.Pkcs7,
            }).toString(aesHelper.enc.Utf8);
            return decrypted ? JSON.parse(decrypted) : null;
          } catch (error) {
            return null;
          }
        };
        var fetchWithTimeout = async (url, options) => {
          try {
            var timeoutPromise = new Promise(function (resolve, reject) {
              return setTimeout(function () {
                return reject(new Error("請求超時"));
              }, timeout);
            });
            var requestPromise = fetch(url, options);
            return await Promise.race([requestPromise, timeoutPromise]);
          } catch (error) {
            throw error;
          }
        };
        var fetchRemoteConfig = async (url) => {
          try {
            var now = new Date();
            var datePart =
              "" + now.getFullYear() + (now.getMonth() + 1) + now.getDate();
            var requestUrl = url + "?time=" + datePart;
            var response = await fetchWithTimeout(requestUrl);
            if (!response.ok || response.status !== 200) {
              return null;
            }
            var text = await response.text();
            var parsed = decryptConfig(text);
            return parsed;
          } catch (error) {
            return null;
          }
        };

        try {
          var storedShunt = await ReactNative.AsyncStorage.getItem("shunt");
          if (parseInt(storedShunt, 10) > 1) {
            shuntParams = {
              app_shunt: parseInt(storedShunt, 10),
            };
          }
          fallbackData = decryptConfig(fallbackConfig);
          var remoteConfig = await fetchRemoteConfig(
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
          if (remoteConfig && remoteConfig.Server && remoteConfig.Server.length > 0) {
            var serverCount = Math.min(4, remoteConfig.Server.length);
            var serverIndex = Math.floor(Math.random() * serverCount);
            g.api_host = remoteConfig.Server[serverIndex];
            g.api_data = remoteConfig;
            g.setting_host = remoteConfig.Setting[0];
            g.api_line_index = serverIndex + 1;
          }
          setting(apiEndpoints.API_APP_SETTING, shuntParams, true);
        } catch (error) {
          if (fallbackData && fallbackData.Server && fallbackData.Server.length > 0) {
            var fallbackCount = Math.min(4, fallbackData.Server.length);
            var fallbackIndex = Math.floor(Math.random() * fallbackCount);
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
                onPress: function () {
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
        var langValue = await ReactNative.AsyncStorage.getItem("lang");
        await ReactNative.AsyncStorage.setItem(
          "lang",
          langValue != null ? langValue : "zh_TW"
        );
        g.currentLang = langValue != null ? langValue : "zh_TW";
        var darkMode = await ReactNative.AsyncStorage.getItem("dark_mode");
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
          var setting = this.props.setting;
          var Setting = this.props.Setting;
          ReactNative.AsyncStorage.getItem("shunt").then(function (storedShunt) {
            var params = {};
            if (parseInt(storedShunt, 10) > 1) {
              params = {
                app_shunt: parseInt(storedShunt, 10),
              };
            }
            setting(apiEndpoints.API_APP_SETTING, params, true);
            if (Setting.info.is_cn) {
              var cnHost = Setting.info.cn_base_url.split("/")[2];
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
        .then(function (userAgent) {
          g.ua = userAgent != null ? userAgent : undefined;
        })
        .catch(function () {});
    }

    componentDidUpdate(prevProps) {
      var Setting = this.props.Setting;
      var prevAdVersion =
        prevProps.Setting && prevProps.Setting.info
          ? prevProps.Setting.info.ad_cache_version
          : undefined;
      var currentAdVersion =
        Setting && Setting.info ? Setting.info.ad_cache_version : undefined;
      if (prevAdVersion !== currentAdVersion && currentAdVersion !== undefined) {
        var adCacheVersion = this.props.Setting.info.ad_cache_version;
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
      this.setState = function () {
        return false;
      };
    }

    renderScreen(name, component, options) {
      return React.createElement(StackNavigator.Screen, {
        name,
        component,
        options,
      });
    }

    render() {
      var self = this;
      var baseOptions = {
        headerShown: false,
        animationEnabled: false,
      };
      var modalOptions = function () {
        return objectExtend.default({}, baseOptions, {
          cardStyleInterpolator:
            stackInterpolators.CardStyleInterpolators.forRevealFromBottomAndroid,
        });
      };
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          navigationNative.NavigationContainer,
          {
            ref: navigation.navigationRef,
            onReady: function () {
              return (self.routeNameRef.current =
                navigation.navigationRef.current.getCurrentRoute().name);
            },
            onStateChange: async function () {
              var previousName = self.routeNameRef.current;
              var currentName =
                navigation.navigationRef.current.getCurrentRoute().name;
              if (previousName !== currentName) {
                await analyticsService.default().logScreenView({
                  screen_name: currentName,
                  screen_class: currentName,
                });
              }
              self.routeNameRef.current = currentName;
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
            this.renderScreen("ApiSwitcher", ApiSwitcherScreen.default, baseOptions),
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
            this.renderScreen("CommentModal", CommentModal.default, modalOptions()),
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
          ref: function (toast) {
            return (g.toastTop = toast);
          },
          placement: "top",
        }),
        React.createElement(Toast.default, {
          ref: function (toast) {
            return (g.toastBottom = toast);
          },
        })
      );
    }
  }

  var ConnectedAppConfig = reactRedux.connect(
    function (state) {
      return {
        Setting: state.Setting,
      };
    },
    {
      setting: apiSettingActions.setting,
    }
  )(AppConfig);
  e.default = ConnectedAppConfig;
}