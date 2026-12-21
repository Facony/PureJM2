/*!
 * module 2033
 * deps: [1,155,156,157,159,162,55,2,410,650,651,805,718,729,1429,730,648,2034]
 */
export default function __module_2033__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var interopDefault = r(d[0]),
    React = (function (module) {
      if (module && module.__esModule) return module;
      if (null === module || ("object" != typeof module && "function" != typeof module))
        return { default: module };
      var namespace = {},
        getOwnPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
      for (var key in module)
        if ("default" !== key && Object.prototype.hasOwnProperty.call(module, key)) {
          var descriptor = getOwnPropertyDescriptor
            ? Object.getOwnPropertyDescriptor(module, key)
            : null;
          descriptor && (descriptor.get || descriptor.set)
            ? Object.defineProperty(namespace, key, descriptor)
            : (namespace[key] = module[key]);
        }
      namespace.default = module;
      return namespace;
    })(r(d[6])),
    ReactNative = r(d[7]),
    reactRedux = r(d[8]),
    apiEndpoints = r(d[9]),
    lang = r(d[10]),
    LoadingSpinner = interopDefault(r(d[11])),
    windowDimensions = interopDefault(r(d[12])),
    colors = r(d[13]).colors,
    pickerLib = r(d[14]),
    FastImage = interopDefault(r(d[15])),
    apiClient = interopDefault(r(d[16])),
    placeholderImage = r(d[17]);

  // 历年全签礼物页：登录后拉取历年可领礼物，按年份筛选并展示对应图片。
  class DailyGiftScreen extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        selected: "",
        pickerItem: [],
        giftList: [],
        height: 0,
      };
      this.initData = this.initData.bind(this);
      this.openSignList = this.openSignList.bind(this);
      this.openLink = this.openLink.bind(this);
      this.SignGift = this.SignGift.bind(this);
      this.onValueChange = this.onValueChange.bind(this);
    }

    initData() {
      var Member = this.props.Member;
      apiClient.default.fetchGet(
        apiEndpoints.API_DAILY_LIST,
        {
          user_id: Member.memberInfo.uid,
        },
        (response) => {
          response.data.list = response.data.list.reverse();
          var giftList = response.data.list;
          apiClient.default.fetchPost(
            apiEndpoints.API_DAILY_LIST_FILTER,
            {
              data: response.data.list[0].title,
            },
            (result) => {
              this.setState({
                pickerItem: giftList,
                selected: giftList[0].title,
                giftList: result.data.list,
              });
            }
          );
        }
      );
    }

    openSignList() {
      this.props.openSignList();
    }

    openLink(url) {
      ReactNative.Linking.openURL(url);
    }

    // 渲染当前年份的所有礼物卡片。
    SignGift() {
      var self = this;
      var height = this.state.height,
        giftList = this.state.giftList;
      var GiftCard = function (gift) {
        return React.default.createElement(
          ReactNative.TouchableOpacity,
          {
            disabled: !gift.img,
            onPress: function () {
              return self.openLink(gift.img);
            },
            style: {
              width: "100%",
              borderRadius: 5,
              height: height,
              overflow: "hidden",
              marginVertical: 10,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: "rgb(187,187,187)",
            },
          },
          React.default.createElement(ReactNative.View, {
            style: {
              position: "absolute",
              left: 0.4 * -height,
              top: 0.4 * -height,
              transform: [{ rotate: "-45deg" }],
              width: 0.7 * height,
              height: 0.7 * height,
              backgroundColor: "red",
              justifyContent: "center",
              alignItems: "center",
            },
          }),
          React.default.createElement(
            ReactNative.Text,
            {
              style: {
                margin: 12,
                color: "white",
                fontSize: 18,
                fontWeight: "bold",
                position: "absolute",
                top: 0,
                left: 0,
              },
            },
            lang.lang(gift.month + "月")
          ),
          React.default.createElement(FastImage.default, {
            resizeMode: gift.img ? "cover" : "contain",
            style: {
              width: "100%",
              height: "100%",
              zIndex: -1,
            },
            source: gift.img
              ? {
                  uri: gift.img,
                }
              : placeholderImage,
          })
        );
      };
      return React.default.createElement(
        ReactNative.View,
        {
          style: {
            paddingVertical: 10,
          },
        },
        giftList.map(function (gift) {
          return React.default.createElement(GiftCard, {
            key: gift.id,
            month: gift.month,
            img: gift.img,
          });
        })
      );
    }

    componentDidUpdate(prevProps, prevState) {
      var Member = this.props.Member;
      if (!prevProps.Member.isLogin && Member.isLogin) this.initData();
      if (prevState.selected !== this.state.selected) {
        apiClient.default.fetchPost(
          apiEndpoints.API_DAILY_LIST_FILTER,
          {
            data: this.state.selected,
          },
          (result) => {
            this.setState({
              giftList: result.data.list,
            });
          }
        );
      }
    }

    componentDidMount() {
      var cardHeight = 0.6 * (windowDimensions.default.window.width - 40);
      this.setState({
        height: cardHeight,
      });
      if (this.props.Member.isLogin) this.initData();
    }

    onValueChange(value) {
      this.setState({
        selected: value,
        isSorting: false,
      });
    }

    render() {
      var Member = this.props.Member,
        selected = this.state.selected,
        pickerItem = this.state.pickerItem,
        giftList = this.state.giftList;
      if (!Member.isLogin) {
        return React.default.createElement(
          ReactNative.View,
          {
            style: [
              {
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                height: 0.4 * windowDimensions.default.window.height,
                backgroundColor: "white",
              },
              "1" === g.darkMode
                ? {
                    backgroundColor: colors.backgroundDark,
                  }
                : {},
            ],
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 16,
                },
                "1" === g.darkMode
                  ? {
                      color: colors.textPrimaryDark,
                    }
                  : {},
              ],
            },
            lang.lang("請先登入")
          )
        );
      }
      if (0 === giftList.length) {
        return React.default.createElement(LoadingSpinner.default, {
          customStyle: {
            top: 200,
          },
        });
      }
      return React.default.createElement(
        ReactNative.View,
        {
          style: [
            styles.listBlock,
            "1" === g.darkMode
              ? {
                  backgroundColor: colors.backgroundDark,
                }
              : {},
          ],
        },
        React.default.createElement(
          ReactNative.View,
          {
            style: {
              flexDirection: "row",
              alignItems: "center",
            },
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 20,
                  fontWeight: "bold",
                },
                "1" === g.darkMode && {
                  color: "white",
                },
              ],
            },
            lang.lang("歷年全簽禮")
          ),
          React.default.createElement(
            pickerLib.Form,
            null,
            React.default.createElement(
              pickerLib.Picker,
              {
                note: true,
                mode: "dropdown",
                style: {
                  width: 120,
                },
                selectedValue: selected,
                onValueChange: this.onValueChange,
              },
              pickerItem.map(function (item) {
                return React.default.createElement(pickerLib.Picker.Item, {
                  label: item.title + lang.lang("年"),
                  value: item.title,
                  key: item.title,
                });
              })
            ),
            "android" === ReactNative.Platform.OS &&
              React.default.createElement(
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
          React.default.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: this.openSignList,
              style: [
                styles.button,
                {
                  backgroundColor: colors.secondary,
                },
              ],
            },
            React.default.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "white",
                  fontWeight: "600",
                },
              },
              lang.lang("開啟本月簽到")
            )
          )
        ),
        React.default.createElement(this.SignGift, null)
      );
    }
  }

  var ConnectedDailyGiftScreen = reactRedux.connect(function (state) {
    return {
      Member: state.Member,
    };
  })(DailyGiftScreen);
  e.default = ConnectedDailyGiftScreen;

  var styles = ReactNative.StyleSheet.create({
    listBlock: {
      backgroundColor: "white",
      padding: 20,
    },
    button: {
      padding: 10,
      paddingHorizontal: 12,
      borderRadius: 5,
      marginLeft: "auto",
    },
  });
}