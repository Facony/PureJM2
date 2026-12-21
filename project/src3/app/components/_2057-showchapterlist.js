/*!
 * module 2057
 * deps: []
 */
export default function __module_2057__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    Icon = interopDefault(r(d[9])).default,
    Dimensions = interopDefault(r(d[10])).default,
    colors = r(d[11]).colors,
    Slider = interopDefault(r(d[12])).default,
    ChapterListModal = interopDefault(r(d[13])).default,
    CommentList = interopDefault(r(d[14])).default,
    Animatable = r(d[15]),
    Toast = interopDefault(r(d[16])).default,
    reactRedux = r(d[17]),
    FavoriteButton = interopDefault(r(d[18])).default,
    endpoints = r(d[19]),
    likeAction = r(d[20]).like,
    lang = r(d[21]).lang,
    navigationActions = r(d[22]),
    AdBanner = interopDefault(r(d[23])).default,
    settingAction = r(d[24]).setting,
    Analytics = interopDefault(r(d[25])).default;

  Animatable.initializeRegistryWithDefinitions({
    slideInBottomTab: {
      from: {
        translateY: 0,
        opacity: 0,
        zIndex: -1,
      },
      to: {
        translateY:
          -Dimensions.window.height +
          ReactNative.StatusBar.currentHeight +
          150,
        opacity: 1,
        zIndex: 99,
      },
    },
    slideOutBottomTab: {
      from: {
        translateY:
          -Dimensions.window.height +
          ReactNative.StatusBar.currentHeight +
          150,
        opacity: 1,
        zIndex: 99,
      },
      to: {
        translateY: 0,
        opacity: 0,
        zIndex: -1,
      },
    },
  });

  var styles = ReactNative.StyleSheet.create({
    container: {
      bottom: 0,
      position: "absolute",
    },
    pageContainer: {
      zIndex: 1,
      width: Dimensions.window.width,
    },
    sliderContainer: {
      flex: 1,
      backgroundColor: "#323232",
      flexDirection: "row",
      justifyContent: "space-between",
      height: 40,
      paddingLeft: 10,
      paddingRight: 10,
    },
    pageBlock: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
    },
    pageText: {
      color: colors.primary,
      paddingHorizontal: 5,
    },
    sliderMainBlock: {
      marginLeft: 10,
      marginRight: 10,
      alignItems: "stretch",
      justifyContent: "center",
      flex: 5,
    },
    sliderPageShow: {
      position: "absolute",
      backgroundColor: colors.secondary,
      padding: 2,
      paddingLeft: 6,
      paddingRight: 6,
    },
    tabsContainer: {
      backgroundColor: "rgba(35, 35, 35, 0.89)",
      height: 50,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      paddingTop: 15,
      paddingLeft: 15,
      paddingRight: 15,
    },
    tabsItem: {
      justifyContent: "center",
      flexDirection: "column",
      alignItems: "center",
    },
    tabsItemText: {
      color: colors.primary,
      fontSize: 12,
      paddingTop: 5,
    },
    optionsButton: {
      backgroundColor: "transparent",
      color: "white",
      paddingLeft: 10,
      paddingRight: 10,
      paddingTop: 10,
      paddingBottom: 10,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: colors.secondary,
      overflow: "hidden",
    },
    optionsActiveButton: {
      backgroundColor: colors.secondary,
    },
    centeredView: {
      justifyContent: "center",
      alignItems: "center",
    },
    modalView: {
      margin: 15,
      marginTop: 50,
      backgroundColor: colors.main,
      borderRadius: 20,
      padding: 15,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      height: 0.7 * Dimensions.window.height,
    },
    modalText: {
      marginBottom: 15,
      color: "white",
    },
  });

  // 漫画阅读器底部控制层：阅读进度/翻页滑块、章节列表、评论面板、图源切换、阅读方向与喜欢按钮。
  class ShowChapterList extends React.Component {
    constructor(props) {
      super(props);
      this.handleChapterListRef = {};
      this.handleCommentListRef = {};
      this.CurrentPageTimeoutId = null;
      this.toast = React.createRef();
      this.state = {
        showCurrentPage: false,
        showChapterList: false,
        showCommentList: false,
        footerShowPageNumber: props.currentPage,
        isFavorite: props.data.is_favorite,
        isLiked: props.data.liked,
        isVisible: false,
        express: "off",
      };
      this.getShunt = () => {
        ReactNative.AsyncStorage.getItem("shunt").then((value) => {
          if (this._isMounted) {
            this.setState({
              currentShunt: parseInt(value != null ? value : 1, 10),
            });
          }
        });
      };
      this.confirmShunt = (shunt) => {
        this.setState({
          isVisible: false,
        });
        ReactNative.AsyncStorage.setItem("shunt", String(shunt)).then(() => {
          var setting = this.props.setting;
          if (this._isMounted) {
            this.setState({
              currentShunt: parseInt(shunt, 10),
            });
          }
          setting(
            endpoints.API_APP_SETTING,
            {
              app_img_shunt: shunt,
            },
            true
          );
        });
        this.props.refresh(shunt);
      };
      this.expressWay = () => {
        if (this.state.express === "off") {
          this.props.expressWayOn("on");
        }
        this.setState({
          express: "on",
          isVisible: false,
        });
        this.addEvent("express");
      };
      this.onChangeValue = (shunt) => {
        this.setState(
          {
            currentShunt: shunt,
          },
          () => this.addEvent(shunt)
        );
        this.props.expressWayOn("off");
        this.setState({
          express: "off",
        });
        this.confirmShunt(shunt);
      };
      this.addEvent = (value) =>
        Promise.resolve().then(() => {
          var os = ReactNative.Platform.OS;
          return Analytics().logEvent("shunt_" + value + "_" + os);
        });
      this.handleBackButton = () =>
        (this.state.showChapterList === true ||
          this.state.showCommentList === true) &&
        (this.state.showChapterList &&
          this.setState(
            {
              showChapterList: false,
            },
            () => this.handleChapterListRef.animate("slideOutBottomTab")
          ),
        this.state.showCommentList &&
          this.setState(
            {
              showCommentList: false,
            },
            () => this.handleCommentListRef.animate("slideOutBottomTab")
          ),
        true);
      this.setShowCurrentPageTimeOut = () =>
        setTimeout(() => {
          if (this._isMounted) {
            this.setState({
              showCurrentPage: false,
            });
          }
        }, 1000);
    }

    componentDidMount() {
      this._isMounted = true;
      this.getShunt();
      ReactNative.BackHandler.addEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
    }

    componentWillUnmount() {
      this._isMounted = false;
      ReactNative.BackHandler.removeEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
    }

    componentDidUpdate(prevProps) {
      this.render();
      var Favorite = this.props.Favorite;
      if (
        prevProps.Favorite.isLikeLoading === true &&
        Favorite.isLikeLoading === false &&
        (Favorite.likeResult.code !== 200 ? "danger" : "success") ===
          "success" &&
        this._isMounted
      ) {
        this.setState({
          isLiked: true,
        });
      }
      if (
        prevProps.currentPage !== this.props.currentPage &&
        this._isMounted
      ) {
        this.setState({
          footerShowPageNumber: this.props.currentPage,
        });
      }
    }

    render() {
      var self = this;
      var props = this.props;
      var data = props.data;
      var like = props.like;
      var IsShow = props.IsShow;
      var onReadModeChange = props.onReadModeChange;
      var readMode = props.readMode;
      var totalPage = props.totalPage;
      var onPageChange = props.onPageChange;
      var setChangeVerticalPage = props.setChangeVerticalPage;
      var canHorizontal = props.canHorizontal;
      var Setting = props.Setting;
      var state = this.state;
      var footerShowPageNumber = state.footerShowPageNumber;
      var isVisible = state.isVisible;
      var currentShunt = state.currentShunt;
      var express = state.express;
      var currentSeriesIndex =
        data.series && data.series.length > 0
          ? Object.values(data.series).findIndex(function (chapter) {
              return parseInt(chapter.id, 10) === parseInt(data.id, 10);
            })
          : -1;
      var appShunts = Setting.info.app_shunts;
      return React.createElement(
        React.Fragment,
        null,
        React.createElement(
          ReactNative.View,
          {
            style: styles.centeredView,
          },
          React.createElement(
            ReactNative.Modal,
            {
              animationType: "slide",
              transparent: true,
              visible: isVisible,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.modalView,
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    width: "100%",
                    flexDirection: "row-reverse",
                  },
                },
                React.createElement(
                  ReactNative.TouchableOpacity,
                  {
                    title: "Hide modal",
                    onPress: () =>
                      this.setState({
                        isVisible: false,
                      }),
                  },
                  React.createElement(Icon, {
                    style: {
                      alignSelf: "flex-start",
                      padding: 10,
                    },
                    name: "times",
                    size: 20,
                    color: "white",
                  })
                )
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: [
                    styles.modalText,
                    {
                      marginTop: -30,
                    },
                  ],
                },
                lang("切換圖源")
              ),
              React.createElement(
                ReactNative.ScrollView,
                {
                  style: {
                    width: "100%",
                    marginVertical: 10,
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      marginLeft: "auto",
                      marginRight: "auto",
                      marginBottom: 20,
                    },
                  },
                  React.createElement(AdBanner, {
                    width: 300,
                    height: 250,
                    group: "app_speed",
                  })
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      width: 300,
                      marginLeft: "auto",
                      marginRight: "auto",
                    },
                  },
                  Boolean(Setting.info.is_cn) &&
                    React.createElement(
                      ReactNative.TouchableHighlight,
                      {
                        style: {
                          marginBottom: 10,
                        },
                        onPress: this.expressWay,
                      },
                      React.createElement(
                        ReactNative.Text,
                        {
                          style: [
                            styles.optionsButton,
                            this.state.express === "on"
                              ? styles.optionsActiveButton
                              : {},
                          ],
                        },
                        lang("快速通道")
                      )
                    ),
                  appShunts &&
                    appShunts.map(function (shunt, index) {
                      return React.createElement(
                        ReactNative.TouchableHighlight,
                        {
                          key: index,
                          style: {
                            marginBottom: 10,
                          },
                          onPress: () => self.onChangeValue(shunt.key),
                        },
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: [
                              styles.optionsButton,
                              shunt.key === currentShunt && express === "off"
                                ? styles.optionsActiveButton
                                : {},
                            ],
                          },
                          shunt.title
                        )
                      );
                    })
                )
              )
            )
          )
        ),
        IsShow &&
          React.createElement(
            ReactNative.View,
            {
              style: {
                position: "absolute",
                bottom: ReactNative.Platform.OS === "android" ? 110 : 140,
                left: 10,
                zIndex: 999,
                elevation: 10,
              },
              pointerEvents: "box-none",
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: {
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor:
                    express === "on" ? "yellow" : colors.secondary,
                  alignItems: "center",
                  justifyContent: "center",
                },
                onPress: () =>
                  this.setState({
                    isVisible: true,
                  }),
              },
              React.createElement(Icon, {
                name: "bolt",
                color: express === "off" ? "white" : "black",
                size: 24,
              })
            )
          ),
        React.createElement(
          Animatable.View,
          {
            animation: IsShow ? "slideInUp" : "slideOutDown",
            duration: 100,
            useNativeDriver: true,
            style: [styles.container],
          },
          React.createElement(
            ReactNative.View,
            {
              animation: IsShow ? "slideInUp" : "slideOutDown",
              duration: 100,
              useNativeDriver: true,
              style: styles.pageContainer,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.sliderContainer,
              },
              currentSeriesIndex > -1 &&
                data.series[currentSeriesIndex - 1] &&
                React.createElement(
                  ReactNative.TouchableWithoutFeedback,
                  {
                    style: {
                      flex: 1,
                    },
                    onPress: function () {
                      navigationActions.navigate("Chapter", {
                        id: data.series[currentSeriesIndex - 1].id,
                      });
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    },
                    React.createElement(Icon, {
                      name: "angle-double-left",
                      color: colors.primary,
                      size: 20,
                    })
                  )
                ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.pageBlock,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.pageText,
                  },
                  footerShowPageNumber + 1
                )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.sliderMainBlock,
                },
                React.createElement(Slider, {
                  style: {
                    width: "100%",
                  },
                  minimumTrackTintColor: colors.secondary,
                  thumbTintColor: colors.secondary,
                  step: 1,
                  onValueChange: function (value) {
                    self.setState({
                      footerShowPageNumber: value,
                    });
                  },
                  onSlidingStart: function () {
                    self.setState({
                      showCurrentPage: true,
                    });
                  },
                  onSlidingComplete: function (value) {
                    self.setState({
                      showCurrentPage: false,
                    });
                    if (setChangeVerticalPage) {
                      setChangeVerticalPage(true);
                    }
                    onPageChange(value);
                  },
                  minimumValue: 0,
                  maximumValue: totalPage > 0 ? totalPage - 1 : totalPage,
                  value: footerShowPageNumber,
                  thumbStyle: {
                    width: 25,
                    height: 25,
                    borderRadius: 15,
                  },
                  trackStyle: {
                    height: 4,
                  },
                })
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.pageBlock,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.pageText,
                  },
                  totalPage
                )
              ),
              currentSeriesIndex > -1 &&
                data.series[currentSeriesIndex + 1] &&
                React.createElement(
                  ReactNative.TouchableWithoutFeedback,
                  {
                    style: {
                      flex: 1,
                    },
                    onPress: function () {
                      navigationActions.navigate("Chapter", {
                        id: data.series[currentSeriesIndex + 1].id,
                      });
                    },
                  },
                  React.createElement(
                    ReactNative.View,
                    {
                      style: {
                        justifyContent: "center",
                        alignItems: "center",
                      },
                    },
                    React.createElement(Icon, {
                      name: "angle-double-right",
                      color: colors.primary,
                      size: 20,
                    })
                  )
                )
            ),
            React.createElement(Toast, {
              ref: function (node) {
                return (self.toast = node);
              },
            }),
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.tabsContainer,
                  {
                    height: (props.paddingTop != null ? props.paddingTop : 0) + 50 - 25,
                  },
                ],
              },
              React.createElement(
                ReactNative.TouchableWithoutFeedback,
                {
                  onPress: function () {
                    if (canHorizontal) {
                      onReadModeChange();
                    } else {
                      self.toast.show(lang("條漫無法使用左右閱讀"));
                    }
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.tabsItem,
                  },
                  React.createElement(Icon, {
                    name: readMode === "horizontal" ? "file" : "clone",
                    color: colors.primary,
                    size: 16,
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.tabsItemText,
                    },
                    readMode === "horizontal" ? lang("垂直閱讀") : lang("左右閱讀")
                  )
                )
              ),
              React.createElement(
                ReactNative.TouchableWithoutFeedback,
                {
                  onPress: function () {
                    self.setState(
                      {
                        showChapterList: true,
                      },
                      function () {
                        self.handleChapterListRef.animate("slideInBottomTab");
                      }
                    );
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.tabsItem,
                  },
                  React.createElement(Icon, {
                    name: "list-ol",
                    color: colors.primary,
                    size: 16,
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.tabsItemText,
                    },
                    lang("章節")
                  )
                )
              ),
              React.createElement(
                ReactNative.TouchableWithoutFeedback,
                {
                  onPress: function () {
                    self.setState(
                      {
                        showCommentList: true,
                      },
                      function () {
                        self.handleCommentListRef.animate("slideInBottomTab");
                      }
                    );
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.tabsItem,
                  },
                  React.createElement(Icon, {
                    name: "comment-dots",
                    color: colors.primary,
                    size: 16,
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.tabsItemText,
                    },
                    lang("評論")
                  )
                )
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: [styles.tabsItem],
                },
                React.createElement(FavoriteButton, {
                  data,
                  containerStyle: [styles.tabsItem],
                  textStyle: styles.tabsItemText,
                  color: colors.primary,
                  size: 16,
                })
              ),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  style: styles.tabsItem,
                  onPress: function () {
                    like(
                      endpoints.API_LIKE_DATA,
                      {
                        id: data.id,
                      },
                      true
                    );
                  },
                },
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.tabsItem,
                  },
                  this.state.isLiked
                    ? React.createElement(Icon, {
                        name: "heart",
                        color: colors.secondary,
                        size: 16,
                        solid: true,
                      })
                    : React.createElement(Icon, {
                        name: "heart",
                        color: "white",
                        size: 16,
                      }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.tabsItemText,
                    },
                    lang("喜歡")
                  )
                )
              )
            )
          )
        ),
        React.createElement(
          Animatable.View,
          {
            ref: function (node) {
              return (self.handleChapterListRef = node);
            },
            useNativeDriver: true,
            style: [
              {
                position: "absolute",
                bottom: 150 - Dimensions.window.height,
                zIndex: -1,
                width: Dimensions.window.width,
                backgroundColor: "white",
                height: Dimensions.window.height - 80,
                opacity: 0,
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
                flex: 1,
                flexDirection: "row",
                paddingLeft: 15,
                paddingRight: 15,
                paddingTop: 10,
                paddingBottom: 0,
                backgroundColor: "#232323",
                maxHeight: 40,
              },
            },
            React.createElement(
              ReactNative.TouchableWithoutFeedback,
              {
                onPress: function () {
                  self.setState(
                    {
                      showChapterList: false,
                    },
                    () => self.handleChapterListRef.animate("slideOutBottomTab")
                  );
                },
              },
              React.createElement(Icon, {
                name: "times",
                style: {
                  flex: 1,
                },
                size: 22,
                color: "white",
              })
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  flex: 8,
                  paddingRight: 30,
                  color: "white",
                },
                numberOfLines: 1,
              },
              (data && data.name) || "",
              " - ",
              lang("章節")
            )
          ),
          React.createElement(
            ReactNative.ScrollView,
            {
              nestedScrollEnabled: true,
              style: {
                flex: 1,
                marginBottom: ReactNative.StatusBar.currentHeight,
              },
            },
            React.createElement(ChapterListModal, {
              currentChapterId: data.id,
              data,
            })
          )
        ),
        React.createElement(
          Animatable.View,
          {
            ref: function (node) {
              return (self.handleCommentListRef = node);
            },
            useNativeDriver: true,
            style: {
              position: "absolute",
              bottom: 150 - Dimensions.window.height,
              zIndex: -1,
              width: Dimensions.window.width + 2,
              backgroundColor: "white",
              height: Dimensions.window.height - 80,
              paddingBottom: ReactNative.StatusBar.currentHeight,
              opacity: 0,
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
                flexDirection: "row",
                paddingLeft: 15,
                paddingRight: 15,
                paddingTop: 10,
                paddingBottom: 0,
                backgroundColor: "#232323",
                maxHeight: 40,
              },
            },
            React.createElement(
              ReactNative.TouchableWithoutFeedback,
              {
                onPress: function () {
                  self.setState(
                    {
                      showCommentList: false,
                    },
                    function () {
                      self.handleCommentListRef.animate("slideOutBottomTab");
                    }
                  );
                },
              },
              React.createElement(Icon, {
                name: "times",
                style: {
                  flex: 1,
                },
                size: 22,
                color: "white",
              })
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  flex: 8,
                  paddingRight: 30,
                  color: "white",
                },
                numberOfLines: 1,
              },
              (data && data.name) || "",
              " - ",
              lang("留言")
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
              },
            },
            React.createElement(CommentList, {
              listHeaderComponent: React.createElement(
                ReactNative.View,
                {
                  style: [
                    {
                      padding: 10,
                    },
                    g.darkMode === "1"
                      ? {
                          backgroundColor: colors.backgroundDark,
                        }
                      : {},
                  ],
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style:
                      g.darkMode === "1"
                        ? {
                            color: colors.textPrimaryDark,
                          }
                        : {},
                  },
                  lang("請遵守"),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        color: colors.secondary,
                      },
                    },
                    lang("《社群規範》")
                  ),
                  lang(
                    "，劇透請開屏蔽。多次違規將永久刪除帳號。\n1.禁止任何政治話題\n2.禁止留個人聯絡資訊\n3.無意義評論管理員有權扣分/永BAN\n※何謂 【無意義評論】？5555,666,每日刷分,文不對題評論\n4.評論是自由的，但請互相尊重\n5.催更可以但口氣請注意(*重要)"
                  )
                )
              ),
              style: {
                flex: 1,
              },
              mode: "all",
              aid: data.id,
            })
          )
        )
      );
    }
  }

  var ConnectedShowChapterList = reactRedux.connect(
    function (state) {
      return {
        Favorite: state.Favorite,
        Setting: state.Setting,
      };
    },
    {
      like: likeAction,
      setting: settingAction,
    }
  )(ShowChapterList);
  e.default = ConnectedShowChapterList;
}