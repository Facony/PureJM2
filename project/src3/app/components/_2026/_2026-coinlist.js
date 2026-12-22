/*!
 * module 2026
 * deps: [1,155,156,157,159,162,55,2,730,729,651,810,1429,410,718,2027,582,2030,650,2020,731,827,809,648,1650,2032,807,2158,2161,2169,2179,2183]
 */
export default function __module_2026__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[27]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const FastImage = interopDefault(r(d[8])).default;
  const colors = r(d[9]).colors;
  const lang = r(d[10]).lang;
  const Icon = interopDefault(r(d[11])).default;
  const FormComponents = r(d[12]);
  const reactRedux = r(d[13]);
  const Dimensions = interopDefault(r(d[14])).default;
  const dragSort = r(d[15]);
  const Progress = r(d[17]);
  const achievementActions = r(d[19]);
  const authActions = r(d[20]);
  const BottomSheet = interopDefault(r(d[21])).default;
  const globalStyles = r(d[22]);

  const LIST_WIDTH = Dimensions.window.width - 10;
  const ITEM_WIDTH = 0.25 * (Dimensions.window.width - 10);

  const { listStyles, styles } = r(d[28]);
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
      const Achievement = this.props.Achievement;
      const state = this.state;
      const isSorting = state.isSorting;
      const isVisible = state.isVisible;
      const coinList = state.coinList;
      const expList = state.expList;
      const achievementList = Achievement.achievementList.list;
      return React.createElement(
        ReactNative.View,
        {
          style: [
            listStyles.listBlock,
            uiHelper.getDarkBackgroundStyle(g, colors),
          ],
        },
        React.createElement(
          ReactNative.View,
          {
            style: listStyles.listTitle,
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                margin: 5,
              },
            },
            React.createElement(
              FormComponents.Form,
              null,
              React.createElement(
                FormComponents.Picker,
                {
                  note: true,
                  mode: "dropdown",
                  style: {
                    width: 100,
                  },
                  selectedValue: this.state.selected,
                  onValueChange: this.onValueChange.bind(this),
                },
                React.createElement(FormComponents.Picker.Item, {
                  label: lang("稱號"),
                  value: "title",
                  key: "title",
                }),
                React.createElement(FormComponents.Picker.Item, {
                  label: lang("勳章"),
                  value: "badge",
                  key: "badge",
                })
              ),
              ReactNative.Platform.OS === "android" &&
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      width: "100%",
                      height: 60,
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                    },
                  },
                  " "
                )
            ),
            React.createElement(
              FormComponents.Form,
              {
                style: {
                  flex: 1,
                },
              },
              this.state.selected === "title"
                ? React.createElement(
                    FormComponents.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      style: {
                        width: 130,
                      },
                      selectedValue: this.state.filter,
                      onValueChange: this.onFilterChange.bind(this),
                    },
                    React.createElement(FormComponents.Picker.Item, {
                      label: lang("我的稱號"),
                      value: "my",
                    }),
                    React.createElement(FormComponents.Picker.Item, {
                      label: lang("全部稱號"),
                      value: "all",
                    })
                  )
                : React.createElement(
                    FormComponents.Picker,
                    {
                      note: true,
                      mode: "dropdown",
                      style: {
                        width: 130,
                      },
                      selectedValue: this.state.filter,
                      onValueChange: this.onFilterChange.bind(this),
                    },
                    React.createElement(FormComponents.Picker.Item, {
                      label: lang("我的勳章"),
                      value: "my",
                    }),
                    React.createElement(FormComponents.Picker.Item, {
                      label: lang("全部勳章"),
                      value: "all",
                    })
                  ),
              ReactNative.Platform.OS === "android" &&
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      width: "100%",
                      height: 60,
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                    },
                  },
                  " "
                )
            ),
            this.state.filter !== "all" &&
              React.createElement(
                React.Fragment,
                null,
                isSorting === true
                  ? React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row-reverse",
                          flex: 2,
                        },
                      },
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          style: {
                            marginLeft: 25,
                            marginRight: 10,
                            justifyContent: "center",
                          },
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            onPress: () => this._onPressButton(isSorting),
                          },
                          lang("完成")
                        )
                      ),
                      React.createElement(
                        ReactNative.TouchableOpacity,
                        {
                          style: {
                            marginLeft: 25,
                            marginRight: 10,
                            justifyContent: "center",
                          },
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            onPress: () => this._onPressCancel(isSorting),
                          },
                          lang("取消")
                        )
                      )
                    )
                  : React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row",
                        },
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          onPress: () => this.setModal(true),
                          style: {
                            color: colors.secondary,
                            marginRight: 24,
                            marginTop: "auto",
                            marginBottom: "auto",
                          },
                        },
                        React.createElement(Icon, {
                          name: "exclamation-circle",
                          size: 20,
                        })
                      ),
                      React.createElement(
                        ReactNative.Text,
                        {
                          onPress: () => this._onPressButton(isSorting),
                          style: {
                            color: colors.secondary,
                            marginRight: 10,
                            marginTop: "auto",
                            marginBottom: "auto",
                          },
                        },
                        React.createElement(Icon, {
                          name: "edit",
                          size: 20,
                        })
                      )
                    )
              )
          )
        ),
        React.createElement(
          BottomSheet,
          {
            isVisible: isVisible,
            onSwipeComplete: () => this.setModal(false),
          },
          React.createElement(
            ReactNative.View,
            {
              style: uiHelper.getBottomSheetContainerStyle(g, colors),
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row-reverse",
                },
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  title: "Hide modal",
                  onPress: () => this.setModal(false),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      textAlign: "right",
                    },
                  },
                  React.createElement(Icon, {
                    style: [globalStyles.mainStyle.headerGift],
                    name: "times",
                    size: 20,
                    color:
                      g.darkMode === "1" ? colors.textPrimaryDark : "black",
                  })
                )
              ),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  style: {
                    marginRight: 30,
                  },
                  title: "Hide modal",
                  onPress: () => this.getCoinExpList(),
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      textAlign: "left",
                    },
                  },
                  React.createElement(Icon, {
                    style: [globalStyles.mainStyle.headerGift],
                    name: "redo-alt",
                    size: 20,
                    color:
                      g.darkMode === "1" ? colors.textPrimaryDark : "black",
                  })
                )
              )
            ),
            React.createElement(
              ReactNative.ScrollView,
              null,
              coinList &&
                coinList.map((item, index) =>
                  React.createElement(
                    ReactNative.View,
                    {
                      key: index,
                      style: {
                        flexDirection: "row",
                        paddingLeft: 5,
                        paddingRight: 5,
                        marginTop: 10,
                        marginBottom: 10,
                        alignItems: "center",
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.titleTitle,
                          uiHelper.getDarkTextStyle(g, colors),
                        ],
                        numberOfLines: 1,
                      },
                      item.name
                    ),
                    React.createElement(Progress.ProgressView, {
                      styleAttr: "Horizontal",
                      indeterminate: false,
                      progress: item.percent / 100,
                      progressTintColor: colors.secondary,
                      trackTintColor:
                        g.darkMode === "1"
                          ? colors.textPrimaryDark
                          : colors.main,
                      style: {
                        flex: 1,
                      },
                    }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.progressText,
                      },
                      item.count,
                      "/",
                      item.rule_data.value
                    ),
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row",
                          flex: 1,
                        },
                      },
                      React.createElement(FastImage, {
                        source: r(d[24]),
                        style: {
                          width: 15,
                          height: 15,
                          alignSelf: "center",
                          marginRight: 5,
                        },
                      }),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.coinText,
                        },
                        item.content
                      )
                    )
                  )
                ),
              expList &&
                expList.map((item, index) =>
                  React.createElement(
                    ReactNative.View,
                    {
                      key: index,
                      style: {
                        flexDirection: "row",
                        paddingLeft: 5,
                        paddingRight: 5,
                        marginTop: 10,
                        marginBottom: 10,
                        alignItems: "center",
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: [
                          styles.titleTitle,
                          uiHelper.getDarkTextStyle(g, colors),
                        ],
                        numberOfLines: 1,
                      },
                      item.name
                    ),
                    React.createElement(Progress.ProgressView, {
                      styleAttr: "Horizontal",
                      indeterminate: false,
                      progress: item.percent / 100,
                      progressTintColor: colors.secondary,
                      trackTintColor:
                        g.darkMode === "1"
                          ? colors.textPrimaryDark
                          : colors.main,
                      style: {
                        flex: 1,
                      },
                    }),
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.progressText,
                      },
                      item.count,
                      "/",
                      item.rule_data.value
                    ),
                    React.createElement(
                      ReactNative.View,
                      {
                        style: {
                          flexDirection: "row",
                          flex: 1,
                        },
                      },
                      React.createElement(FastImage, {
                        source: r(d[25]),
                        style: {
                          width: 15,
                          height: 15,
                          alignSelf: "center",
                          marginRight: 5,
                        },
                      }),
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: styles.coinText,
                        },
                        item.content
                      )
                    )
                  )
                )
            )
          )
        ),
        Achievement.isLoading
          ? React.createElement(
              ReactNative.View,
              {
                style: {
                  height: Dimensions.window.height,
                  flex: 1,
                  justifyContent: "center",
                  marginTop: 100,
                  flexDirection: "row",
                },
              },
              React.createElement(FastImage, {
                source: r(d[26]),
                style: {
                  width: 150,
                  height: 150,
                },
              })
            )
          : React.createElement(
              ReactNative.View,
              {
                scrollEnabled: true,
                style: styles.container,
              },
              React.createElement(
                ReactNative.View,
                {
                  style: styles.sort,
                },
                React.createElement(dragSort.DragSortableView, {
                  sortable: true,
                  dataSource: achievementList,
                  parentWidth: LIST_WIDTH,
                  childrenWidth: ITEM_WIDTH,
                  childrenHeight: 130,
                  onDragStart: () => {
                    this.setState(
                      {
                        isDragging: true,
                      },
                      () => {
                        this.props.setIsDragging(true);
                      }
                    );
                  },
                  onDragEnd: (oldIndex, newIndex) => {
                    const data = achievementList;
                    const movedItem = data[oldIndex];
                    data.splice(oldIndex, 1);
                    data.splice(newIndex, 0, movedItem);
                    this.setState(
                      {
                        isDragging: false,
                        listData: data,
                      },
                      () => {
                        this.props.setIsDragging(false);
                        const ids = [];
                        for (
                          let index = 0;
                          index < achievementList.length;
                          index++
                        ) {
                          ids.push(achievementList[index].id);
                        }
                        this.setState({
                          sortArray: ids,
                        });
                      }
                    );
                  },
                  keyExtractor: (item) => item.id,
                  renderItem: (item) => this.renderItem(item),
                })
              )
            )
      );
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
