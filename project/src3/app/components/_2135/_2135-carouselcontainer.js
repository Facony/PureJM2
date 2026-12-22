/*!
 * module 2135
 * deps: [1,459,55,2,410,729,651,2048,810,730,827,1920,718,719,2008,1640,648,650,731,2136,2137,2014,2015,2138,2164,2167,2230,2231]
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
  const memberActions = r(d[18]);

  const styles = r(d[24]).styles;

  const { renderAccordionHeader, renderAccordionBody, renderSlide } = r(d[25]);
  const { createBoostPackages, createFaqList } = r(d[26]);
  const {
    refreshLogin: refreshLoginAction,
    confirmExchange: confirmExchangeAction,
  } = r(d[27]);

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
    const refreshLogin = () => refreshLoginAction(login);
    const packages = createBoostPackages();
    const faqList = createFaqList();
    const confirmExchange = () =>
      confirmExchangeAction({
        selectedIndex,
        toastRef,
        toggleModal,
        refreshLogin,
      });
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
