/*!
 * module 2026
 * deps: [1,155,156,157,159,162,55,2,730,729,651,810,1429,410,718,2027,582,2030,650,2020,731,827,809,648,1650,2032,807,2158,2161,2169,2179,2183,2248]
 */
export default function __module_2026__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[13]);
  const achievementActions = r(d[19]);
  const authActions = r(d[20]);

  const renderAchievementItem = r(d[29]).renderAchievementItem;
  const {
    getCoinExpList,
    initData,
    onPressButton,
    onPressCancel,
    sendSetTitleBadge,
    sendBuyTitleBadge,
    refresh,
    setModal,
    onEndReach,
  } = r(d[30]);
  const updateAchievement = r(d[31]).updateAchievement;
  const { renderAchievementPanel } = r(d[32]);

  // 成就称号/勋章列表：筛选、排序拖拽、购买未完成项、设置当前称号/勋章、金币与经验进度弹层。
  class AchievementPanel extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        isSorting: false,
        scrollEnabled: true,
        selected: "title",
        filter: "my",
        isVisible: false,
        coinList: [],
        expList: [],
      };
      this.getCoinExpList = () => getCoinExpList(this);
      this.initData = () => initData(this);
      this._onPressButton = (isSorting) => onPressButton(this, isSorting, g);
      this._onPressCancel = (isSorting) => onPressCancel(this, isSorting);
      this.sendSetTitleBadge = () => sendSetTitleBadge(this);
      this.sendBuyTitleBadge = () => sendBuyTitleBadge(this);
      this.refresh = () => refresh(this);
      this.setModal = (visible) => setModal(this, visible);
      this._onEndReach = () => onEndReach(this);
    }

    componentDidMount() {
      this.setState({
        activeCard: this.props.Member.memberInfo.level_name,
      });
      if (this.props.Member.isLogin === true) {
        this.getCoinExpList();
      }
    }

    componentDidUpdate(prevProps) {
      updateAchievement(this, g, prevProps);
    }

    onValueChange(value) {
      this.setState({
        selected: value,
        isSorting: false,
      });
      this.props.setAchievementSelecting(value);
    }

    onFilterChange(value) {
      this.setState({
        filter: value,
        isSorting: false,
      });
      this.props.setAchievementFilterSelecting(value);
    }

    render() {
      return renderAchievementPanel(this);
    }

    renderItem(item) {
      return renderAchievementItem(this, g, item);
    }
  }

  const ConnectedAchievementPanel = reactRedux.connect(
    (state) => ({
      Member: state.Member,
      Favorite: state.Favorite,
      Achievement: state.Achievement,
      Setting: state.Setting,
    }),
    {
      achievement: achievementActions.achievement,
      setTitle: achievementActions.setTitle,
      login: authActions.login,
      buyTitle: achievementActions.buyTitle,
    }
  )(AchievementPanel);
  e.default = ConnectedAchievementPanel;
}
