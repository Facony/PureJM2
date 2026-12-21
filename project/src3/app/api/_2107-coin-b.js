/*!
 * module 2107
 * deps: []
 */
export default function __module_2107__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  }),
    (e.default = void 0);
  var interopDefault = r(d[0]),
    React = interopDefault(r(d[1])),
    ReactNative = r(d[2]),
    FastImage = interopDefault(r(d[3])),
    theme = r(d[4]),
    lang = r(d[5]),
    apiClient = interopDefault(r(d[6])),
    apiEndpoints = r(d[7]);

  // 购买漫画弹窗：展示 JCoin 价格与余额，确认后调用 API_COIN_BUY_COMICS 扣币。
  function CoinBuyModal(props) {
    var modalVisible = props.modalVisible,
      data = props.data,
      memberCoin = props.memberCoin,
      handleModal = props.handleModal,
      refreshData = props.refreshData;
    return React.default.createElement(
      ReactNative.Modal,
      {
        animationType: "slide",
        visible: modalVisible,
        transparent: true,
      },
      React.default.createElement(
        ReactNative.View,
        {
          style: styles.modalContainer,
        },
        React.default.createElement(
          ReactNative.Text,
          {
            style: styles.modalTitle,
          },
          lang.lang("JCoin兌換")
        ),
        React.default.createElement(
          ReactNative.View,
          {
            style: styles.coinInfo,
          },
          React.default.createElement(FastImage.default, {
            source: r(d[8]),
            style: styles.coinImage,
          }),
          React.default.createElement(ReactNative.Text, null, data.price + lang.lang("JCoin"))
        ),
        React.default.createElement(
          ReactNative.Text,
          {
            style: styles.modalText,
          },
          lang.lang("兌換禁漫去碼漫畫")
        ),
        React.default.createElement(
          ReactNative.Text,
          {
            style: styles.modalSubText,
          },
          lang.lang("現有") + (memberCoin || "????") + " JCoin"
        ),
        React.default.createElement(
          ReactNative.TouchableOpacity,
          {
            style: styles.confirmButton,
            onPress: function () {
              apiClient.default.fetchPost(
                apiEndpoints.API_COIN_BUY_COMICS,
                {
                  id: data.id,
                },
                function (response) {
                  var message = response.data.msg,
                    toastOptions = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type: "fail" === response.data.status ? "danger" : "success",
                    };
                  // 失败只提示；成功时关闭弹窗、提示并短暂延时后刷新数据。
                  "fail" === response.data.status && g.toastTop.show(message, toastOptions);
                  "ok" === response.data.status &&
                    (handleModal(),
                    g.toastTop.show(message, toastOptions),
                    setTimeout(function () {
                      return refreshData();
                    }, 1000));
                }
              );
            },
          },
          React.default.createElement(
            ReactNative.Text,
            {
              style: styles.confirmButtonText,
            },
            lang.lang("確認兌換")
          )
        ),
        React.default.createElement(
          ReactNative.TouchableOpacity,
          {
            style: styles.cancelButton,
            onPress: handleModal,
          },
          React.default.createElement(ReactNative.Text, null, lang.lang("考慮一下"))
        )
      )
    );
  }
  e.default = CoinBuyModal;

  var styles = ReactNative.StyleSheet.create({
    modalContainer: {
      paddingVertical: 10,
      backgroundColor: "white",
      marginTop: "auto",
      marginBottom: "auto",
      marginHorizontal: 20,
      alignItems: "center",
    },
    modalTitle: {
      color: theme.colors.secondary,
      fontWeight: "bold",
      fontSize: 24,
      marginVertical: 10,
    },
    coinInfo: {
      flexDirection: "row",
      marginVertical: 5,
    },
    coinImage: {
      width: 15,
      height: 15,
      alignSelf: "center",
      marginRight: 5,
    },
    modalText: {
      marginVertical: 5,
    },
    modalSubText: {
      color: theme.colors.tertiary,
      fontSize: 11,
      marginBottom: 20,
    },
    confirmButton: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      backgroundColor: theme.colors.secondary,
      marginVertical: 5,
      borderRadius: 5,
    },
    confirmButtonText: {
      color: "white",
    },
    cancelButton: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      color: theme.colors.tertiary,
      borderRadius: 5,
    },
  });
}