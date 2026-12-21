/*!
 * module 2125
 * deps: [1,440,155,156,157,159,162,55,2,718,729,651,410,1629,650,647,648,655]
 */
export default function __module_2125__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var interopDefault = r(d[0]),
    // React 以命名空间方式引入（React.default.createElement / React.Component）
    React = (function (module) {
      if (!module || !module.__esModule) {
        if (null === module || ("object" != typeof module && "function" != typeof module))
          return {
            default: module,
          };
        var namespace = {},
          getOwnPropertyDescriptor =
            Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var key in module)
          if ("default" !== key && Object.prototype.hasOwnProperty.call(module, key)) {
            var descriptor = getOwnPropertyDescriptor
              ? Object.getOwnPropertyDescriptor(module, key)
              : null;
            descriptor && (descriptor.get || descriptor.set)
              ? Object.defineProperty(namespace, key, descriptor)
              : (namespace[key] = module[key]);
          }
        namespace.default = module;
        return namespace;
      }
      return module;
    })(r(d[7])),
    ReactNative = r(d[8]),
    windowDimensions = interopDefault(r(d[9])),
    colors = r(d[10]).colors,
    lang = r(d[11]),
    reactRedux = r(d[12]),
    apiEndpoints = r(d[14]),
    apiSettingActions = r(d[15]),
    apiClient = interopDefault(r(d[16])),
    theme = r(d[17]);

  // 根据测得的延迟（毫秒）返回线路状态索引：0 顺畅 ~ 3 雍塞。
  function findStatusIndex(ranges, latency) {
    if (latency < Math.min.apply(null, ranges)) return 0;
    if (latency >= Math.max.apply(null, ranges)) return ranges.length;
    for (var i = 0, matchedIndex = 0, len = ranges.length; i < len; i++) {
      if (ranges[i] > latency) {
        matchedIndex = i;
        break;
      }
    }
    return matchedIndex;
  }

  // 线路选择页：展示所有 API 线路并测速，点击后切换 api_host 并进入主界面。
  class ApiSwitcher extends React.Component {
    constructor(props) {
      super(props);
      var servers = (g.api_data == null ? void 0 : g.api_data.Server) || [];
      this.state = {
        pressStatus: 0,
        loading: new Array(servers.length).fill(true),
        API_DATA: servers,
        waiting_info: {
          range: [3000, 6000, 10000],
          status: [
            lang.lang("順暢"),
            lang.lang("普通"),
            lang.lang("緩慢"),
            lang.lang("雍塞"),
          ],
          color: ["green", "yellow", "red", "gray"],
        },
      };
    }

    // 广告位/换链配置：加载完成后异步获取兑换链接。
    getExchangeLink() {
      apiClient.default.fetchSkipEc(
        apiEndpoints.API_ADVERTISE,
        {
          type: "link",
          group: "exchange_link",
          v: g.ad_cache_version,
          lang: theme.getLanguage(),
          ipcountry: theme.getIpCountry(),
        },
        function (response) {
          if (!response.data) return;
          var adv = response.data.adv;
          var hasAdv = adv && adv.length > 0;
          if (hasAdv || response.data.content) {
            if (hasAdv) g.exchange_link = adv;
            if (response.data.content) g.exchange_link = response.data.content;
          }
        }
      );
    }

    handlePress(host, index) {
      var Setting = this.props.Setting,
        setting = this.props.setting;
      this.setState({
        pressStatus: index,
      });
      g.api_host = host;
      g.api_line_index = index + 1;
      this.choiceApi();
      if (0 === Setting.info.length) setting(apiEndpoints.API_APP_SETTING, {}, true);
    }

    choiceApi() {
      this.props.navigation.navigate("Main");
    }

    componentDidUpdate(prevProps, prevState) {
      var self = this,
        Setting = this.props.Setting;
      if (
        0 === Object.keys(prevProps.Setting.info).length &&
        0 !== Object.keys(Setting.info).length
      ) {
        this.getExchangeLink();
      }
      var apiData = this.state.API_DATA;
      if (void 0 !== g.api_data && 0 === Object.keys(apiData).length) {
        this.setState({
          API_DATA: g.api_data.Server,
        });
      }
      // 线路列表首次填充后并发测速：请求 https://<host> 并记录耗时。
      if (0 === prevState.API_DATA.length && apiData.length > 0) {
        var loading = this.state.loading,
          hosts = apiData,
          results = [];
        this.setState({
          result: results,
        });
        var measureHost = function (host, index) {
          var startTime = Date.now(),
            startRounded = Math.floor(startTime);
          fetch("https://" + host)
            .then(function (response) {
              return response.text();
            })
            .then(function () {
              startTime = Date.now();
              var elapsed = Math.floor(startTime) - startRounded;
              results[index] = elapsed;
              loading[index] = false;
              self.setState({
                result: results,
                loading: loading,
              });
            })
            .catch(function (error) {
              throw error;
            });
        };
        hosts.map(function (host, index) {
          measureHost(host, index);
        });
      }
    }

    render() {
      var self = this,
        Setting = this.props.Setting,
        state = this.state,
        result = state.result,
        loading = state.loading,
        apiData = state.API_DATA,
        waitingInfo = state.waiting_info;
      return React.default.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.default.createElement(
          ReactNative.ScrollView,
          {
            showsVerticalScrollIndicator: false,
            contentContainerStyle: {
              alignItems: "center",
              paddingVertical:
                "android" === ReactNative.Platform.OS
                  ? ReactNative.StatusBar.currentHeight + 50
                  : 50,
            },
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: [
                styles.title,
                {
                  marginVertical: 20,
                },
              ],
            },
            lang.lang("請選擇線路")
          ),
          React.default.createElement(
            ReactNative.Text,
            {
              style: styles.subTitle,
            },
            lang.lang("＊如果不能連接或不能載圖，請嘗試切換線路")
          ),
          0 === apiData.length &&
            React.default.createElement(
              ReactNative.View,
              {
                style: {
                  marginTop: 50,
                },
              },
              React.default.createElement(ReactNative.ActivityIndicator, {
                size: "large",
                style: {},
                color: colors.primary,
              }),
              React.default.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.title,
                    {
                      marginTop: 20,
                    },
                  ],
                },
                lang.lang("線路讀取中...")
              )
            ),
          apiData.map(function (host, index) {
            // 第 5 条线路仅在中国大陆网络且夜间（22:00-04:00）显示。
            if (
              4 === index &&
              !(1 === Setting.info.is_cn && (new Date().getHours() >= 22 || new Date().getHours() < 4))
            ) {
              return null;
            }
            var latency = result == null ? void 0 : result[index];
            var statusIndex = findStatusIndex(waitingInfo.range, latency != null ? latency : -1);
            return React.default.createElement(
              ReactNative.TouchableOpacity,
              {
                key: index,
                onPress: function () {
                  self.handlePress(host, index);
                },
                style: [
                  styles.btn,
                  g.api_host === host
                    ? {
                        backgroundColor: colors.secondary,
                      }
                    : {},
                ],
              },
              React.default.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.btnContent,
                    g.api_host === host
                      ? {
                          color: "white",
                        }
                      : {},
                  ],
                },
                lang.lang("線路" + (index + 1))
              ),
              React.default.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                    marginLeft: 10,
                  },
                },
                loading[index]
                  ? React.default.createElement(ReactNative.ActivityIndicator, {
                      size: "small",
                      color: colors.primary,
                    })
                  : React.default.createElement(
                      React.default.Fragment,
                      null,
                      React.default.createElement(ReactNative.View, {
                        style: {
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: waitingInfo.color[statusIndex],
                        },
                      }),
                      React.default.createElement(
                        ReactNative.Text,
                        {
                          style: {
                            fontSize: 10,
                            marginLeft: 3,
                            color: "white",
                          },
                        },
                        lang.lang(waitingInfo.status[statusIndex])
                      )
                    )
              )
            );
          })
        )
      );
    }
  }

  var ConnectedApiSwitcher = reactRedux.connect(
    function (state) {
      return {
        Setting: state.Setting,
      };
    },
    {
      setting: apiSettingActions.setting,
    }
  )(ApiSwitcher);
  e.default = ConnectedApiSwitcher;

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.tertiary,
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      fontSize: 16,
      fontWeight: "bold",
      color: "white",
      marginHorizontal: 40,
    },
    subTitle: {
      fontSize: 12,
      fontWeight: "bold",
      lineHeight: 20,
      color: "white",
    },
    btn: {
      width: 0.4 * windowDimensions.default.window.width,
      marginTop: 15,
      borderRadius: 30,
      borderColor: colors.secondary,
      borderWidth: 3,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
      padding: 10,
    },
    btnContent: {
      fontSize: 16,
      textAlign: "center",
      borderRadius: 25,
      color: colors.secondary,
    },
  });
}