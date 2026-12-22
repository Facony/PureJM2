/*!
 * module 717
 * deps: [1,440,481,155,156,157,159,162,55,2,718,719,729,730,410,649,650,731,732,651,648,655,733]
 */
export default function __module_717__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[8]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[9]);
  const windowDimensions = interopDefault(r(d[10])).default;
  const carouselModule = r(d[11]);
  const Carousel = carouselModule.default || carouselModule;
  const Pagination =
    carouselModule.Pagination || (Carousel && Carousel.Pagination);
  const colors = r(d[12]).colors;
  const FastImage = interopDefault(r(d[13])).default;
  const reactRedux = r(d[14]);
  const appMeta = r(d[15]);
  const endpoints = r(d[16]);
  const memberActions = r(d[17]);
  const notificationActions = r(d[18]);
  const lang = r(d[19]).lang;
  const apiClient = interopDefault(r(d[20])).default;
  const appHelpers = r(d[21]);

  const BANNER_ITEM_HEIGHT = 80;

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.tertiary,
      paddingTop: 0,
    },
    mainPhoto: {
      width:
        0.4 * windowDimensions.window.height < windowDimensions.window.width
          ? 0.4 * windowDimensions.window.height
          : windowDimensions.window.width,
      height:
        0.4 * windowDimensions.window.height < windowDimensions.window.width
          ? 0.4 * windowDimensions.window.height
          : windowDimensions.window.width,
    },
    paginationContainer: {
      marginTop: -30,
      marginBottom: -10,
    },
    enterButton: {
      width: 0.8 * windowDimensions.window.width,
    },
    enterButtonText: {
      fontSize: 12,
      textAlign: "center",
      backgroundColor: colors.secondary,
      opacity: 1,
      color: "white",
      padding: 15,
    },
    exchangeLinkContainer: {
      flexDirection: "row",
      justifyContent: "space-evenly",
      marginTop: 30,
      flexWrap: "wrap",
    },
    rowContainer: {
      flexDirection: "row",
      justifyContent: "space-around",
    },
    exchangeLinkText: {
      marginBottom: 10,
      width: "30%",
      backgroundColor: "white",
      paddingVertical: 5,
      borderRadius: 5,
      alignSelf: "center",
    },
    adTag: {
      backgroundColor: colors.secondary,
      padding: 10,
      position: "absolute",
      zIndex: 1,
      opacity: 0.6,
      borderRadius: 50,
    },
    adTagText: {
      color: "white",
      fontSize: 20,
    },
  });

  // 启动/年龄确认页：展示顶部广告与轮播、自动登录并拉取未读通知、友情链接及进入首页按钮。
  class LaunchSplashScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        activeTab: 0,
        webViewHeight: 0,
        bannerData: [],
        exchange_link: [],
        randomSix: [],
        splashTopData: [],
      };
      this.flowBackgroundRef = {};
      this.fetchLocalAdData = (group, stateKey) => {
        ReactNative.AsyncStorage.getItem(group).then((cachedValue) => {
          const cache = cachedValue ? JSON.parse(cachedValue) : [];
          if (
            (cache == null ? undefined : cache.ad_version) ===
            g.ad_cache_version
          ) {
            if (group === "pop1_list") {
              cache.ad_data.sort(() => Math.random() - 0.5);
            }
            const stateUpdate = {};
            stateUpdate[stateKey] = cache.ad_data;
            this.setState(stateUpdate);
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
                  this.setState(stateUpdate);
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
      this.getAdData = () => {
        this.fetchLocalAdData("pop1_list", "bannerData");
        this.fetchLocalAdData("splash_top", "splashTopData");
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
                  this.setState({
                    exchange_link: response.data.adv,
                  });
                }
                if (response.data.content) {
                  this.setState({
                    exchange_link: response.data.content,
                  });
                }
              }
            }
          );
        }
      };
      this.getInitialURL = () => {
        if (ReactNative.Platform.OS !== "android") {
          ReactNative.Linking.getInitialURL().then(
            (url) => url && this.redirectToScreen(url)
          );
        }
      };
      this.checkLogin = async () => {
        try {
          const stored = await ReactNative.AsyncStorage.getItem("loginInfo");
          const loginInfo = stored ? JSON.parse(stored) : {};
          const props = this.props;
          const login = props.login;
          const notifications = props.notifications;
          if (loginInfo && loginInfo.username && loginInfo.password) {
            const response = await login(
              endpoints.API_MEMBER_LOGIN,
              loginInfo,
              true
            );
            if (response && response.code === 200) {
              await notifications(
                endpoints.API_API_NOTIFICATIONS_UNREAD,
                {},
                true
              );
            } else {
              console.warn("Login failed, skipping notifications.");
            }
          }
        } catch (error) {
          console.error("checkLogin error:", error);
        }
      };
      this.openURL = (url) => {
        ReactNative.Linking.openURL(url);
      };
      this.renderBannerItem = (renderProps) => {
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
    }

    componentDidUpdate(prevProps, prevState) {
      const links = this.state.exchange_link;
      if (prevState.exchange_link.length === 0 && links.length > 0) {
        const count = links.length;
        this.setState({
          randomSix: links.slice(0, count),
        });
      }
    }

    componentDidMount() {
      const Setting = this.props.Setting;
      this.checkLogin();
      this.getInitialURL();
      this.getAdData();
      setTimeout(() => {
        if (Setting.info.length === 0) {
          alert(lang("獲取數據失敗，請退回重新選擇線路"));
        }
      }, 3000);
      if (g.exchange_link) {
        this.setState({
          exchange_link: g.exchange_link,
        });
      }
    }

    render() {
      const state = this.state;
      const activeTab = state.activeTab;
      const bannerData = state.bannerData;
      const randomSix = state.randomSix;
      const splashTopData = state.splashTopData;
      const Setting = this.props.Setting;
      const currentDate = new Date();
      const renderEnterSection = () => {
        const linkRows = randomSix.reduce((rows, link, index) => {
          if (index % 3 == 0) {
            rows.push([]);
          }
          rows[rows.length - 1].push(link);
          return rows;
        }, []);
        return React.createElement(
          ReactNative.View,
          {
            style: {
              alignItems: "center",
              paddingBottom: 40,
            },
          },
          bannerData &&
            React.createElement(Pagination, {
              dotsLength: bannerData.length,
              activeDotIndex: activeTab,
              containerStyle: styles.paginationContainer,
              inactiveDotColor: "white",
              dotColor: "" + colors.secondary,
              inactiveDotOpacity: 1,
              inactiveDotScale: 1,
              animatedDuration: 10,
              animatedTension: 10,
            }),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              disabled: Setting.isLoading,
              onPress: () => this.props.navigation.navigate("Main"),
              style: styles.enterButton,
            },
            Setting.isLoading &&
              React.createElement(ReactNative.ActivityIndicator, {
                size: "small",
                style: {
                  justifyContent: "center",
                },
                color: colors.primary,
              }),
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  styles.enterButtonText,
                  Setting.isLoading && {
                    opacity: 0.6,
                  },
                ],
              },
              lang("我保證我已滿18歲！確定進入！")
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.exchangeLinkContainer,
            },
            linkRows.map((row, rowIndex) =>
              React.createElement(
                ReactNative.View,
                {
                  key: rowIndex,
                  style: styles.rowContainer,
                },
                row.map((link, linkIndex) =>
                  React.createElement(
                    ReactNative.TouchableOpacity,
                    {
                      key: linkIndex,
                      onPress: () => this.openURL(link.link),
                      style: styles.exchangeLinkText,
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: {
                          color: colors.secondary,
                          alignSelf: "center",
                        },
                      },
                      link.title
                    )
                  )
                )
              )
            )
          )
        );
      };
      const topAd = splashTopData[0];
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: {
              marginLeft: "auto",
              marginRight: "auto",
              marginTop: 40,
            },
            disabled: !(topAd != null && topAd.link),
            onPress: () => this.openURL(topAd == null ? undefined : topAd.link),
          },
          parseInt(topAd == null ? undefined : topAd.adv_type, 10) === 1 &&
            React.createElement(
              ReactNative.View,
              {
                style: styles.adTag,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.adTagText,
                },
                "AD"
              )
            ),
          React.createElement(ReactNative.Image, {
            style: styles.mainPhoto,
            resizeMode: "contain",
            source:
              splashTopData.length > 0
                ? {
                    uri: splashTopData[0].image,
                  }
                : r(d[22]),
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              height: 100,
            },
          },
          bannerData &&
            React.createElement(Carousel, {
              layout: "default",
              ref: (carousel) => {
                this._carousel = carousel;
              },
              data: bannerData,
              renderItem: this.renderBannerItem,
              sliderWidth: windowDimensions.window.width,
              itemWidth: windowDimensions.window.width,
              onSnapToItem: (index) => {
                return this.setState({
                  activeTab: index,
                });
              },
              inactiveSlideScale: 0.5,
              autoplay: false,
              autoplayInterval: 2000,
              autoplayDelay: 0,
            })
        ),
        windowDimensions.window.height / windowDimensions.window.width > 1.8
          ? renderEnterSection()
          : React.createElement(
              ReactNative.ScrollView,
              null,
              renderEnterSection()
            ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              position: "absolute",
              bottom: 5,
              padding: 10,
              width: windowDimensions.window.width,
              flexDirection: "row",
              justifyContent: "space-between",
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: {
                alignSelf: "flex-start",
                color: "white",
              },
            },
            "© 2008-",
            currentDate.getFullYear(),
            " ",
            lang("禁漫天堂")
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                alignSelf: "flex-end",
                color: "white",
              },
            },
            "JM V",
            appMeta.version,
            g.api_source ? "(" + g.api_source + g.api_line_index + ")" : ""
          )
        )
      );
    }
  }

  const ConnectedLaunchSplashScreen = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
      Member: state.Member,
    }),
    {
      login: memberActions.login,
      notifications: notificationActions.notifications,
    }
  )(LaunchSplashScreen);
  e.default = ConnectedLaunchSplashScreen;
}
