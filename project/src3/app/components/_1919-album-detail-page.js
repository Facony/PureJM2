/*!
 * module 1919
 * deps: [1,459,155,156,157,159,162,55,2,729,1870,651,730,810,827,1920,825,2008,1640,648,650,2014,2015,1650,2016]
 */
export default function __module_1919__(g, r, i, a, m, e, d) {
  Object.defineProperty(e, "__esModule", {
    value: true,
  });
  const interopDefault = r(d[0]);
  const ReactModule = r(d[7]);
  const React = ReactModule.default || ReactModule;
  const ReactNative = r(d[8]);
  const colors = r(d[9]).colors;
  const Loading = interopDefault(r(d[10])).default;
  const lang = r(d[11]).lang;
  const FastImage = interopDefault(r(d[12])).default;
  const Icon = interopDefault(r(d[13])).default;
  const Modal = interopDefault(r(d[14])).default;
  const Divider = r(d[15]).Divider;
  const navigationActions = r(d[16]);
  const AccordionList = r(d[17]).AccordionList;
  const Toast = interopDefault(r(d[18])).default;
  const apiClient = interopDefault(r(d[19])).default;
  const endpoints = r(d[20]);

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

  // 会员 J罐/充能面板：会员信息、充能与 J 罐进度、兑换充能、邀请二维码、FAQ 与兑换确认弹窗。
  class ChargeJarPanel extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        modalVisible: false,
        currentModal: 0,
      };
      this.toggleModal = (modalIndex) => {
        this.setState((state) => ({
          modalVisible: !state.modalVisible,
          currentModal:
            modalIndex !== undefined ? modalIndex : state.currentModal,
        }));
      };
      this.onPressCopy = () => {
        const Member = this.props.Member;
        ReactNative.Clipboard.setString(
          Member.memberInfo == null
            ? undefined
            : Member.memberInfo.invitation_url
        );
        this.toast.show("已複製到剪貼板", {
          duration: 1000,
          type: "normal",
        });
      };
      this.getNextQuarter = () => {
        const month = new Date().getMonth() + 1;
        return (
          ["1月", "4月", "7月", "10月"][(Math.floor((month - 1) / 3) + 1) % 4] +
          "重新計算"
        );
      };
      this.renderHeader = (item, expanded, isOpen) =>
        React.createElement(
          ReactNative.View,
          {
            style: styles.headContainer,
          },
          item.title(),
          React.createElement(Icon, {
            name: isOpen ? "angle-up" : "angle-down",
            size: 16,
            color: "white",
          })
        );
      this.renderBody = (item) =>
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
      this.coinBuyCharge = () => {
        apiClient.fetchPost(endpoints.API_COIN_BUY_CHARGE, {}, (response) => {
          const message = response.data.msg;
          const toastOptions = {
            duration: 3000,
            style: {
              padding: 0,
              zIndex: 9999,
            },
            textStyle: {
              fontSize: 16,
            },
            type: response.data.status === "fail" ? "danger" : "success",
          };
          if (response.data.status === "fail") {
            this.toast.show(message, toastOptions);
          }
          if (response.data.status === "ok") {
            this.toggleModal();
            g.toastTop.show(message, toastOptions);
            setTimeout(() => this.props.refreshData(), 1000);
          }
        });
      };
    }

    render() {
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
          body: lang("能量能藉由完成站內任務獲得後進行充能"),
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
      const props = this.props;
      const Setting = props.Setting;
      const Member = props.Member;
      const isRefreshing = props.isRefreshing;
      const state = this.state;
      const modalVisible = state.modalVisible;
      const currentModal = state.currentModal;
      const isLogin = Member.isLogin;
      const memberInfo = Member.memberInfo;
      const adFree = memberInfo == null ? undefined : memberInfo.ad_free;
      const adFreeBefore =
        memberInfo == null ? undefined : memberInfo.ad_free_before;
      const jar = memberInfo == null ? undefined : memberInfo.jar;
      const charge = memberInfo == null ? undefined : memberInfo.charge;
      const invitationQrcode =
        memberInfo == null ? undefined : memberInfo.invitation_qrcode;
      const invitationUrl =
        memberInfo == null ? undefined : memberInfo.invitation_url;
      const invitedCount =
        memberInfo == null ? undefined : memberInfo.invited_cnt;
      return React.createElement(
        ReactNative.View,
        null,
        React.createElement(
          ReactNative.View,
          {
            style: styles.headerPerson,
          },
          React.createElement(Loading, null),
          isLogin &&
            React.createElement(
              ReactNative.View,
              {
                style: styles.headerPersonRow,
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  onPress: () => {
                    this.toggleModal(2);
                  },
                },
                React.createElement(ReactNative.Image, {
                  source: {
                    uri:
                      Setting.info.img_host +
                      "/media/users/" +
                      memberInfo.photo,
                  },
                  style: styles.headerPersonRowAvatar,
                  resizeMode: "cover",
                }),
                React.createElement(
                  ReactNative.View,
                  {
                    style: {
                      position: "absolute",
                      right: 0,
                      bottom: 20,
                    },
                  },
                  React.createElement(Icon, {
                    name: "qrcode",
                    size: 20,
                    color: "white",
                  })
                )
              ),
              React.createElement(
                ReactNative.View,
                null,
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.memberInfoContainer,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.memberInfoText,
                    },
                    "Hi！"
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.memberInfoText, styles.boldText],
                    },
                    memberInfo.username + " · "
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.memberInfoText, styles.secondaryText],
                    },
                    memberInfo.level_name
                  )
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.badgesContainer,
                  },
                  Member.memberInfo.badges &&
                    Member.memberInfo.badges.map((badge, index) =>
                      React.createElement(FastImage, {
                        key: index,
                        source: {
                          uri: Setting.info.img_host + badge.content,
                        },
                        style: styles.badge,
                      })
                    )
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.statusContainer,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [styles.memberInfoText, styles.boldText],
                    },
                    lang("狀態：")
                  ),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: [
                        styles.memberInfoText,
                        styles.secondaryText,
                        styles.boldText,
                      ],
                    },
                    adFree ? lang("超級JM人") : lang("普通JM人")
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: [
                        styles.statusTimeContainer,
                        !adFree && {
                          backgroundColor: "none",
                        },
                      ],
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.statusTimeText,
                      },
                      adFree ? adFreeBefore : ""
                    )
                  )
                )
              )
            )
        ),
        React.createElement(
          ReactNative.View,
          {
            style: styles.headerInfoContainer,
          },
          React.createElement(
            ReactNative.View,
            {
              style: styles.headerInfo,
            },
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.headerInfoItem,
                  {
                    flex: 2,
                  },
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemContent,
                },
                lang("經驗值")
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemTitle,
                },
                !isLogin || isRefreshing
                  ? "----"
                  : memberInfo.exp + "/" + memberInfo.nextLevelExp
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.headerInfoItem,
                  {
                    flex: 1,
                  },
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemContent,
                },
                lang("LV")
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemTitle,
                },
                !isLogin || isRefreshing ? "----" : memberInfo.level
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.headerInfoItem,
                  {
                    flex: 1,
                  },
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemContent,
                },
                lang("J Coins")
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemTitle,
                },
                !isLogin || isRefreshing ? "----" : memberInfo.coin
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: [
                  styles.headerInfoItem,
                  {
                    flex: 2,
                  },
                ],
              },
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemContent,
                },
                lang("可收藏數量")
              ),
              React.createElement(
                ReactNative.Text,
                {
                  style: styles.headerInfoItemTitle,
                },
                !isLogin || isRefreshing
                  ? "----"
                  : memberInfo.album_favorites +
                      "/" +
                      memberInfo.album_favorites_max
              )
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.headerInfo,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.chargeAndJarWrapper,
              },
              (() => {
                let progressPercent = 0;
                if (charge && typeof charge === "string") {
                  const parts = charge.split("/").map(Number);
                  progressPercent = (parts[0] / parts[1]) * 100;
                }
                const progressWidth = progressPercent.toFixed(2) + "%";
                return React.createElement(
                  ReactNative.View,
                  {
                    style: styles.chargeProgressContainer,
                  },
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.chargeInfoText,
                    },
                    lang("充能")
                  ),
                  React.createElement(
                    ReactNative.View,
                    {
                      style: styles.chargeProgressInnerContainer,
                    },
                    React.createElement(
                      ReactNative.Text,
                      {
                        style: styles.chargeProgressText,
                      },
                      !isLogin || isRefreshing ? lang("????") : charge
                    ),
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.chargeProgressIconContainer,
                      },
                      React.createElement(FastImage, {
                        style: styles.chargeProgressIcon,
                        source: r(d[22]),
                      })
                    ),
                    React.createElement(
                      ReactNative.View,
                      {
                        style: styles.chargeProgressBarWrapper,
                      },
                      React.createElement(
                        ReactNative.View,
                        {
                          style: styles.chargeProgressBarBackground,
                        },
                        React.createElement(
                          ReactNative.View,
                          {
                            style: {
                              width: "100%",
                              backgroundColor: "white",
                              height: 12,
                              borderRadius: 16,
                            },
                          },
                          React.createElement(ReactNative.View, {
                            style: [
                              styles.chargeProgressBar,
                              {
                                width: progressWidth,
                              },
                            ],
                          })
                        )
                      )
                    )
                  )
                );
              })(),
              React.createElement(
                ReactNative.View,
                {
                  style: styles.jarInfoContainer,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.chargeInfoText,
                  },
                  lang("J罐")
                ),
                React.createElement(
                  ReactNative.View,
                  {
                    style: styles.jarIconContainer,
                  },
                  React.createElement(FastImage, {
                    style: styles.jarIcon,
                    source: r(d[21]),
                  }),
                  React.createElement(
                    ReactNative.Text,
                    {
                      style: styles.jarInfoCount,
                    },
                    !isLogin || isRefreshing ? lang("??/??") : jar
                  )
                )
              )
            )
          ),
          React.createElement(
            ReactNative.View,
            {
              style: styles.headerInfo,
            },
            React.createElement(
              ReactNative.View,
              {
                style: styles.actionButtonWrapper,
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  disabled: !isLogin || isRefreshing,
                  onPress: () => this.toggleModal(0),
                  style: styles.actionButton,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.actionButtonText,
                  },
                  lang("兌換充能")
                )
              ),
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  disabled: !isLogin || isRefreshing,
                  onPress: () => navigationActions.navigate("RedeemJCharge"),
                  style: styles.actionButton,
                },
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.actionButtonText,
                  },
                  lang("開啟無敵")
                )
              )
            ),
            React.createElement(
              ReactNative.View,
              {
                style: styles.helpButtonWrapper,
              },
              React.createElement(
                ReactNative.TouchableOpacity,
                {
                  style: styles.helpButton,
                  onPress: () => this.toggleModal(1),
                },
                React.createElement(Icon, {
                  name: "question-circle",
                  size: 16,
                  color: colors.secondary,
                }),
                React.createElement(
                  ReactNative.Text,
                  {
                    style: styles.helpButtonText,
                  },
                  lang("充能和J罐?")
                )
              )
            )
          )
        ),
        React.createElement(
          Modal,
          {
            animationType: "slide",
            isVisible: modalVisible,
          },
          React.createElement(Toast, {
            ref: (node) => (this.toast = node),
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
                  onPress: () => this.toggleModal(),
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
                    onPress: this.onPressCopy,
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
                this.getNextQuarter()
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
                  onPress: () => this.toggleModal(),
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
                header: this.renderHeader,
                body: this.renderBody,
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
                  onPress: () => this.toggleModal(),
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
                  source: r(d[23]),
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
                source: r(d[24]),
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
                  source: r(d[22]),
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
                  onPress: this.coinBuyCharge,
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
        )
      );
    }
  }

  e.default = ChargeJarPanel;
}
