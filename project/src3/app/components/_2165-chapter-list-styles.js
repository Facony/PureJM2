/*!
 * module 2165
 * deps: [2,729,718]
 */
export default function __module_2165__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;
  const DimensionsModule = r(d[2]);
  const Dimensions = DimensionsModule.default || DimensionsModule;

  const styles = ReactNative.StyleSheet.create({
    container: {
      bottom: 0,
      position: "absolute",
    },
    pageContainer: {
      zIndex: 1,
      width: Dimensions.window.width,
    },
    sliderContainer: {
      flex: 1,
      backgroundColor: "#323232",
      flexDirection: "row",
      justifyContent: "space-between",
      height: 40,
      paddingLeft: 10,
      paddingRight: 10,
    },
    pageBlock: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
    },
    pageText: {
      color: colors.primary,
      paddingHorizontal: 5,
    },
    sliderMainBlock: {
      marginLeft: 10,
      marginRight: 10,
      alignItems: "stretch",
      justifyContent: "center",
      flex: 5,
    },
    sliderPageShow: {
      position: "absolute",
      backgroundColor: colors.secondary,
      padding: 2,
      paddingLeft: 6,
      paddingRight: 6,
    },
    tabsContainer: {
      backgroundColor: "rgba(35, 35, 35, 0.89)",
      height: 50,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      paddingTop: 15,
      paddingLeft: 15,
      paddingRight: 15,
    },
    tabsItem: {
      justifyContent: "center",
      flexDirection: "column",
      alignItems: "center",
    },
    tabsItemText: {
      color: colors.primary,
      fontSize: 12,
      paddingTop: 5,
    },
    optionsButton: {
      backgroundColor: "transparent",
      color: "white",
      paddingLeft: 10,
      paddingRight: 10,
      paddingTop: 10,
      paddingBottom: 10,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: colors.secondary,
      overflow: "hidden",
    },
    optionsActiveButton: {
      backgroundColor: colors.secondary,
    },
    centeredView: {
      justifyContent: "center",
      alignItems: "center",
    },
    modalView: {
      margin: 15,
      marginTop: 50,
      backgroundColor: colors.main,
      borderRadius: 20,
      padding: 15,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
      height: 0.7 * Dimensions.window.height,
    },
    modalText: {
      marginBottom: 15,
      color: "white",
    },
  });

  e.styles = styles;
}
