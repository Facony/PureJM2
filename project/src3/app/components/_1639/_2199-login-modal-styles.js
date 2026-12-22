/*!
 * module 2199
 * deps: [2,729]
 */
export default function __module_2199__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  // 登录/注册/找回密码弹层样式。
  const styles = ReactNative.StyleSheet.create({
    mainContainer: {
      backgroundColor: "rgba(50, 50, 50, 1)",
      padding: 10,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 4,
      borderColor: "rgba(0, 0, 0, 0.1)",
    },
    rightClose: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 20,
      zIndex: 9,
    },
    mainContent: {
      justifyContent: "center",
      width: "100%",
      padding: 20,
    },
    mainTitle: {
      color: "white",
      paddingTop: 10,
      paddingBottom: 15,
      fontSize: 14,
      justifyContent: "center",
      textAlign: "center",
    },
    btn: {
      backgroundColor: colors.secondary,
      borderColor: colors.secondary,
      borderRadius: 5,
      borderWidth: 1,
      paddingHorizontal: 20,
      paddingVertical: 5,
    },
    btnText: {
      color: "white",
      fontSize: 12,
    },
    textInput: {
      paddingVertical: 0,
      paddingLeft: 10,
      borderRadius: 5,
      fontSize: 11,
      backgroundColor: "white",
      height: 30,
      width: "100%",
    },
    itemText: {
      fontSize: 12,
      color: "white",
    },
  });

  e.styles = styles;
}
