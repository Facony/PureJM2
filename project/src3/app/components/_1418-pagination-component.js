/*!
 * module 1418
 * deps: [1,440,155,156,157,159,162,55,718,719,2,1419,729,506,825,536,730,650,648,655]
 */
export default function __module_1418__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const windowDimensions = interopDefault(r(d[8])).default;
  const CarouselModule = r(d[9]);
  const Carousel = CarouselModule.default || CarouselModule;
  const ReactNative = r(d[10]);
  const bannerStyle = r(d[11]).bannerStyle;
  const colors = r(d[12]).colors;
  const urlHelpers = r(d[13]);
  const navigation = r(d[14]);
  const analytics = interopDefault(r(d[15])).default;
  const FastImage = interopDefault(r(d[16])).default;
  const endpoints = r(d[17]);
  const apiClient = interopDefault(r(d[18])).default;
  const appHelpers = r(d[19]);
  const CarouselPagination =
    CarouselModule.Pagination ||
    (CarouselModule.default && CarouselModule.default.Pagination);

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
          const cache = cachedValue ? JSON.parse(cachedValue) : [];
          if (cache.ad_version && cache.ad_version === g.ad_cache_version) {
            cache.ad_data.sort(() => Math.random() - 0.5);
            this.setState({
              bannerData: cache.ad_data,
            });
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
          ReactNative.AsyncStorage.setItem(
            adData.group,
            JSON.stringify(adData)
          );
        }
      };
      this.onPressLink = (link) => {
        const parsed = urlHelpers.parseUrl(link, {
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
        const item = renderProps.item;
        const imageStyle = this.props.imageStyle;
        const imageMode = this.props.imageMode;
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
              style: [
                bannerStyle.bannerImage,
                imageStyle != null ? imageStyle : {},
              ],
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
      const data = this.props.data;
      if (data) {
        this.getAdData(data);
      }
    }

    renderPagination() {
      const bannerData = this.state.bannerData;
      const activeTab = this.state.activeTab;
      const props = this.props;
      const dotContainerStyle = props.dotContainerStyle;
      const dotStyle = props.dotStyle;
      const inactiveDotStyle = props.inactiveDotStyle;
      const inactiveDotOpacity = props.inactiveDotOpacity;
      const inactiveDotScale = props.inactiveDotScale;
      const inactiveDotColor = props.inactiveDotColor;
      return React.createElement(CarouselPagination, {
        dotsLength: bannerData.length,
        activeDotIndex: activeTab,
        containerStyle: [
          bannerStyle.bannerPagination,
          dotContainerStyle != null ? dotContainerStyle : {},
        ],
        dotStyle: [
          bannerStyle.bannerPaginationDots,
          dotStyle != null ? dotStyle : {},
        ],
        inactiveDotStyle:
          inactiveDotStyle != null
            ? inactiveDotStyle
            : {
                backgroundColor: "white",
              },
        dotColor: "" + colors.secondary,
        inactiveDotColor:
          "" + (inactiveDotColor != null ? inactiveDotColor : "white"),
        inactiveDotOpacity:
          inactiveDotOpacity != null ? inactiveDotOpacity : 0.4,
        inactiveDotScale: inactiveDotScale != null ? inactiveDotScale : 0.6,
        animatedDuration: 10,
        animatedTension: 10,
      });
    }

    render() {
      const containerStyle = this.props.containerStyle;
      const autoplay = this.props.autoplay;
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
            ref: (carousel) => {
              this._carousel = carousel;
            },
            data: this.state.bannerData,
            renderItem: this.renderBannerItem,
            sliderWidth: windowDimensions.window.width,
            itemWidth: windowDimensions.window.width,
            onSnapToItem: (index) =>
              this.setState({
                activeTab: index,
              }),
          },
          this.renderPagination()
        )
      );
    }
  }

  e.default = BannerCarousel;
}
