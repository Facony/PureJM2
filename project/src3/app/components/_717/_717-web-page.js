/*!
 * module 717
 * deps: [1,440,481,155,156,157,159,162,55,2,718,719,729,730,410,649,650,731,732,651,648,655,733,2212,2213,2214]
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
  const reactRedux = r(d[14]);
  const appMeta = r(d[15]);
  const memberActions = r(d[17]);
  const notificationActions = r(d[18]);
  const lang = r(d[19]).lang;

  const { styles } = r(d[22]);
  const {
    fetchLocalAdData,
    getAdData,
    getInitialURL,
    checkLogin,
    openURL,
    renderBannerItem,
  } = r(d[23]);
  const { didUpdate, didMount } = r(d[24]);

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
      this.fetchLocalAdData = (group, stateKey) =>
        fetchLocalAdData(this, group, stateKey);
      this.getAdData = () => getAdData(this);
      this.getInitialURL = () => getInitialURL(this);
      this.checkLogin = async () => checkLogin(this);
      this.openURL = (url) => openURL(this, url);
      this.renderBannerItem = renderBannerItem;
    }

    componentDidUpdate(prevProps, prevState) {
      didUpdate(this, prevProps, prevState);
    }

    componentDidMount() {
      didMount(this);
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
