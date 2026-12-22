/*!
 * module 2158
 * deps: [2]
 */
export default function __module_2158__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);

  // 统一 Toast 参数：多数接口提示共用相同的 duration/style/textStyle 配置。
  const createToastOptions = (type, duration = 3000) => ({
    duration,
    style: {
      padding: 0,
      zIndex: 9999,
    },
    textStyle: {
      fontSize: 16,
    },
    type,
  });

  // 只有「OK」按钮、禁止点击遮罩关闭的提示弹窗。
  const showOkAlert = (title, message) => {
    ReactNative.Alert.alert(
      title,
      message,
      [
        {
          text: "OK",
        },
      ],
      {
        cancelable: false,
      }
    );
  };

  // 「Cancel / OK」确认弹窗，确认时执行 onConfirm。
  const showConfirmAlert = (title, message, onConfirm) => {
    ReactNative.Alert.alert(
      title,
      message,
      [
        {
          text: "Cancel",
        },
        {
          text: "OK",
          onPress: onConfirm,
        },
      ],
      {
        cancelable: false,
      }
    );
  };

  // BottomSheet 通用容器样式：白色背景、居中、内边距，深色模式切换背景色。
  const getBottomSheetContainerStyle = (g, colors) => [
    {
      backgroundColor: "white",
      justifyContent: "center",
      padding: 20,
    },
    g.darkMode === "1"
      ? {
          backgroundColor: colors.backgroundDark,
        }
      : {},
  ];

  // 深色模式常用样式：正文文字颜色与背景颜色。
  const getDarkTextStyle = (g, colors) =>
    g.darkMode === "1"
      ? {
          color: colors.textPrimaryDark,
        }
      : {};

  const getDarkBackgroundStyle = (g, colors) =>
    g.darkMode === "1"
      ? {
          backgroundColor: colors.backgroundDark,
        }
      : {};

  e.createToastOptions = createToastOptions;
  e.showOkAlert = showOkAlert;
  e.showConfirmAlert = showConfirmAlert;
  e.getBottomSheetContainerStyle = getBottomSheetContainerStyle;
  e.getDarkTextStyle = getDarkTextStyle;
  e.getDarkBackgroundStyle = getDarkBackgroundStyle;
}
