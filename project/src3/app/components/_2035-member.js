/*!
 * module 2035
 * deps: [1,55,2,1426,410,650,2036,651,805,718,729]
 */
export default function __module_2035__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const historyActions = r(d[3]);
  const reactRedux = r(d[4]);
  const apiEndpoints = r(d[5]);
  const HistoryList = interopDefault(r(d[6])).default;
  const lang = r(d[7]).lang;
  const LoadingSpinner = interopDefault(r(d[8])).default;
  const windowDimensions = interopDefault(r(d[9])).default;
  const colors = r(d[10]).colors;

  // 用户主页的观看历史列表：登录后拉取历史，滚动到底部由列表组件触发加载。
  class MemberHistoryScreen extends React.Component {
    constructor(props) {
      super(props);
      this.initData = () => {
        this.setState({
          isAllLoaded: false,
        });
        props.history(
          apiEndpoints.API_HISTORY_LIST,
          {
            page: this.state.page,
          },
          true
        );
      };
      this.setHistoryDuring = (value) => {
        this.historyDuringMomentum = value;
      };
      this.state = {
        page: 1,
        isAllLoaded: false,
      };
      this.historyDuringMomentum = true;
    }

    componentDidUpdate(prevProps) {
      const History = this.props.History;
      const Member = this.props.Member;
      if (
        prevProps.History.isLoading === true &&
        History.isLoading === false &&
        parseInt(History.historyList.total, 10) ===
          (History.historyList.list == null
            ? undefined
            : History.historyList.list.length)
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
      const Member = this.props.Member;
      const History = this.props.History;
      const scrollEnabled = this.props.scrollEnabled;
      const isDarkMode = g.darkMode === "1";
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
              (History.historyList.list == null
                ? undefined
                : History.historyList.list.length) +
              lang("本漫畫")),
          isAllLoaded: this.state.isAllLoaded,
          scrollEnabled,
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

  const ConnectedMemberHistoryScreen = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      History: state.History,
    }),
    {
      history: historyActions.history,
    }
  )(MemberHistoryScreen);
  e.default = ConnectedMemberHistoryScreen;
}
