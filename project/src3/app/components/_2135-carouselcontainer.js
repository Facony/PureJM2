/*!
 * module 2135
 * deps: [1,459,55,2,410,729,651,2048,810,730,827,1920,718,719,2008,1640,648,650,731,2136,2137,2014,2015,2138]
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

  const styles = ReactNative.StyleSheet.create({
    AndroidSafeArea: {
      flex: 1,
      backgroundColor: colors.main,
      paddingTop:
        ReactNative.Platform.OS === "android"
          ? ReactNative.StatusBar.currentHeight
          : 0,
    },
    mainImageBackground: {
      backgroundColor: "#58c3e0",
    },
    carouselContainer: {
      marginVertical: 50,
      alignItems: "center",
    },
    exchangeButton: {
      paddingVertical: 10,
      paddingHorizontal: 30,
      backgroundColor: colors.secondary,
      borderRadius: 50,
      position: "absolute",
      bottom: -25,
    },
    exchangeButtonText: {
      color: "white",
      fontSize: 26,
      fontWeight: "bold",
    },
    navigationButtonsContainer: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-evenly",
    },
    navigationButton: {
      padding: 10,
      backgroundColor: colors.secondary,
      borderRadius: 50,
    },
    decorativeBackground: {
      backgroundColor: "#ffb36d",
      width: 0.5 * windowDimensions.window.width,
      height: 140,
      borderTopLeftRadius: 0.3 * windowDimensions.window.width,
      borderTopRightRadius: 0.3 * windowDimensions.window.width,
      transform: [
        {
          scaleX: 2,
        },
      ],
      marginLeft: "auto",
      marginRight: "auto",
    },
    infoSection: {
      backgroundColor: "#ffb36d",
    },
    infoContainer: {
      paddingHorizontal: 40,
      paddingVertical: 30,
      marginHorizontal: 20,
      marginBottom: 100,
      backgroundColor: "white",
      borderRadius: 20,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    infoTitle: {
      fontSize: 30,
      color: colors.secondary,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 10,
    },
    infoText: {
      fontSize: 20,
    },
    infoTextHighlight: {
      fontSize: 20,
      color: colors.secondary,
      fontWeight: "bold",
    },
    faqSection: {
      backgroundColor: "#ffdba1",
    },
    faqContainer: {
      paddingHorizontal: 40,
      paddingVertical: 30,
      marginHorizontal: 20,
      marginVertical: 100,
      backgroundColor: "white",
      borderRadius: 20,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    faqTitle: {
      fontSize: 36,
      color: colors.secondary,
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: 10,
    },
    headContainer: {
      backgroundColor: colors.secondary,
      marginTop: 10,
      paddingVertical: 10,
      paddingHorizontal: 15,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderTopLeftRadius: 5,
      borderTopRightRadius: 5,
    },
    headText: {
      fontSize: 18,
      color: "white",
      fontWeight: "bold",
    },
    headChargeIcon: {
      width: 15,
      height: 25,
    },
    headJarIcon: {
      width: 21.25,
      height: 25,
    },
    body: {
      padding: 10,
      borderWidth: 1,
      borderColor: "rgb(187,187,187)",
    },
    bodyText: {
      textAlign: "center",
    },
    modalContent: {
      paddingTop: 40,
      paddingBottom: 5,
      backgroundColor: "white",
      alignItems: "center",
    },
    modalCloseButton: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 20,
    },
    modalRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    modalIcon: {
      width: 30,
      height: 30,
      marginRight: 10,
    },
    modalText: {
      fontSize: 26,
      marginRight: 5,
      fontWeight: "bold",
    },
    modalArrow: {
      width: 30,
      height: 30,
      margin: 15,
    },
    modalChargeIcon: {
      width: 18,
      height: 30,
      marginRight: 10,
    },
    modalDivider: {
      width: "90%",
      height: 1,
      marginVertical: 20,
    },
    confirmButton: {
      paddingVertical: 5,
      paddingHorizontal: 30,
      backgroundColor: colors.secondary,
      marginVertical: 5,
      borderRadius: 50,
    },
    confirmButtonText: {
      color: "white",
      fontSize: 26,
      fontWeight: "bold",
    },
    slide: {
      width: "100%",
      height: 0.85 * windowDimensions.window.width * 1.5,
      borderRadius: 20,
    },
    slideTitleContainer: {
      width: "100%",
      padding: 10,
      backgroundColor: "rgba(0,0,0,0.5)",
      position: "absolute",
      zIndex: 1,
      alignItems: "center",
      bottom: "15%",
    },
    slideTitle: {
      color: "white",
      fontSize: 26,
      fontWeight: "bold",
    },
    slideImageContainer: {
      padding: 12,
    },
    imageStyle: {
      borderRadius: 20,
    },
    imageBackground: {
      width: "100%",
      height: "100%",
    },
  });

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
