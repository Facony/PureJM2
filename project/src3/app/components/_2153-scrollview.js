/*!
 * module 2153
 * deps: [1,155,156,157,159,162,55,2,2048,651,729,410,718,810,650,648,1629,825]
 */
export default function __module_2153__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[6]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[7]);
  const PageHeaderBar = interopDefault(r(d[8])).default;
  const lang = r(d[9]).lang;
  const colors = r(d[10]).colors;
  const reactRedux = r(d[11]);
  const windowDimensions = interopDefault(r(d[12])).default;
  const Icon = interopDefault(r(d[13])).default;
  const endpoints = r(d[14]);
  const apiClient = interopDefault(r(d[15])).default;
  const AdBanner = interopDefault(r(d[16])).default;
  const navigation = r(d[17]);

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.primary,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
  });

  // 下载页：拉取下载信息、展示图片验证码，校验成功后打开服务端下载地址。
  class CaptchaDownloadScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        textInputHolder: 0,
        sumHolder: 0,
        randomNumberOne: 0,
        randomNumberTwo: 0,
      };
      this.initData = () => {
        apiClient.fetchGet(
          endpoints.API_ALBUM_DOWNLOAD + "/" + this.props.route.params.id,
          {},
          (response) => {
            const downloadInfo = response.data;
            this.setState({
              dataList: downloadInfo,
            });
            if (downloadInfo.status === "0") {
              ReactNative.Alert.alert(downloadInfo.msg, undefined, [
                {
                  text: lang("返回"),
                  onPress: () => {
                    navigation.goBack();
                  },
                },
              ]);
            }
          }
        );
      };
      this.generateCaptcha = () => {
        const first = Math.floor(100 * Math.random()) + 1;
        const second = Math.floor(100 * Math.random()) + 1;
        this.setState({
          randomNumberOne: first,
          randomNumberTwo: second,
        });
        this.setState({
          sumHolder: first + second,
        });
      };
      this.validateCaptchaCode = () => {
        const expectedSum =
          this.state.randomNumberOne + this.state.randomNumberTwo;
        const downloadInfo = this.state.dataList;
        if (this.state.textInputHolder == expectedSum) {
          ReactNative.Linking.openURL(
            downloadInfo == null ? undefined : downloadInfo.download_url
          );
        } else {
          ReactNative.Alert.alert(lang("驗證碼錯誤"));
        }
        this.generateCaptcha();
      };
    }

    componentDidMount() {
      this.generateCaptcha();
      this.initData();
    }

    render() {
      const width = windowDimensions.window.width;
      const downloadInfo = this.state.dataList;
      return React.createElement(
        ReactNative.SafeAreaView,
        {
          style: styles.AndroidSafeArea,
        },
        React.createElement(PageHeaderBar, {
          title: lang("下載頁"),
        }),
        React.createElement(AdBanner, {
          width,
          height: (width / 300) * 250,
          group: "download1",
        }),
        React.createElement(
          ReactNative.ScrollView,
          {
            style: {
              marginHorizontal: 15,
              backgroundColor: "white",
            },
          },
          React.createElement(
            ReactNative.View,
            {
              style: {
                flex: 1,
                backgroundColor: "#f9f9f9",
                padding: 15,
                borderBottomColor: "#efefef",
                borderBottomWidth: 1,
                flexDirection: "row",
                justifyContent: "space-between",
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  flex: 4,
                },
              },
              downloadInfo == null ? undefined : downloadInfo.title
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  flex: 1,
                },
              },
              downloadInfo == null ? undefined : downloadInfo.fileSize
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                padding: 15,
              },
            },
            React.createElement(ReactNative.Image, {
              style: {
                width: 0.8 * width,
                height: 0.8 * width,
                marginLeft: "auto",
                marginRight: "auto",
              },
              resizeMode: "contain",
              source: {
                uri: downloadInfo == null ? undefined : downloadInfo.img_url,
              },
            }),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  height: 40,
                  marginVertical: 20,
                  marginLeft: "auto",
                  marginRight: "auto",
                  alignItems: "center",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    fontSize: 22,
                    textAlign: "center",
                    color: "#000",
                  },
                },
                this.state.randomNumberOne,
                " ",
                "+",
                " ",
                this.state.randomNumberTwo,
                " ",
                "= "
              ),
              React.createElement(ReactNative.TextInput, {
                placeholder: lang("請輸入答案"),
                onChangeText: (text) =>
                  this.setState({
                    textInputHolder: text,
                  }),
                style: {
                  borderColor: "#efefef",
                  borderWidth: 1,
                  paddingHorizontal: 10,
                },
              }),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: this.validateCaptchaCode,
                  style: {
                    height: "100%",
                    backgroundColor: colors.secondary,
                    justifyContent: "center",
                    borderTopRightRadius: 5,
                    borderBottomRightRadius: 5,
                  },
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: {
                      margin: 10,
                      color: "white",
                    },
                  },
                  lang("下載")
                )
              ),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  style: {
                    marginHorizontal: 10,
                  },
                  onPress: this.generateCaptcha,
                },
                React.createElement(Icon, {
                  name: "redo-alt",
                  size: 20,
                })
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  marginLeft: "auto",
                  marginRight: "auto",
                  flexDirection: "row",
                  flex: 1,
                  justifyContent: "space-between",
                },
              },
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    width: 0.4 * width - 5,
                  },
                },
                React.createElement(AdBanner, {
                  width: 0.4 * width - 5,
                  height: ((0.4 * width - 5) / 300) * 250,
                  group: "download2",
                })
              ),
              React.createElement(ReactNative.View, {
                style: {
                  width: 10,
                },
              }),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    width: 0.4 * width - 5,
                  },
                },
                React.createElement(AdBanner, {
                  width: 0.4 * width - 5,
                  height: ((0.4 * width - 5) / 300) * 250,
                  group: "download3",
                })
              )
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "red",
                  marginTop: 20,
                },
              },
              lang(
                "※下載須知※ \n1.請先確認網路環境是否正常\n2.下載只有10多kb代表下載失敗\n3.建議掛美/港VPN並使用Chrome搭配Wifi下載\n4.若為.txt但檔案大小正確的話副檔名改.zip開啟"
              )
            )
          )
        )
      );
    }
  }

  const ConnectedCaptchaDownloadScreen = reactRedux.connect(
    (state) => ({
      Setting: state.Setting,
    }),
    {}
  )(CaptchaDownloadScreen);
  e.default = ConnectedCaptchaDownloadScreen;
}
