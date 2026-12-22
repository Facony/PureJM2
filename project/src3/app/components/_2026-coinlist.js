/*!
 * module 2026
 * deps: [1,155,156,157,159,162,55,2,730,729,651,810,1429,410,718,2027,582,2030,650,2020,731,827,809,648,1650,2032,807]
 */
export default function __module_2026__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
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
  const gestureNative = r(d[16]);
  const Progress = r(d[17]);
  const endpoints = r(d[18]);
  const achievementActions = r(d[19]);
  const authActions = r(d[20]);
  const BottomSheet = interopDefault(r(d[21])).default;
  const globalStyles = r(d[22]);
  const apiClient = interopDefault(r(d[23])).default;

  const LIST_WIDTH = Dimensions.window.width - 10;
  const ITEM_WIDTH = 0.25 * (Dimensions.window.width - 10);

  const listStyles = ReactNative.StyleSheet.create({
    listBlock: {
      backgroundColor: "white",
      flex: 1,
    },
    listTitle: {
      paddingLeft: 5,
    },
  });

  const styles = ReactNative.StyleSheet.create({
    container: {
      flex: 1,
    },
    sort: {
      marginLeft: "auto",
      marginRight: "auto",
    },
    item: {
      width: ITEM_WIDTH,
      height: 130,
      backgroundColor: "white",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: "rgb(236, 236, 236)",
    },
    itemUndone: {
      width: ITEM_WIDTH,
      height: 130,
      backgroundColor: "#ECECEC",
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: "rgb(206, 204, 204)",
    },
    item_icon: {
      width: 50,
      height: 50,
    },
    item_text: {
      marginTop: 7,
      fontSize: 14,
      textAlign: "center",
      color: "#777",
    },
    undoneItem_text: {
      marginTop: 7,
      fontSize: 14,
      textAlign: "center",
      color: "#B3B3B3",
    },
    title: {
      fontSize: 15,
      textAlign: "center",
      color: "black",
    },
    activeTitle: {
      fontSize: 15,
      textAlign: "center",
      color: colors.secondary,
    },
    undoneTitle: {
      fontSize: 15,
      textAlign: "center",
      color: "#B3B3B3",
    },
    coinText: {
      fontSize: 14,
      textAlign: "center",
      color: "#777",
    },
    titleTitle: {
      fontWeight: "900",
      flex: 3,
    },
    progressText: {
      fontSize: 14,
      textAlign: "center",
      color: "#777",
      flex: 1,
    },
  });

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
      this.getCoinExpList = () => {
        let query = {
          type: "coin",
        };
        apiClient.fetchGet(endpoints.API_TASKS_LIST, query, (response) => {
          const list = response.data.list;
          this.setState({
            coinList: list,
          });
        });
        query = {
          type: "exp",
        };
        apiClient.fetchGet(endpoints.API_TASKS_LIST, query, (response) => {
          const list = response.data.list;
          this.setState({
            expList: list,
          });
        });
      };
      this.initData = () => {
        this.props.achievement(
          endpoints.API_TASKS_LIST,
          {
            task_id: this.state.activeCard,
            type: this.state.selected,
          },
          true
        );
      };
      this._onPressButton = (isSorting) => {
        this.setState(
          {
            isSorting: !isSorting,
          },
          () => {
            this.props.setBadgeSorting(!isSorting);
          }
        );
        if (this.state.selected === "badge" && !isSorting) {
          g.toastBottom.show(lang("請長按勳章開始排序"), {
            duration: 5000,
            style: {
              padding: 0,
              zIndex: 9999,
            },
            textStyle: {
              fontSize: 16,
            },
            type: "success",
          });
        }
        if (
          this.state.selected === "badge" &&
          isSorting &&
          this.state.sortArray
        ) {
          this.sendSetTitleBadge();
        }
        if (
          this.state.selected === "title" &&
          isSorting &&
          this.props.Member.memberInfo.level_name !== this.state.activeCard
        ) {
          this.sendSetTitleBadge();
        }
      };
      this._onPressCancel = (isSorting) => {
        this.setState(
          {
            isSorting: !isSorting,
          },
          () => {
            this.props.setBadgeSorting(!isSorting);
            if (this.state.selected === "title") {
              this.setState({
                activeCard: this.props.Member.memberInfo.level_name,
              });
            }
          }
        );
      };
      this.sendSetTitleBadge = () => {
        if (this.state.selected === "title") {
          this.props.setTitle(
            endpoints.API_TASKS_LIST,
            {
              type: "title",
              uid: this.props.Member.memberInfo.uid,
              task_id: this.state.task_id,
            },
            true
          );
        }
        if (this.state.selected === "badge") {
          this.props.setTitle(
            endpoints.API_TASKS_LIST,
            {
              type: "badge",
              uid: this.props.Member.memberInfo.uid,
              new_sort_ids: this.state.sortArray.toString(),
            },
            true
          );
        }
      };
      this.sendBuyTitleBadge = () => {
        this.props.buyTitle(
          endpoints.API_TASKS_BUY_LIST,
          {
            uid: this.props.Member.memberInfo.uid,
            task_id: this.state.task_id,
          },
          true
        );
      };
      this.refresh = () => {
        this.props.login(endpoints.API_MEMBER_LOGIN, {}, true);
        this.props.achievement(
          endpoints.API_TASKS_LIST,
          {
            filter: this.state.filter,
            type: this.state.selected,
          },
          true
        );
      };
      this.setModal = (visible) => {
        this.setState({
          isVisible: visible,
        });
      };
      this._onEndReach = () => {
        setTimeout(() => {
          this.props.onEndReached();
        }, 2000);
      };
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
      const Achievement = this.props.Achievement;
      if (
        prevProps.Achievement.isLoading === true &&
        Achievement.isLoading === false &&
        parseInt(Achievement.achievementList.total, 10) ===
          (Achievement.achievementList.list == null
            ? undefined
            : Achievement.achievementList.list.length)
      ) {
        this.setState({
          isAllLoaded: true,
        });
      }
      if (
        prevProps.Achievement.isSetTitleLoading &&
        !Achievement.isSetTitleLoading
      ) {
        const titleMessage =
          Achievement.setTitleInfo.code === 200
            ? Achievement.setTitleInfo.data.msg
            : Achievement.setTitleInfo.errorMsg;
        const titleType =
          Achievement.setTitleInfo.code !== 200 ? "danger" : "success";
        const titleToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: titleType,
        };
        if (titleType === "success") {
          setTimeout(() => this.refresh(), 500);
        }
        g.toastTop.show(titleMessage, titleToastOptions);
      }
      if (
        prevProps.Achievement.isBuyTitleLoading &&
        !Achievement.isBuyTitleLoading
      ) {
        const buyMessage =
          Achievement.buyTitleInfo.code === 200
            ? Achievement.buyTitleInfo.data.msg
            : Achievement.buyTitleInfo.errorMsg;
        const buyType =
          Achievement.buyTitleInfo.code !== 200 ? "danger" : "success";
        const buyToastOptions = {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: buyType,
        };
        if (buyType === "success") {
          setTimeout(() => this.refresh(), 500);
        }
        g.toastTop.show(buyMessage, buyToastOptions);
      }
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
            g.darkMode === "1"
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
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
              style: [
                {
                  backgroundColor: "white",
                  justifyContent: "center",
                  padding: 20,
                },
                g.darkMode === "1"
                  ? {
                      backgroundColor: colors.backgroundDark,
                    }
                  : {},
              ],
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
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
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
                          g.darkMode === "1"
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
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
      const Setting = this.props.Setting;
      return React.createElement(
        React.Fragment,
        null,
        this.state.selected === "badge"
          ? React.createElement(
              gestureNative.TouchableWithoutFeedback,
              {
                disabled: this.state.filter !== "all",
                onPress:
                  item.done === false
                    ? () => {
                        this.setState(
                          {
                            task_id: item.id,
                          },
                          () => {
                            ReactNative.Alert.alert(
                              lang("提示"),
                              lang(
                                "確定花費「" +
                                  item.coin +
                                  "」J coin購買「" +
                                  item.name +
                                  "」嗎?"
                              ),
                              [
                                {
                                  text: "Cancel",
                                },
                                {
                                  text: "OK",
                                  onPress: () => this.sendBuyTitleBadge(),
                                },
                              ],
                              {
                                cancelable: false,
                              }
                            );
                          }
                        );
                      }
                    : () => {},
                style:
                  item.done === false
                    ? [
                        styles.itemUndone,
                        g.darkMode === "1"
                          ? {
                              backgroundColor: colors.primaryDark,
                            }
                          : {},
                      ]
                    : [
                        styles.item,
                        g.darkMode === "1"
                          ? {
                              backgroundColor: colors.backgroundDark,
                            }
                          : {},
                      ],
              },
              React.createElement(
                ReactNative.View,
                null,
                React.createElement(FastImage, {
                  style: styles.item_icon,
                  source: {
                    uri: Setting.info.img_host + item.content,
                  },
                })
              ),
              React.createElement(
                ReactNative.View,
                null,
                React.createElement(
                  ReactNative.Text,
                  {
                    style:
                      item.done === false
                        ? styles.undoneItem_text
                        : styles.item_text,
                  },
                  item.name
                )
              ),
              item.done === false &&
                item.coin !== "0" &&
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      flexDirection: "row",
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
                    item.coin
                  )
                )
            )
          : React.createElement(
              ReactNative.View,
              null,
              React.createElement(
                gestureNative.TouchableWithoutFeedback,
                {
                  disabled:
                    !this.state.isSorting && this.state.filter !== "all",
                  onPress: this.state.isSorting
                    ? () => {
                        this.setState({
                          activeCard: item.content,
                          task_id: item.id,
                        });
                      }
                    : this.state.filter === "all" && item.done === false
                    ? () => {
                        this.setState(
                          {
                            task_id: item.id,
                          },
                          () => {
                            ReactNative.Alert.alert(
                              lang("提示"),
                              lang(
                                "確定花費「" +
                                  item.coin +
                                  "」J coin購買「" +
                                  item.content +
                                  "」嗎?"
                              ),
                              [
                                {
                                  text: "Cancel",
                                },
                                {
                                  text: "OK",
                                  onPress: () => this.sendBuyTitleBadge(),
                                },
                              ],
                              {
                                cancelable: false,
                              }
                            );
                          }
                        );
                      }
                    : () => {},
                  style:
                    item.done === false
                      ? [
                          styles.itemUndone,
                          g.darkMode === "1"
                            ? {
                                backgroundColor: colors.primaryDark,
                              }
                            : {},
                        ]
                      : [
                          styles.item,
                          g.darkMode === "1"
                            ? {
                                backgroundColor: colors.backgroundDark,
                              }
                            : {},
                        ],
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      alignItems: "center",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style:
                        this.state.activeCard === item.content
                          ? styles.activeTitle
                          : item.done === false
                          ? [styles.undoneTitle]
                          : [
                              styles.title,
                              g.darkMode === "1"
                                ? {
                                    color: colors.textPrimaryDark,
                                  }
                                : {},
                            ],
                      numberOfLines: 2,
                    },
                    item.content.indexOf("static") < 0 ? item.content : ""
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style:
                        item.done === false
                          ? styles.undoneItem_text
                          : styles.item_text,
                    },
                    item.name
                  )
                ),
                item.done === false &&
                  item.coin !== "0" &&
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        flexDirection: "row",
                        marginTop: 5,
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
                      item.coin
                    )
                  )
              )
            )
      );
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
