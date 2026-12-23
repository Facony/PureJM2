/*!
 * module 2054
 * deps: [1,55,2,410,650,2055,805,2056,2057,2061,718,2066,1630,649,2100,651,679,2158]
 */
export default function __module_2054__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const uiHelper = r(d[17]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const reactRedux = r(d[3]);
  const endpoints = r(d[4]);
  const chapterActions = r(d[5]);
  const LoadingSpinner = interopDefault(r(d[6])).default;
  const chapterStyle = r(d[7]).chapterStyle;
  const ReaderToolbar = interopDefault(r(d[8])).default;
  const ReaderTopBar = interopDefault(r(d[9])).default;
  const windowDimensions = interopDefault(r(d[10])).default;
  const listDataModule = r(d[11]);
  const WebView = r(d[12]).WebView;
  const appMeta = r(d[13]);
  const volumeKeyModule = interopDefault(r(d[14])).default;
  const lang = r(d[15]).lang;
  const md5Fn = r(d[16]);

  const chapterParams = {
    skip: "",
  };
  const StatusBarManager = ReactNative.NativeModules.StatusBarManager;

  const styles = ReactNative.StyleSheet.create({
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
        dataProvider: new listDataModule.DataProvider(
          (left, right) => left !== right
        ),
        layoutProvider: new listDataModule.LayoutProvider(
          () => 0,
          (index, dimension) => {
            dimension.width = windowDimensions.window.width;
            dimension.height = 300;
          }
        ),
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
        const Chapter = this.props.Chapter;
        const totalPage =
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
      this.injectedJavaScript = () =>
        'window.gotopage =function(page) {\n                    divid = "#page_" + page;\n                    settop = $(divid).offset().top;\n                    $("html,body").scrollTop(settop);\n                }\n                window.horizontalGotoPage = function(page){\n                    owl.trigger(\'to.owl.carousel\', page);\n                }';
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
        const chapter = this.props.chapter;
        const chapterId = this.props.route.params.id;
        const webUrl =
          "https://" + g.api_host + "/chapter_view_template?id=" + chapterId;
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
        const Chapter = this.props.Chapter;
        try {
          if (Chapter.chapter.series_id && Chapter.chapter.series_id > 0) {
            const historyKey = "series_history_" + Chapter.chapter.series_id;
            const latestKey = "series_latest_view_" + Chapter.chapter.series_id;
            const lastViewedKey =
              "last_viewed_chapter_" + Chapter.chapter.series_id;
            const historyRaw = await ReactNative.AsyncStorage.getItem(
              historyKey
            );
            const history = JSON.parse(historyRaw);
            await ReactNative.AsyncStorage.setItem(
              latestKey,
              String(Chapter.chapter.id)
            );
            await ReactNative.AsyncStorage.setItem(
              lastViewedKey,
              String(this.props.route.params.episode)
            );
            if (history) {
              if (history[0].indexOf(Chapter.chapter.id) < 0) {
                history[0].push(Chapter.chapter.id);
                await ReactNative.AsyncStorage.setItem(
                  historyKey,
                  JSON.stringify(history)
                );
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
        } catch (error) {
          console.error("寫入閱讀歷史失敗:", error);
        }
      };
      this.renderFooter = () => {
        const Chapter = this.props.Chapter;
        const offset =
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
            this.web.injectJavaScript(
              "window.horizontalGotoPage(" + page + ")"
            );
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
            readMode:
              this.state.readMode === "horizontal" ? "vertical" : "horizontal",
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
      const previousChapter =
        prevProps.Chapter == null ? undefined : prevProps.Chapter.chapter;
      const currentChapter =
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
      this._isMounted = true;
      const nav = this.props.navigation;
      this._unsubscribe = nav.addListener("focus", () => {
        if (this._isMounted) {
          this.setState(
            {
              reload: true,
            },
            () => {
              setTimeout(() => {
                this.setState({
                  reload: false,
                });
              }, 100);
            }
          );
        }
      });
      ReactNative.AsyncStorage.getItem("shunt").then((storedShunt) => {
        if (this._isMounted) {
          this.setState({
            currentShunt: parseInt(storedShunt != null ? storedShunt : 1),
          });
        }
      });
      this.initData();
      if (ReactNative.Platform.OS === "ios") {
        StatusBarManager.getHeight((statusBar) => {
          this.setState({
            statusBarHeight: statusBar.height,
          });
        });
      }
      if (ReactNative.Platform.OS === "android") {
        volumeKeyModule.onKeyUpListener((event) => {
          if (event.keyCode === 24) {
            this.onVolUp();
          }
          if (event.keyCode === 25) {
            this.onVolDown();
          }
        });
      }
      if (ReactNative.Platform.OS === "android") {
        g.toastTop.show(
          lang("可使用音量鍵+-翻頁"),
          uiHelper.createToastOptions("none")
        );
      }
    }

    componentWillUnmount() {
      this._unsubscribe();
      volumeKeyModule.removeKeyDownListener();
      volumeKeyModule.removeKeyUpListener();
      volumeKeyModule.removeKeyMultipleListener();
    }

    render() {
      const state = this.state;
      const readMode = state.readMode;
      const initialPage = state.initialPage;
      const currentShunt = state.currentShunt;
      const express = state.express;
      const props = this.props;
      const Chapter = props.Chapter;
      const Setting = props.Setting;
      const deviceParam =
        ReactNative.Platform.OS === "ios"
          ? "&device=" + ReactNative.Platform.OS
          : "";
      const webUri =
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
      const now = new Date();
      const utcNow = new Date(now.toUTCString());
      const timestamp = Math.floor(utcNow.getTime() / 1000);
      return React.createElement(
        ReactNative.View,
        {
          style: [
            styles.AndroidSafeArea,
            {
              paddingTop:
                ReactNative.Platform.OS === "android"
                  ? 0
                  : this.state.statusBarHeight,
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
                ref: (webView) => (this.web = webView),
                source: {
                  uri: webUri,
                  headers: {
                    Tokenparam: timestamp + "," + appMeta.version,
                    Token: md5Fn(String(timestamp) + endpoints.token),
                    "User-Agent": g.ua,
                  },
                },
                onMessage: (event) => {
                  try {
                    const payload = JSON.parse(
                      event && event.nativeEvent ? event.nativeEvent.data : ""
                    );
                    this.onMessage(payload);
                  } catch (error) {
                    console.warn("閱讀器消息解析失敗:", error);
                  }
                },
                injectedJavaScript: this.injectedJavaScript(),
                scalesPageToFit: true,
                scrollEnabled: true,
                onShouldStartLoadWithRequest: (request) => {
                  const shouldOpenExternally =
                    ReactNative.Platform.OS !== "ios" ||
                    request.navigationType === "click";
                  if (
                    request.url.indexOf(endpoints.BASE_API) < 0 &&
                    shouldOpenExternally
                  ) {
                    const url = request.url;
                    ReactNative.Linking.openURL(url);
                    if (this.web) {
                      this.web.stopLoading();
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

  const ConnectedChapterReaderScreen = reactRedux.connect(
    (state) => ({
      Chapter: state.Chapter,
      Setting: state.Setting,
    }),
    {
      chapter: chapterActions.chapter,
    }
  )(ChapterReaderScreen);
  e.default = ConnectedChapterReaderScreen;
}
