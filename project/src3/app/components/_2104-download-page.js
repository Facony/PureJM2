/*!
 * module 2104
 * deps: [55,2,729,829,825,651]
 */
export default function __module_2104__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactModule = r(d[0]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[1]);
  const colors = r(d[2]).colors;
  const AnimatedModule = r(d[3]);
  const AnimatedView =
    AnimatedModule.View ||
    (AnimatedModule.default && AnimatedModule.default.View);
  const navigation = r(d[4]);
  const lang = r(d[5]).lang;

  const styles = ReactNative.StyleSheet.create({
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

  // 下载章节选择弹层：每 10 话分为一组，首次载入自动定位当前章节所在分组，并读取历史下载记录。
  class ChapterSelectorModal extends React.Component {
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
        const data = this.props.data;
        const storageKey = "series_history_" + data.series_id;
        const storedValue = await ReactNative.AsyncStorage.getItem(storageKey);
        if (storedValue) {
          try {
            const parsed = JSON.parse(storedValue);
            if (this._isMounted) {
              this.setState({
                currentStorage:
                  Array.isArray(parsed) && Array.isArray(parsed[0])
                    ? parsed[0]
                    : [],
              });
            }
          } catch (e) {
            // 忽略损坏的本地历史缓存。
          }
        }
      };
      this.initData = () => {
        const props = this.props;
        const data = props.data;
        const currentChapterId = props.currentChapterId;
        const showDefault = props.showDefault;
        const selectedGroup = this.state.selectedGroup;
        const firstLoad = this.state.firstLoad;
        const series = data && data.series ? data.series : [];
        const groups = new Array(Math.ceil(series.length / 10)).fill({});
        const menus = [];
        if (groups.length > 0) {
          groups.map((_, groupIndex) => {
            const chapters = [];
            let groupSize = 10;
            if (groupIndex === groups.length - 1) {
              groupSize =
                series.length <= 10
                  ? series.length
                  : series.length % 10 === 0
                  ? 10
                  : series.length % 10;
            }
            for (let offset = 0; offset < groupSize; offset++) {
              const chapterIndex = offset + 10 * groupIndex;
              const chapter = series[chapterIndex];
              const chapterId = chapter && chapter.id;
              if (
                firstLoad &&
                currentChapterId &&
                parseInt(chapterId) === parseInt(currentChapterId) &&
                selectedGroup !== groupIndex
              ) {
                this.setState({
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
              });
            }
            menus.push({
              title: lang(
                "第" +
                  (10 * groupIndex + 1) +
                  "話 ~ 第" +
                  10 * (groupIndex + 1) +
                  "話"
              ),
              content: chapters,
            });
          });
        }
        const nextState = {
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
      const menus = this.state.menus;
      const selectedGroup = this.state.selectedGroup;
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
            flexDirection: "column-reverse",
          },
        },
        menus.map((group, groupIndex) =>
          React.createElement(
            ReactNative.View,
            {
              key: groupIndex,
              style: styles.groupPanel,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: () => this.setSelectedGroup(groupIndex),
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.groupPanelTitle,
                    groupIndex === selectedGroup ? styles.activeStyle : {},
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
                group.content.map((chapter, chapterIndex) =>
                  React.createElement(
                    ReactNative.TouchableWithoutFeedback,
                    {
                      key: chapterIndex,
                      onPress: () =>
                        navigation.navigate("DownloadPage", {
                          id: chapter.id,
                        }),
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        onPress: () => this.props.setModalState(false),
                        numberOfLines: 1,
                        style: [styles.groupPanelItem],
                      },
                      chapter.title
                    )
                  )
                )
            )
          )
        )
      );
    }
  }

  e.default = ChapterSelectorModal;
}
