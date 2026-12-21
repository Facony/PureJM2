/*!
 * module 2026
 * deps: []
 */
export default function __module_2026__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[6]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[7]),
    FastImage = interopDefault(r(d[8])).default,
    colors = r(d[9]).colors,
    lang = r(d[10]).lang,
    Icon = interopDefault(r(d[11])).default,
    FormComponents = r(d[12]),
    reactRedux = r(d[13]),
    Dimensions = interopDefault(r(d[14])).default,
    dragSort = r(d[15]),
    gestureNative = r(d[16]),
    Progress = r(d[17]),
    endpoints = r(d[18]),
    achievementActions = r(d[19]),
    authActions = r(d[20]),
    BottomSheet = interopDefault(r(d[21])).default,
    globalStyles = r(d[22]),
    apiClient = interopDefault(r(d[23])).default;

  var LIST_WIDTH = Dimensions.window.width - 10;
  var ITEM_WIDTH = 0.25 * (Dimensions.window.width - 10);

  var listStyles = ReactNative.StyleSheet.create({
    listBlock: {
      backgroundColor: "white",
      flex: 1,
    },
    listTitle: {
      paddingLeft: 5,
    },
  });

  var styles = ReactNative.StyleSheet.create({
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
        var query = {
          type: "coin",
        };
        apiClient.fetchGet(endpoints.API_TASKS_LIST, query, (response) => {
          var list = response.data.list;
          this.setState({
            coinList: list,
          });
        });
        query = {
          type: "exp",
        };
        apiClient.fetchGet(endpoints.API_TASKS_LIST, query, (response) => {
          var list = response.data.list;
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
        if (
          this.state.selected === "badge" &&
          !isSorting
        ) {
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
      var self = this;
      var Achievement = this.props.Achievement;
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
        var titleMessage =
          Achievement.setTitleInfo.code === 200
            ? Achievement.setTitleInfo.data.msg
            : Achievement.setTitleInfo.errorMsg;
        var titleType =
          Achievement.setTitleInfo.code !== 200 ? "danger" : "success";
        var titleToastOptions = {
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
          setTimeout(function () {
            return self.refresh();
          }, 500);
        }
        g.toastTop.show(titleMessage, titleToastOptions);
      }
      if (
        prevProps.Achievement.isBuyTitleLoading &&
        !Achievement.isBuyTitleLoading
      ) {
        var buyMessage =
          Achievement.buyTitleInfo.code === 200
            ? Achievement.buyTitleInfo.data.msg
            : Achievement.buyTitleInfo.errorMsg;
        var buyType =
          Achievement.buyTitleInfo.code !== 200 ? "danger" : "success";
        var buyToastOptions = {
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
          setTimeout(function () {
            return self.refresh();
          }, 500);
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
      var self = this;
      var Achievement = this.props.Achievement;
      var state = this.state;
      var isSorting = state.isSorting;
      var isVisible = state.isVisible;
      var coinList = state.coinList;
      var expList = state.expList;
      var achievementList = Achievement.achievementList.list;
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
                            onPress: function () {
                              return self._onPressButton(isSorting);
                            },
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
                            onPress: function () {
                              return self._onPressCancel(isSorting);
                            },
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
                          onPress: function () {
                            return self.setModal(true);
                          },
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
                          onPress: function () {
                            return self._onPressButton(isSorting);
                          },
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
            onSwipeComplete: function () {
              return self.setModal(false);
            },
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
                  onPress: function () {
                    return self.setModal(false);
                  },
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
                      g.darkMode === "1"
                        ? colors.textPrimaryDark
                        : "black",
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
                  onPress: function () {
                    return self.getCoinExpList();
                  },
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
                      g.darkMode === "1"
                        ? colors.textPrimaryDark
                        : "black",
                  })
                )
              )
            ),
            React.createElement(
              ReactNative.ScrollView,
              null,
              coinList &&
                coinList.map(function (item, index) {
                  return React.createElement(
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
                  );
                }),
              expList &&
                expList.map(function (item, index) {
                  return React.createElement(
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
                  );
                })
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
                  onDragStart: function (item, index) {
                    self.setState(
                      {
                        isDragging: true,
                      },
                      function () {
                        self.props.setIsDragging(true);
                      }
                    );
                  },
                  onDragEnd: function (oldIndex, newIndex) {
                    var data = achievementList;
                    var movedItem = data[oldIndex];
                    data.splice(oldIndex, 1);
                    data.splice(newIndex, 0, movedItem);
                    self.setState(
                      {
                        isDragging: false,
                        listData: data,
                      },
                      function () {
                        self.props.setIsDragging(false);
                        var ids = [];
                        for (
                          var index = 0;
                          index < achievementList.length;
                          index++
                        ) {
                          ids.push(achievementList[index].id);
                        }
                        self.setState({
                          sortArray: ids,
                        });
                      }
                    );
                  },
                  keyExtractor: function (item, index) {
                    return item.id;
                  },
                  renderItem: function (item, index) {
                    return self.renderItem(item, index);
                  },
                })
              )
            )
      );
    }

    renderItem(item, index) {
      var self = this;
      var Setting = this.props.Setting;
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
                    ? function () {
                        return self.setState(
                          {
                            task_id: item.id,
                          },
                          function () {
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
                                  onPress: function () {
                                    return self.sendBuyTitleBadge();
                                  },
                                },
                              ],
                              {
                                cancelable: false,
                              }
                            );
                          }
                        );
                      }
                    : function () {},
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
                    ? function () {
                        return self.setState({
                          activeCard: item.content,
                          task_id: item.id,
                        });
                      }
                    : this.state.filter === "all" && item.done === false
                    ? function () {
                        return self.setState(
                          {
                            task_id: item.id,
                          },
                          function () {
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
                                  onPress: function () {
                                    return self.sendBuyTitleBadge();
                                  },
                                },
                              ],
                              {
                                cancelable: false,
                              }
                            );
                          }
                        );
                      }
                    : function () {},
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

  var ConnectedAchievementPanel = reactRedux.connect(
    function (state) {
      return {
        Member: state.Member,
        Favorite: state.Favorite,
        Achievement: state.Achievement,
        Setting: state.Setting,
      };
    },
    {
      achievement: achievementActions.achievement,
      setTitle: achievementActions.setTitle,
      login: authActions.login,
      buyTitle: achievementActions.buyTitle,
    }
  )(AchievementPanel);
  e.default = ConnectedAchievementPanel;
}