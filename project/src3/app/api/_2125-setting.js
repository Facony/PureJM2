/*!
 * module 2125
 * deps: [1,55,2,718,729,651,410,650,647]
 */
export default function __module_2125__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  e.default = void 0;
  const interopDefault = r(d[0]);
  // React 以命名空间方式引入（React.default.createElement / React.Component）
  const ReactModule = r(d[1]);
  const React = Object.assign({}, ReactModule, {
    default: ReactModule,
  });
  const ReactNative = r(d[2]);
  const windowDimensions = interopDefault(r(d[3]));
  const colors = r(d[4]).colors;
  const lang = r(d[5]);
  const reactRedux = r(d[6]);
  const apiEndpoints = r(d[7]);
  const apiSettingActions = r(d[8]);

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
    notice: {
      width: "86%",
      marginTop: 45,
      alignItems: "center",
    },
    noticeText: {
      fontSize: 11,
      lineHeight: 19,
      color: "rgba(255, 255, 255, 0.68)",
      textAlign: "center",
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
      this._isMounted = false;
      this._measuredHostsKey = null;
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

    handlePress(host, index) {
      const Setting = this.props.Setting;
      const setting = this.props.setting;
      this.setState({
        pressStatus: index,
      });
      g.api_host = host;
      g.api_line_index = index + 1;
      this.choiceApi();
      const settingInfo = (Setting && Setting.info) || {};
      if (Object.keys(settingInfo).length === 0) {
        setting(apiEndpoints.API_APP_SETTING, {}, true);
      }
    }

    choiceApi() {
      this.props.navigation.navigate("Main");
    }

    componentDidMount() {
      this._isMounted = true;
      this.measureHosts(this.state.API_DATA);
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    componentDidUpdate(prevProps, prevState) {
      const apiData = this.state.API_DATA;
      if (
        apiData.length === 0 &&
        g.api_data &&
        Array.isArray(g.api_data.Server) &&
        g.api_data.Server.length > 0
      ) {
        const servers = g.api_data.Server;
        this.setState({
          API_DATA: servers,
          loading: new Array(servers.length).fill(true),
          result: [],
        });
      }
      if (prevState.API_DATA.length === 0 && apiData.length > 0) {
        this.measureHosts(apiData);
      }
    }

    // 并发测速：请求 https://<host> 并记录耗时；失败标记为不可用，避免一直转圈。
    measureHosts(hosts) {
      if (!hosts.length) return;
      const hostsKey = hosts.join("|");
      if (this._measuredHostsKey === hostsKey) return;
      this._measuredHostsKey = hostsKey;
      const measureHost = (host, index) => {
        const startedAt = Date.now();
        fetch("https://" + host)
          .then((response) => response.text())
          .then(() => {
            if (!this._isMounted) return;
            const elapsed = Date.now() - startedAt;
            this.setState((prevState) => {
              const result = Array.isArray(prevState.result)
                ? prevState.result.slice()
                : [];
              const loading = prevState.loading.slice();
              result[index] = elapsed;
              loading[index] = false;
              return { result, loading };
            });
          })
          .catch(() => {
            if (!this._isMounted) return;
            this.setState((prevState) => {
              const result = Array.isArray(prevState.result)
                ? prevState.result.slice()
                : [];
              const loading = prevState.loading.slice();
              result[index] = Infinity;
              loading[index] = false;
              return { result, loading };
            });
          });
      };
      hosts.forEach((host, index) => {
        measureHost(host, index);
      });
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
          }),
          React.default.createElement(
            ReactNative.View,
            {
              style: styles.notice,
            },
            React.default.createElement(
              ReactNative.Text,
              {
                style: styles.noticeText,
              },
              "本应用可从https://github.com/Facony/PureJM2免费获取, 仅供学习与研究\n" +
                "本应用不提供更新检测, 如需更新请去手动仓库网站获取\n" +
                "如有任何人以超过1元的价格向您售卖本应用, 请申请退款\n" +
                "如对方拒绝退款, 请保留证据并通过平台投诉或支付渠道申诉"
            )
          )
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
