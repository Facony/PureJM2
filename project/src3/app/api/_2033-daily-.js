/*!
 * module 2033
 * deps: [1,55,2,410,650,651,805,718,729,1429,730,648,2034,2158]
 */
export default function __module_2033__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  e.default = void 0;
  const interopDefault = r(d[0]);
  const uiHelper = r(d[13]);
  const ReactModule = r(d[1]);
  const React = Object.assign({}, ReactModule, {
    default: ReactModule,
  });
  const ReactNative = r(d[2]);
  const reactRedux = r(d[3]);
  const apiEndpoints = r(d[4]);
  const lang = r(d[5]);
  const LoadingSpinner = interopDefault(r(d[6]));
  const windowDimensions = interopDefault(r(d[7]));
  const colors = r(d[8]).colors;
  const pickerLib = r(d[9]);
  const FastImage = interopDefault(r(d[10]));
  const apiClient = interopDefault(r(d[11]));
  const placeholderImage = r(d[12]);

  const styles = ReactNative.StyleSheet.create({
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

  // 历年全签礼物页：登录后拉取历年可领礼物，按年份筛选并展示对应图片。
  class DailyGiftScreen extends React.Component {
    constructor(props) {
      super(props);
      this._isMounted = false;
      this.state = {
        selected: "",
        pickerItem: [],
        giftList: [],
        loaded: false,
        height: 0,
      };
      this.initData = this.initData.bind(this);
      this.openSignList = this.openSignList.bind(this);
      this.openLink = this.openLink.bind(this);
      this.SignGift = this.SignGift.bind(this);
      this.onValueChange = this.onValueChange.bind(this);
    }

    initData() {
      const Member = this.props.Member;
      apiClient.default.fetchGet(
        apiEndpoints.API_DAILY_LIST,
        {
          user_id: Member.memberInfo.uid,
        },
        (response) => {
          if (!this._isMounted) return;
          const rawList =
            response && response.data && Array.isArray(response.data.list)
              ? response.data.list
              : [];
          const giftList = rawList.slice().reverse();
          if (giftList.length === 0) {
            this.setState({
              pickerItem: [],
              selected: "",
              giftList: [],
              loaded: true,
            });
            return;
          }
          apiClient.default.fetchPost(
            apiEndpoints.API_DAILY_LIST_FILTER,
            {
              data: giftList[0].title,
            },
            (result) => {
              if (!this._isMounted) return;
              this.setState({
                pickerItem: giftList,
                selected: giftList[0].title,
                giftList:
                  result && result.data && Array.isArray(result.data.list)
                    ? result.data.list
                    : [],
                loaded: true,
              });
            },
            () => {
              if (!this._isMounted) return;
              this.setState({
                pickerItem: giftList,
                selected: giftList[0].title,
                giftList: [],
                loaded: true,
              });
            }
          );
        },
        () => {
          if (!this._isMounted) return;
          this.setState({
            pickerItem: [],
            selected: "",
            giftList: [],
            loaded: true,
          });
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
      const height = this.state.height;
      const giftList = this.state.giftList;
      const GiftCard = (gift) =>
        React.default.createElement(
          ReactNative.TouchableOpacity,
          {
            disabled: !gift.img,
            onPress: () => this.openLink(gift.img),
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
      return React.default.createElement(
        ReactNative.View,
        {
          style: {
            paddingVertical: 10,
          },
        },
        giftList.map((gift) =>
          React.default.createElement(GiftCard, {
            key: gift.id,
            month: gift.month,
            img: gift.img,
          })
        )
      );
    }

    componentDidUpdate(prevProps, prevState) {
      const Member = this.props.Member;
      if (!prevProps.Member.isLogin && Member.isLogin) this.initData();
      if (prevState.selected !== this.state.selected) {
        apiClient.default.fetchPost(
          apiEndpoints.API_DAILY_LIST_FILTER,
          {
            data: this.state.selected,
          },
          (result) => {
            if (!this._isMounted) return;
            this.setState({
              giftList:
                result && result.data && Array.isArray(result.data.list)
                  ? result.data.list
                  : [],
              loaded: true,
            });
          },
          () => {
            if (!this._isMounted) return;
            this.setState({
              giftList: [],
              loaded: true,
            });
          }
        );
      }
    }

    componentDidMount() {
      this._isMounted = true;
      const cardHeight = 0.6 * (windowDimensions.default.window.width - 40);
      this.setState({
        height: cardHeight,
      });
      if (this.props.Member.isLogin) this.initData();
    }

    componentWillUnmount() {
      this._isMounted = false;
    }

    onValueChange(value) {
      this.setState({
        selected: value,
        isSorting: false,
      });
    }

    render() {
      const Member = this.props.Member;
      const selected = this.state.selected;
      const pickerItem = this.state.pickerItem;
      const giftList = this.state.giftList;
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
              uiHelper.getDarkBackgroundStyle(g, colors),
            ],
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 16,
                },
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang.lang("請先登入")
          )
        );
      }
      if (giftList.length === 0) {
        if (!this.state.loaded) {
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
              {
                padding: 20,
                alignItems: "center",
              },
              uiHelper.getDarkBackgroundStyle(g, colors),
            ],
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: [
                {
                  fontSize: 16,
                },
                uiHelper.getDarkTextStyle(g, colors),
              ],
            },
            lang.lang("暫無資料")
          )
        );
      }
      return React.default.createElement(
        ReactNative.View,
        {
          style: [styles.listBlock, uiHelper.getDarkBackgroundStyle(g, colors)],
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
                g.darkMode === "1" && {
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
              pickerItem.map((item) =>
                React.default.createElement(pickerLib.Picker.Item, {
                  label: item.title + lang.lang("年"),
                  value: item.title,
                  key: item.title,
                })
              )
            ),
            ReactNative.Platform.OS === "android" &&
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

  const ConnectedDailyGiftScreen = reactRedux.connect((state) => ({
    Member: state.Member,
  }))(DailyGiftScreen);
  e.default = ConnectedDailyGiftScreen;
}
