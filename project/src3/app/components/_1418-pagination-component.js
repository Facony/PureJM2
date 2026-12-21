/*!
 * module 1418
 * deps: [1,440,155,156,157,159,162,55,718,719,2,1419,729,506,825,536,730,650,648,655]
 */
export default function __module_1418__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    windowDimensions = interopDefault(r(d[8])).default,
    CarouselModule = r(d[9]),
    Carousel = CarouselModule.default || CarouselModule,
    ReactNative = r(d[10]),
    bannerStyle = r(d[11]).bannerStyle,
    colors = r(d[12]).colors,
    urlHelpers = r(d[13]),
    navigation = r(d[14]),
    analytics = interopDefault(r(d[15])).default,
    FastImage = interopDefault(r(d[16])).default,
    endpoints = r(d[17]),
    apiClient = interopDefault(r(d[18])).default,
    appHelpers = r(d[19]);
  var CarouselPagination =
    CarouselModule.Pagination || (CarouselModule.default && CarouselModule.default.Pagination);

  // 首页广告轮播：优先读本地缓存广告数据并随机排序，无缓存或版本不匹配时请求接口。
  class BannerCarousel extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        bannerData: [],
        activeTab: 0,
      };
      this.getAdData = (adConfig) => {
        ReactNative.AsyncStorage.getItem(adConfig.group).then((cachedValue) => {
          var cache = cachedValue ? JSON.parse(cachedValue) : [];
          if (cache.ad_version && cache.ad_version === g.ad_cache_version) {
            cache.ad_data.sort(function () {
              return Math.random() - 0.5;
            });
            this.setState({
              bannerData: cache.ad_data,
            });
          } else {
            var type = adConfig.type;
            var group = adConfig.group;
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
                if (response.data && response.data.adv.length > 0) {
                  this.setState({
                    bannerData: response.data.adv,
                  });
                  this.setAdData({
                    ad_version: g.ad_cache_version,
                    ad_data: response.data.adv,
                    group,
                  });
                } else {
                  this.setAdData({
                    ad_version: g.ad_cache_version,
                    ad_data: [],
                    group,
                  });
                }
              }
            );
          }
        });
      };
      this.setAdData = (adData) => {
        if (adData !== "") {
          ReactNative.AsyncStorage.setItem(adData.group, JSON.stringify(adData));
        }
      };
      this.onPressLink = (link) => {
        var parsed = urlHelpers.parseUrl(link, {
          ignoreQueryPrefix: true,
        });
        if (parsed.query != null && parsed.query.search_query) {
          navigation.navigate("Search", {
            searchText: parsed.query.search_query,
          });
          this.addEvent("search", parsed.query.search_query);
        } else {
          ReactNative.Linking.openURL(link);
          this.addEvent("link", link);
        }
      };
      this.renderBannerItem = (renderProps) => {
        var item = renderProps.item;
        var imageStyle = this.props.imageStyle;
        var imageMode = this.props.imageMode;
        return React.createElement(
          ReactNative.View,
          null,
          parseInt(item.adv_type, 10) === 1 &&
            React.createElement(
              ReactNative.View,
              {
                style: {
                  backgroundColor: colors.secondary,
                  padding: 10,
                  position: "absolute",
                  zIndex: 1,
                  opacity: 0.6,
                  borderRadius: 50,
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    color: "white",
                    fontSize: 20,
                  },
                },
                "AD"
              )
            ),
          React.createElement(
            ReactNative.TouchableWithoutFeedback,
            {
              onPress: () => item.link && this.onPressLink(item.link),
            },
            React.createElement(FastImage, {
              source: {
                uri: item.image,
              },
              resizeMode: "" + (imageMode != null ? imageMode : "cover"),
              style: [bannerStyle.bannerImage, imageStyle != null ? imageStyle : {}],
            })
          )
        );
      };
      this.addEvent = async (type, link) => {
        await analytics().logEvent("BannerClick", {
          type,
          link,
        });
      };
    }

    componentDidMount() {
      var data = this.props.data;
      if (data) {
        this.getAdData(data);
      }
    }

    renderPagination() {
      var bannerData = this.state.bannerData;
      var activeTab = this.state.activeTab;
      var props = this.props;
      var dotContainerStyle = props.dotContainerStyle;
      var dotStyle = props.dotStyle;
      var inactiveDotStyle = props.inactiveDotStyle;
      var inactiveDotOpacity = props.inactiveDotOpacity;
      var inactiveDotScale = props.inactiveDotScale;
      var inactiveDotColor = props.inactiveDotColor;
      return React.createElement(CarouselPagination, {
        dotsLength: bannerData.length,
        activeDotIndex: activeTab,
        containerStyle: [
          bannerStyle.bannerPagination,
          dotContainerStyle != null ? dotContainerStyle : {},
        ],
        dotStyle: [bannerStyle.bannerPaginationDots, dotStyle != null ? dotStyle : {}],
        inactiveDotStyle:
          inactiveDotStyle != null
            ? inactiveDotStyle
            : {
                backgroundColor: "white",
              },
        dotColor: "" + colors.secondary,
        inactiveDotColor: "" + (inactiveDotColor != null ? inactiveDotColor : "white"),
        inactiveDotOpacity: inactiveDotOpacity != null ? inactiveDotOpacity : 0.4,
        inactiveDotScale: inactiveDotScale != null ? inactiveDotScale : 0.6,
        animatedDuration: 10,
        animatedTension: 10,
      });
    }

    render() {
      var self = this;
      var containerStyle = this.props.containerStyle;
      var autoplay = this.props.autoplay;
      return React.createElement(
        ReactNative.View,
        {
          style: [containerStyle != null ? containerStyle : {}],
        },
        React.createElement(
          Carousel,
          {
            autoplay: autoplay == null || autoplay,
            autoplayInterval: 5000,
            autoplayDelay: 0,
            layout: "default",
            ref: function (carousel) {
              self._carousel = carousel;
            },
            data: this.state.bannerData,
            renderItem: this.renderBannerItem,
            sliderWidth: windowDimensions.window.width,
            itemWidth: windowDimensions.window.width,
            onSnapToItem: function (index) {
              return self.setState({
                activeTab: index,
              });
            },
          },
          this.renderPagination()
        )
      );
    }
  }

  e.default = BannerCarousel;
}