/*!
 * module 439
 * deps: []
 */
export default function __module_439__(g, r, i, a, m, e, d) {
  var interopDefault = r(d[0]);
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var regenerator = interopDefault(r(d[1])),
    objectExtend = interopDefault(r(d[2])),
    classCallCheck = interopDefault(r(d[3])),
    createClass = interopDefault(r(d[4])),
    inherits = interopDefault(r(d[5])),
    possibleConstructorReturn = interopDefault(r(d[6])),
    getPrototypeOf = interopDefault(r(d[7])),
    React = interopNamespace(r(d[8])),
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
    apiEndpoints = interopNamespace(r(d[43])),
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
  function getWeakMapCache(aa) {
    if ("function" != typeof WeakMap) return null;
    var ab = new WeakMap(),
      ac = new WeakMap();
    return (getWeakMapCache = function (ad) {
      return ad ? ac : ab;
    })(aa);
  }
  function interopNamespace(aa, ab) {
    if (!ab && aa && aa.__esModule) return aa;
    if (null === aa || ("object" != typeof aa && "function" != typeof aa))
      return {
        default: aa,
      };
    var ac = getWeakMapCache(ab);
    if (ac && ac.has(aa)) return ac.get(aa);
    var ad = {},
      af = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var ag in aa)
      if ("default" !== ag && Object.prototype.hasOwnProperty.call(aa, ag)) {
        var ah = af ? Object.getOwnPropertyDescriptor(aa, ag) : null;
        ah && (ah.get || ah.set) ? Object.defineProperty(ad, ag, ah) : (ad[ag] = aa[ag]);
      }
    return (ad.default = aa), ac && ac.set(aa, ad), ad;
  }
  function canReflectConstruct() {
    if ("undefined" == typeof Reflect || !Reflect.construct) return false;
    if (Reflect.construct.sham) return false;
    if ("function" == typeof Proxy) return true;
    try {
      return (
        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})),
        true
      );
    } catch (aa) {
      return false;
    }
  }
  g.localStorage = ReactNative.AsyncStorage;
  // 全局导航栈：应用所有页面都注册在这里。
  var StackNavigator = nativeStack.createNativeStackNavigator();
  reactNativeScreens.enableScreens();
  // 应用根组件：初始化全局参数、拉取远程线路配置、设置全局异常处理与导航栈。
  var noopErrorHandler = function (aa) {},
    AppConfig = (function (aa) {
      inherits.default(af, aa);
      var ab,
        ac,
        ad =
          ((ab = af),
          (ac = canReflectConstruct()),
          function () {
            var ag,
              ah = getPrototypeOf.default(ab);
            if (ac) {
              var ai = getPrototypeOf.default(this).constructor;
              ag = Reflect.construct(ah, arguments, ai);
            } else ag = ah.apply(this, arguments);
            return possibleConstructorReturn.default(this, ag);
          });
      function af(ag) {
        var ah;
        return (
          classCallCheck.default(this, af),
          // 启动配置加载：优先读取远程线路列表（多个 CDN 源依次回退），再拉取 setting 接口。
          ((ah = ad.call(this, ag)).getJson = function () {
            var ai,
              aj,
              ak,
              al,
              am,
              an,
              ao,
              ap,
              aq,
              ar,
              as,
              at,
              au,
              av,
              aw,
              ax,
              ay,
              az,
              aA,
              aB;
            return regenerator.default.async(
              function (aC) {
                for (;;)
                  switch ((aC.prev = aC.next)) {
                    case 0:
                      return (
                        (ai = r(d[56])),
                        (aj = r(d[57])),
                        (ak = ah.props.setting),
                        (al = 15000),
                        (am =
                          "X+bnzYIcwF6C7Rd3T7njPFBvkT4H81EH0c3oUaI+VfY/xrJrbyXX15mkjAS40zqWOl/veJpMfpo30gU8Jw+GyZdefWqj1sPEggG0hWo9ZzphaCAD4gcjiQ64Sj8jSDXMUG+RPgfzUQfRzehRoj5V9j/GsmtvJdfXmaSMBLjTOpY6X+94mkx+mjfSBTwnD4bJl159aqPWw8SCAbSFaj1nOuFOOHvn5SpItImdhUqqPcROFSZZNmyYxKo/7jsWXih4cqQkFJ51CCQ2d2n0c5HmQbnHiWVbocBIrFlJXESb3baxEzIPMTjF/wUMn+yhaGhE28TZfAuel4Qh4D2fOFNEmI2Yw2TzqLIMBOWgjTz2HFsOW/ZBhCU1QTr+X1OryKDED/He2x+gdMJUSjMJsBkG5LmvK1n4lt0S8mAe05jAmT0w9QWEIlXFwvO5gPn8jcJsY="),
                        (an = aj.enc.Utf8.parse(ai("diosfjckwpqpdfjkvnqQjsik"))),
                        (ao = {}),
                        (ap = {}),
                        (aq = function (aD) {
                          try {
                            if (!aD || "string" != typeof aD) return null;
                            var aE = aD.trim().replace(/^\uFEFF/, ""),
                              aF = aj.AES.decrypt(aE, an, {
                                mode: aj.mode.ECB,
                                padding: aj.pad.Pkcs7,
                              }).toString(aj.enc.Utf8);
                            return aF ? JSON.parse(aF) : null;
                          } catch (aG) {
                            return null;
                          }
                        }),
                        (ar = function (aD, aE) {
                          var aF, aG;
                          return regenerator.default.async(
                            function (aH) {
                              for (;;)
                                switch ((aH.prev = aH.next)) {
                                  case 0:
                                    return (
                                      (aH.prev = 0),
                                      (aF = new Promise(function (aI, aJ) {
                                        return setTimeout(function () {
                                          return aJ(new Error("請求超時"));
                                        }, al);
                                      })),
                                      (aG = fetch(aD, aE)),
                                      (aH.next = 5),
                                      regenerator.default.awrap(Promise.race([aG, aF]))
                                    );
                                  case 5:
                                    return aH.abrupt("return", aH.sent);
                                  case 8:
                                    throw ((aH.prev = 8), (aH.t0 = aH.catch(0)), aH.t0);
                                  case 11:
                                  case "end":
                                    return aH.stop();
                                }
                            },
                            null,
                            null,
                            [[0, 8]],
                            Promise
                          );
                        }),
                        (as = function (aD) {
                          var aE, aF, aG, aH, aI, aJ;
                          return regenerator.default.async(
                            function (aK) {
                              for (;;)
                                switch ((aK.prev = aK.next)) {
                                  case 0:
                                    return (
                                      (aE = new Date()),
                                      (aF =
                                        "" +
                                        aE.getFullYear() +
                                        (aE.getMonth() + 1) +
                                        aE.getDate()),
                                      (aG = aD + "?time=" + aF),
                                      (aK.prev = 3),
                                      (aK.next = 6),
                                      regenerator.default.awrap(ar(aG))
                                    );
                                  case 6:
                                    if (!(aH = aK.sent).ok || 200 !== aH.status) {
                                      aK.next = 13;
                                      break;
                                    }
                                    return (
                                      (aK.next = 10), regenerator.default.awrap(aH.text())
                                    );
                                  case 10:
                                    return (
                                      (aI = aK.sent),
                                      (aJ = aq(aI)),
                                      aK.abrupt("return", aJ)
                                    );
                                  case 13:
                                    aK.next = 17;
                                    break;
                                  case 15:
                                    (aK.prev = 15), (aK.t0 = aK.catch(3));
                                  case 17:
                                    return aK.abrupt("return", null);
                                  case 18:
                                  case "end":
                                    return aK.stop();
                                }
                            },
                            null,
                            null,
                            [[3, 15]],
                            Promise
                          );
                        }),
                        (aC.prev = 11),
                        (aC.next = 14),
                        regenerator.default.awrap(
                          ReactNative.AsyncStorage.getItem("shunt")
                        )
                      );
                    case 14:
                      return (
                        (at = aC.sent),
                        parseInt(at, 10) > 1 &&
                          (ao = {
                            app_shunt: parseInt(at, 10),
                          }),
                        (ap = aq(am)),
                        (aC.next = 19),
                        regenerator.default.awrap(
                          as(
                            "https://rup4a04-c02.tos-cn-hongkong.bytepluses.com/newsvr-2025.txt"
                          )
                        )
                      );
                    case 19:
                      if (((au = aC.sent), (av = au), (g.api_source = "A"), av)) {
                        aC.next = 28;
                        break;
                      }
                      return (
                        (aC.next = 25),
                        regenerator.default.awrap(
                          as(
                            "https://rup4a04-c01.tos-ap-southeast-1.bytepluses.com/newsvr-2025.txt"
                          )
                        )
                      );
                    case 25:
                      (aw = aC.sent), (av = aw), (g.api_source = "B");
                    case 28:
                      if (av) {
                        aC.next = 34;
                        break;
                      }
                      return (
                        (aC.next = 31),
                        regenerator.default.awrap(
                          as(
                            "https://rup4a04-c03.tos-cn-beijing.bytepluses.com.cn/newsvr-2025.txt"
                          )
                        )
                      );
                    case 31:
                      (ax = aC.sent), (av = ax), (g.api_source = "C");
                    case 34:
                      av || ((av = ap), (g.api_source = "back")),
                        av &&
                          av.Server &&
                          av.Server.length > 0 &&
                          ((ay = Math.min(4, av.Server.length)),
                          (az = Math.floor(Math.random() * ay)),
                          (g.api_host = av.Server[az]),
                          (g.api_data = av),
                          (g.setting_host = av.Setting[0]),
                          (g.api_line_index = az + 1)),
                        ak(apiEndpoints.API_APP_SETTING, ao, true),
                        (aC.next = 43);
                      break;
                    case 39:
                      (aC.prev = 39),
                        (aC.t0 = aC.catch(11)),
                        ap &&
                          ap.Server &&
                          ap.Server.length > 0 &&
                          ((aA = Math.min(4, ap.Server.length)),
                          (aB = Math.floor(Math.random() * aA)),
                          (g.api_host = ap.Server[aB]),
                          (g.api_data = ap),
                          (g.setting_host = ap.Setting[0]),
                          (g.api_line_index = aB + 1)),
                        ak(apiEndpoints.API_APP_SETTING, ao, true);
                    case 43:
                    case "end":
                      return aC.stop();
                  }
              },
              null,
              null,
              [[11, 39]],
              Promise
            );
          }),
          // 全局 JS 异常处理：弹出错误信息并上报 API_ERROR_LOG。
          (ah.errorHandler = function (ai, aj) {
            aj &&
              (noopErrorHandler(ai),
              ReactNative.Alert.alert(
                lang_1.lang("發生錯誤"),
                lang_1.lang(
                  "Error: " +
                    (aj ? "Fatal:" : "") +
                    "\x20" +
                    ai.name +
                    "\x20" +
                    ai.message +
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
              ),
              apiClient.default.fetchPost(apiEndpoints.API_ERROR_LOG, {
                message: ai.message + ",\x20" + encodeURIComponent(g.current_url),
                user_agent: g.ua,
              }));
          }),
          // 从 AsyncStorage 读取语言与深色模式，首次启动写入默认值（zh_TW / 0）。
          (ah.setStorageParams = function () {
            var ai, aj;
            return regenerator.default.async(
              function (ak) {
                for (;;)
                  switch ((ak.prev = ak.next)) {
                    case 0:
                      return (
                        (ak.next = 2),
                        regenerator.default.awrap(
                          ReactNative.AsyncStorage.getItem("lang")
                        )
                      );
                    case 2:
                      return (
                        (ai = ak.sent),
                        (ak.next = 5),
                        regenerator.default.awrap(
                          ReactNative.AsyncStorage.setItem(
                            "lang",
                            null != ai ? ai : "zh_TW"
                          )
                        )
                      );
                    case 5:
                      return (
                        (g.currentLang = null != ai ? ai : "zh_TW"),
                        (ak.next = 8),
                        regenerator.default.awrap(
                          ReactNative.AsyncStorage.getItem("dark_mode")
                        )
                      );
                    case 8:
                      return (
                        (aj = ak.sent),
                        (ak.next = 11),
                        regenerator.default.awrap(
                          ReactNative.AsyncStorage.setItem(
                            "dark_mode",
                            null != aj ? aj : "0"
                          )
                        )
                      );
                    case 11:
                      g.darkMode = null != aj ? aj : "0";
                    case 12:
                    case "end":
                      return ak.stop();
                  }
              },
              null,
              null,
              null,
              Promise
            );
          }),
          // 前后台切换：从后台回到前台时刷新 setting 与 CN 线路域名。
          (ah._handleAppStateChange = function (ai) {
            if (ah.state.appState.match(/inactive|background/) && "active" === ai) {
              var aj = ah.props,
                ak = aj.setting,
                al = aj.Setting;
              ReactNative.AsyncStorage.getItem("shunt").then(function (am) {
                var an = {};
                if (
                  (parseInt(am, 10) > 1 &&
                    (an = {
                      app_shunt: parseInt(am, 10),
                    }),
                  ak(apiEndpoints.API_APP_SETTING, an, true),
                  al.info.is_cn)
                ) {
                  var ao = al.info.cn_base_url.split("/")[2];
                  g.api_host = ao;
                }
              });
            }
            ah.setState({
              appState: ai,
            });
          }),
          // DeepLink 跳转：按 URL 路由到对应页面。
          (ah._handleDeepLink = function (ai) {
            utils.default.redirectToScreen(ai.url);
          }),
          (ah.state = {
            appState: ReactNative.AppState.currentState,
          }),
          exceptionHandler.setJSExceptionHandler(ah.errorHandler, true),
          ah
        );
      }
      return (
        createClass.default(af, [
          {
            key: "componentDidMount",
            value: function () {
              (this._isMounted = true),
                this.getJson(),
                this.setStorageParams(),
                (this.routeNameRef = React.default.createRef()),
                ReactNative.AppState.addEventListener(
                  "change",
                  this._handleAppStateChange
                ),
                ReactNative.Linking.addEventListener("url", this._handleDeepLink),
                webViewHelper.default
                  .getWebViewUserAgent()
                  .then(function (ag) {
                    g.ua = null != ag ? ag : void 0;
                  })
                  .catch(function (ag) {});
            },
          },
          {
            key: "componentDidUpdate",
            value: function (ag) {
              var ah,
                ai,
                aj,
                ak = this.props.Setting;
              if (
                (null == (ah = ag.Setting.info) ? void 0 : ah.ad_cache_version) !==
                  (null == (ai = ak.info) ? void 0 : ai.ad_cache_version) &&
                void 0 !== (null == (aj = ak.info) ? void 0 : aj.ad_cache_version)
              ) {
                var al = this.props.Setting.info.ad_cache_version;
                (g.ad_cache_version = null != al ? al : 1),
                  (g.setting_version = this.props.Setting.info.version);
              }
            },
          },
          {
            key: "componentWillUnmount",
            value: function () {
              (this._isMounted = false),
                ReactNative.AppState.removeEventListener(
                  "change",
                  this._handleAppStateChange
                ),
                ReactNative.Linking.removeEventListener("url"),
                (this.setState = function () {
                  return false;
                });
            },
          },
          {
            key: "render",
            value: function () {
              // 渲染根导航容器、全部页面路由与全局 Toast 容器。
              var ag = this,
                ah = {
                  headerShown: false,
                  animationEnabled: false,
                };
              return React.default.createElement(
                React.default.Fragment,
                null,
                React.default.createElement(
                  navigationNative.NavigationContainer,
                  {
                    ref: navigation.navigationRef,
                    onReady: function () {
                      return (ag.routeNameRef.current =
                        navigation.navigationRef.current.getCurrentRoute().name);
                    },
                    onStateChange: function (ai) {
                      var aj, ak;
                      return regenerator.default.async(
                        function (al) {
                          for (;;)
                            switch ((al.prev = al.next)) {
                              case 0:
                                if (
                                  ((aj = ag.routeNameRef.current),
                                  (ak =
                                    navigation.navigationRef.current.getCurrentRoute()
                                      .name),
                                  aj === ak)
                                ) {
                                  al.next = 5;
                                  break;
                                }
                                return (
                                  (al.next = 5),
                                  regenerator.default.awrap(
                                    analyticsService.default().logScreenView({
                                      screen_name: ak,
                                      screen_class: ak,
                                    })
                                  )
                                );
                              case 5:
                                ag.routeNameRef.current = ak;
                              case 6:
                              case "end":
                                return al.stop();
                            }
                        },
                        null,
                        null,
                        null,
                        Promise
                      );
                    },
                  },
                  React.default.createElement(AppContent.default, null),
                  React.default.createElement(
                    StackNavigator.Navigator,
                    {
                      screenOptions: {
                        animationEnabled: false,
                      },
                    },
                    React.default.createElement(StackNavigator.Screen, {
                      name: "ApiSwitcher",
                      component: ApiSwitcherScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "FullScreenAd",
                      component: FullScreenAdScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Splash",
                      component: SplashScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "GameAd",
                      component: GameAdScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Main",
                      component: MainScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "MoreList",
                      component: MoreListScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "SerializationList",
                      component: SerializationListScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Week",
                      component: WeekScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Creator",
                      component: CreatorScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "CreatorWork",
                      component: CreatorWorkScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "CreatorView",
                      component: CreatorViewScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Detail",
                      component: DetailScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Chapter",
                      component: ChapterScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Member",
                      component: MemberScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Search",
                      component: SearchScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Categories",
                      component: CategoriesScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "MoreCategories",
                      component: MoreCategoriesScreen.default,
                      options: objectExtend.default({}, ah, {
                        cardStyleInterpolator:
                          stackInterpolators.CardStyleInterpolators.forHorizontalIOS,
                      }),
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "CommentModal",
                      component: CommentModal.default,
                      options: objectExtend.default({}, ah, {
                        cardStyleInterpolator:
                          stackInterpolators.CardStyleInterpolators
                            .forRevealFromBottomAndroid,
                      }),
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "NewThemeModal",
                      component: NewThemeModal.default,
                      options: objectExtend.default({}, ah, {
                        cardStyleInterpolator:
                          stackInterpolators.CardStyleInterpolators
                            .forRevealFromBottomAndroid,
                      }),
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "UpdateVersion",
                      component: UpdateVersionScreen.default,
                      options: objectExtend.default({}, ah, {
                        cardStyleInterpolator:
                          stackInterpolators.CardStyleInterpolators
                            .forRevealFromBottomAndroid,
                      }),
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "Games",
                      component: GamesScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "VideoList",
                      component: VideoListScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "VideoView",
                      component: VideoViewScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "BlogList",
                      component: BlogListScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "BlogView",
                      component: BlogViewScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "GameView",
                      component: GameViewScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "DownloadPage",
                      component: DownloadPageScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "UserEdit",
                      component: UserEditScreen.default,
                      options: ah,
                    }),
                    React.default.createElement(StackNavigator.Screen, {
                      name: "RedeemJCharge",
                      component: RedeemJChargeScreen.default,
                      options: ah,
                    })
                  )
                ),
                React.default.createElement(Toast.default, {
                  ref: function (ai) {
                    return (g.toastTop = ai);
                  },
                  placement: "top",
                }),
                React.default.createElement(Toast.default, {
                  ref: function (ai) {
                    return (g.toastBottom = ai);
                  },
                })
              );
            },
          },
        ]),
        af
      );
    })(React.Component),
    ConnectedAppConfig = reactRedux.connect(
      function (aa) {
        return {
          Setting: aa.Setting,
        };
      },
      {
        setting: apiSettingActions.setting,
      }
    )(AppConfig);
  e.default = ConnectedAppConfig;
}
