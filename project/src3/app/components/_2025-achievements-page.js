/*!
 * module 2025
 * deps: [1,155,156,157,159,162,55,2,2020,410,650,2026,651,805,718,729]
 */
export default function __module_2025__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    achievementActions = r(d[8]),
    reactRedux = r(d[9]),
    apiEndpoints = r(d[10]),
    AchievementsList = interopDefault(r(d[11])).default,
    lang = r(d[12]).lang,
    LoadingSpinner = interopDefault(r(d[13])).default,
    windowDimensions = interopDefault(r(d[14])).default,
    colors = r(d[15]).colors;

  // 成就列表页：登录后拉取成就列表，支持排序、筛选、拖拽状态同步。
  class AchievementsScreen extends React.Component {
    constructor(props) {
      super(props);
      this.initData = function () {
        props.achievement(
          apiEndpoints.API_TASKS_LIST,
          {
            task_id: this.state.activeCard,
            type: this.state.selected,
            filter: this.state.filter,
          },
          true
        );
      };
      this.setBadgeSorting = function (isSorting) {
        this.setState(
          {
            isSorting,
          },
          function () {}
        );
      };
      this.setAchievementSelecting = function (selected) {
        this.setState(
          {
            selected,
          },
          () => {
            this.initData();
          }
        );
      };
      this.setAchievementFilterSelecting = function (filter) {
        this.setState(
          {
            filter,
          },
          () => {
            this.initData();
          }
        );
      };
      this.setIsDragging = function (isDragging) {
        this.setState(
          {
            isDragging,
          },
          () => {
            this.props._setIsDragging(isDragging);
          }
        );
      };
      this.state = {
        isAllLoaded: false,
        selected: "",
      };
    }

    componentDidUpdate(prevProps) {
      if (!prevProps.Member.isLogin && this.props.Member.isLogin) {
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
      var scrollEnabled = this.props.scrollEnabled;
      var Achievement = this.props.Achievement;
      var isDarkMode = g.darkMode === "1";
      if (Member.isLogin) {
        if (Achievement.achievementList != null && Achievement.achievementList.list) {
          return React.createElement(AchievementsList, {
            isAllLoaded: this.state.isAllLoaded,
            scrollEnabled: scrollEnabled,
            setBadgeSorting: this.setBadgeSorting,
            setAchievementSelecting: this.setAchievementSelecting,
            setAchievementFilterSelecting: this.setAchievementFilterSelecting,
            setIsDragging: this.setIsDragging,
          });
        }
        return React.createElement(LoadingSpinner, {
          customStyle: {
            top: 200,
          },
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

  var ConnectedAchievementsScreen = reactRedux.connect(
    function (state) {
      return {
        Member: state.Member,
        Achievement: state.Achievement,
      };
    },
    {
      achievement: achievementActions.achievement,
    }
  )(AchievementsScreen);
  e.default = ConnectedAchievementsScreen;
}