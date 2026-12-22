/*!
 * module 2164
 * deps: [2,729,718]
 */
export default function __module_2164__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const windowDimensionsModule = r(d[2]);
  const windowDimensions =
    windowDimensionsModule.default || windowDimensionsModule;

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

  e.styles = styles;
}
