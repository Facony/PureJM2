/*!
 * module 2175
 * deps: [2,650,648,655]
 */
export default function __module_2175__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const endpoints = r(d[1]);
  const apiClient = r(d[2]).default;
  const AppInfo = r(d[3]);

  // 漫画简介广告位数据：读取本地缓存并按版本拉取/写入广告缓存。
  const getAdData = (ctx, g) => {
    ReactNative.AsyncStorage.getItem(
      "app_detail_between_author_and_related"
    ).then((cachedValue) => {
      const cached = cachedValue ? JSON.parse(cachedValue) : [];
      if (cached.ad_version && cached.ad_version === g.ad_cache_version) {
        ctx.setState({
          bannerData: cached.ad_data,
        });
      } else {
        apiClient.fetchSkipEc(
          endpoints.API_ADVERTISE,
          {
            type: "stype",
            group: "app_detail_between_author_and_related",
            v: g.ad_cache_version,
            lang: AppInfo.getLanguage(),
            ipcountry: AppInfo.getIpCountry(),
          },
          (response) => {
            if (response.data && response.data.adv.length > 0) {
              ctx.setState({
                bannerData: response.data.adv,
              });
              const cacheData = {
                ad_version: g.ad_cache_version,
                ad_data: response.data.adv,
              };
              setAdData(cacheData);
            }
          }
        );
      }
    });
  };

  const setAdData = (cacheData) => {
    if (cacheData !== "") {
      ReactNative.AsyncStorage.setItem(
        "app_detail_between_author_and_related",
        JSON.stringify(cacheData)
      );
    }
  };

  e.getAdData = getAdData;
  e.setAdData = setAdData;
}
