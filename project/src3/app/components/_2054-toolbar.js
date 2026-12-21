/*!
 * module 2054
 * deps: []
 */
export default function __module_2054__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  var interopDefault = r(d[0]),
    ReactModule = r(d[7]),
    React = ReactModule.default || ReactModule,
    ReactNative = r(d[8]),
    reactRedux = r(d[9]),
    endpoints = r(d[10]),
    chapterActions = r(d[11]),
    LoadingSpinner = interopDefault(r(d[12])).default,
    chapterStyle = r(d[13]).chapterStyle,
    ReaderToolbar = interopDefault(r(d[14])).default,
    ReaderTopBar = interopDefault(r(d[15])).default,
    windowDimensions = interopDefault(r(d[16])).default,
    listDataModule = r(d[17]),
    WebView = r(d[18]).WebView,
    appMeta = r(d[19]),
    volumeKeyModule = interopDefault(r(d[20])).default,
    lang = r(d[21]).lang,
    md5Fn = r(d[22]);

  var chapterParams = {
    skip: "",
  };
  var StatusBarManager = ReactNative.NativeModules.StatusBarManager;

  var styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: "#323232",
    },
  });

  // 章节阅读页：WebView 展示服务端章节模板，支持横竖屏模式、音量键翻页、工具栏显隐与历史记录。
  class ChapterReaderScreen extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.FlatListRef = React.createRef();
      this.web = React.createRef({});
      this.state = {
        webUrl: "",
        toolBarShow: true,
        readMode: "vertical",
        initialPage: 0,
        currentPage: 0,
        changeVerticalPage: false,
        scroll: true,
        avgHeight: 0,
        reload: false,
        currentShunt: 1,
        express: "off",
        adLoaded: false,
        statusBarHeight: ReactNative.StatusBar.currentHeight,
        dataProvider: new listDataModule.DataProvider(function (left, right) {
          return left !== right;
        }),
        layoutProvider: new listDataModule.LayoutProvider(
          function () {
            return 0;
          },
          function (index, dimension) {
            dimension.width = windowDimensions.window.width;
            dimension.height = 300;
          }
        ),
        showPopUpBanner: false,
      };
      this.onVolUp = () => {
        if (this.state.readMode === "horizontal") {
          if (this.web) {
            this.web.injectJavaScript(
              "window.horizontalGotoPage(" + (this.state.currentPage - 1) + ")"
            );
          }
          if (this.state.currentPage > 0) {
            this.setState({
              currentPage: this.state.currentPage - 1,
            });
          }
        } else if (this.web) {
          this.web.injectJavaScript(
            "window.gotopage(" + (this.state.currentPage - 1) + ")"
          );
        }
      };
      this.onVolDown = () => {
        var Chapter = this.props.Chapter;
        var totalPage =
          Chapter == null ? undefined : Chapter.chapter.images.length;
        if (this.state.readMode === "horizontal") {
          if (this.web) {
            this.web.injectJavaScript(
              "window.horizontalGotoPage(" + (this.state.currentPage + 1) + ")"
            );
          }
          if (totalPage > this.state.currentPage + 1) {
            this.setState({
              currentPage: this.state.currentPage + 1,
            });
          }
        } else if (this.web) {
          this.web.injectJavaScript(
            "window.gotopage(" + (this.state.currentPage + 1) + ")"
          );
        }
      };
      this.injectedJavaScript = function () {
        return 'window.gotopage =function(page) {\n                    divid = "#page_" + page;\n                    settop = $(divid).offset().top;\n                    $("html,body").scrollTop(settop);\n                }\n                window.horizontalGotoPage = function(page){\n                    owl.trigger(\'to.owl.carousel\', page);\n                }';
      };
      this.onMessage = (message) => {
        switch (message.type) {
          case "toolBar":
            if (
              message.toolBar === "show" &&
              this.state.toolBarShow === false &&
              this._isMounted
            ) {
              this.setState({
                toolBarShow: true,
              });
            }
            if (
              message.toolBar === "hidden" &&
              this.state.toolBarShow === true &&
              this._isMounted
            ) {
              this.setState({
                toolBarShow: false,
              });
            }
            break;
          case "imageClick":
            this.toggleToolBar();
        }
        if (message.page > -1 && this._isMounted) {
          this.setState({
            currentPage: message.page,
          });
        }
      };
      this.initData = () => {
        var chapter = this.props.chapter;
        var chapterId = this.props.route.params.id;
        var webUrl = "https://" + g.api_host + "/chapter_view_template?id=" + chapterId;
        if (this._isMounted) {
          this.setState({
            webUrl,
          });
        }
        chapterParams.id = chapterId;
        chapter(endpoints.API_COMBIC_CHAPTER, chapterParams, true);
        if (this._isMounted) {
          this.setState({
            initialPage: 0,
            currentPage: 0,
          });
        }
      };
      this.setViewHistory = async () => {
        var Chapter = this.props.Chapter;
        try {
          if (Chapter.chapter.series_id && Chapter.chapter.series_id > 0) {
            var historyKey = "series_history_" + Chapter.chapter.series_id;
            var latestKey = "series_latest_view_" + Chapter.chapter.series_id;
            var lastViewedKey = "last_viewed_chapter_" + Chapter.chapter.series_id;
            var historyRaw = await ReactNative.AsyncStorage.getItem(historyKey);
            var history = JSON.parse(historyRaw);
            await ReactNative.AsyncStorage.setItem(latestKey, String(Chapter.chapter.id));
            await ReactNative.AsyncStorage.setItem(
              lastViewedKey,
              String(this.props.route.params.episode)
            );
            if (history) {
              if (history[0].indexOf(Chapter.chapter.id) < 0) {
                history[0].push(Chapter.chapter.id);
                await ReactNative.AsyncStorage.setItem(historyKey, JSON.stringify(history));
              }
            } else {
              await ReactNative.AsyncStorage.setItem(
                historyKey,
                JSON.stringify({
                  0: [Chapter.chapter.id],
                })
              );
            }
          }
        } catch (error) {}
      };
      this.renderFooter = () => {
        var Chapter = this.props.Chapter;
        var offset =
          Chapter.chapter == null || Chapter.chapter.tags == null
            ? undefined
            : Chapter.chapter.tags.indexOf("韩漫");
        return React.createElement(ReaderToolbar, {
          refresh: this.refresh,
          expressWayOn: this.expressWayOn,
          canHorizontal: offset === -1,
          onReadModeChange: this.onReadModeChange,
          IsShow: this.state.toolBarShow,
          readMode: this.state.readMode,
          setChangeVerticalPage: this.setChangeVerticalPage,
          currentPage: this.state.currentPage,
          totalPage: Chapter.chapter.images.length,
          onPageChange: this.onPageChange,
          data: Chapter.chapter,
          navigation: this.props.navigation,
          paddingTop: this.state.statusBarHeight + 10,
        });
      };
      this.setChangeVerticalPage = (page) => {
        if (this._isMounted) {
          this.setState(
            {
              changeVerticalPage: page,
            },
            () => {
              setTimeout(() => {
                this.setState({
                  changeVerticalPage: false,
                });
              }, 500);
            }
          );
        }
      };
      this.onPageChange = (page) => {
        if (this.state.readMode === "horizontal") {
          if (this.web) {
            this.web.injectJavaScript("window.horizontalGotoPage(" + page + ")");
          }
        } else if (this.web) {
          this.web.injectJavaScript("window.gotopage(" + page + ")");
        }
        if (this._isMounted) {
          this.setState({
            currentPage: page,
          });
        }
      };
      this.onReadModeChange = () => {
        if (this._isMounted) {
          this.setState({
            readMode: this.state.readMode === "horizontal" ? "vertical" : "horizontal",
          });
        }
      };
      this.toggleToolBar = () => {
        if (this._isMounted) {
          this.setState({
            toolBarShow: !this.state.toolBarShow,
          });
        }
      };
      this.refresh = (currentShunt) => {
        this.setState({
          currentShunt,
        });
      };
      this.expressWayOn = (express) => {
        this.setState({
          express,
        });
      };
    }

    componentDidUpdate(prevProps, prevState) {
      if (prevProps.route.params.id !== this.props.route.params.id) {
        this.initData();
      }
      var previousChapter =
        prevProps.Chapter == null ? undefined : prevProps.Chapter.chapter;
      var currentChapter =
        this.props.Chapter == null ? undefined : this.props.Chapter.chapter;
      if (!this.props.Chapter.isLoading && previousChapter !== currentChapter) {
        this.setViewHistory();
        this.setState({
          express: "off",
        });
      }
      if (prevState.readMode !== this.state.readMode && this._isMounted) {
        this.setState({
          initialPage: this.state.currentPage,
        });
      }
    }

    componentDidMount() {
      var self = this;
      this._isMounted = true;
      var nav = this.props.navigation;
      this._unsubscribe = nav.addListener("focus", function () {
        if (self._isMounted) {
          self.setState(
            {
              reload: true,
            },
            function () {
              setTimeout(function () {
                self.setState({
                  reload: false,
                });
              }, 100);
            }
          );
        }
      });
      ReactNative.AsyncStorage.getItem("shunt").then(function (storedShunt) {
        if (self._isMounted) {
          self.setState({
            currentShunt: parseInt(storedShunt != null ? storedShunt : 1),
          });
        }
      });
      this.initData();
      if (ReactNative.Platform.OS === "ios") {
        StatusBarManager.getHeight(function (statusBar) {
          self.setState({
            statusBarHeight: statusBar.height,
          });
        });
      }
      if (ReactNative.Platform.OS === "android") {
        volumeKeyModule.onKeyUpListener(function (event) {
          if (event.keyCode === 24) {
            self.onVolUp();
          }
          if (event.keyCode === 25) {
            self.onVolDown();
          }
        });
      }
      if (ReactNative.Platform.OS === "android") {
        g.toastTop.show(lang("可使用音量鍵+-翻頁"), {
          duration: 3000,
          style: {
            padding: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: "none",
        });
      }
    }

    componentWillUnmount() {
      this._unsubscribe();
      volumeKeyModule.removeKeyDownListener();
      volumeKeyModule.removeKeyUpListener();
      volumeKeyModule.removeKeyMultipleListener();
    }

    render() {
      var self = this;
      var state = this.state;
      var readMode = state.readMode;
      var initialPage = state.initialPage;
      var currentShunt = state.currentShunt;
      var express = state.express;
      var props = this.props;
      var Chapter = props.Chapter;
      var Setting = props.Setting;
      var deviceParam =
        ReactNative.Platform.OS === "ios" ? "&device=" + ReactNative.Platform.OS : "";
      var webUri =
        state.webUrl +
        "&mode=" +
        readMode +
        "&page=" +
        initialPage +
        "&app_img_shunt=" +
        currentShunt +
        "&express=" +
        express +
        "&v=" +
        g.ad_cache_version +
        deviceParam;
      var now = new Date();
      var utcNow = new Date(now.toUTCString());
      var timestamp = Math.floor(utcNow.getTime() / 1000);
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.AndroidSafeArea,
            {
              paddingTop:
                ReactNative.Platform.OS === "android" ? 0 : this.state.statusBarHeight,
            },
          ],
        },
        Chapter.isLoading
          ? React.createElement(LoadingSpinner, null)
          : React.createElement(
              ReactNative.View,
              {
                style: chapterStyle.container,
              },
              React.createElement(ReactNative.StatusBar, {
                backgroundColor: "rgba(35, 35, 35, 0.89)",
                translucent: true,
                barStyle: "light-content",
                hidden: !this.state.toolBarShow,
              }),
              React.createElement(ReaderTopBar, {
                data: Chapter.chapter,
                IsShow: this.state.toolBarShow,
                Setting,
                paddingTop:
                  ReactNative.Platform.OS === "android"
                    ? ReactNative.StatusBar.currentHeight
                    : null,
              }),
              React.createElement(WebView, {
                bounces: false,
                androidLayerType: "hardware",
                style: {
                  opacity: 0.99,
                  minHeight: 500,
                  minWidth: 1,
                },
                ref: function (webView) {
                  return (self.web = webView);
                },
                source: {
                  uri: webUri,
                  headers: {
                    Tokenparam: timestamp + "," + appMeta.version,
                    Token: md5Fn(String(timestamp) + endpoints.token),
                    "User-Agent": g.ua,
                  },
                },
                onMessage: function (event) {
                  return self.onMessage(JSON.parse(event.nativeEvent.data));
                },
                injectedJavaScript: this.injectedJavaScript(),
                scalesPageToFit: true,
                scrollEnabled: true,
                onShouldStartLoadWithRequest: function (request) {
                  var shouldOpenExternally =
                    ReactNative.Platform.OS !== "ios" || request.navigationType === "click";
                  if (
                    request.url.indexOf(endpoints.BASE_API) < 0 &&
                    shouldOpenExternally
                  ) {
                    var url = request.url;
                    ReactNative.Linking.openURL(url);
                    if (self.web) {
                      self.web.stopLoading();
                    }
                    return false;
                  }
                  return true;
                },
                allowsFullscreenVideo: false,
                allowsInlineMediaPlayback: true,
              }),
              false === this.state.reload && this.renderFooter()
            )
      );
    }
  }

  var ConnectedChapterReaderScreen = reactRedux.connect(
    function (state) {
      return {
        Chapter: state.Chapter,
        Setting: state.Setting,
      };
    },
    {
      chapter: chapterActions.chapter,
    }
  )(ChapterReaderScreen);
  e.default = ConnectedChapterReaderScreen;
}