/*!
 * module 2035
 * deps: [1,155,156,157,159,162,55,2,1426,410,650,2036,651,805,718,729]
 */
export default function __module_2035__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    historyActions = r(d[8]),
    reactRedux = r(d[9]),
    apiEndpoints = r(d[10]),
    HistoryList = interopDefault(r(d[11])).default,
    lang = r(d[12]).lang,
    LoadingSpinner = interopDefault(r(d[13])).default,
    windowDimensions = interopDefault(r(d[14])).default,
    colors = r(d[15]).colors;

  // 用户主页的观看历史列表：登录后拉取历史，滚动到底部由列表组件触发加载。
  class MemberHistoryScreen extends React.Component {
    constructor(props) {
      super(props);
      this.initData = function () {
        props.history(
          apiEndpoints.API_HISTORY_LIST,
          {
            page: this.state.page,
          },
          true
        );
      };
      this.setHistoryDuring = function (value) {
        this.historyDuringMomentum = value;
      };
      this.state = {
        page: 1,
        isAllLoaded: false,
      };
      this.historyDuringMomentum = true;
    }

    componentDidUpdate(prevProps) {
      var History = this.props.History;
      var Member = this.props.Member;
      if (
        prevProps.History.isLoading === true &&
        History.isLoading === false &&
        parseInt(History.historyList.total, 10) ===
          (History.historyList.list == null ? undefined : History.historyList.list.length)
      ) {
        this.setState({
          isAllLoaded: true,
        });
      }
      if (!prevProps.Member.isLogin && Member.isLogin) {
        this.initData();
      }
    }

    componentDidMount() {
      if (this.props.Member.isLogin) {
        this.initData();
      }
    }

    render() {
      var Member = this.props.Member;
      var History = this.props.History;
      var scrollEnabled = this.props.scrollEnabled;
      var isDarkMode = g.darkMode === "1";
      if (Member.isLogin) {
        if (History.isLoading && History.historyList) {
          return React.createElement(LoadingSpinner, {
            customStyle: {
              top: 200,
            },
          });
        }
        return React.createElement(HistoryList, {
          list: History.historyList.list,
          title:
            "" +
            (lang("目前共觀看了") +
              (History.historyList.list == null ? undefined : History.historyList.list.length) +
              lang("本漫畫")),
          isAllLoaded: this.state.isAllLoaded,
          scrollEnabled: scrollEnabled,
          cardActionType: "removeHistory",
        });
      }
      return React.createElement(
        ReactNative.View,
        {
          style: [
            {
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              height: 0.4 * windowDimensions.window.height,
              backgroundColor: "white",
            },
            isDarkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.createElement(
          ReactNative.Text,
          {
            style: [
              {
                fontSize: 16,
              },
              isDarkMode
                ? {
                    color: colors.textPrimaryDark,
                  }
                : {},
            ],
          },
          lang("請先登入")
        )
      );
    }
  }

  var ConnectedMemberHistoryScreen = reactRedux.connect(
    function (state) {
      return {
        Member: state.Member,
        History: state.History,
      };
    },
    {
      history: historyActions.history,
    }
  )(MemberHistoryScreen);
  e.default = ConnectedMemberHistoryScreen;
}