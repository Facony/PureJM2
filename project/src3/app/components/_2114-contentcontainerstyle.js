/*!
 * module 2114
 * deps: [1,155,156,157,159,162,55,2,2115,718,649,410,729,2118,2121,2122,2123,651,2124]
 */
export default function __module_2114__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const progressModule = r(d[8]);
  const windowDimensions = interopDefault(r(d[9])).default;
  const appMeta = r(d[10]);
  const reactRedux = r(d[11]);
  const colors = r(d[12]).colors;
  const reactNativeFs = interopDefault(r(d[13])).default;
  const zipTools = r(d[14]);
  const Restart = interopDefault(r(d[15])).default;
  const apkInstaller = interopDefault(r(d[16])).default;
  const lang = r(d[17]).lang;

  const UPDATE_ZIP_PATH = reactNativeFs.CachesDirectoryPath + "/update.zip";

  // 应用更新页：展示版本与更新说明，支持热更新包下载解压重启或下载 APK 安装。
  class AppUpdateScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        downloadProgress: 0,
        downloading: false,
        updatingProgress: 0,
        updating: false,
      };
      this.downloadHotUpdate = () => {
        const Setting = this.props.Setting;
        this.setState({
          updating: true,
        });
        reactNativeFs
          .downloadFile({
            fromUrl: Setting.info.bundle_url,
            toFile: UPDATE_ZIP_PATH,
            progress: (progress) => {
              const ratio = (
                progress.bytesWritten / progress.contentLength
              ).toFixed(2);
              this.setState({
                updatingProgress: ratio,
              });
            },
            progressDivider: 1,
          })
          .promise.then((result) => {
            if (result.statusCode == 200) {
              zipTools
                .unzip(UPDATE_ZIP_PATH, reactNativeFs.DocumentDirectoryPath)
                .then(() => {
                  reactNativeFs.unlink(UPDATE_ZIP_PATH);
                  Restart.Restart();
                })
                .catch((error) => {
                  alert(error);
                  console.error(error);
                });
            } else {
              alert(result.statusCode);
            }
          });
      };
      this.downloadApk = () => {
        try {
          this.setState({
            downloading: true,
          });
          const apkPath = reactNativeFs.CachesDirectoryPath + "/comic18.apk";
          reactNativeFs
            .downloadFile({
              fromUrl: this.props.Setting.info.download_url,
              toFile: apkPath,
              progress: (progress) => {
                const ratio = (
                  progress.bytesWritten / progress.contentLength
                ).toFixed(2);
                this.setState({
                  downloadProgress: ratio,
                });
              },
              progressDivider: 1,
            })
            .promise.then((result) => {
              if (result.statusCode === 200) {
                apkInstaller.install(apkPath);
                this.deletePrePackage();
              }
            })
            .catch((error) => {
              alert(lang("下載錯誤！") + error);
            });
        } catch (error) {
          alert(lang("發生錯誤"));
        }
      };
      this.deletePrePackage = () => {
        reactNativeFs
          .unlink(reactNativeFs.DocumentDirectoryPath)
          .then(() => {})
          .catch(() => {});
      };
    }

    componentDidMount() {
      ReactNative.BackHandler.addEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
      this.deletePrePackage();
    }

    componentWillUnmount() {
      ReactNative.BackHandler.removeEventListener(
        "hardwareBackPress",
        this.handleBackButton
      );
    }

    handleBackButton() {
      return true;
    }

    handleBackButtonClick() {
      return false;
    }

    render() {
      const Setting = this.props.Setting;
      const currentDate = new Date();
      const ProgressBar = progressModule.ProgressBar;
      return React.createElement(
        ReactNative.View,
        {
          style: {
            flex: 1,
            backgroundColor: "#535a60",
          },
        },
        React.createElement(
          ReactNative.ScrollView,
          {
            scrollEnabled: true,
            contentContainerStyle: {
              justifyContent: "center",
              alignItems: "center",
              padding: 10,
              paddingBottom: 50,
              paddingTop: ReactNative.StatusBar.currentHeight,
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                marginTop: 50,
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  fontSize: 20,
                  color: "white",
                },
              },
              lang("目前最新版本為"),
              Setting.info == null ? undefined : Setting.info.version
            ),
            Setting.info.version_info &&
              React.createElement(
                ReactNative.View,
                null,
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                    },
                  },
                  lang("本次更新內容")
                ),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                      lineHeight: 24,
                    },
                  },
                  "" +
                    (Setting.info.version_info != null
                      ? Setting.info.version_info
                      : "")
                )
              ),
            (Setting.info == null ? undefined : Setting.info.is_hot_update) &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    marginTop: 10,
                  },
                },
                React.createElement(ReactNative.Button, {
                  onPress: () => this.downloadHotUpdate(),
                  style: {
                    color: "black",
                  },
                  title: lang("數據包更新"),
                })
              ),
            this.state.updating &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    marginVertical: 10,
                  },
                },
                React.createElement(ProgressBar, {
                  styleAttr: "Horizontal",
                  indeterminate: false,
                  progress: parseFloat(this.state.updatingProgress),
                  color: colors.secondary,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                      textAlign: "center",
                    },
                  },
                  (100 * parseFloat(this.state.updatingProgress)).toFixed(0),
                  "%"
                )
              ),
            (Setting.info == null ? undefined : Setting.info.is_hot_update) &&
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    textAlign: "center",
                    color: "white",
                  },
                },
                lang("無法更新"),
                "？",
                lang("請點選下方apk載點")
              ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  marginTop: 10,
                },
              },
              React.createElement(ReactNative.Button, {
                title: lang("下載點1"),
                onPress: () => this.downloadApk(),
                color: "" + colors.secondary,
              })
            ),
            this.state.downloading &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    marginTop: 10,
                  },
                },
                React.createElement(ProgressBar, {
                  styleAttr: "Horizontal",
                  indeterminate: false,
                  progress: parseFloat(this.state.downloadProgress),
                  color: colors.secondary,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      color: "white",
                      textAlign: "center",
                    },
                  },
                  (100 * parseFloat(this.state.downloadProgress)).toFixed(0),
                  "%"
                )
              ),
            Setting.info.app_landing_page &&
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    marginTop: 10,
                  },
                },
                React.createElement(ReactNative.Button, {
                  title: lang("下載點2"),
                  onPress: () => {
                    ReactNative.Linking.openURL(Setting.info.app_landing_page);
                    this.deletePrePackage();
                  },
                  color: "" + colors.secondary,
                })
              )
          ),
          React.createElement(ReactNative.Image, {
            style: {
              width: 0.7 * windowDimensions.window.width,
              height: 0.7 * windowDimensions.window.width,
              borderRadius: 20,
              marginTop: 20,
              marginBottom: 20,
            },
            resizeMode: "contain",
            source: r(d[18]),
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: {
              flex: 1,
              position: "absolute",
              bottom: 0,
              paddingBottom: 10,
              paddingRight: 10,
              paddingLeft: 10,
              width: windowDimensions.window.width,
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                justifyContent: "space-between",
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  alignSelf: "flex-start",
                  color: "#bbc0c4",
                },
              },
              "© 2008-",
              currentDate.getFullYear(),
              " ",
              lang("禁漫天堂")
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  alignSelf: "flex-end",
                  color: "#bbc0c4",
                },
              },
              "JM V",
              appMeta.version
            )
          )
        )
      );
    }
  }

  const ConnectedAppUpdateScreen = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
    }),
    {}
  )(AppUpdateScreen);
  e.default = ConnectedAppUpdateScreen;
}
