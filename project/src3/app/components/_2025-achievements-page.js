/*!
 * module 2025
 * deps: [1,155,156,157,159,162,55,2,2020,410,650,2026,651,805,718,729]
 */
export default function __module_2025__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const achievementActions = r(d[8]);
  const reactRedux = r(d[9]);
  const apiEndpoints = r(d[10]);
  const AchievementsList = interopDefault(r(d[11])).default;
  const lang = r(d[12]).lang;
  const LoadingSpinner = interopDefault(r(d[13])).default;
  const windowDimensions = interopDefault(r(d[14])).default;
  const colors = r(d[15]).colors;

  // 成就列表页：登录后拉取成就列表，支持排序、筛选、拖拽状态同步。
  class AchievementsScreen extends React.Component {
    constructor(props) {
      super(props);
      this.initData = () => {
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
      this.setBadgeSorting = (isSorting) => {
        this.setState(
          {
            isSorting,
          },
          () => {}
        );
      };
      this.setAchievementSelecting = (selected) => {
        this.setState(
          {
            selected,
          },
          () => {
            this.initData();
          }
        );
      };
      this.setAchievementFilterSelecting = (filter) => {
        this.setState(
          {
            filter,
          },
          () => {
            this.initData();
          }
        );
      };
      this.setIsDragging = (isDragging) => {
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
      const Member = this.props.Member;
      const scrollEnabled = this.props.scrollEnabled;
      const Achievement = this.props.Achievement;
      const isDarkMode = g.darkMode === "1";
      if (Member.isLogin) {
        if (
          Achievement.achievementList != null &&
          Achievement.achievementList.list
        ) {
          return React.createElement(AchievementsList, {
            isAllLoaded: this.state.isAllLoaded,
            scrollEnabled,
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

  const ConnectedAchievementsScreen = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Achievement: state.Achievement,
    }),
    {
      achievement: achievementActions.achievement,
    }
  )(AchievementsScreen);
  e.default = ConnectedAchievementsScreen;
}
