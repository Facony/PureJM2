/*!
 * module 2125
 * deps: [1,440,155,156,157,159,162,55,2,718,729,651,410,1629,650,647,648,655]
 */
export default function __module_2125__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  e.default = void 0;
  const interopDefault = r(d[0]);
  // React 以命名空间方式引入（React.default.createElement / React.Component）
  const React = (() => {
    const module = r(d[7]);
    if (!module || !module.__esModule) {
      if (
        module === null ||
        (typeof module !== "object" && typeof module !== "function")
      ) {
        return {
          default: module,
        };
      }
      const namespace = {};
      const getOwnPropertyDescriptor =
        Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (const key in module) {
        if (
          key !== "default" &&
          Object.prototype.hasOwnProperty.call(module, key)
        ) {
          const descriptor = getOwnPropertyDescriptor
            ? Object.getOwnPropertyDescriptor(module, key)
            : null;
          if (descriptor && (descriptor.get || descriptor.set)) {
            Object.defineProperty(namespace, key, descriptor);
          } else {
            namespace[key] = module[key];
          }
        }
      }
      namespace.default = module;
      return namespace;
    }
    return module;
  })();
  const ReactNative = r(d[8]);
  const windowDimensions = interopDefault(r(d[9]));
  const colors = r(d[10]).colors;
  const lang = r(d[11]);
  const reactRedux = r(d[12]);
  const apiEndpoints = r(d[14]);
  const apiSettingActions = r(d[15]);
  const apiClient = interopDefault(r(d[16]));
  const theme = r(d[17]);

  const styles = ReactNative.StyleSheet.create({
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

  // 根据测得的延迟（毫秒）返回线路状态索引：0 顺畅 ~ 3 雍塞。
  const findStatusIndex = (ranges, latency) => {
    if (latency < Math.min.apply(null, ranges)) return 0;
    if (latency >= Math.max.apply(null, ranges)) return ranges.length;
    let matchedIndex = 0;
    for (let i = 0, len = ranges.length; i < len; i++) {
      if (ranges[i] > latency) {
        matchedIndex = i;
        break;
      }
    }
    return matchedIndex;
  };

  // 线路选择页：展示所有 API 线路并测速，点击后切换 api_host 并进入主界面。
  class ApiSwitcher extends React.Component {
    constructor(props) {
      super(props);
      const servers = (g.api_data == null ? void 0 : g.api_data.Server) || [];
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
        (response) => {
          if (!response.data) return;
          const adv = response.data.adv;
          const hasAdv = adv && adv.length > 0;
          if (hasAdv || response.data.content) {
            if (hasAdv) g.exchange_link = adv;
            if (response.data.content) g.exchange_link = response.data.content;
          }
        }
      );
    }

    handlePress(host, index) {
      const Setting = this.props.Setting;
      const setting = this.props.setting;
      this.setState({
        pressStatus: index,
      });
      g.api_host = host;
      g.api_line_index = index + 1;
      this.choiceApi();
      if (Setting.info.length === 0) {
        setting(apiEndpoints.API_APP_SETTING, {}, true);
      }
    }

    choiceApi() {
      this.props.navigation.navigate("Main");
    }

    componentDidUpdate(prevProps, prevState) {
      const Setting = this.props.Setting;
      if (
        Object.keys(prevProps.Setting.info).length === 0 &&
        Object.keys(Setting.info).length !== 0
      ) {
        this.getExchangeLink();
      }
      const apiData = this.state.API_DATA;
      if (g.api_data !== undefined && Object.keys(apiData).length === 0) {
        this.setState({
          API_DATA: g.api_data.Server,
        });
      }
      // 线路列表首次填充后并发测速：请求 https://<host> 并记录耗时。
      if (prevState.API_DATA.length === 0 && apiData.length > 0) {
        const loading = this.state.loading;
        const hosts = apiData;
        const results = [];
        this.setState({
          result: results,
        });
        const measureHost = (host, index) => {
          let startTime = Date.now();
          const startRounded = Math.floor(startTime);
          fetch("https://" + host)
            .then((response) => response.text())
            .then(() => {
              startTime = Date.now();
              const elapsed = Math.floor(startTime) - startRounded;
              results[index] = elapsed;
              loading[index] = false;
              this.setState({
                result: results,
                loading: loading,
              });
            })
            .catch((error) => {
              throw error;
            });
        };
        hosts.map((host, index) => {
          measureHost(host, index);
        });
      }
    }

    render() {
      const Setting = this.props.Setting;
      const state = this.state;
      const result = state.result;
      const loading = state.loading;
      const apiData = state.API_DATA;
      const waitingInfo = state.waiting_info;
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
                ReactNative.Platform.OS === "android"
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
          apiData.length === 0 &&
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
          apiData.map((host, index) => {
            // 第 5 条线路仅在中国大陆网络且夜间（22:00-04:00）显示。
            if (
              index === 4 &&
              !(
                Setting.info.is_cn === 1 &&
                (new Date().getHours() >= 22 || new Date().getHours() < 4)
              )
            ) {
              return null;
            }
            const latency = result == null ? void 0 : result[index];
            const statusIndex = findStatusIndex(
              waitingInfo.range,
              latency != null ? latency : -1
            );
            return React.default.createElement(
              ReactNative.TouchableOpacity,
              {
                key: index,
                onPress: () => {
                  this.handlePress(host, index);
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

  const ConnectedApiSwitcher = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
    }),
    {
      setting: apiSettingActions.setting,
    }
  )(ApiSwitcher);
  e.default = ConnectedApiSwitcher;
}
