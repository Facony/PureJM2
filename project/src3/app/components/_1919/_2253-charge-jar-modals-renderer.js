/*!
 * module 2253
 * deps: [1,55,2,729,651,730,810,827,1920,2008,1640,2159,2015,1650,2016]
 */
export default function __module_2253__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const colors = r(d[3]).colors;
  const lang = r(d[4]).lang;
  const FastImage = interopDefault(r(d[5])).default;
  const Icon = interopDefault(r(d[6])).default;
  const Modal = interopDefault(r(d[7])).default;
  const Divider = r(d[8]).Divider;
  const AccordionList = r(d[9]).AccordionList;
  const Toast = interopDefault(r(d[10])).default;
  const { styles } = r(d[11]);
  const jarImage = r(d[12]);
  const qrcodeOrGiftImage = r(d[13]);
  const giftImage = r(d[14]);

  // 会员 J罐/充能弹窗渲染：邀请二维码与邀请链接弹层、常见問題弹层、兑换确认弹层。
  const renderChargeJarModals = ({
    ctx,
    modalVisible,
    currentModal,
    memberInfo,
    invitationQrcode,
    invitationUrl,
    invitedCount,
    faqList,
  }) =>
    React.createElement(
      Modal,
      {
        animationType: "slide",
        isVisible: modalVisible,
      },
      React.createElement(Toast, {
        ref: (node) => (ctx.toast = node),
        placement: "top",
      }),
      currentModal === 2 &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              padding: 40,
              paddingBottom: 5,
              backgroundColor: "white",
              margin: 20,
            },
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => ctx.toggleModal(),
              style: styles.modalCloseButton,
            },
            React.createElement(Icon, {
              name: "times",
              size: 16,
              color: colors.tertiary,
            })
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 20,
                fontWeight: "bold",
                alignSelf: "center",
              },
            },
            memberInfo.username
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 18,
                fontWeight: "bold",
                alignSelf: "center",
              },
            },
            lang("邀請碼")
          ),
          React.createElement(FastImage, {
            source: {
              uri: invitationQrcode,
            },
            style: {
              width: 120,
              height: 120,
              marginBottom: 10,
              alignSelf: "center",
            },
          }),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 14,
              },
            },
            lang("邀請連結：")
          ),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
              },
            },
            React.createElement(
              ReactNative.View,
              {
                style: {
                  backgroundColor: colors.main,
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  flex: 1,
                  borderTopLeftRadius: 3,
                  borderBottomLeftRadius: 3,
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    fontSize: 12,
                    color: "white",
                  },
                },
                invitationUrl
              )
            ),
            React.createElement(
              ReactNative.TouchableOpacity,
              {
                onPress: ctx.onPressCopy,
                style: {
                  backgroundColor: colors.secondary,
                  padding: 5,
                  borderTopRightRadius: 3,
                  borderBottomRightRadius: 3,
                  justifyContent: "center",
                },
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: {
                    fontSize: 12,
                    color: "white",
                  },
                },
                lang("複製")
              )
            )
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 12,
                color: colors.secondary,
                alignSelf: "center",
                marginTop: 3,
              },
            },
            "已邀請人數：" + invitedCount + "/10"
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 12,
                color: colors.secondary,
                alignSelf: "center",
                marginTop: 3,
              },
            },
            ctx.getNextQuarter()
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: {
                fontSize: 14,
                alignSelf: "center",
                marginTop: 10,
              },
            },
            lang("＊每季重置邀請人數，邀請1人+3充能")
          )
        ),
      currentModal === 1 &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              padding: 20,
              backgroundColor: "white",
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => ctx.toggleModal(),
              style: styles.modalCloseButton,
            },
            React.createElement(Icon, {
              name: "times",
              size: 16,
              color: colors.tertiary,
            })
          ),
          React.createElement(
            ReactNative.Text,
            {
              style: styles.faqTitle,
            },
            lang("常見問題")
          ),
          React.createElement(AccordionList, {
            list: faqList,
            header: ctx.renderHeader,
            body: ctx.renderBody,
            keyExtractor: (item) => "" + item.id,
          })
        ),
      currentModal === 0 &&
        React.createElement(
          ReactNative.View,
          {
            style: {
              paddingTop: 40,
              paddingBottom: 20,
              backgroundColor: "white",
              alignItems: "center",
            },
          },
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              onPress: () => ctx.toggleModal(),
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
            React.createElement(FastImage, {
              source: qrcodeOrGiftImage,
              style: {
                width: 30,
                height: 30,
                marginRight: 10,
              },
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  fontSize: 26,
                  marginRight: 5,
                  fontWeight: "bold",
                },
              },
              lang("10,000")
            ),
            React.createElement(ReactNative.Text, null, lang("JCoin"))
          ),
          React.createElement(FastImage, {
            source: giftImage,
            style: {
              width: 30,
              height: 30,
              margin: 15,
            },
          }),
          React.createElement(
            ReactNative.View,
            {
              style: {
                flexDirection: "row",
                alignItems: "center",
              },
            },
            React.createElement(FastImage, {
              source: jarImage,
              style: {
                width: 18,
                height: 30,
                marginRight: 10,
              },
            }),
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  fontSize: 26,
                  marginRight: 5,
                  fontWeight: "bold",
                },
              },
              lang("1")
            ),
            React.createElement(ReactNative.Text, null, lang("充能"))
          ),
          React.createElement(Divider, {
            style: {
              width: "90%",
              height: 1,
              marginVertical: 20,
            },
          }),
          React.createElement(
            ReactNative.TouchableOpacity,
            {
              style: {
                paddingVertical: 5,
                paddingHorizontal: 30,
                backgroundColor: colors.secondary,
                marginVertical: 5,
                borderRadius: 50,
              },
              onPress: ctx.coinBuyCharge,
            },
            React.createElement(
              ReactNative.Text,
              {
                style: {
                  color: "white",
                  fontSize: 26,
                  fontWeight: "bold",
                },
              },
              lang("確認兌換")
            )
          )
        )
    );

  e.renderChargeJarModals = renderChargeJarModals;
}
