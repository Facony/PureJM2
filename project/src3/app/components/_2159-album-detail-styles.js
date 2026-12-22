/*!
 * module 2159
 * deps: [2,729]
 */
export default function __module_2159__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const ReactNative = r(d[0]);
  const colors = r(d[1]).colors;

  const styles = ReactNative.StyleSheet.create({
    headerPerson: {
      flex: 1,
      flexDirection: "row",
      padding: 15,
      position: "absolute",
      zIndex: 3,
    },
    headerPersonRow: {
      flexDirection: "row",
      marginLeft: 10,
    },
    headerPersonRowAvatar: {
      width: 60,
      height: 60,
      borderRadius: 40,
      marginTop: 10,
    },
    memberInfoContainer: {
      marginLeft: 15,
      flexDirection: "row",
      marginVertical: 5,
    },
    memberInfoText: {
      fontSize: 13,
      color: "white",
    },
    boldText: {
      fontWeight: "bold",
    },
    secondaryText: {
      color: colors.secondary,
    },
    badgesContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginVertical: 5,
    },
    badge: {
      width: 25,
      height: 25,
      alignSelf: "center",
      marginRight: 10,
    },
    statusContainer: {
      flexDirection: "row",
      marginRight: "auto",
      marginLeft: 15,
      marginVertical: 5,
      alignItems: "center",
    },
    statusTimeContainer: {
      backgroundColor: "#232323",
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 20,
      marginLeft: 10,
    },
    statusTimeText: {
      fontSize: 11,
      color: "white",
      fontWeight: "bold",
    },
    headerInfoContainer: {
      top: 100,
      margin: 15,
      backgroundColor: "#232323",
      borderRadius: 7,
    },
    headerInfo: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    headerInfoItem: {
      alignItems: "center",
      justifyContent: "center",
      padding: 10,
    },
    headerInfoItemTitle: {
      color: colors.secondary,
      fontSize: 12,
    },
    headerInfoItemContent: {
      color: "white",
      marginVertical: 3,
      fontSize: 12,
    },
    chargeAndJarWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: "100%",
      flexDirection: "row",
    },
    chargeProgressContainer: {
      width: "70%",
      alignItems: "center",
      justifyContent: "center",
    },
    chargeProgressInnerContainer: {
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
    },
    chargeProgressText: {
      zIndex: 1,
      fontSize: 10,
    },
    chargeProgressIconContainer: {
      backgroundColor: "white",
      zIndex: 1,
      position: "absolute",
      left: 0,
      width: 16,
      height: 16,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: 16,
    },
    chargeProgressIcon: {
      width: 9,
      height: 15,
    },
    chargeProgressBarWrapper: {
      width: "100%",
      position: "absolute",
    },
    chargeProgressBarBackground: {
      width: "100%",
      backgroundColor: colors.secondary,
      height: 16,
      borderRadius: 16,
      padding: 2,
    },
    chargeProgressBar: {
      backgroundColor: colors.secondary,
      height: 12,
      borderRadius: 16,
    },
    jarInfoContainer: {
      width: "30%",
      alignItems: "center",
      justifyContent: "center",
    },
    chargeInfoText: {
      color: "white",
      marginBottom: 5,
      fontSize: 12,
    },
    jarIconContainer: {
      width: "100%",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
    },
    jarIcon: {
      width: 10,
      height: 16,
    },
    jarInfoCount: {
      color: colors.secondary,
      fontSize: 12,
      marginLeft: 3,
    },
    actionButtonWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: "60%",
      flexDirection: "row",
    },
    actionButton: {
      backgroundColor: colors.secondary,
      padding: 5,
      borderRadius: 5,
      marginRight: 20,
      alignSelf: "center",
    },
    actionButtonText: {
      fontSize: 12,
      color: "white",
    },
    helpButtonWrapper: {
      paddingHorizontal: 15,
      paddingVertical: 10,
      width: "40%",
      flexDirection: "row",
    },
    helpButton: {
      padding: 5,
      borderRadius: 5,
      flexDirection: "row",
      alignItems: "center",
      marginLeft: "auto",
    },
    helpButtonText: {
      fontSize: 12,
      color: colors.secondary,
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
    headChargeIcon: {
      width: 15,
      height: 25,
    },
    headJarIcon: {
      width: 21.25,
      height: 25,
    },
    headText: {
      fontSize: 18,
      color: "white",
      fontWeight: "bold",
    },
    body: {
      padding: 10,
      borderWidth: 1,
      borderColor: "rgb(187,187,187)",
    },
    bodyText: {
      textAlign: "center",
    },
    modalCloseButton: {
      position: "absolute",
      right: 0,
      top: 0,
      padding: 20,
    },
  });

  e.styles = styles;
}
