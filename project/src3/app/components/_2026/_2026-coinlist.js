/*!
 * module 2026
 * deps: [55,410,2020,731,2169,2179,2183,2248]
 */
export default function __module_2026__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const reactRedux = r(d[1]);
  const achievementActions = r(d[2]);
  const authActions = r(d[3]);

  const renderAchievementItem = r(d[4]).renderAchievementItem;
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
  } = r(d[5]);
  const updateAchievement = r(d[6]).updateAchievement;
  const { renderAchievementPanel } = r(d[7]);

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
