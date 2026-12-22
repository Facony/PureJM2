/*!
 * module 2135
 * deps: [1,459,55,2,410,729,651,2048,810,730,827,1920,718,719,2008,1640,648,650,731,2136,2137,2014,2015,2138,2164]
 */
export default function __module_2135__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[2]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[3]);
  const reactRedux = r(d[4]);
  const colors = r(d[5]).colors;
  const lang = r(d[6]).lang;
  const AppHeader = interopDefault(r(d[7])).default;
  const Icon = interopDefault(r(d[8])).default;
  const FastImage = interopDefault(r(d[9])).default;
  const Modal = interopDefault(r(d[10])).default;
  const dividerModule = r(d[11]);
  const windowDimensions = interopDefault(r(d[12])).default;
  const Carousel = interopDefault(r(d[13])).default;
  const accordionModule = r(d[14]);
  const Toast = interopDefault(r(d[15])).default;
  const apiClient = interopDefault(r(d[16])).default;
  const endpoints = r(d[17]);
  const memberActions = r(d[18]);

  const styles = r(d[24]).styles;

  const renderAccordionHeader = (item, expanded) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.headContainer,
      },
      item.title(),
      React.createElement(Icon, {
        name: expanded ? "angle-up" : "angle-down",
        size: 16,
        color: "white",
      })
    );
  const renderAccordionBody = (item) =>
    React.createElement(
      ReactNative.View,
      {
        style: styles.body,
      },
      React.createElement(
        ReactNative.Text,
        {
          style: styles.bodyText,
        },
        item.body
      )
    );
  const renderSlide = (renderProps) => {
    const item = renderProps.item;
    return React.createElement(
      ReactNative.View,
      {
        style: styles.slide,
      },
      React.createElement(
        ReactNative.View,
        {
          style: styles.slideTitleContainer,
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.slideTitle,
          },
          item.title
        )
      ),
      React.createElement(
        ReactNative.View,
        {
          style: styles.slideImageContainer,
        },
        React.createElement(ReactNative.ImageBackground, {
          source: item.imgUrl,
          imageStyle: styles.imageStyle,
          style: styles.imageBackground,
        })
      )
    );
  };

  // 免广告权益兑换页：轮播展示月度/日度无广告套餐，提供规则说明、FAQ 及确认兑换弹窗。
  function BoostExchangeScreen(props) {
    const Member = props.Member;
    const login = props.login;
    const [isExchangeVisible, setExchangeVisible] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const carouselRef = React.useRef(null);
    const toastRef = React.useRef(null);
    const charge = Member.memberInfo.charge;
    const jar = Member.memberInfo.jar;
    const toggleModal = React.useCallback(() => {
      setExchangeVisible((previous) => !previous);
    }, []);
    const refreshLogin = () => {
      ReactNative.AsyncStorage.getItem("loginInfo").then((stored) => {
        if (stored) {
          const loginInfo = JSON.parse(stored);
          login(endpoints.API_MEMBER_LOGIN, loginInfo, true);
        }
      });
    };
    const packages = [
      {
        title: lang("全站無廣告\n1J罐/30天"),
        imgUrl: r(d[19]),
      },
      {
        title: lang("全站無廣告\n3充能/1天"),
        imgUrl: r(d[20]),
      },
    ];
    const faqList = [
      {
        id: 1,
        title: () =>
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                alignItems: "center",
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headText,
              },
              lang("什麼是J罐")
            ),
            React.createElement(FastImage, {
              source: r(d[21]),
              style: styles.headJarIcon,
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headText,
              },
              lang("?什麼是充能")
            ),
            React.createElement(FastImage, {
              source: r(d[22]),
              style: styles.headChargeIcon,
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headText,
              },
              lang("?")
            )
          ),
        body: lang(
          "J罐是一種禁漫天堂專屬的能源道具，只要將J罐充能至滿後使用就能長時間隱蔽站內所有廣告"
        ),
      },
      {
        id: 2,
        title: () =>
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                alignItems: "center",
              },
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headText,
              },
              lang("如何賺取J罐")
            ),
            React.createElement(FastImage, {
              source: r(d[21]),
              style: styles.headJarIcon,
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headText,
              },
              lang("or充能")
            ),
            React.createElement(FastImage, {
              source: r(d[22]),
              style: styles.headChargeIcon,
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.headText,
              },
              lang("?")
            )
          ),
        body: lang(
          "1.觀看漫畫10分鐘\n2.10000 J幣 換1充能 (無限制)\n3.邀請碼 (邀請1人 / +3充能)"
        ),
      },
      {
        id: 3,
        title: () =>
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("未到期再兌換是否累加?")
          ),
        body: lang(
          "未到期的能量都可以進行累加，但一旦到期便作廢，請注意使用期限"
        ),
      },
      {
        id: 4,
        title: () =>
          React.createElement(
            ReactNative.Text,
            {
              style: styles.headText,
            },
            lang("APP和網頁是否需要分開兌換?")
          ),
        body: lang("APP和網頁可以合併使用喔"),
      },
    ];
    const confirmExchange = () => {
      const requestBody =
        selectedIndex === 0
          ? {
              type: "month",
            }
          : {
              type: "day",
            };
      apiClient.fetchPost(endpoints.API_AD_FREE, requestBody, (response) => {
        const message = response.data.msg;
        const toastOptions = {
          duration: 3000,
          style: {
            top: 0,
            zIndex: 9999,
          },
          textStyle: {
            fontSize: 16,
          },
          type: response.data.status === "ok" ? "success" : "danger",
        };
        if (response.data.status === "fail") {
          toastRef.current.show(message, toastOptions);
        }
        if (response.data.status === "ok") {
          g.toastTop.show(message, toastOptions);
          setTimeout(() => toggleModal(), 500);
          refreshLogin();
        }
      });
    };
    return React.createElement(
      ReactNative.SafeAreaView,
      {
        style: styles.AndroidSafeArea,
      },
      React.createElement(AppHeader, {
        title: lang("開啟無敵"),
      }),
      React.createElement(
        ReactNative.ScrollView,
        null,
        React.createElement(
          ReactNative.ImageBackground,
          {
            resizeMode: "cover",
            source: r(d[23]),
            style: styles.mainImageBackground,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.carouselContainer,
            },
            React.createElement(Carousel, {
              onScrollIndexChanged: (index) => {
                setSelectedIndex(index);
              },
              ref: carouselRef,
              data: packages,
              renderItem: renderSlide,
              sliderWidth: windowDimensions.window.width,
              itemWidth: 0.85 * windowDimensions.window.width,
            }),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                disabled: false,
                style: styles.exchangeButton,
                onPress: toggleModal,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.exchangeButtonText,
                },
                lang("立即兌換")
              )
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.navigationButtonsContainer,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: styles.navigationButton,
                onPress: () => carouselRef.current.snapToPrev(),
              },
              React.createElement(Icon, {
                name: "arrow-left",
                size: 16,
                color: "white",
              })
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: styles.navigationButton,
                onPress: () => carouselRef.current.snapToNext(),
              },
              React.createElement(Icon, {
                name: "arrow-right",
                size: 16,
                color: "white",
              })
            )
          ),
          React.createElement(ReactNative.View, {
            style: styles.decorativeBackground,
          })
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.infoSection,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.infoContainer,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.infoTitle,
              },
              lang("兌換說明&規則")
            ),
            React.createElement(
              ReactNative.Text,
              {
                style: styles.infoText,
              },
              lang("全站無廣告 "),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.infoTextHighlight,
                },
                lang("每月兌換數量有限")
              ),
              lang("，當月兌換完畢後 "),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.infoTextHighlight,
                },
                lang("每月1號重置數量")
              ),
              lang(
                "。兌換後即開始享有無廣告服務。\n\n例：03/27 09:44分兌換一日，就會計算到隔日 03/28  09:44截止。"
              )
            )
          )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.faqSection,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.faqContainer,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: styles.faqTitle,
              },
              lang("常見問題")
            ),
            React.createElement(accordionModule.AccordionList, {
              list: faqList,
              header: renderAccordionHeader,
              body: renderAccordionBody,
              keyExtractor: (item) => "" + item.id,
            })
          )
        ),
        React.createElement(
          Modal,
          {
            animationType: "slide",
            isVisible: isExchangeVisible,
          },
          React.createElement(Toast, {
            ref: (toast) => (toastRef.current = toast),
            placement: "top",
          }),
          React.createElement(
            ReactNative.View,
            {
              style: styles.modalContent,
            },
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: toggleModal,
                style: styles.modalCloseButton,
              },
              React.createElement(Icon, {
                name: "times",
                size: 16,
                color: colors.tertiary,
              })
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  flexDirection: "row",
                  alignItems: "center",
                },
              },
              React.createElement(ReactNative.ImageBackground, {
                source: packages[selectedIndex].imgUrl,
                imageStyle: styles.imageStyle,
                style: {
                  width: 120,
                  height: 180,
                },
              }),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    padding: 15,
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
                        fontSize: 26,
                      },
                    },
                    lang("使用")
                  ),
                  selectedIndex === 0
                    ? React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        React.createElement(FastImage, {
                          source: r(d[21]),
                          style: styles.headJarIcon,
                        }),
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: {
                              fontSize: 26,
                              color: colors.secondary,
                              fontWeight: "bold",
                            },
                          },
                          lang("1J罐")
                        )
                      )
                    : React.createElement(
                        ReactNative.View,
                        {
                          style: {
                            flexDirection: "row",
                            alignItems: "center",
                          },
                        },
                        React.createElement(FastImage, {
                          source: r(d[22]),
                          style: styles.headChargeIcon,
                        }),
                        React.createElement(
                          ReactNative.Text,
                          {
                            style: {
                              fontSize: 26,
                              color: colors.secondary,
                              fontWeight: "bold",
                            },
                          },
                          lang("3充能")
                        )
                      )
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      flexDirection: "row",
                    },
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        fontSize: 26,
                      },
                    },
                    lang("兌換 ")
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: {
                        fontSize: 26,
                      },
                    },
                    selectedIndex === 0 ? lang("本月無敵") : lang("本日無敵")
                  )
                )
              )
            ),
            React.createElement(dividerModule.Divider, {
              style: styles.modalDivider,
            }),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                style: styles.confirmButton,
                onPress: confirmExchange,
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.confirmButtonText,
                },
                lang("確認兌換")
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: {
                  width: "90%",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: 20,
                },
              },
              React.createElement(ReactNative.Text, null, lang("現有:")),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                React.createElement(FastImage, {
                  source: r(d[22]),
                  style: styles.headJarIcon,
                }),
                React.createElement(ReactNative.Text, null, charge)
              ),
              React.createElement(
                ReactNative.View,
                {
                  style: {
                    flexDirection: "row",
                    alignItems: "center",
                  },
                },
                React.createElement(FastImage, {
                  source: r(d[21]),
                  style: styles.headChargeIcon,
                }),
                React.createElement(ReactNative.Text, null, jar)
              )
            )
          )
        )
      )
    );
  }

  const ConnectedBoostExchangeScreen = reactRedux.connect(
    (state) => ({
      Member: state.Member,
    }),
    {
      login: memberActions.login,
    }
  )(BoostExchangeScreen);
  e.default = ConnectedBoostExchangeScreen;
}
