/*!
 * module 2107
 * deps: [1,55,2,730,729,651,648,650,1650]
 */
export default function __module_2107__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[1]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[2]);
  const FastImage = interopDefault(r(d[3]));
  const theme = r(d[4]);
  const lang = r(d[5]);
  const apiClient = interopDefault(r(d[6]));
  const apiEndpoints = r(d[7]);

  // 购买漫画弹窗：展示 JCoin 价格与余额，确认后调用 API_COIN_BUY_COMICS 扣币。
  const CoinBuyModal = (props) => {
    const modalVisible = props.modalVisible,
      data = props.data,
      memberCoin = props.memberCoin,
      handleModal = props.handleModal,
      refreshData = props.refreshData;
    return React.createElement(
      ReactNative.Modal,
      {
        animationType: "slide",
        visible: modalVisible,
        transparent: true,
      },
      React.createElement(
        ReactNative.View,
        {
          style: styles.modalContainer,
        },
        React.createElement(
          ReactNative.Text,
          {
            style: styles.modalTitle,
          },
          lang.lang("JCoin兌換")
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.coinInfo,
          },
          React.createElement(FastImage.default, {
            source: r(d[8]),
            style: styles.coinImage,
          }),
          React.createElement(
            ReactNative.Text,
            null,
            data.price + lang.lang("JCoin")
          )
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: styles.modalText,
          },
          lang.lang("兌換禁漫去碼漫畫")
        ),
        React.createElement(
          ReactNative.Text,
          {
            style: styles.modalSubText,
          },
          lang.lang("現有") + (memberCoin || "????") + " JCoin"
        ),
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: styles.confirmButton,
            onPress: () => {
              apiClient.default.fetchPost(
                apiEndpoints.API_COIN_BUY_COMICS,
                {
                  id: data.id,
                },
                (response) => {
                  const message = response.data.msg,
                    toastOptions = {
                      duration: 3000,
                      style: {
                        padding: 0,
                        zIndex: 9999,
                      },
                      textStyle: {
                        fontSize: 16,
                      },
                      type:
                        response.data.status === "fail" ? "danger" : "success",
                    };
                  // 失败只提示；成功时关闭弹窗、提示并短暂延时后刷新数据。
                  if (response.data.status === "fail") {
                    g.toastTop.show(message, toastOptions);
                  }
                  if (response.data.status === "ok") {
                    handleModal();
                    g.toastTop.show(message, toastOptions);
                    setTimeout(() => refreshData(), 1000);
                  }
                }
              );
            },
          },
          React.createElement(
            ReactNative.Text,
            {
              style: styles.confirmButtonText,
            },
            lang.lang("確認兌換")
          )
        ),
        React.createElement(
          ReactNative.TouchableOpacity,
          {
            style: styles.cancelButton,
            onPress: handleModal,
          },
          React.createElement(ReactNative.Text, null, lang.lang("考慮一下"))
        )
      )
    );
  };
  e.default = CoinBuyModal;

  const styles = ReactNative.StyleSheet.create({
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
