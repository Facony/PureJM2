/*!
 * module 2059
 * deps: []
 */
export default function __module_2059__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    colors = r(d[9]).colors,
    AnimatedModule = r(d[12]),
    AnimatedView =
      AnimatedModule.View || (AnimatedModule.default && AnimatedModule.default.View),
    navigation = r(d[13]),
    lang = r(d[15]).lang;

  var styles = ReactNative.StyleSheet.create({
    viewedStyle: {
      backgroundColor: "white",
      color: colors.secondary,
    },
    activeStyle: {
      backgroundColor: colors.secondary,
      color: "white",
      borderColor: colors.secondary,
    },
    groupPanel: {
      flex: 1,
      flexDirection: "column",
      padding: 10,
    },
    groupPanelTitle: {
      backgroundColor: colors.primary,
      color: "#333333",
      borderRadius: 5,
      padding: 10,
      borderWidth: 0.5,
      borderColor: "rgba(200,200,200, 1)",
    },
    groupPanelContent: {
      flex: 1,
      flexDirection: "row",
      paddingTop: 10,
      flexWrap: "wrap",
      flexGrow: 2,
      justifyContent: "space-between",
    },
    groupPanelItem: {
      width: "49%",
      paddingLeft: 15,
      paddingRight: 15,
      paddingTop: 10,
      paddingBottom: 10,
      marginBottom: 10,
      borderRadius: 3,
      borderWidth: 0.8,
      borderColor: "rgba(200,200,200, 1)",
    },
    activeItem: {
      backgroundColor: colors.secondary,
      color: "white",
    },
  });

  function truncateText(text, maxLength) {
    return text.length <= maxLength ? text : text.substring(0, maxLength);
  }

  // 章节切换弹层：每 10 话分组，标记当前章节与已读章节，点击跳转 Chapter 页。
  class EpisodeSelectorModal extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        selectedGroup: 0,
        firstLoad: true,
        currentStorage: [],
        menus: [],
        groups: [],
      };
      this.setSelectedGroup = (groupIndex) => {
        this.setState({
          selectedGroup: groupIndex,
        });
      };
      this.getHistoryData = async () => {
        var data = this.props.data;
        var storageKey = "series_history_" + data.series_id;
        var storedValue = await ReactNative.AsyncStorage.getItem(storageKey);
        if (storedValue) {
          var parsed = JSON.parse(storedValue);
          if (this._isMounted) {
            this.setState({
              currentStorage: parsed[0],
            });
          }
        }
      };
      this.initData = () => {
        var self = this;
        var props = this.props;
        var data = props.data;
        var currentChapterId = props.currentChapterId;
        var showDefault = props.showDefault;
        var selectedGroup = this.state.selectedGroup;
        var firstLoad = this.state.firstLoad;
        var series = data && data.series ? data.series : [];
        var groups = new Array(Math.ceil(series.length / 10)).fill({});
        var menus = [];
        if (groups.length > 0) {
          groups.map(function (_, groupIndex) {
            var chapters = [];
            var groupSize = 10;
            if (groupIndex === groups.length - 1) {
              groupSize =
                series.length <= 10
                  ? series.length
                  : series.length % 10 === 0
                  ? 10
                  : series.length % 10;
            }
            for (var offset = 0; offset < groupSize; offset++) {
              var chapterIndex = offset + 10 * groupIndex;
              var chapter = series[chapterIndex];
              var shortName = "";
              if (chapter && chapter.name) {
                shortName = truncateText(chapter.name, 4);
              }
              var chapterId = chapter && chapter.id;
              if (
                firstLoad &&
                currentChapterId &&
                parseInt(chapterId) === parseInt(currentChapterId) &&
                selectedGroup !== groupIndex
              ) {
                self.setState({
                  selectedGroup: groupIndex,
                  firstLoad: false,
                });
              }
              chapters.push({
                id: chapterId,
                title: lang(
                  "第" +
                    (offset + 1 + 10 * groupIndex) +
                    "話  " +
                    (chapter ? chapter.name : "")
                ),
                episode:
                  shortName || lang("第" + (offset + 1 + 10 * groupIndex) + "話"),
              });
            }
            menus.push({
              title: lang("第" + (10 * groupIndex + 1) + "話 ~ 第" + 10 * (groupIndex + 1) + "話"),
              content: chapters,
            });
          });
        }
        var nextState = {
          menus,
          groups,
        };
        if (showDefault) {
          nextState.selectedGroup = menus.length - 1;
        }
        if (this._isMounted) {
          this.setState(nextState);
        }
      };
    }

    componentDidMount() {
      this._isMounted = true;
      this.initData();
      this.getHistoryData();
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    render() {
      var self = this;
      var menus = this.state.menus;
      var selectedGroup = this.state.selectedGroup;
      var currentChapterId = this.props.currentChapterId;
      var isDarkMode = g.darkMode === "1";
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
            flexDirection: "column-reverse",
          },
        },
        menus.length === 0 &&
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
                justifyContent: "center",
                flexDirection: "row",
                alignItems: "center",
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: [
                  {
                    marginTop: 30,
                    marginBottom: 30,
                  },
                  isDarkMode
                    ? {
                        color: colors.textPrimaryDark,
                      }
                    : {},
                ],
              },
              lang("目前沒有其他章節唷"),
              "！"
            )
          ),
        menus.map(function (group, groupIndex) {
          return React.createElement(
            ReactNative.View,
            {
              key: groupIndex,
              style: styles.groupPanel,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: function () {
                  return self.setSelectedGroup(groupIndex);
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.groupPanelTitle,
                    groupIndex === selectedGroup
                      ? styles.activeStyle
                      : isDarkMode
                      ? {
                          color: colors.textPrimaryDark,
                          backgroundColor: colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                group.title
              )
            ),
            React.createElement(
              AnimatedView,
              {
                animation: "zoomInUp",
                useNativeDriver: true,
                style: [
                  styles.groupPanelContent,
                  {
                    display: groupIndex === selectedGroup ? "flex" : "none",
                  },
                ],
              },
              group.content &&
                group.content.map(function (chapter, chapterIndex) {
                  var isCurrent =
                    currentChapterId && currentChapterId === parseInt(chapter.id);
                  var isViewed =
                    self.state.currentStorage.indexOf(parseInt(chapter.id)) > -1;
                  return React.createElement(
                    ReactNative.TouchableWithoutFeedback,
                    {
                      key: chapterIndex,
                      onPress: function () {
                        navigation.navigate("Chapter", {
                          id: chapter.id,
                          episode: chapter.episode,
                        });
                      },
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        numberOfLines: 1,
                        style: [
                          styles.groupPanelItem,
                          isViewed
                            ? [
                                styles.viewedStyle,
                                isDarkMode
                                  ? {
                                      backgroundColor: colors.primaryDark,
                                    }
                                  : {},
                              ]
                            : isDarkMode
                            ? {
                                color: colors.textPrimaryDark,
                              }
                            : {},
                          isCurrent ? styles.activeStyle : {},
                        ],
                      },
                      chapter.title
                    )
                  );
                })
            )
          );
        })
      );
    }
  }

  e.default = EpisodeSelectorModal;
}